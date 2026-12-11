// Achica en el navegador cada foto de una reseña antes de mandarla (lado largo de 1600 px, JPG al 85 %). Una foto de
// celular (3 a 6 MB) llega en unos 300 a 600 KB, así caben las 5 en el límite del servidor (next.config.ts ›
// serverActions). Se encontró en la segunda revisión de seguridad (11-dic-2026): con fotos de más de 1 MB la reseña no
// se enviaba. Si el navegador no puede leer la foto (p. ej. HEIC fuera de Safari), va tal cual y el servidor la revisa.

const LADO = 1600;
const YA_CHICA = 700 * 1024;

export async function achicarFoto(archivo: File): Promise<File> {
  if (archivo.size <= YA_CHICA) return archivo;
  try {
    const imagen = await createImageBitmap(archivo, { imageOrientation: "from-image" });
    const escala = Math.min(1, LADO / Math.max(imagen.width, imagen.height));
    const ancho = Math.round(imagen.width * escala);
    const alto = Math.round(imagen.height * escala);
    const lienzo = document.createElement("canvas");
    lienzo.width = ancho;
    lienzo.height = alto;
    const ctx = lienzo.getContext("2d");
    if (!ctx) return archivo;
    // Fondo blanco: un PNG con partes transparentes no queda con fondo negro al pasar a JPG.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, ancho, alto);
    ctx.drawImage(imagen, 0, 0, ancho, alto);
    imagen.close();
    const blob = await new Promise<Blob | null>((listo) => lienzo.toBlob(listo, "image/jpeg", 0.85));
    if (!blob || blob.size >= archivo.size) return archivo;
    return new File([blob], `${archivo.name.replace(/\.[^.]+$/, "") || "foto"}.jpg`, { type: "image/jpeg" });
  } catch {
    return archivo;
  }
}
