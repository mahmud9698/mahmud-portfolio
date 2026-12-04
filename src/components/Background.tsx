import Constellation from "./Constellation";

// Background behind the ENTIRE page (fixed = pinned to the screen, -z-10 = behind content,
// pointer-events-none = doesn't block clicks). Server Component; only Constellation is a client component.
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* bg-fade: clear at the top, fading out to the sides & bottom so it doesn't distract from text */}
      <div className="bg-fade absolute inset-0">
        <Constellation />
      </div>

      {/* Beam under the navbar + a soft glow behind it */}
      <div className="beam absolute inset-x-0 top-16" />
      <div className="absolute left-1/2 top-16 h-40 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[80px]" />
    </div>
  );
}
