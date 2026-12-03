# Funda de neopreno de la compuerta Diluvium, modelada para una vuelta de 360°.
# Uso: Blender -b -P funda.py -- <carpeta_salida> <cuadros> [prueba]
import bpy, bmesh, math, sys, os
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
SALIDA = args[0] if args else "/tmp/funda"
CUADROS = int(args[1]) if len(args) > 1 else 36
PRUEBA = len(args) > 2 and args[2] == "prueba"
AQUI = os.path.dirname(os.path.abspath(__file__))
os.makedirs(SALIDA, exist_ok=True)

# Medidas (ancho = 1). Sacadas del dibujo de la tienda y de las fotos.
W, H = 1.0, 0.742
T = 0.07            # grueso de la funda
TF = 0.022          # grueso del frente (fondo de la abertura)
RC = 0.035          # radio de las esquinas de afuera
BORDE = 0.095       # ancho del marco de atrás
RO = 0.062          # radio de las esquinas de la abertura
LABIO = 0.0115      # radio de la orilla enrollada de la abertura

bpy.ops.wm.read_factory_settings(use_empty=True)
esc = bpy.context.scene

def rrect(w, h, r, n=14):
    pts = []
    for cx, cz, a0 in [(w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)]:
        for i in range(n+1):
            a = math.radians(a0 + 90*i/n)
            pts.append((cx + r*math.cos(a), cz + r*math.sin(a)))
    return pts

def prisma(nombre, pts, y0, y1):
    me = bpy.data.meshes.new(nombre); ob = bpy.data.objects.new(nombre, me); esc.collection.objects.link(ob)
    bm = bmesh.new()
    vs = [bm.verts.new((x, y0, z)) for x, z in pts]
    f = bm.faces.new(vs)
    r = bmesh.ops.extrude_face_region(bm, geom=[f])
    nuevos = [e for e in r["geom"] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=nuevos, vec=(0, y1 - y0, 0))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    return ob

def aplicar(ob):
    bpy.context.view_layer.objects.active = ob
    for m in list(ob.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)

def tubo(nombre, puntos, radio, mat, cerrado=False):
    cu = bpy.data.curves.new(nombre, "CURVE"); cu.dimensions = "3D"
    cu.bevel_depth = radio; cu.bevel_resolution = 3; cu.use_fill_caps = True
    sp = cu.splines.new("POLY"); sp.points.add(len(puntos) - 1)
    for p, c in zip(sp.points, puntos): p.co = (c[0], c[1], c[2], 1)
    sp.use_cyclic_u = cerrado
    ob = bpy.data.objects.new(nombre, cu); esc.collection.objects.link(ob)
    ob.data.materials.append(mat)
    return ob

# ---------- Materiales ----------
def neopreno(nombre, color, rugosidad=0.8, lustre=0.5):
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rugosidad
    b.inputs["Sheen Weight"].default_value = lustre
    b.inputs["Sheen Roughness"].default_value = 0.35
    b.inputs["Sheen Tint"].default_value = (0.55, 0.57, 0.62, 1)
    # Tejido fino de la tela (jersey sobre el neopreno) y ondulación suave del acolchado.
    tc = nt.nodes.new("ShaderNodeTexCoord")
    fino = nt.nodes.new("ShaderNodeTexNoise"); fino.inputs["Scale"].default_value = 320; fino.inputs["Detail"].default_value = 6; fino.inputs["Roughness"].default_value = 0.65
    vor = nt.nodes.new("ShaderNodeTexVoronoi"); vor.inputs["Scale"].default_value = 520
    grueso = nt.nodes.new("ShaderNodeTexNoise"); grueso.inputs["Scale"].default_value = 7; grueso.inputs["Detail"].default_value = 2
    for t in (fino, vor, grueso): nt.links.new(tc.outputs["Object"], t.inputs["Vector"])
    mezcla = nt.nodes.new("ShaderNodeMix"); mezcla.data_type = "FLOAT"
    pid = lambda socks, ident: next(x for x in socks if x.identifier == ident)
    pid(mezcla.inputs, "Factor_Float").default_value = 0.4
    nt.links.new(fino.outputs["Fac"], pid(mezcla.inputs, "A_Float")); nt.links.new(vor.outputs["Distance"], pid(mezcla.inputs, "B_Float"))
    b1 = nt.nodes.new("ShaderNodeBump"); b1.inputs["Strength"].default_value = 0.45; b1.inputs["Distance"].default_value = 0.0012
    nt.links.new(pid(mezcla.outputs, "Result_Float"), b1.inputs["Height"])
    b2 = nt.nodes.new("ShaderNodeBump"); b2.inputs["Strength"].default_value = 0.14; b2.inputs["Distance"].default_value = 0.01
    nt.links.new(grueso.outputs["Fac"], b2.inputs["Height"]); nt.links.new(b1.outputs["Normal"], b2.inputs["Normal"])
    nt.links.new(b2.outputs["Normal"], b.inputs["Normal"])
    # Un poco de variación de tono (la tela no es negro parejo).
    var = nt.nodes.new("ShaderNodeTexNoise"); var.inputs["Scale"].default_value = 260; var.inputs["Detail"].default_value = 5
    nt.links.new(tc.outputs["Object"], var.inputs["Vector"])
    rampa = nt.nodes.new("ShaderNodeMix"); rampa.data_type = "RGBA"
    por_id = lambda socks, ident: next(x for x in socks if x.identifier == ident)
    nt.links.new(var.outputs["Fac"], por_id(rampa.inputs, "Factor_Float"))
    por_id(rampa.inputs, "A_Color").default_value = (*[c*0.7 for c in color], 1)
    por_id(rampa.inputs, "B_Color").default_value = (*[c*1.6 for c in color], 1)
    nt.links.new(por_id(rampa.outputs, "Result_Color"), b.inputs["Base Color"])
    return m

