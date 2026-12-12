"""Arma el esquema del administrador para las secciones del tema: qué tipos de sección y de pieza existen, qué campos
tiene cada uno (texto, texto con formato, foto, video, sí/no, número) y su nombre en español. Sale de los datos reales
(contenido/tema/*.json), no del código del tema Shine.

Uso: python3 -I herramientas/esquema-secciones.py
Sale: src/payload/esquema-secciones.json (lo lee src/payload/secciones.ts para armar los bloques del administrador)
"""

import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
TEMA = RAIZ / "contenido/tema"
SALIDA = RAIZ / "src/payload/esquema-secciones.json"

IMAGEN = re.compile(r"^/media/.+\.(jpe?g|png|webp|gif|svg|avif)$", re.I)
VIDEO = re.compile(r"^/media/.+\.(mp4|webm|mov)$", re.I)
HTML = re.compile(r"<[a-z][^>]*>", re.I)

# Palabras de los nombres de ajustes → español (para el nombre que ve el dueño).
PALABRAS = {
    "action": "acción", "add": "agregar", "after": "después", "aligment": "alineación", "align": "alineación",
    "alignment": "alineación", "all": "todo", "and": "y", "article": "artículo", "author": "autor", "auto": "automático",
    "autoplay": "reproducir solo", "avatar": "avatar", "back": "atrás", "background": "fondo", "badge": "etiqueta",
    "base": "base", "before": "antes", "bg": "fondo", "bgc": "color de fondo", "block": "pieza", "blog": "blog",
    "blogs": "blogs", "blurry": "difuminado", "body": "texto", "bottom": "abajo", "builder": "constructor",
    "button": "botón", "buttons": "botones", "buy": "comprar", "card": "tarjeta", "carousel": "carrusel",
    "cart": "carrito", "change": "cambiar", "checkmark": "palomita", "checkout": "pago", "code": "código",
    "collage": "collage", "collection": "colección", "color": "color", "column": "columna", "columns": "columnas",
    "common": "común", "component": "componente", "contact": "contacto", "container": "contenedor",
    "content": "contenido", "corner": "esquina", "currency": "moneda", "custom": "personalizado", "date": "fecha",
    "decimal": "decimal", "default": "predeterminado", "description": "descripción", "desktop": "computadora",
    "direction": "dirección", "disable": "desactivar", "drawer": "panel", "dynamic": "dinámico", "email": "correo",
    "empty": "vacío", "enable": "activar", "enabled": "activo", "excerpt": "resumen", "expand": "expandir",
    "external": "externo", "facebook": "Facebook", "faq": "pregunta", "favicon": "ícono de pestaña",
    "featured": "destacado", "filter": "filtro", "first": "primero", "follow": "seguir", "font": "letra",
    "footer": "pie", "for": "para", "form": "formulario", "free": "gratis", "full": "completo",
    "fullwidth": "ancho completo", "gift": "regalo", "gradient": "degradado", "guide": "guía", "header": "encabezado",
    "heading": "título", "height": "alto", "highlight": "resaltado", "highlighted": "resaltado", "hosted": "propio",
    "hover": "al pasar", "html": "HTML", "icon": "ícono", "icons": "íconos", "image": "imagen", "img": "imagen",
    "in": "en", "information": "información", "instagram": "Instagram", "item": "elemento", "items": "elementos",
    "label": "texto", "language": "idioma", "large": "grande", "layout": "diseño", "library": "biblioteca",
    "link": "enlace", "linkedin": "LinkedIn", "liquid": "código", "list": "lista", "load": "cargar", "logo": "logo",
    "loop": "repetir", "low": "bajo", "main": "principal", "margin": "margen", "mask": "máscara", "max": "máximo",
    "media": "medio", "menu": "menú", "message": "mensaje", "method": "método", "methods": "métodos",
    "minimum": "mínimo", "mobile": "celular", "moving": "en movimiento", "mute": "silenciar", "names": "nombres",
    "new": "nuevo", "newsletter": "boletín", "notification": "aviso", "number": "número", "on": "en", "one": "uno",
    "opacity": "opacidad", "open": "abrir", "option": "opción", "options": "opciones", "order": "pedido",
    "ordering": "orden", "out": "fuera", "overlay": "capa", "padding": "relleno", "page": "página",
    "pause": "pausa", "payment": "pago", "per": "por", "phone": "teléfono", "picker": "selector", "places": "lugares",
    "play": "reproducir", "policy": "política", "popover": "ventana", "position": "posición", "price": "precio",
    "primary": "principal", "product": "producto", "products": "productos", "prominent": "destacado",
    "promotion": "promoción", "publish": "publicar", "published": "publicada", "quantity": "cantidad",
    "quaternary": "cuarto", "quick": "rápido", "quickshop": "compra rápida", "radius": "redondeo",
    "rating": "calificación", "ratio": "proporción", "recipient": "destinatario", "remove": "quitar",
    "result": "resultado", "reverse": "invertido", "row": "fila", "rss": "RSS", "sale": "oferta", "scheme": "esquema",
    "schemes": "esquemas", "search": "búsqueda", "second": "segundo", "secondary": "secundario", "section": "sección",
    "selected": "elegido", "selection": "selección", "selector": "selector", "shipping": "envío", "shop": "tienda",
    "show": "mostrar", "size": "tamaño", "slides": "diapositivas", "social": "redes", "socical": "redes",
    "sold": "agotado", "sort": "ordenar", "source": "origen", "speed": "velocidad", "star": "estrella",
    "state": "estado", "static": "fijo", "sticky": "fijo", "stock": "existencias", "style": "estilo",
    "sub": "sub", "subheading": "subtítulo", "submit": "enviar", "subtitle": "subtítulo", "success": "éxito",
    "swatch": "muestra", "swatches": "muestras", "tabs": "pestañas", "tags": "etiquetas", "tax": "impuestos",
    "tertiary": "tercero", "text": "texto", "theme": "tema", "thickness": "grosor", "threshold": "umbral",
    "thumbnail": "miniatura", "thumbnails": "miniaturas", "time": "tiempo", "title": "título", "to": "a",
    "top": "arriba", "trigger": "activador", "type": "tipo", "underline": "subrayado", "url": "dirección",
    "using": "usando", "variant": "tamaño", "vendor": "proveedor", "video": "video", "view": "vista",
    "when": "cuando", "width": "ancho", "with": "con", "youtube": "YouTube", "zoom": "zoom",
}

