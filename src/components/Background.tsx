import Constellation from "./Constellation";

// Background di belakang SELURUH page (fixed = melekat pada skrin, -z-10 = belakang content,
// pointer-events-none = tak halang klik). Server Component; cuma Constellation yang client.
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* bg-fade: jelas kat atas, pudar ke tepi & bawah supaya tak kacau text */}
      <div className="bg-fade absolute inset-0">
        <Constellation />
      </div>

      {/* Beam bawah navbar + cahaya lembut di belakangnya */}
      <div className="beam absolute inset-x-0 top-16" />
      <div className="absolute left-1/2 top-16 h-40 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[80px]" />
    </div>
  );
}
