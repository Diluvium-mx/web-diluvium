// Tipo real de un archivo subido, por sus primeros bytes (revisión de seguridad del 10-dic-2026, P4). El tipo que manda
// el navegador lo escribe quien sube el archivo, así que no se le cree: se mira la «firma» con la que empieza cada
// formato. Sirve para las fotos de las reseñas y para las subidas del editor local.

export type TipoArchivo = "image/jpeg" | "image/png" | "image/webp" | "image/gif" | "image/avif" | "image/heic" | "video/mp4" | "video/webm";

/** Extensión con la que se guarda cada tipo. */
export const EXTENSION: Record<TipoArchivo, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/heic": "heic",
  "video/mp4": "mp4",
  "video/webm": "webm",
};

const ascii = (b: Uint8Array, desde: number, largo: number) => String.fromCharCode(...b.subarray(desde, desde + largo));
const empieza = (b: Uint8Array, firma: number[]) => firma.every((v, i) => b[i] === v);

// Marcas del recuadro «ftyp» (bytes 8 a 11) de los formatos de la familia ISO: fotos del iPhone (HEIC), AVIF y MP4.
const HEIC = new Set(["heic", "heix", "heim", "heis", "hevc", "hevx", "hevm", "hevs", "mif1", "msf1"]);
const AVIF = new Set(["avif", "avis"]);
const MP4 = new Set(["isom", "iso2", "iso4", "iso5", "iso6", "mp41", "mp42", "avc1", "dash", "M4V ", "M4VH", "M4VP", "mmp4", "f4v "]);

/** Tipo real por los primeros bytes, o null si no es uno de los formatos permitidos. Basta con los primeros 16 bytes. */
export function tipoPorBytes(b: Uint8Array): TipoArchivo | null {
  if (b.length < 12) return null;
  if (empieza(b, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (empieza(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (ascii(b, 0, 4) === "RIFF" && ascii(b, 8, 4) === "WEBP") return "image/webp";
  if (ascii(b, 0, 6) === "GIF87a" || ascii(b, 0, 6) === "GIF89a") return "image/gif";
  if (empieza(b, [0x1a, 0x45, 0xdf, 0xa3])) return "video/webm";
  if (ascii(b, 4, 4) === "ftyp") {
    const marca = ascii(b, 8, 4);
    if (AVIF.has(marca)) return "image/avif";
    if (HEIC.has(marca)) return "image/heic";
    if (MP4.has(marca)) return "video/mp4";
  }
  return null;
}

/** Igual, leyendo solo el principio de un archivo subido (File o Blob). */
export async function tipoDeArchivo(archivo: Blob): Promise<TipoArchivo | null> {
  return tipoPorBytes(new Uint8Array(await archivo.slice(0, 16).arrayBuffer()));
}