# Ajustes de forma (no de contenido): van juntos en un grupo «Diseño» que se abre aparte.
DISENO = re.compile(
    r"align|aligment|position|ordering|scheme|ratio|padding|margin|radius|thickness|opacity|direction|layout|"
    r"width|height|columns|column|size|style|color|gradient|overlay|speed|mask|corner|font|bg|background|spacing|"
    r"carousel|per_row|alignment|product_filter"
)

SECCIONES = {
    "apps": "Apps (reseñas)", "before-after-images": "Antes y después", "blog-post-list": "Lista del blog",
    "breadcrumb": "Migas de pan", "content-collage": "Collage de contenido", "custom-liquid": "Código propio",
    "customer-reviews": "Reseñas de clientes", "extra-info-header": "Barra de contacto", "faqs": "Preguntas frecuentes",
    "featured-product": "Producto destacado", "footer": "Pie de página", "header": "Encabezado",
    "icon-with-text": "Íconos con texto", "image-banner": "Banner con imagen", "image-collage-with-text":
    "Collage de imagen con texto", "image-gallery": "Galería de imágenes", "info-tab": "Pestañas de información",
    "logos": "Logos", "main-404": "Página no encontrada", "main-article": "Artículo", "main-blog": "Blog",
    "main-cart": "Carrito", "main-collection-products": "Productos de la colección",
    "main-list-collections": "Lista de colecciones", "main-page": "Contenido de la página",
    "main-password": "Contraseña", "main-product": "Ficha del producto", "main-product-quick-add": "Agregar rápido",
    "main-product-quick-view": "Vista rápida", "main-search": "Búsqueda", "media-with-text-columns":
    "Columnas de medios con texto", "multiple-product-tabs": "Pestañas de productos",
    "product-recommendation": "Productos recomendados", "running-content": "Franja que corre",
    "scrolling-logos": "Logos que se desplazan", "spacer": "Espacio", "text": "Texto", "video-with-text":
    "Video con texto", "whatsapp-form": "Formulario de WhatsApp",
    # Secciones propias de las versiones de prueba de la portada (/v/<versión>).
    "landing-encabezado": "Versión: encabezado", "landing-portada": "Versión: primera pantalla",
    "landing-resenas": "Versión: muro de reseñas", "landing-comparacion": "Versión: lo de siempre contra Diluvium",
    "landing-beneficios": "Versión: beneficios", "landing-pasos": "Versión: cómo funciona (pasos)",
    "landing-preguntas": "Versión: preguntas frecuentes", "landing-cierre": "Versión: cierre",
    "landing-pie": "Versión: pie de página", "landing-ficha": "Versión: ficha del producto",
    # Páginas nuevas de F1 (Contacto, Nosotros, Blog, artículo y Productos; 23-nov-2026).
    "landing-titulo": "Versión: título de la página", "landing-productos": "Versión: productos en tarjetas",
    "landing-contacto": "Versión: formas de contacto y formulario", "landing-historia": "Versión: historia por capítulos",
    "landing-premios": "Versión: reconocimientos y premios", "landing-cita": "Versión: mensaje con firma",
    "landing-blog": "Versión: artículos del blog", "landing-articulo": "Versión: artículo del blog",
    # Ficha de F1 (dueño, 7-dic-2026): lo que trae la caja y el video de cómo se coloca.
    "landing-caja": "Versión: lo que trae la caja", "landing-video": "Versión: video con controles",
    # Versión A (24-nov-2026).
    "c-encabezado": "A: encabezado", "c-portada": "A: primera pantalla", "c-historias": "A: así funciona (paso a paso)",
    "c-cifras": "A: cifras", "c-tamanos": "A: elegir tamaño", "c-resenas": "A: reseñas",
    "c-preguntas": "A: preguntas frecuentes", "c-cierre": "A: cierre con sello", "c-pie": "A: pie de página",
    "c-ficha": "A: ficha del producto", "c-ayuda": "A: te atiende una persona", "c-confianza": "A: compra con confianza",
    "c-pagos": "A: formas de pago", "c-barra": "A: barra de WhatsApp y teléfono (celular)",
    # Revisión de portada y ficha de C (7-dic-2026).
    "c-caja": "A: qué viene en la caja", "c-beneficios": "A: beneficios", "c-video": "A: video de cómo se coloca",
    "c-detalles": "A: medidas y materiales", "c-ficha-tecnica": "A: ficha técnica", "c-tapon": "A: tapón para la coladera", "c-problema": "A: el problema (lo que está en juego)",
    "c-resultado": "A: antes y después", "c-objeciones": "A: dudas resueltas", "c-usos": "A: dónde se coloca", "c-categorias": "A: categorías de compuertas",
    "c-resenas-cortas": "A: tres reseñas con foto", "c-familia": "A: nuestros productos",
    # Páginas secundarias de C y D (25-nov-2026): la misma pieza con el aspecto de cada versión.
    "c-titulo": "A: título de la página", "c-productos": "A: productos en tarjetas",
    "c-contacto": "A: formas de contacto y formulario", "c-historia": "A: historia por capítulos",
    "c-premios": "A: reconocimientos y premios", "c-cita": "A: mensaje con firma", "c-blog": "A: artículos del blog",
    "c-articulo": "A: artículo del blog",
    "d-titulo": "B: título de la página", "d-productos": "B: productos en tarjetas",
    "d-contacto": "B: formas de contacto y formulario", "d-historia": "B: historia (línea de tiempo)",
    "d-premios": "B: reconocimientos y premios", "d-cita": "B: mensaje con firma", "d-blog": "B: artículos del blog",
    "d-articulo": "B: artículo del blog",
    # Versión B (25-nov-2026).
    "d-encabezado": "B: franja de avisos y encabezado", "d-portada": "B: primera pantalla",
    "d-asistente": "B: asistente para elegir el tamaño", "d-medir": "B: video de dónde medir y tamaños", "d-ficha": "B: ficha del producto",
    "d-resenas": "B: todas las reseñas por páginas", "d-dudas": "B: las dudas más comunes",
    "d-confianza": "B: Shark Tank, dónde más nos encuentras y garantía", "d-especificaciones": "B: ficha técnica",
    "d-otros": "B: otros productos", "d-pagos": "B: formas de pago", "d-cierre": "B: cierre", "d-pie": "B: pie de página",
    "d-barra": "B: botón flotante de WhatsApp",
    # Versión B, revisión del 7-dic-2026: la historia de la portada y las partes nuevas de la ficha.
    "d-problema": "B: lo que está en juego", "d-resultado": "B: el resultado (video de la prueba con agua)",
    "d-pasos": "B: su puerta protegida en 3 pasos", "d-objeciones": "B: dudas con «aunque»", "d-usos": "B: dónde se usa",
    "d-pila": "B: esto trae la caja", "d-beneficios": "B: beneficios con cita de reseña",
    "d-video": "B: video «Así se instala»", "d-despues": "B: tapón para la coladera (lo que necesita después)",
    # Versión B, rediseño del 8-dic-2026 (distinta de C).
    "d-promesas": "B: lo que Diluvium le promete", "d-recibo": "B: lo que una inundación se lleva (recibo)",
    "d-acompana": "B: cómo le acompañamos (línea de tiempo)", "d-confiar": "B: por qué confiar (números, tiendas y premios)",
    "d-asesor": "B: hable con una persona", "d-total": "B: lo que ve es lo que paga",
    "d-tamano": "B: le ayudamos a elegir su tamaño", "d-caja": "B: qué trae la caja (foto numerada)",
    "d-fuerte": "B: lo que la hace fuerte (números grandes y medidas)",
    # Lo que siempre lleva la portada (dueño, 9-dic-2026; docs/cro.md › S4 y S9). «correo» es compartida (cd/).
    "d-categorias": "B: compuertas para cada tipo de entrada", "d-comparacion": "B: tabla contra sacos de arena y tablas", "d-correo": "B: formulario de correo y ventana",
    "c-correo": "A: formulario de correo y ventana", "e-correo": "C: formulario de correo y ventana",
    "e-comparacion": "C: tabla contra sacos de arena y tablas de madera",
    # Versión C (1-dic-2026): docs/investigacion-portada-y-producto.md.
    "e-encabezado": "C: barra de la oferta y encabezado", "e-entrada": "C: primera pantalla (promesa y video real)",
    "e-problema": "C: lo que está en juego", "e-resultado": "C: el resultado", "e-pasos": "C: plan en 3 pasos",
    "e-objeciones": "C: dudas con «aunque»", "e-usos": "C: dónde se usa", "e-resenas-cortas": "C: tres reseñas con foto",
    "e-familia": "C: familia de productos", "e-fundador": "C: hecha en Los Mochis (nota del equipo)",
    "e-dudas": "C: preguntas", "e-cierre": "C: cierre", "e-pie": "C: pie de página",
    "e-ficha": "C: ficha del producto (precio, tamaños y compra)", "e-pila": "C: lo que recibe (la pila)",
    "e-beneficios": "C: beneficios con su prueba", "e-video": "C: video «Así se instala»",
    "e-resenas": "C: todas las reseñas", "e-plegables": "C: secciones plegables",
    "e-despues": "C: lo que va a necesitar después", "e-otros": "C: otros productos",
    "e-titulo": "C: título de la página", "e-productos": "C: productos en tarjetas",
    "e-contacto": "C: formas de contacto y formulario", "e-historia": "C: historia (línea de tiempo)",
    "e-premios": "C: reconocimientos y premios", "e-cita": "C: mensaje con firma", "e-blog": "C: artículos del blog",
    "e-articulo": "C: artículo del blog",
    "f-encabezado": "G: encabezado y franja de la promoción", "f-entrada": "G: primera pantalla (promesa, precio y video)",
    "f-equipo": "G: la compuerta con puntos y todo incluido", "f-respaldo": "G: respaldo (Shark Tank, hecha en México)",
    "f-asesor": "G: formulario que abre WhatsApp", "f-resenas": "G: reseñas con flechas", "f-pasos": "G: 3 pasos en ola",
    "f-calculadora": "G: calculadora de lo que cuesta cada temporada", "f-recorrido": "G: recorrido del agua capa por capa",
    "f-preguntas": "G: preguntas con buscador", "f-cierre": "G: cierre azul", "f-franja": "G: franja de la hecha a la medida",
    "f-pie": "G: pie de página", "f-barra": "G: barra flotante de compra", "f-configurador": "G: ficha (configurador por pasos)",
    "f-prueba": "G: foto, reseñas y Shark Tank (arriba de la ficha)", "f-confianza": "G: reseñas con foto y garantía (ficha)",
    "f-empresa": "G: quiénes somos y premios (portada)",
}

