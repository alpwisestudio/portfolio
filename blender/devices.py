"""Mockup dei dispositivi per il sito: MacBook che si apre, iPhone di fronte (schermo vuoto) e coppia di iPhone.
`still` è il MacBook aperto e fermo, più grande e con lo schermo vuoto (mac-fermo.webp), per le pagine dei prodotti.
  blender -b --factory-startup -P blender/devices.py -- <mac|still|phone|duo> [--draft] [--frames a,b,c]
Uscite in public/devices (WebP con trasparenza) e le misure dello schermo in blender/out.json. 1 unità = 1 cm."""
import bpy, bmesh, json, math, os, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARGS = sys.argv[sys.argv.index('--') + 1:]
MODE, DRAFT = ARGS[0], '--draft' in ARGS
OUT = os.path.join(ROOT, 'blender', 'draft') if DRAFT else os.path.join(ROOT, 'public', 'devices')
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ── materiali ──
def mat(name, color, metallic=0, rough=.5, coat=0, grain=0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Metallic'].default_value = metallic
    b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .03
    if grain:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 90; t.inputs['Detail'].default_value = 3
        c = n.new('ShaderNodeTexCoord'); bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = grain; bu.inputs['Distance'].default_value = .01
        l.new(c.outputs['Object'], t.inputs['Vector']); l.new(t.outputs['Fac'], bu.inputs['Height']); l.new(bu.outputs['Normal'], b.inputs['Normal'])
    return m
ALU = mat('Alluminio', (.6, .61, .635), 1, .46, grain=.06)
ALU_CUT = mat('Alluminio lucido', (.8, .81, .83), 1, .16)
TITAN = mat('Titanio', (.56, .56, .58), 1, .24, grain=.03)
KEY = mat('Tasti', (.004, .004, .005), 0, .62)
WELL = mat('Vano tastiera', (.002, .002, .002), 0, .8)
GLASS = mat('Vetro nero', (.002, .002, .003), 0, .12, coat=.6)
PAD = mat('Trackpad', (.55, .56, .58), 1, .38)
for m in (KEY, WELL): m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .18
RUBBER = mat('Gomma', (.01, .01, .01), 0, .8)

def screen_mat(path, crop_top=0.0):
    m = bpy.data.materials.new('Schermo'); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    o = n.new('ShaderNodeOutputMaterial'); e = n.new('ShaderNodeEmission')
    if path:
        t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(ROOT, 'public', path)); t.extension = 'CLIP'
        l.new(t.outputs['Color'], e.inputs['Color'])
    else: e.inputs['Color'].default_value = (0, 0, 0, 1)
    l.new(e.outputs[0], o.inputs[0]); return m

# ── geometria ──
def rrect(w, h, r, n=12, p=2.35):
    """Rettangolo con angoli a curvatura continua (superellisse)."""
    r = max(min(r, w / 2 - 1e-4, h / 2 - 1e-4), 1e-3); pts = []
    for sx, sy, a0 in ((1, 1, 0), (-1, 1, 1), (-1, -1, 2), (1, -1, 3)):
        for k in range(n + 1):
            a = (k / n if a0 % 2 == 0 else 1 - k / n) * math.pi / 2
            c, s = math.cos(a) ** (2 / p) if math.cos(a) > 1e-9 else 0, math.sin(a) ** (2 / p) if math.sin(a) > 1e-9 else 0
            pts.append((sx * (w / 2 - r + r * c), sy * (h / 2 - r + r * s)))
    return pts

def slab(name, w, h, r, prof, m, loc=(0, 0, 0), parent=None, n=12):
    """Lastra: `prof` è una lista (rientro, z) dal basso verso l'alto."""
    vs, fs, N = [], [], (n + 1) * 4
    for ins, z in prof: vs += [(x, y, z) for x, y in rrect(w - 2 * ins, h - 2 * ins, r - ins, n)]
    for j in range(len(prof) - 1):
        for i in range(N): k = (i + 1) % N; fs.append((j * N + i, j * N + k, (j + 1) * N + k, (j + 1) * N + i))
    fs += [tuple(reversed(range(N))), tuple(range((len(prof) - 1) * N, len(prof) * N))]
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    for f in me.polygons: f.use_smooth = len(f.vertices) == 4
    me.set_sharp_from_angle(angle=math.radians(32))
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m); o.location = loc
    if parent: o.parent = parent
    return o

