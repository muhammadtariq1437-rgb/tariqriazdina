// TRD monogram from the brand files. `color` lets it switch for dark backgrounds.
export default function Monogram({ color = "#750F32", height = 26 }) {
  return (
    <svg viewBox="200 186.5 1152 512" height={height} width={(height * 1152) / 512} aria-hidden="true" focusable="false">
      <path fill={color} d="M217 199H1092A243.5 243.5 0 0 1 1092 686H1029L923 570H1092C1159 570 1213 515 1213 445S1159 312 1092 312H962C996 412 933 516 820 516H811L970 686H816L656 516V686H534V407H811A47.5 47.5 0 0 0 811 312H488V686H367V312H217Z" />
    </svg>
  );
}