BLOQUES = {
    "button": "Botón", "buy_buttons": "Botones de compra", "checkmarks": "Palomitas", "collapsible_item": "Acordeón",
    "content": "Contenido", "custom_text": "Texto propio", "description": "Descripción", "faq_item": "Pregunta",
    "featured_image": "Imagen destacada", "header-card": "Tarjeta", "heading": "Título", "icon": "Ícono",
    "icon_with_text": "Ícono con texto", "image": "Imagen", "item": "Elemento", "logo": "Logo",
    "newsletter": "Boletín", "popup_content": "Ventana emergente", "price": "Precio", "review": "Reseña",
    "search": "Búsqueda", "single_menu": "Menú", "social": "Redes sociales", "store_information": "Datos de la tienda",
    "subheading": "Subtítulo", "tab": "Pestaña", "text": "Texto", "title": "Título", "variant": "Tamaños",
    "video": "Video", "view_detail": "Ver detalles", "whatsapp-button": "Botón de WhatsApp",
    # Piezas de las versiones de prueba.
    "link": "Enlace del menú", "before_after": "Foto de antes y después", "sizes": "Tamaños con «Añadir al carrito»",
    "before": "Punto de «lo de siempre»", "after": "Punto de «con Diluvium»", "benefit": "Beneficio", "step": "Paso",
    "question": "Pregunta", "point": "Viñeta", "trust": "Confianza (ícono: envio, garantia, pago, meses, devolucion o factura)",
    "marketplace": "Otra tienda (Mercado Libre, Amazon)",
    "product": "Producto", "channel": "Forma de contacto (ícono: whatsapp, telefono, correo, ubicacion u horario)",
    "chapter": "Capítulo", "award": "Premio",
    "stat": "Cifra", "slide": "Paso (foto y texto)", "contact": "Botón de contacto", "reason": "Razón para confiar", "method": "Forma de pago",
    "article_card": "Foto de la tarjeta de un artículo", "article_photos": "Fotos de un artículo",
    "topic": "Tema de las reseñas (nombre y palabras que lo cuentan)",
    "notice": "Aviso de la franja (ícono y texto)", "chip": "Dato con ícono", "fact": "Dato grande (valor y texto)",
    "option": "Respuesta del asistente (lleva a un producto o a otra página)", "spec": "Dato de la ficha técnica",
    # Versión C (1-dic-2026).
    "guarantee": "Junto al botón (ícono y texto: garantía, pago seguro, devolución)",
    "objection": "Duda con «aunque» (ícono y título)", "place": "Lugar donde se usa (foto, título y texto)",
    "fold": "Sección plegable (con «content» = ficha muestra la ficha técnica; «show» apagado la oculta)",
    "hidden_review": "Reseña que no se muestra (nombre y texto tal como aparecen)",
    # Versión B (7-dic-2026).
    "use": "Lugar donde se usa (foto, título y texto)", "featured": "Reseña escogida (se elige por su foto)",
    "extra": "Lo que viene con la compra (ícono y texto)",
    # Versión B, rediseño del 8-dic-2026.
    "promise": "Promesa (ícono grande, título y texto)", "line": "Renglón (ícono, texto y, si lleva, valor)",
    "number": "Número grande (valor, texto y, si lleva, ícono o logo)",
}

