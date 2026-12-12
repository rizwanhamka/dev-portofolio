/** SMPTE-style timecode HH:MM:SS:FF at a frame rate (25 fps, PAL, like most Indonesian broadcast). */
export function timecode(frames: number, fps = 25) {
  const f = Math.max(0, Math.round(frames));
  const ff = f % fps;
  const s = Math.floor(f / fps);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}:${pad(ff)}`;
}

/** Short form MM:SS:FF for section markers. */
export function shortTimecode(frames: number, fps = 25) {
  return timecode(frames, fps).slice(3);
}
