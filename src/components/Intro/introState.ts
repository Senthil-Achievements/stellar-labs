/**
 * Shared "intro is playing" signal.
 *
 * While the intro overlay is up it covers the whole viewport, so heavy page
 * decorations (canvas particle fields, WebGL gradient backgrounds) can pause
 * instead of burning frames behind an opaque sheet.
 */

const ATTR = "data-intro-playing";
const EVENT = "theruins:intro-playing";

export function isIntroPlaying(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.getAttribute(ATTR) === "1";
}

export function setIntroPlaying(playing: boolean) {
  if (typeof document === "undefined") return;
  if (playing) {
    document.documentElement.setAttribute(ATTR, "1");
  } else {
    document.documentElement.removeAttribute(ATTR);
  }
  window.dispatchEvent(new CustomEvent<boolean>(EVENT, { detail: playing }));
}

export function onIntroPlayingChange(cb: (playing: boolean) => void): () => void {
  const handler = (event: Event) => cb(Boolean((event as CustomEvent<boolean>).detail));
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
