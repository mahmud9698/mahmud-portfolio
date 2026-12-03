import GridSpotlight from "./GridSpotlight";

// Petak bercahaya: [kolum, baris, delay animasi]. Kedudukan ikut grid (kolum × --grid-size).
// Nak tambah/ubah? Edit senarai ni je.
const cells: [number, number, number][] = [
  [2, 1, 0],
  [6, 3, 2],
  [11, 0, 4],
  [15, 2, 1],
  [18, 4, 3],
  [4, 5, 5],
];

// Background grid di belakang SELURUH page.
// fixed = melekat pada skrin; content scroll di atasnya.
// -z-10 = belakang semua content | pointer-events-none = tak halang klik | aria-hidden = hiasan je
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Grid + petak bercahaya, sama-sama dipudarkan ke tepi & ke bawah */}
      <div className="grid-fade absolute inset-0">
        <div className="grid-lines absolute inset-0" />
        {cells.map(([col, row, delay]) => (
          <div
            key={`${col}-${row}`}
            className="grid-cell"
            style={{
              // +1px supaya petak duduk DALAM garisan, bukan atas garisan
              left: `calc(var(--grid-size) * ${col} + 1px)`,
              top: `calc(var(--grid-size) * ${row} + 1px)`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}
      </div>

      {/* Grid emerald ikut mouse (desktop je). Luar dari grid-fade supaya jalan kat seluruh skrin */}
      <GridSpotlight />

      {/* Beam: garisan cahaya bawah navbar (top-16 = 64px = tinggi navbar) + glow lembut */}
      <div className="beam absolute inset-x-0 top-16" />
      <div className="absolute left-1/2 top-16 h-40 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[80px]" />
    </div>
  );
}