TELA = neopreno("Neopreno", (0.016, 0.016, 0.018))
DENTRO = neopreno("Neopreno por dentro", (0.022, 0.022, 0.024), 0.85, 0.2)
HILO = neopreno("Costura", (0.008, 0.008, 0.009), 0.9, 0.15)

logo_m = bpy.data.materials.new("Logo"); logo_m.use_nodes = True
nt = logo_m.node_tree; b = nt.nodes["Principled BSDF"]
img = nt.nodes.new("ShaderNodeTexImage"); img.image = bpy.data.images.load(os.path.join(AQUI, "logo.png"))
b.inputs["Base Color"].default_value = (0.9, 0.9, 0.9, 1); b.inputs["Roughness"].default_value = 0.6
b.inputs["Emission Color"].default_value = (1, 1, 1, 1); b.inputs["Emission Strength"].default_value = 0.0
nt.links.new(img.outputs["Alpha"], b.inputs["Alpha"])

# ---------- La funda ----------
cuerpo = prisma("Funda", rrect(W, H, RC, 18), -T/2, T/2)
bv = cuerpo.modifiers.new("Acolchado", "BEVEL"); bv.width = T*0.47; bv.segments = 10; bv.limit_method = "ANGLE"; bv.angle_limit = math.radians(40); bv.profile = 0.5
aplicar(cuerpo)
hueco = prisma("Abertura", rrect(W - 2*BORDE, H - 2*BORDE, RO, 18), -T/2 + TF, T/2 + 0.05)
bo = cuerpo.modifiers.new("Abertura", "BOOLEAN"); bo.object = hueco; bo.operation = "DIFFERENCE"; bo.solver = "EXACT"
aplicar(cuerpo)
bpy.data.objects.remove(hueco)
# Lo de adentro de la abertura, un poco más claro (se distingue que es el interior de la funda).
cuerpo.data.materials.clear(); cuerpo.data.materials.append(TELA); cuerpo.data.materials.append(DENTRO)
for p in cuerpo.data.polygons:
    p.use_smooth = True
    p.material_index = 0
    c = p.center
    if abs(c.x) < (W/2 - BORDE - 0.002) and abs(c.z) < (H/2 - BORDE - 0.002) and c.y > -T/2 + TF - 0.003:
        p.material_index = 1
wn = cuerpo.modifiers.new("Normales", "WEIGHTED_NORMAL"); wn.keep_sharp = True

YB = T/2  # cara de atrás
# Orilla enrollada de la abertura (un tubo de tela) y su costura.
borde_ab = [(x, YB - LABIO*0.55, z) for x, z in rrect(W - 2*BORDE, H - 2*BORDE, RO, 24)]
tubo("Labio", borde_ab, LABIO, TELA, cerrado=True)
costura_labio = [(x, YB + 0.0003, z) for x, z in rrect(W - 2*BORDE + 2*(LABIO*1.6), H - 2*BORDE + 2*(LABIO*1.6), RO + LABIO*1.6, 24)]
tubo("Costura del labio", costura_labio, 0.0011, HILO, cerrado=True)

# Costuras dobles en diagonal en cada esquina de atrás (de la esquina de afuera a la de la abertura).
for sx in (-1, 1):
    for sz in (-1, 1):
        cx, cz = sx*(W/2 - BORDE - RO), sz*(H/2 - BORDE - RO)
        fin = Vector((cx + sx*RO*0.72, cz + sz*RO*0.72))
        ini = Vector((sx*(W/2 - T*0.47 - 0.004), sz*(H/2 - T*0.47 - 0.004)))
        d = (fin - ini).normalized(); perp = Vector((-d.y, d.x))
        for o in (-0.0065, 0.0065):
            a = ini + perp*o; b_ = fin + perp*o - d*(LABIO*0.9)
            tubo("Costura esquina", [(a.x, YB + 0.0009, a.y), (b_.x, YB + 0.0009, b_.y)], 0.0013, HILO)
        a2 = ini; b2 = fin - d*(LABIO*0.9)
        tubo("Vivo esquina", [(a2.x, YB - 0.0012, a2.y), (b2.x, YB - 0.0012, b2.y)], 0.0042, TELA)
        # La costura sigue por la orilla redonda hacia el canto.
        pts = []
        for i in range(9):
            t = i/8; ang = t*math.pi/2
            r = T*0.47
            off = Vector((sx, sz)).normalized()*(-(r - r*math.cos(ang))*0.0)
            pts.append((ini.x + sx*r*math.sin(ang)*0.72, YB - r*(1 - math.cos(ang)), ini.y + sz*r*math.sin(ang)*0.72))
        for o in (-0.0065, 0.0065):
            tubo("Costura canto", [(p[0] + perp.x*o, p[1], p[2] + perp.y*o) for p in pts], 0.0011, HILO)