# Nombres de campos que dependen de la pieza (24-nov-2026): en «Fotos de un artículo», «image» es la de arriba e
# «image_3» la tercera foto de dentro del texto.
def etiqueta_en_pieza(tipo: str, clave: str) -> str | None:
    if tipo == "article_photos":
        if clave == "image":
            return "Foto de arriba"
        m = re.fullmatch(r"image_(\d+)", clave)
        if m:
            return f"Foto {m.group(1)} del texto"
    if tipo == "hidden_review":  # versión C (1-dic-2026)
        return {"name": "Nombre como aparece en la reseña", "text": "Texto de la reseña"}.get(clave)
    return None


# Nombres de campos que dependen de la versión (25-nov-2026): el fondo de C y D tiene otras opciones que el de B.
def etiqueta_en_seccion(tipo: str, clave: str) -> str | None:
    if clave == "fondo" and tipo.startswith("c-"):
        return "Fondo (claro, blanco o noche)"
    if clave == "fondo" and tipo.startswith(("d-", "e-")):
        return "Fondo (blanco, gris o marino)"
    if clave == "fondo" and tipo.startswith("f-"):
        return "Fondo (blanco o cielo)"
    return None


def etiqueta_bloque(tipo: str) -> str:
    if tipo.startswith("shopify://apps/"):
        app = tipo.split("/")[3]
        pieza = tipo.split("/")[5]
        nombre = {"star-rating-widget": "estrellas", "barrage-carousel": "carrusel", "nestscale_edd_product":
                  "fecha de entrega", "app-block-bundle": "paquetes", "app-block-qb": "descuento por cantidad"}
        return f"App: {nombre.get(pieza, pieza)} ({app.split('-')[0]})"
    return BLOQUES.get(tipo, tipo.replace("_", " ").replace("-", " ").capitalize())