def bev(z0, z1, b, k=5):
    """Profilo con spigoli stondati di raggio b."""
    lo = [(b * (1 - math.sin(a)), z0 + b * (1 - math.cos(a))) for a in [i / k * math.pi / 2 for i in range(k + 1)]]
    return lo + [(i, z1 - (z - z0)) for i, z in reversed(lo)]

def quad(name, w, h, m, loc, parent, r=0):
    pts = rrect(w, h, r, 16) if r else [(w/2, h/2), (-w/2, h/2), (-w/2, -h/2), (w/2, -h/2)]
    me = bpy.data.meshes.new(name); me.from_pydata([(x, y, 0) for x, y in pts], [], [tuple(range(len(pts)))])
    uv = me.uv_layers.new()
    for i, lp in enumerate(me.loops):
        x, y = pts[lp.vertex_index]; u = x / w + .5; uv.data[i].uv = (u, y / h + .5)
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m); o.location = loc; o.parent = parent
    return o

def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, None); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; o.parent = parent; return o

def area(loc, target, size, power, color=(1, 1, 1)):
    d = bpy.data.lights.new('Luce', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = size; d.energy = power; d.color = color
    o = bpy.data.objects.new('Luce', d); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

def camera(loc, quat, lens, shift=(0, 0)):
    d = bpy.data.cameras.new('Camera'); d.lens = lens; d.clip_end = 5000; d.shift_x, d.shift_y = shift
    o = bpy.data.objects.new('Camera', d); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = quat.to_euler(); sc.camera = o; return o

def setup(w, h, samples):
    sc.render.engine = 'CYCLES'; cy = sc.cycles
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
    for dv in pr.devices: dv.use = True
    cy.device = 'GPU'; cy.samples = 24 if DRAFT else samples; cy.use_denoising = True; cy.max_bounces = 6
    sc.render.use_persistent_data = True
    sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.resolution_percentage = 50 if DRAFT else 100
    s = sc.render.image_settings; s.file_format = 'WEBP'; s.color_mode = 'RGBA'; s.quality = 82
    wd = bpy.data.worlds.new('Mondo'); sc.world = wd; wd.use_nodes = True
    wd.node_tree.nodes['Background'].inputs[0].default_value = (.55, .62, .75, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .22

def rect(o, w, h):
    """Rettangolo dello schermo in percentuale dell'immagine: left, top, width, height."""
    bpy.context.view_layer.update()
    p = [world_to_camera_view(sc, sc.camera, o.matrix_world @ Vector((x, y, 0))) for x, y in ((-w/2, h/2), (w/2, -h/2), (w/2, h/2))]
    print('CONTROLLO rettangolo', [tuple(round(c, 4) for c in q[:2]) for q in p])
    return [round(100 * v, 3) for v in (p[0].x, 1 - p[0].y, p[1].x - p[0].x, p[0].y - p[1].y)]

def save(key, val):
    f = os.path.join(ROOT, 'blender', 'out.json'); d = json.load(open(f)) if os.path.exists(f) else {}
    d[key] = val; json.dump(d, open(f, 'w'), indent=1); print(key, val)

def render(name):
    sc.render.filepath = os.path.join(OUT, name + '.webp'); bpy.ops.render.render(write_still=True)

# ── iPhone ── fronte verso +Z, 7.19 x 15.0 x .87
PW, PH, PT, PR = 7.19, 15.0, .87, 1.12
SW, SH, SR = 6.79, 14.6, .94
def iphone(shot, parent):
    slab('Telaio', PW, PH, PR, bev(-PT / 2, PT / 2, .17, 7), TITAN, parent=parent, n=20)
    slab('Vetro', PW - .13, PH - .13, PR - .065, [(0, PT/2 - .05), (0, PT/2 + .008), (.03, PT/2 + .03)], GLASS, parent=parent, n=20)
    for x, y, h in ((-PW/2, 4.35, .62), (-PW/2, 2.95, 1.05), (-PW/2, 1.6, 1.05), (PW/2, 2.6, 1.75)):
        slab('Tasto laterale', .12, h, .06, bev(-.17, .17, .05, 3), TITAN, (x, y, 0), parent, 4)
    for y in (6.0, -6.0):
        for x in (-1, 1): slab('Antenna', .02, .09, .005, [(0, -PT/2 + .16), (0, PT/2 - .16)], RUBBER, (x * PW/2, y, 0), parent, 2)
    s = quad('Schermo', SW, SH, screen_mat(None), (0, 0, PT/2 + .0325), parent, SR)
    bar = .98
    if shot:
        # la schermata sta sotto la barra di stato; il fondo è tagliato dagli angoli dello schermo
        ih = SW * 3376 / 1560
        vis = SH - bar
        o = quad('Schermata', SW, SH, screen_mat(shot), (0, 0, PT/2 + .034), parent, SR)
        uv = o.data.uv_layers[0]
        for i, lp in enumerate(o.data.loops):
            y = o.data.vertices[lp.vertex_index].co.y; uv.data[i].uv[1] = 1 - (SH/2 - bar - y) / ih
        slab('Isola', 1.95, .56, .28, [(0, PT/2 + .035), (0, PT/2 + .037)], GLASS, (0, SH/2 - .52, 0), parent, 12)
    return s

if MODE == 'phone':
    setup(900, 1800, 192)
    root = empty('iPhone'); s = iphone(None, root)
    from mathutils import Quaternion
    camera((0, 0, 120), Quaternion(), 36 * 120 / 15.9 )
    sc.camera.data.sensor_fit = 'VERTICAL'; sc.camera.data.sensor_height = 36
    area((-16, 6, 7), (0, 0, 0), (5, 26), 5200); area((16, -2, 7), (0, 0, 0), (4, 26), 4200); area((0, 24, 14), (0, 0, 0), (20, 5), 2200)
    save('phone', rect(s, SW, SH)); render('iphone')

if MODE == 'duo':
    setup(1800, 1500, 192)
    a = empty('A', (-3.5, -.6, 1.5), (math.radians(-9), math.radians(24), math.radians(5))); iphone('quota/m-portale.webp', a)
    b = empty('B', (4.3, .7, -3), (math.radians(-9), math.radians(24), math.radians(5))); iphone('sales/m-trattative.webp', b)
    from mathutils import Quaternion
    camera((0, 0, 75), Quaternion(), 124, (-.012, -.012))
    area((-20, 8, 16), (0, 0, 0), (7, 30), 7000); area((20, -4, 8), (0, 0, 0), (4, 30), 5200); area((2, 26, 14), (0, 0, 0), (26, 6), 5200)
    render('iphone-duo')

# ── MacBook Pro 16" nero siderale ── cerniera sul retro (+Y), fronte verso -Y
# La vista parte dall'alto col coperchio chiuso, passa sulla tastiera e scende fino al fronte: lì lo schermo è un rettangolo esatto.
W, D, R = 35.57, 24.81, 1.25; BT, LT = 1.18, .4
IW, SHOT, BAR = 34.4, 34.4 / 1.6, .74                # schermata 16:10 sotto la barra dei menu alta come il notch
KW, KH, KTOP, GAP = 27.86, 11.1, 9.72, .3            # tastiera
FRAMES, DIST = 61, 155

def keys():
    """Tastiera italiana: [x, y, w, h, html, allineamento], x e y al centro."""
    u = (KW - 13 * GAP) / 14.5; h = (KH - 5 * GAP) / 6; out = []; top = KTOP
    def row(items):
        nonlocal top; x = -KW / 2
        for w, lab, al in items: out.append([x + w * u / 2, top - h / 2, w * u, h, lab, al]); x += w * u + GAP
        out[-1][2] += KW / 2 - (x - GAP); out[-1][0] = KW / 2 - out[-1][2] / 2      # l'ultimo tasto arriva al bordo
        top -= h + GAP
    one = lambda t: [(1, f'<b>{c}</b>', 'c') for c in t]
    two = lambda ps: [(1, f'<u>{a}</u><u>{b}</u>', 'c') for a, b in ps]
    icons = '☼ ☀ ⧉ ⌕ ◉ ☾ ◂◂ ▸Ⅱ ▸▸ ◁ ◁) ◁))'.split()
    row([(1.5, '<i>esc</i>', 'l')] + [(1, f'<u>{c}</u><i>F{n+1}</i>', 'c') for n, c in enumerate(icons)] + [(1, '', 'touch')])
    row(two([('|', '\\')] + list(zip('!"£$%&/()=', '1234567890')) + [('?', "'"), ('^', 'ì')]) + [(1.5, '<s>⌫</s>', 'r')])
    row([(1.5, '<s>⇥</s>', 'l')] + one('QWERTYUIOP') + two([('é', 'è'), ('*', '+')]) + [(1, '<s>⏎</s>', 'r')])
    row([(1.75, '<s>⇪</s>', 'l')] + one('ASDFGHJKL') + two([('ç', 'ò'), ('°', 'à'), ('§', 'ù')]) + [(.7, '', 'r')])
    out[-1][3] += GAP + .25; out[-1][1] += (GAP + .25) / 2                          # invio: un pezzo solo su due file
    row([(1.25, '<s>⇧</s>', 'l')] + two([('&gt;', '&lt;')]) + one('ZXCVBNM') + two([(';', ','), (':', '.'), ('_', '-')]) + [(2.2, '<s>⇧</s>', 'r')])
    x = -KW / 2; m = lambda g, t, a: f"<p style='text-align:{a}'>{g}</p><i>{t}</i>"
    for w, lab, al in ((1, m('fn', '⊕', 'right'), 'm'), (1, m('⌃', 'control', 'right'), 'm'), (1, m('⌥', 'option', 'right'), 'm'), (1.27, m('⌘', 'command', 'right'), 'm'), (5, '', 'c'), (1.27, m('⌘', 'command', 'left'), 'm'), (1, m('⌥', 'option', 'left'), 'm')):
        kw = w * u + (4 * GAP if w == 5 else 0); out.append([x + kw / 2, top - h / 2, kw, h, lab, al]); x += kw + GAP
    aw = (KW / 2 - x - 2 * GAP) / 3; hh = h / 2 - .05
    for n, c in enumerate('◂▾▸'): out.append([x + aw / 2 + n * (aw + GAP), top - h + hh / 2, aw, hh, f'<i>{c}</i>', 'c'])
    out.append([x + aw * 1.5 + GAP, top - hh / 2, aw, hh, '<i>▴</i>', 'c'])
    return out

def chrome(html, w, h, name):
    """Texture disegnata in HTML e fotografata con Chrome."""
    import subprocess, tempfile
    t = tempfile.mkdtemp(); f = os.path.join(t, 'i.html'); open(f, 'w').write('<!DOCTYPE html><meta charset=utf-8>' + html); out = os.path.join(t, name + '.png')
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless=new', f'--user-data-dir={t}/p', '--default-background-color=00000000', '--allow-file-access-from-files', f'--window-size={w},{h}', f'--screenshot={out}', 'file://' + f], stderr=subprocess.DEVNULL, check=True)
    return out

def decal(name, img, w, h, color, loc, parent):
    """Immagine con trasparenza stesa su una superficie, luminosa: le lettere dei tasti."""
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(img); tr = n.new('ShaderNodeBsdfTransparent'); mx = n.new('ShaderNodeMixShader'); ou = n.new('ShaderNodeOutputMaterial')
    f = n.new('ShaderNodeEmission'); f.inputs['Color'].default_value = (*color, 1)
    l.new(t.outputs['Alpha'], mx.inputs[0]); l.new(tr.outputs[0], mx.inputs[1]); l.new(f.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], ou.inputs[0])
    return quad(name, w, h, m, loc, parent)

if MODE in ('mac', 'still'):
    setup(*((2400, 1620) if MODE == 'still' else (1600, 1080)), 144)
    BLACK = mat('Nero siderale', (.052, .051, .056), 1, .36, grain=.03)
    EDGE = mat('Smusso', (.42, .42, .45), 1, .24)
    LIP = mat('Incavo', (.86, .86, .88), 1, .34)
    PADM = mat('Trackpad', (.046, .045, .05), 1, .32)
    HOLE = mat('Fori', (.004, .004, .005), 0, .9)
    for m in (KEY, WELL, HOLE): m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .16
    base = empty('Base')
    slab('Scocca', W, D, R, [(.62, 0), (.36, .03), (.17, .11), (.05, .25), (0, .42), (0, BT - .06), (.02, BT - .02)], BLACK, parent=base, n=20)
    slab('Smusso', W, D, R, [(.02, BT - .02), (.05, BT)], EDGE, parent=base, n=20)
    slab('Piano', W - .1, D - .1, R - .05, [(0, BT - .01), (0, BT + .001)], BLACK, parent=base, n=20)
    for x in (-1, 1):
        for y in (-1, 1): slab('Piedino', 2, 2, 1, [(.12, -.24), (0, -.16), (0, .06)], RUBBER, (x * (W / 2 - 2.9), y * (D / 2 - 2.3), 0), base, 12)
    slab('Vano', KW + .34, KH + .34, .34, [(0, BT - .02), (0, BT + .004)], WELL, (0, KTOP - KH / 2, 0), base, 8)
    ks = keys(); PX = 100; tx = ''
    for x, y, w, h, lab, al in ks:
        slab('Tasto', w, h, .21 if h > 1 else .13, [(0, BT), (0, BT + .045), (.03, BT + .07)], KEY, (x, y, 0), base, 5)
        if al == 'touch': slab('Touch ID', 1.08, 1.08, .54, [(0, BT + .07), (0, BT + .074)], mat('Anello', (.02, .02, .024), .5, .28), (x, y, 0), base, 14)
        tx += f"<div class='{al}' style='left:{(x - w/2 + KW/2)*PX:.0f}px;top:{(KTOP - y - h/2)*PX:.0f}px;width:{w*PX:.0f}px;height:{h*PX:.0f}px'>{lab}</div>"
    css = """<style>body{margin:0;overflow:hidden;color:#fff;font-family:'Helvetica Neue',Arial,'Apple Symbols'}div{position:absolute;box-sizing:border-box;padding:14px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
      .l{align-items:flex-start;justify-content:flex-end}.r{align-items:flex-end;justify-content:flex-end}.m{align-items:stretch;justify-content:space-between}b{font:500 50px/1 'Helvetica Neue'}u{text-decoration:none;font-size:38px;line-height:1}s{text-decoration:none;font-size:42px;line-height:1}i{font:500 25px/1 'Helvetica Neue'}p{margin:0;font-size:32px;line-height:1}.m i{text-align:center}</style>"""
    decal('Lettere', chrome(css + tx, int(KW * PX), int(KH * PX), 'tasti'), KW, KH, (.78, .8, .84), (0, KTOP - KH / 2, BT + .078), base)
    vs, fs = [], []
    for sx in (-1, 1):
        for a in range(19):
            for b in range(66):
                cx, cy2 = sx * (15.72 + (a - 9) * .128), KTOP - .55 - b * .128; i0 = len(vs)
                vs += [(cx + .034 * math.cos(q * math.pi / 4), cy2 + .034 * math.sin(q * math.pi / 4), BT + .003) for q in range(8)]; fs.append(tuple(range(i0, i0 + 8)))
    me = bpy.data.meshes.new('Altoparlanti'); me.from_pydata(vs, [], fs); me.materials.append(HOLE); o = bpy.data.objects.new('Altoparlanti', me); sc.collection.objects.link(o); o.parent = base
    slab('Bordo trackpad', 16.06, 9.96, .5, [(0, BT - .02), (0, BT + .003)], HOLE, (0, -6.95, 0), base, 10)
    slab('Trackpad', 15.98, 9.88, .46, [(0, BT - .02), (0, BT + .006)], PADM, (0, -6.95, 0), base, 10)
    slab('Incavo', 5.1, .3, .1, [(.16, BT - .36), (.03, BT - .3), (0, BT + .003)], LIP, (0, -D / 2 + .115, 0), base, 6)
    slab('Cerniera', 27.8, .8, .3, bev(-.36, .3, .26, 5), mat('Cerniera', (.008, .008, .01), 0, .5), (0, D / 2 - .42, BT - .06), base, 8)
    # coperchio: modellato chiuso, ruota attorno alla cerniera; l'interno guarda verso il basso
    HY, HZ = D / 2 - .42, BT + .05
    hinge = empty('Perno', (0, HY, HZ)); lid = empty('Coperchio', (0, -HY, 0), parent=hinge)
    slab('Guscio', W, D, R, [(0, .06), (0, LT - .15), (.03, LT - .06), (.1, LT - .014), (.26, LT)], BLACK, parent=lid, n=20)
    slab('Filo coperchio', W, D, R, [(.05, .012), (.015, .025), (0, .06)], EDGE, parent=lid, n=20)
    # coperchio liscio, senza logo
    inner = empty('Interno', (0, 0, .012), (math.pi, 0, 0), lid)   # +Z locale = verso chi guarda, +Y = alto dello schermo
    slab('Vetro schermo', W - .1, D - .1, R - .05, [(0, -.02), (0, .006), (.02, .014)], GLASS, (0, 0, 0), inner, 20)
    img = chrome(f"""<body style='margin:0;overflow:hidden;background:#000'><div style="position:relative;width:3456px;height:2234px;background:#0b1c38;font:500 27px/74px 'Helvetica Neue';color:#fff">
      <span style='position:absolute;left:64px;word-spacing:26px'><b>Alpwise</b> File Modifica Vista Finestra Aiuto</span><span style='position:absolute;right:60px'>sab 12 dic&ensp;19:42</span>
      {'' if MODE == 'still' else f"<img src='file://{ROOT}/public/book/portale-oggi.webp' style='position:absolute;left:0;top:74px;width:3456px;height:2160px'>"}<i style='position:absolute;inset:74px 0 0;background:#06080B;z-index:-1'></i></div>""", 3456, 2234, 'schermo')
    SH_ = SHOT + BAR; top = D / 2 - .56
    quad('Schermo', IW, SH_, screen_mat(img), (0, top - SH_ / 2, .018), inner, .36)
    nt = quad('Notch', 3.9, BAR + .3, mat('Notch', (0, 0, 0), 0, 1), (0, top - BAR / 2 + .11, .021), inner, .2); nt.data.materials[0].node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0
    slab('Fotocamera', .17, .17, .085, [(0, .021), (0, .024)], mat('Lente', (.01, .015, .04), 0, .1), (0, top - .3, 0), inner, 8)
    scr = quad('Riquadro', IW, SHOT, screen_mat(None), (0, top - BAR - SHOT / 2, .017), inner)
    # luci: un pannello grande dietro in alto dà la sfumatura grigio-nero su coperchio e piano, due lame laterali i bordi, una frontale il profilo
    area((0, 78, 96), (0, 6, 0), (120, 26), 62000); area((-60, 6, 26), (0, 6, 9), (8, 60), 52000, (.88, .93, 1)); area((60, 6, 26), (0, 6, 9), (8, 60), 52000, (.88, .93, 1))
    area((0, -90, 15), (0, -12, .6), (54, 7), 34000); area((0, 34, 62), (0, 12, 24), (60, 6), 24000)
    cam = camera((0, 0, 0), Vector((0, 0, 1)).to_track_quat('Z', 'Y'), 36 * DIST / 44.6)
    ss = lambda v: (lambda a: a * a * a * (a * (a * 6 - 15) + 10))(max(0, min(1, v)))
    def pose(t):
        hinge.rotation_euler = (-math.radians(90) * ss(t / .9) - .003 * (1 - t), 0, 0)
        c = ss((t - .06) / .94); el = math.radians(66) * (1 - c)
        tgt = Vector((0, 0, .6)).lerp(Vector((0, HY, BT + .22)), c)
        cam.location = tgt + Vector((0, -math.cos(el), math.sin(el))) * DIST; cam.rotation_euler = (math.pi / 2 - el, 0, 0); cam.data.shift_y = 0; cam.data.lens = 100
        bpy.context.view_layer.update()
        # inquadratura: il portatile sempre intero e centrato, a qualunque apertura
        pts = [base.matrix_world @ Vector((x * W / 2, y * D / 2, z)) for x in (-1, 1) for y in (-1, 1) for z in (-.24, BT)] + [lid.matrix_world @ Vector((x * W / 2, -D / 2, z)) for x in (-1, 1) for z in (0, LT)]
        v = [world_to_camera_view(sc, cam, q) for q in pts]; ys = [q.y for q in v]; xs = [q.x for q in v]
        k = min(.95 / (max(xs) - min(xs)), .95 / (max(ys) - min(ys)), 1.32)
        cam.data.lens = 100 * k; cam.data.shift_y = ((max(ys) + min(ys)) / 2 - .5) * k * 1080 / 1600
        bpy.context.view_layer.update()
    if MODE == 'still': pose(1); render('mac-fermo'); sys.exit()
    pose(1); save('mac', {'rect': rect(scr, IW, SHOT), 'frames': FRAMES})
    pick = [int(v) for v in ARGS[ARGS.index('--frames') + 1].split(',')] if '--frames' in ARGS else range(FRAMES)
    for i in pick: pose(i / (FRAMES - 1)); render(f'mac-{i:02d}')
