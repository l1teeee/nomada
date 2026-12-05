import { spawnSync } from "node:child_process";
import { mkdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";

const SOURCE_DIR = readSourceDirArg();
const BUILD_DIR = path.join("media-src", "hero", "build");
const OUTPUT_DIR = path.join("public", "assets", "media", "hero");
const SHOT_SECONDS = 3.6;
const DISSOLVE_SECONDS = 0.4;
const FRAME_RATE = "24000/1001";
const GRADE = "eq=contrast=1.04:saturation=0.94";
// Crops are in pixels of the 3840x2160 source after the optional horizontal flip.
const SHOTS = [
  { file: "43968-2160.mp4", start: 4.0, flip: false, desktopCrop: { x: 0, y: 324 }, mobileCropX: 1083 },
  { file: "43963-2160.mp4", start: 2.0, flip: false, desktopCrop: { x: 0, y: 324 }, mobileCropX: 1428 },
  { file: "43964-2160.mp4", start: 11.8, flip: false, desktopCrop: { x: 0, y: 324 }, mobileCropX: 1159 },
  { file: "43969-2160.mp4", start: 1.2, flip: true, desktopCrop: { x: 288, y: 0 }, mobileCropX: 1697 },
  { file: "43965-2160.mp4", start: 1.6, flip: true, desktopCrop: { x: 288, y: 0 }, mobileCropX: 1697 },
];
const VARIANTS = [
  {
    name: "desktop",
    crop: { width: 3264, height: 1836 },
    size: { width: 2560, height: 1440 },
    mp4Crf: 18,
    mp4MaxRate: 9000,
    webmCrf: 24,
    webmMaxRate: 8000,
    posterQuality: 90,
    sheetScale: "480:-2",
  },
  {
    name: "mobile",
    crop: { width: 1215, height: 2160 },
    size: { width: 1080, height: 1920 },
    mp4Crf: 20,
    mp4MaxRate: 6000,
    webmCrf: 26,
    webmMaxRate: 5000,
    posterQuality: 90,
    sheetScale: "-2:480",
  },
];
const STILLS = [
  {
    variant: "mobile",
    time: 8.0,
    output: path.join("public", "assets", "photography", "menu", "menu-panel.webp"),
    quality: 90,
  },
];

function readSourceDirArg() {
  const index = process.argv.indexOf("--src");
  if (index === -1) return "media-src/hero";
  if (!process.argv[index + 1]) throw new Error("Missing directory after --src");
  return process.argv[index + 1];
}

function runFfmpeg(args) {
  if (!ffmpegPath) throw new Error("ffmpeg-static did not provide a binary");
  const result = spawnSync(ffmpegPath, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`ffmpeg failed (${result.status}): ${args.join(" ")}`);
}

function buildFilterGraph(variant) {
  const filters = SHOTS.map((shot, i) => {
    const position = variant.name === "desktop" ? shot.desktopCrop : { x: shot.mobileCropX, y: 0 };
    const steps = [
      ...(shot.flip ? ["hflip"] : []),
      `crop=${variant.crop.width}:${variant.crop.height}:${position.x}:${position.y}`,
      `scale=${variant.size.width}:${variant.size.height}:flags=lanczos`,
      GRADE,
      `fps=${FRAME_RATE}`,
      "format=yuv420p",
      "setsar=1",
      "settb=AVTB",
    ];
    return `[${i}:v]${steps.join(",")}[v${i}]`;
  });
  for (let k = 1; k < SHOTS.length; k++) {
    const previous = k === 1 ? "v0" : `x${k - 1}`;
    const output = k === SHOTS.length - 1 ? "out" : `x${k}`;
    const offset = (k * (SHOT_SECONDS - DISSOLVE_SECONDS)).toFixed(3);
    filters.push(`[${previous}][v${k}]xfade=transition=fade:duration=${DISSOLVE_SECONDS}:offset=${offset}[${output}]`);
  }
  return filters.join(";");
}

function buildMaster(variant) {
  const inputs = SHOTS.flatMap((shot) => [
    "-ss", String(shot.start),
    "-t", String(SHOT_SECONDS),
    "-i", path.join(SOURCE_DIR, shot.file),
  ]);
  runFfmpeg([
    ...inputs,
    "-filter_complex", buildFilterGraph(variant),
    "-map", "[out]",
    "-an",
    "-c:v", "libx264",
    "-preset", "slow",
    "-crf", "8",
    "-pix_fmt", "yuv420p",
    path.join(BUILD_DIR, `${variant.name}-master.mp4`),
  ]);
}

function encodeDeliverables(variant) {
  const master = path.join(BUILD_DIR, `${variant.name}-master.mp4`);
  const mp4 = path.join(OUTPUT_DIR, `nomada-hero-${variant.name}.mp4`);
  const webm = path.join(OUTPUT_DIR, `nomada-hero-${variant.name}.webm`);
  const poster = path.join(OUTPUT_DIR, `nomada-hero-poster-${variant.name}.webp`);
  const sheet = path.join(BUILD_DIR, `review-${variant.name}.png`);
  runFfmpeg([
    "-i", master,
    "-c:v", "libx264",
    "-preset", "slow",
    "-crf", String(variant.mp4Crf),
    "-maxrate", `${variant.mp4MaxRate}k`,
    "-bufsize", `${2 * variant.mp4MaxRate}k`,
    "-profile:v", "high",
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    "-an",
    mp4,
  ]);
  runFfmpeg([
    "-i", master,
    "-c:v", "libvpx-vp9",
    "-crf", String(variant.webmCrf),
    "-b:v", `${variant.webmMaxRate}k`,
    "-row-mt", "1",
    "-deadline", "good",
    "-cpu-used", "1",
    "-pix_fmt", "yuv420p",
    "-an",
    webm,
  ]);
  runFfmpeg([
    "-i", master,
    "-frames:v", "1",
    "-c:v", "libwebp",
    "-quality", String(variant.posterQuality),
    poster,
  ]);
  runFfmpeg([
    "-ss", "1.6",
    "-i", master,
    "-vf", `fps=1/3.2,scale=${variant.sheetScale},tile=5x1`,
    "-frames:v", "1",
    sheet,
  ]);
  return [mp4, webm, poster, sheet];
}

function buildStills() {
  for (const still of STILLS) {
    mkdirSync(path.dirname(still.output), { recursive: true });
    runFfmpeg([
      "-ss", String(still.time),
      "-i", path.join(BUILD_DIR, `${still.variant}-master.mp4`),
      "-frames:v", "1",
      "-c:v", "libwebp",
      "-quality", String(still.quality),
      still.output,
    ]);
    console.log(`${still.output}: ${(statSync(still.output).size / 1024).toFixed(1)} KB`);
  }
}

function main() {
  for (const shot of SHOTS) {
    const source = path.join(SOURCE_DIR, shot.file);
    if (!existsSync(source)) throw new Error(`Missing source: ${source}`);
  }
  mkdirSync(BUILD_DIR, { recursive: true });
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const variant of VARIANTS) {
    buildMaster(variant);
    const outputs = [path.join(BUILD_DIR, `${variant.name}-master.mp4`), ...encodeDeliverables(variant)];
    for (const output of outputs) console.log(`${output}: ${(statSync(output).size / 1024).toFixed(1)} KB`);
  }
  buildStills();
}

main();