# Nombres armados a mano para los ajustes más comunes.
FIJAS = {
    # Versión C (1-dic-2026): claves que solo usa C.
    "offer_text": "Barra de arriba: la oferta",
    "cart_label": "Carrito: nombre para quien no ve la pantalla ({n} = artículos)",
    "rating_link": "Calificación: a dónde lleva al tocarla",
    "shark_video": "Shark Tank: video de YouTube (abre la ventana)",
    "shark_image": "Shark Tank: foto de la ventana",
    "shark_alt": "Shark Tank: texto alternativo de la foto",
    "shark_popup_title": "Shark Tank: título de la ventana",
    "shark_close": "Shark Tank: botón para cerrar la ventana",
    "stat": "Dato: la cifra (con fuente real, nunca inventada)",
    "stat_text": "Dato: qué significa la cifra",
    "stat_source": "Dato: fuente",
    "review_photo": "Reseña que se muestra (se elige por su foto)",
    "photo": "Reseña (se elige por su foto)",
    "bridge": "Pregunta que lleva a la parte siguiente",
    "caption": "Texto debajo del video",
    "featured": "Tarjeta principal (más grande)",
    "bar_button": "Barra fija: botón sin tamaño elegido",
    "bar_before": "Barra fija: «antes»",
    "policy_text": "Texto del enlace a la política de devoluciones",
    "policy_link": "Enlace a la política de devoluciones",
    "wider_result": "Medida: resultado si es más ancha",
    "total_text": "Total de la pila ({precio})",
    "compare_text": "Comparación con lo que cuesta una inundación",
    "compare_source": "Comparación: fuente",
    "compare_image": "Comparación: foto que la ilustra",
    "jump": "Mostrar la flecha para saltar la ficha técnica en este dato",
    "help_title": "Menú: pregunta junto al empleado",
    "help_button": "Menú: botón de WhatsApp junto al empleado",
    "help_image": "Menú: foto del empleado (recortada, sin fondo)",
    "help_alt": "Menú: descripción de la foto del empleado",
    "skip_label": "Flecha de la ficha técnica: lo que dice a quien no ve",
    "open_count": "Cuántas reseñas se ven al abrir (vacío = 5)",
    "first_button": "Botón para ver todas las reseñas ({n} = cuántas son)",
    "compare_alt": "Comparación: descripción de la foto",
    "proof_text": "Prueba (si no hay reseña)",
    "play_text": "Video: texto del botón de play",
    "min_stars": "Desde cuántas estrellas entran al mazo (1 = todas)",
    "summary_text": "Recuadro de la calificación: texto debajo de las estrellas ({n} = cuántas reseñas)",
    "show": "Se ve (apagado: oculta hasta que el dueño la apruebe)",
    "content": "Contenido especial («ficha» = la tabla de la ficha técnica)",
    "card_heading": "Tarjeta: título",
    "show_bundle": "Paquete compuerta y tapón: se ve",
    "bundle_heading": "Paquete: título",
    "bundle_text": "Paquete: texto",
    "bundle_price": "Paquete: precio (falta que el dueño lo diga)",
    "bundle_link": "Paquete: enlace",
    "bundle_button": "Paquete: texto del botón",
    # Versión B (25-nov-2026).
    "image_shark": "Foto de Shark Tank",
    "alt_shark": "Texto alternativo de la foto de Shark Tank",
    "focal_shark": "Encuadre de la foto de Shark Tank (x% y%)",
    "shark_logo": "Logo de Shark Tank",
    "shark_heading": "Shark Tank: título",
    "shark_text": "Shark Tank: texto",
    "shark_link": "Shark Tank: enlace",
    "shark_link_text": "Shark Tank: texto del enlace",
    "stores_heading": "Título de «dónde más nos encuentras»",
    "guarantee_heading": "Garantía: título",
    "guarantee_text": "Garantía: texto",
    "gallery_label": "Galería: nombre para quien no ve la pantalla",
    "measure_intro": "Texto arriba del video de medir",
    "video_poster": "Video: foto antes de reproducir",
    "video_text": "Video: texto sobre el botón de play",
    "video_alt": "Video: descripción para quien no lo ve",
    "badge_link": "Etiqueta: enlace (a dónde lleva al tocarla)",
    "badge_logo": "Etiqueta: logo a un lado",
    # Versión B, revisión del 7-dic-2026.
    "badge_video": "Etiqueta: video de YouTube (abre la ventana de Shark Tank)",
    "badge_popup_title": "Ventana de Shark Tank: título", "badge_popup_image": "Ventana de Shark Tank: foto",
    "badge_popup_alt": "Ventana de Shark Tank: descripción de la foto",
    "shark_badge": "Shark Tank: texto de la etiqueta junto al título",
    "shark_popup_image": "Shark Tank: foto de la ventana", "shark_popup_alt": "Shark Tank: descripción de la foto de la ventana",
    "all_button": "Botón para ver todas las reseñas ({n} = cuántas son)", "all_link": "Botón de todas las reseñas: a dónde lleva",
    "show_bars": "Mostrar las barras de estrellas", "bars_label": "Barras de estrellas: nombre para quien no ve la pantalla",
    "card_text": "Tarjeta: texto", "hide_until_scroll": "Esconder hasta pasar el botón de comprar",
    "secure_text": "Pago seguro: texto debajo del botón", "secure_label": "Pago seguro: nombre de los logos para quien no ve",
    "show_price": "Mostrar el precio", "whatsapp_heading": "Título arriba del botón de WhatsApp",
    "quote": "Cita de una reseña publicada (palabras del cliente)", "quote_name": "Cita: nombre como aparece en la reseña",
    "popup_title": "Ventana del video: título", "stars_label": "Estrellas: nombre para quien no ve la pantalla",
    "price_prefix": "Texto antes del precio",
    "help_link": "Botón del asistente: enlace",
    "other_link": "Enlace a otro producto",
    "other_link_text": "Texto del enlace a otro producto",
    "photo_text": "Galería: «Foto {n} de {total}»",
    "zoom_text": "Galería: botón «Ampliar»",
    "close_text": "Galería: botón «Cerrar»",
    "step_text": "Asistente: «Paso {n} de 3»",
    "question_1": "Asistente: primera pregunta",
    "wider_subtext": "Asistente: nota de «más ancha»",
    "result_heading": "Asistente: título del resultado",
    "result_text": "Asistente: texto del resultado",
    "missing_text": "Aviso si no eligen tamaño",
    "restart_text": "Asistente: «Volver a empezar»",
    "total_text": "Reseñas: cuántas hay ({n})",
    "page_text": "Reseñas: «Página {n} de {total}»",
    "other_question": "¿No está tu duda?: título",
    "whatsapp_menu_text": "Menú: texto de WhatsApp",
    "products_heading": "Menú: título de productos",
    "pages_heading": "Menú: título de las demás páginas",
    "note": "Nota",
    "value": "Valor (el dato grande)",
    "group": "Grupo del menú (productos, principal o ayuda)",
    "subtext": "Texto chico",

    # Versiones C y D (25-nov-2026): tabla de tamaños, reseñas por tema, ficha y páginas secundarias.
    "size_question": "Elegir tamaño: pregunta arriba", "size_help": "Elegir tamaño: ayuda para medir",
    "size_result": "Elegir tamaño: texto al elegir («Elegiste la»)", "size_list": "Botón antes de elegir tamaño",
    "wider_message": "Mensaje de WhatsApp si la entrada es más ancha", "door_logo": "Logo sobre la compuerta de cada puerta dibujada", "gate_height": "Alto de la compuerta en cm (para el dibujo)",
    "table_price": "Tabla: columna del precio", "choose_text": "Tabla: botón «Elegir»", "chosen_text": "Marca del tamaño elegido",
    "wider_note": "Tabla: nota del renglón de más ancha", "wider_link": "Enlace si la entrada es más ancha",
    "narrower_message": "Mensaje de WhatsApp si es más angosta", "add_button": "Botón de comprar", "sold_out": "Tamaño agotado",
    "show_delivery": "Mostrar la fecha en que llegaría", "shipping_text": "Renglón del envío (vacío: no se muestra)",
    "months_text": "Renglón de los meses sin intereses (vacío: no se muestra)", "delivery_text": "Fecha de llegada: texto antes",
    "delivery_and": "Fecha de llegada: «y el»", "measure_message": "Mensaje de WhatsApp para ayudar a medir",
    "seal_text": "Texto del sello que gira", "topics_text": "Reseñas: texto antes de los temas", "all_text": "Reseñas: botón «Todas»",
    "left_text": "Reseñas: cuántas faltan ({n})", "words": "Palabras que cuentan para el tema (separadas por comas)",
    "breadcrumb_label": "Migas de pan: nombre para lectores de pantalla", "home_text": "Migas de pan: «Inicio»",
    "breadcrumb_text": "Migas de pan: nombre de esta página", "form_band": "Franja arriba del formulario",
    "help_heading": "Recuadro de dudas: título", "help_text": "Recuadro de dudas: texto",

    "color_scheme": "Esquema de color", "heading": "Título", "subheading": "Subtítulo", "description": "Descripción",
    "heading_size": "Tamaño del título", "button_text": "Texto del botón", "button_label": "Texto del botón",
    "button_link": "Enlace del botón", "link": "Enlace", "text": "Texto", "title": "Título", "image": "Imagen",
    "content": "Contenido", "label": "Texto", "url": "Dirección", "video_url": "Dirección del video",
    # Ajustes de las versiones de prueba. En los textos se pueden usar {precio}, {precio_antes}, {desde}, {hasta},
    # {tamanos} y {calificacion}: salen del catálogo y de las reseñas publicadas.
    "alt": "Texto alternativo (para quien no ve la foto)", "alt_before": "Texto alternativo de antes",
    "alt_after": "Texto alternativo de después", "label_before": "Etiqueta de antes", "label_after": "Etiqueta de después",
    "heading_before": "Título de «lo de siempre»", "heading_after": "Título de «con Diluvium»",
    "image_before": "Foto de antes", "image_after": "Foto de después", "rating_text": "Calificación ({calificacion} = 4.9)",
    "price_note": "Nota del precio", "guarantees": "Quita-miedos junto al botón", "media_caption": "Pie de la foto",
    "producto": "Producto (su dirección, sin /products/)", "menu_text": "Texto del menú",
    "whatsapp_link": "Enlace de WhatsApp", "whatsapp_text": "Texto del enlace de WhatsApp",
    "measure_text": "Texto del enlace para medir («¿Cómo medir?» o dudas por WhatsApp)", "custom_text": "Pregunta de la medida especial",
    "custom_link_text": "Texto del enlace a la medida especial", "custom_link": "Enlace a la medida especial",
    "error_text": "Aviso si no eligen tamaño", "name": "Nombre junto al logo",
    # Ficha del producto de las versiones (landing-ficha).
    "sold_text": "Vendidas (junto a las estrellas)", "size_heading": "Título de los tamaños",
    "helper_text": "Ayuda para medir (vacío: no se muestra)", "trust_heading": "Título de confianza (vacío: sin recuadro)",
    "marketplace_text": "Texto antes de las otras tiendas", "gallery_style": "Galería (normal o baja)",
    "include_product_media": "Agregar las fotos del producto", "sticky_bar": "Barra de compra (al_bajar o siempre)",
    "sticky_text": "Texto de la barra si no han elegido tamaño", "poster": "Foto antes de reproducir",
    "icon": "Ícono", "focal": "Encuadre de la foto (x% y%)", "focal_before": "Encuadre de la foto de antes (x% y%)",
    "focal_after": "Encuadre de la foto de después (x% y%)", "video": "Video", "poster": "Foto antes de reproducir",
    # B (10-dic-2026): «animada» = la primera pantalla con la compuerta en video (d/HeroAnimadoD.tsx).
    "diseno": "Primera pantalla (animada: la compuerta en video; vacío: la pareja Sin y Con)",
    # Textos que estaban fijos en el código y ahora se editan (21-nov-2026). {n}, {total}, {tamano} y {medidas} se
    # llenan solos.
    "layout": "Diseño", "whatsapp_icon_end": "Logo de WhatsApp al final del texto",
    "cart_title": "Carrito: título", "cart_added": "Carrito: aviso al agregar", "cart_shipping": "Carrito: «Envío»",
    "cart_free": "Carrito: «Gratis»", "cart_total": "Carrito: «Total»", "cart_note": "Carrito: nota debajo de las formas de pago",
    "cart_pay": "Carrito: botón para pagar", "cart_continue": "Carrito: botón para seguir viendo", "cart_remove": "Carrito: «Quitar»",
    "cart_empty": "Carrito: texto si está vacío", "cart_empty_button": "Carrito: botón si está vacío",
    "menu_page_heading": "Menú: título «En esta página»", "menu_store_heading": "Menú: título «Tienda»",
    "savings_text": "Texto antes del ahorro («Ahorras»)",
    "discount_text": "Descuento junto al precio ({porcentaje} = el % real de descuento)", "measure_placeholder": "Ejemplo dentro del campo de la medida",
    "fit_text": "Resultado de la medida ({tamano} y {medidas})", "wider_text": "Si la entrada es más ancha",
    "wider_link_text": "Enlace si es más ancha", "narrower_text": "Si la entrada es más angosta",
    "narrower_link_text": "Enlace si es más angosta", "sold_out_text": "Tamaño agotado",
    "whatsapp_button_text": "Botón de WhatsApp debajo del de comprar", "drag_hint": "Pista del antes y después",
    "sound_hint": "Aviso del sonido del video", "video_heading": "Ventana «¿Cómo medir?»: título del video",
    "steps_button": "Ventana «¿Cómo medir?»: botón de los pasos", "steps_heading": "Ventana «¿Cómo medir?»: título de los pasos",
    "back_button": "Ventana «¿Cómo medir?»: botón para volver al video", "step_1": "Ventana «¿Cómo medir?»: paso 1",
    "step_2": "Ventana «¿Cómo medir?»: paso 2", "step_3": "Ventana «¿Cómo medir?»: paso 3",
    "table_size": "Tabla: columna del tamaño", "table_width": "Tabla: columna del ancho",
    "table_heading": "Ventana de la tabla: título", "table_note": "Ventana de la tabla: nota",
    # Páginas nuevas de F1 (23-nov-2026).
    "fondo": "Fondo (blanco, niebla, cielo o marino)", "ola": "Ola de arriba (corta, larga, capas, pie o ninguna)",
    "ola_espejo": "Ola volteada", "badge": "Etiqueta sobre la foto", "from_text": "Texto antes del precio («Desde»)",
    "reviews_text": "Texto después del número de reseñas", "faq_link_text": "Enlace a las preguntas",
    "form_heading": "Formulario: título", "form_text": "Formulario: texto", "name_label": "Formulario: nombre",
    "email_label": "Formulario: correo", "message_label": "Formulario: mensaje", "sending_text": "Formulario: mientras se envía",
    "thanks_text": "Formulario: aviso de gracias", "required_text": "Formulario: aviso de campos obligatorios",
    "show_description": "Mostrar la descripción del producto", "description_heading": "Título de la descripción",
    "photo_blur": "Difuminado de las fotos en la reseña en grande (%)", "button_action": "Qué abre el botón (tabla o video)",
    "no_answer_message": "Mensaje de WhatsApp si no hay respuesta ({pregunta} = lo que escribió)",
    "narrow_message": "Mensaje de WhatsApp si la entrada es más angosta ({cm} = su medida)",
    "whatsapp_answer_text": "Texto del enlace de WhatsApp en las respuestas",
    "whatsapp_message": "Mensaje de WhatsApp debajo de la respuesta (vacío: sin enlace)",
    "signature": "Firma", "link_text": "Texto del enlace", "read_more": "Texto para leer el artículo",
    "back_text": "Texto para volver al blog", "author_prefix": "Texto antes del autor", "related_heading": "Título de los otros artículos",
    "more_button": "Botón «Ver más»", "count_text": "Cuántas se ven ({n} de {total})",
    "read_more_text": "Texto para leer la reseña completa", "viewer_title": "Reseña en grande: título ({n} de {total})",
    "prev_button": "Reseña en grande: anterior", "next_button": "Reseña en grande: siguiente",
    "more_six_button": "Reseña en grande: ver más", "search_heading": "Caja de preguntas: título",
    "search_placeholder": "Caja de preguntas: ejemplo dentro (si no hay lista de ejemplos)",
    "search_examples": "Caja de preguntas: ejemplos que van cambiando (uno por renglón)", "search_button": "Caja de preguntas: botón",
    "no_answer_text": "Caja de preguntas: si no hay respuesta", "contact_heading": "Título de contacto",
    "store_heading": "Título de la tienda",
    "invite_heading": "Tarjeta para escribir reseña: título", "invite_text": "Tarjeta para escribir reseña: texto",
    "invite_button": "Tarjeta para escribir reseña: botón", "form_heading": "Ventana de reseña: título",
    "form_rating": "Ventana de reseña: calificación", "form_comment": "Ventana de reseña: comentario",
    "form_comment_placeholder": "Ventana de reseña: ejemplo del comentario", "form_photos": "Ventana de reseña: fotos",
    "form_name": "Ventana de reseña: nombre", "form_submit": "Ventana de reseña: botón de enviar",
    "form_thanks": "Ventana de reseña: gracias", "form_thanks_text": "Ventana de reseña: texto de gracias",
    "table_image": "Tabla de tamaños (foto)", "table_image_alt": "Descripción de la tabla (para lectores de pantalla)",
}
# Lo que dice en qué pantalla aplica va al final: «Imagen (celular)».
PANTALLAS = {"desktop": "computadora", "mobile": "celular", "md": "computadora", "xs": "celular"}