# Costura corta en diagonal en las esquinas del frente (la esquina va cosida).
for sx in (-1, 1):
    for sz in (-1, 1):
        a = (sx*(W/2 - T*0.47 + 0.002), -T/2 - 0.0002, sz*(H/2 - T*0.47 + 0.002))
        b_ = (sx*(W/2 - T*0.47 - 0.03), -T/2 - 0.0002, sz*(H/2 - T*0.47 - 0.03))
        tubo("Costura frente", [a, b_], 0.0011, HILO)

# Logo impreso al frente.
bpy.ops.mesh.primitive_plane_add(size=1)
logo = bpy.context.active_object; logo.name = "Logo"
logo.scale = (0.350, 0.107, 1); logo.rotation_euler = (math.radians(90), 0, 0)
logo.location = (0, -T/2 - 0.0006, H/2 - 0.169*H)
logo.data.materials.append(logo_m)

# Todo cuelga de un vacío que da la vuelta.
eje = bpy.data.objects.new("Eje", None); esc.collection.objects.link(eje)
# La funda también va en su propia colección: las luces de estudio solo la alumbran a ella (no al piso), así el piso
# recibe una sola sombra, la de la luz de arriba (dueño, 3-dic-2026: se veían dos sombras).
solo_funda = bpy.data.collections.new("Solo la funda"); esc.collection.children.link(solo_funda)
for ob in list(esc.collection.objects):
    if ob is not eje and ob.type in ("MESH", "CURVE"):
        ob.parent = eje
        solo_funda.objects.link(ob)

# Piso que solo recibe la sombra.
bpy.ops.mesh.primitive_plane_add(size=8, location=(0, 0, -H/2 - 0.0005))
piso = bpy.context.active_object; piso.is_shadow_catcher = True

# ---------- Luz y cámara ----------
mundo = bpy.data.worlds.new("Estudio"); esc.world = mundo; mundo.use_nodes = True
mundo.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
mundo.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.55
# El fondo del estudio no oscurece el piso (la sombra suave sale solo de la luz de arriba).
esc.world.light_settings.distance = 0.0 if hasattr(esc.world, "light_settings") else 0
def luz(nombre, pos, energia, tam, piso=False):
    li = bpy.data.lights.new(nombre, "AREA"); li.energy = energia; li.size = tam
    ob = bpy.data.objects.new(nombre, li); esc.collection.objects.link(ob); ob.location = pos
    if not piso: ob.light_linking.receiver_collection = solo_funda
    d = Vector((0, 0, 0)) - Vector(pos); ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
luz("Principal", (-2.2, -2.6, 2.2), 900, 2.2)
luz("Relleno", (2.6, -1.8, 1.7), 420, 2.5)
luz("Contorno", (1.2, 2.8, 2.4), 800, 2.0)
luz("Contorno 2", (-2.4, 2.2, 1.9), 550, 2.0)
luz("Arriba", (0, 0, 3.2), 300, 3.0, piso=True)

cam_d = bpy.data.cameras.new("Cámara"); cam_d.lens = 85
cam = bpy.data.objects.new("Cámara", cam_d); esc.collection.objects.link(cam); esc.camera = cam
cam.location = (0, -3.15, 0.62)
cam.rotation_euler = (Vector((0, 0, -0.03)) - cam.location).to_track_quat("-Z", "Y").to_euler()

# ---------- Render ----------
r = esc.render; r.engine = "CYCLES"; r.resolution_x = r.resolution_y = 900; r.film_transparent = True
r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"
esc.view_settings.view_transform = "AgX"; esc.view_settings.look = "AgX - Medium High Contrast"; esc.view_settings.exposure = -2.55
cy = esc.cycles; cy.samples = 64 if PRUEBA else 180; cy.use_denoising = True
try:
    pref = bpy.context.preferences.addons["cycles"].preferences; pref.compute_device_type = "METAL"; pref.get_devices()
    for dv in pref.devices: dv.use = True
    cy.device = "GPU"
except Exception as e:
    print("Sin GPU:", e)

angulos = [0, 45, 90, 180] if PRUEBA else [i*360/CUADROS for i in range(CUADROS)]
for i, a in enumerate(angulos):
    eje.rotation_euler = (0, 0, math.radians(-a))
    r.filepath = os.path.join(SALIDA, f"cuadro-{i:02d}.png")
    bpy.ops.render.render(write_still=True)
    print("listo", r.filepath)
