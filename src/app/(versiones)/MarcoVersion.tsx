import type { ComponentProps } from "react";
import { MarcoVersionB } from "./MarcoVersionB";
import { MarcoVersionC } from "./MarcoVersionC";

/** El marco de cada versión: F (la B de antes del 9-dic-2026) con sus olas; las demás con las partes una tras otra. */
export function MarcoVersion(props: ComponentProps<typeof MarcoVersionB>) {
  return props.v.clave.startsWith("f") ? <MarcoVersionB {...props} /> : <MarcoVersionC {...props} />;
}