def etiqueta(clave: str) -> str:
    if clave in FIJAS:
        return FIJAS[clave]
    partes = clave.split("_")
    pantalla = [PANTALLAS[p] for p in partes if p in PANTALLAS]
    resto = [p for p in partes if p not in PANTALLAS]
    base = FIJAS.get("_".join(resto)) or " ".join(PALABRAS.get(p, p) for p in resto)
    texto = base + (f" ({pantalla[0]})" if pantalla else "")
    return texto[:1].upper() + texto[1:]


def tipo_campo(clave: str, valores: list) -> str:
    # Lista de fotos y videos del editor de entradas (dueño, 11-dic-2026): cada lugar puede llevar foto o video, así
    # que es texto aunque hoy solo tenga fotos.
    if re.fullmatch(r"medio_\d+", clave):
        return "texto"
    if all(isinstance(v, bool) for v in valores):
        return "siNo"
    if all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in valores):
        return "numero"
    if any(isinstance(v, (list, dict)) for v in valores):
        return "json"
    textos = [v for v in valores if isinstance(v, str) and v]
    if textos and all(IMAGEN.match(v) for v in textos):
        return "imagen"
    # Sin ningún valor lleno: se decide por el nombre (una foto que hoy está vacía sigue siendo foto).
    if not textos and re.search(r"(^|_)(image|img|logo|avatar|thumbnail)(_|$)", clave):
        return "imagen"
    if textos and all(VIDEO.match(v) for v in textos):
        return "video"
    if any(HTML.search(v) for v in textos):
        return "html"
    if any(len(v) > 90 or "\n" in v for v in textos):
        return "textoLargo"
    return "texto"


def campos(muestras: dict[str, list]) -> list[dict]:
    salida = []
    for clave, valores in muestras.items():
        salida.append({"clave": clave, "tipo": tipo_campo(clave, valores), "etiqueta": etiqueta(clave),
                       "diseno": bool(DISENO.search(clave))})
    return salida


def main() -> None:
    secciones: dict[str, dict] = {}
    for archivo in sorted(TEMA.glob("*.json")):
        datos = json.loads(archivo.read_text())
        for s in datos.get("secciones", []):
            sec = secciones.setdefault(s["tipo"], {"muestras": {}, "bloques": {}})
            for k, v in s["ajustes"].items():
                sec["muestras"].setdefault(k, []).append(v)
            for b in s.get("bloques", []):
                blq = sec["bloques"].setdefault(b["tipo"], {})
                for k, v in b["ajustes"].items():
                    blq.setdefault(k, []).append(v)

    # Editor de entradas (dueño, 11-dic-2026): una pieza que ya usa la lista de fotos y videos («medio_1») tiene sus 6
    # lugares en el administrador, aunque todavía no se usen todos (src/components/secciones/cd/medios-entrada.ts).
    for sec in secciones.values():
        for blq in sec["bloques"].values():
            if "medio_1" in blq:
                for n in range(1, 7):
                    for k in (f"medio_{n}", f"alt_medio_{n}", f"poster_medio_{n}", f"focal_medio_{n}"):
                        blq.setdefault(k, [""])
                    blq.setdefault(f"zoom_medio_{n}", [1.0])

    # Números estables: cada tipo de sección y de pieza conserva el número que ya tenía (las piezas guardadas en el
    # administrador se reconocen por él, «s05-b02»). Los tipos nuevos toman el siguiente número libre, al final.
    previos: dict[str, int] = {}
    previos_bloques: dict[tuple[str, str], int] = {}
    if SALIDA.exists():
        for s in json.loads(SALIDA.read_text()).get("secciones", []):
            previos[s["tipo"]] = int(s["dbName"][1:])
            for b in s["bloques"]:
                previos_bloques[(s["tipo"], b["tipo"])] = int(b["dbName"].split("b")[-1])

    numeros: dict[str, int] = {}
    for tipo in sorted(secciones):
        if tipo in previos:
            numeros[tipo] = previos[tipo]
    for tipo in sorted(secciones):
        if tipo not in numeros:
            numeros[tipo] = max([*numeros.values(), *previos.values(), -1]) + 1

    esquema = {"secciones": []}
    for tipo in sorted(secciones, key=lambda t: numeros[t]):
        sec = secciones[tipo]
        n = numeros[tipo]
        numeros_bloques: dict[str, int] = {}
        for bt in sorted(sec["bloques"]):
            if (tipo, bt) in previos_bloques:
                numeros_bloques[bt] = previos_bloques[(tipo, bt)]
        for bt in sorted(sec["bloques"]):
            if bt not in numeros_bloques:
                usados = [*numeros_bloques.values(), *(m for (t, _), m in previos_bloques.items() if t == tipo), -1]
                numeros_bloques[bt] = max(usados) + 1
        esquema["secciones"].append({
            "tipo": tipo,
            "slug": tipo,
            "dbName": f"s{n:02d}",
            "etiqueta": SECCIONES.get(tipo, tipo),
            "campos": [{**c, "etiqueta": etiqueta_en_seccion(tipo, c["clave"]) or c["etiqueta"]} for c in campos(sec["muestras"])],
            "bloques": [
                {"tipo": bt, "slug": f"s{n:02d}-b{m:02d}", "dbName": f"s{n:02d}b{m:02d}", "etiqueta": etiqueta_bloque(bt),
                 "campos": [{**c, "etiqueta": etiqueta_en_pieza(bt, c["clave"]) or c["etiqueta"]} for c in campos(sec["bloques"][bt])]}
                for bt, m in sorted(numeros_bloques.items(), key=lambda x: x[1])
            ],
        })
    ajustes = json.loads((TEMA / "ajustes.json").read_text())
    esquema["ajustesTema"] = campos({k: [v] for k, v in ajustes.items()})

    SALIDA.parent.mkdir(parents=True, exist_ok=True)
    SALIDA.write_text(json.dumps(esquema, ensure_ascii=False, indent=1) + "\n")
    total_bloques = sum(len(s["bloques"]) for s in esquema["secciones"])
    total_campos = sum(len(s["campos"]) + sum(len(b["campos"]) for b in s["bloques"]) for s in esquema["secciones"])
    print(f"{len(esquema['secciones'])} secciones, {total_bloques} tipos de pieza, {total_campos} campos → "
          f"{SALIDA.relative_to(RAIZ)}")


if __name__ == "__main__":
    main()
