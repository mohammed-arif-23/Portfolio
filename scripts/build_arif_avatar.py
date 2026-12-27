"""Build the avatar with Blender, then use gltfpack -c -kn to compress the exported GLB."""
from math import atan2, cos, exp, pi, sin, sqrt
from pathlib import Path
from random import Random

import bpy
from mathutils import Vector

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

random = Random(431)
TAU = pi * 2
ROOT = Path(__file__).resolve().parent.parent


def point(x, y, depth):
    return Vector((x, -depth, y))


def color(hex_code):
    rgb = [int(hex_code[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c < .04045 else ((c + .055) / 1.055) ** 2.4 for c in rgb)


def material(name, hex_code, roughness=.65, metallic=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    value = (*color(hex_code), 1)
    mat.diffuse_color = value
    pbr = mat.node_tree.nodes.get("Principled BSDF")
    pbr.inputs["Base Color"].default_value = value
    pbr.inputs["Roughness"].default_value = roughness
    pbr.inputs["Metallic"].default_value = metallic
    return mat


skin = material("Burnished warm skin", "B87958", .69)
ear_in = material("Ear folds", "9B5B4F")
lip_top = material("Muted top lip", "955B52", .69)
lip_bottom = material("Clay rose lower lip", "A5645A", .67)
dark_lip = material("Lip seam", "623A40")
nostril = material("Nostril shadow", "754138")
eye_white = material("Warm sclera", "E5CEC4", .34)
iris_rim = material("Iris rim", "3E241E", .4)
iris = material("Dark brown iris", "613A29", .3)
pupil = material("Pupil", "1C1114", .26)
highlight = material("Eye highlight", "FAF1E5", .26)
lid_color = material("Warm upper lid", "815044")
hair_colors = [material("Hair clay " + str(i+1), value, .72)
               for i, value in enumerate(("1E1822", "241D2A", "29232D", "2E2632"))]
hair_lines = material("Hair ridges", "342B38", .7)
stubble = [material("Beard fibers " + str(i+1), value) for i, value in enumerate(("6B3F37", "5F3932", "44282B"))]
jacket = material("Ink suit wool", "242135", .85)
lapel = material("Ink satin lapels", "322D48", .58)
shirt = material("Ivory cotton", "E7E4DB", .76)
tie = material("Mulberry silk", "5D436F", .42)
pocket = material("Citrine stitching", "C8CE71", .62)


def empty(name, at=(0, 0, 0), parent=None):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = point(*at)
    return obj


character = empty("Arif Bust")
head_anchor = (0, 2.28, 0)
head = empty("Head Pivot", head_anchor, character)


def mesh(name, vertices, faces, mat, parent=character, pivot=(0, 0, 0)):
    pivot_vec = point(*pivot)
    data = bpy.data.meshes.new(name)
    data.from_pydata([point(*v) - pivot_vec for v in vertices], [], faces)
    data.validate()
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.data.materials.append(mat)
    for poly in obj.data.polygons:
        poly.use_smooth = True
    return obj


def ellipsoid(name, center, radii, mat, parent=character, pivot=(0, 0, 0), angle=0):
    x, y, z = center
    px, py, pz = pivot
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, location=point(x-px, y-py, z-pz))
    obj = bpy.context.object
    obj.name = name
    obj.parent = parent
    obj.scale = point(radii[0], radii[1], -radii[2])
    obj.rotation_euler[1] = angle
    obj.data.materials.append(mat)
    for poly in obj.data.polygons:
        poly.use_smooth = True
    return obj


def ring_shell(name, fn, levels, slices, mat, parent=character, pivot=(0, 0, 0)):
    vertices = [fn(j/(levels-1), i/slices*TAU) for j in range(levels) for i in range(slices)]
    faces = [(j*slices+i, j*slices+(i+1)%slices, (j+1)*slices+(i+1)%slices, (j+1)*slices+i)
             for j in range(levels-1) for i in range(slices)]
    faces.extend((tuple(reversed(range(slices))), tuple(range((levels-1)*slices, levels*slices))))
    return mesh(name, vertices, faces, mat, parent, pivot)


def lerp_profile(profile, y):
    for (y0, *p0), (y1, *p1) in zip(profile, profile[1:]):
        if y <= y1:
            t = max(0, min(1, (y-y0)/(y1-y0)))
            # Preserve the cheek and jaw silhouette without flattening the station transitions.
            return [a+(b-a)*t for a, b in zip(p0, p1)]
    return profile[-1][1:]


face_profile = [
    (2.38,.035,.08,.035), (2.42,.20,.28,.064), (2.50,.34,.40,.057),
    (2.63,.47,.48,.038), (2.79,.58,.53,.026), (2.97,.66,.556,.011),
    (3.15,.71,.587,-.006), (3.31,.731,.587,-.012), (3.47,.738,.598,-.022),
    (3.64,.737,.621,-.041), (3.78,.709,.607,-.046), (3.91,.61,.57,-.049),
    (4.04,.40,.39,-.041), (4.13,.015,.03,-.02),
]


def gaussian(v, mean, spread):
    return exp(-((v-mean)/spread)**2)


def face_surface(y, a):
    width, depth, shift = lerp_profile(face_profile, y)
    ca = cos(a)
    x = width*sin(a)
    front = shift + depth*(ca**.76 if ca >= 0 else ca)
    if ca > 0:
        front += .080*gaussian(y,3.04,.24)*gaussian(x,0,.145)
        front += .197*gaussian(y,3.02,.108)*gaussian(x,0,.123)
        front += .092*gaussian(y,3.14,.275)*gaussian(x,0,.078)
        front += .055*gaussian(y,2.991,.065)*gaussian(abs(x),.112,.061)
        front += .042*gaussian(y,3.486,.064)*gaussian(abs(x),.296,.23)
        front -= .046*gaussian(y,3.337,.091)*gaussian(abs(x),.304,.19)
        front += .038*gaussian(y,3.115,.115)*gaussian(abs(x),.466,.20)
        front += .042*gaussian(y,2.825,.123)*gaussian(x,0,.35)
        front += .035*gaussian(y,2.57,.12)*gaussian(x,0,.24)
    return x,y,front


def face_front(x,y):
    width, _, _ = lerp_profile(face_profile, y)
    s = max(-.999,min(.999,x/width))
    return face_surface(y, atan2(s,sqrt(1-s*s)))[2]


ring_shell("Sculpted head", lambda t,a: face_surface(2.38+1.75*t, a), 95, 90, skin, head, head_anchor)

for side in (-1,1):
    ellipsoid("Ear", (side*.705,3.094,-.002), (.132,.24,.133), skin, head, head_anchor, side*-.22)
    ellipsoid("Ear inset", (side*.753,3.095,.106), (.066,.143,.025), ear_in, head, head_anchor, side*-.23)
    ellipsoid("Ear cartilage", (side*.715,3.046,.118), (.045,.075,.026), skin, head, head_anchor, side*-.23)


def sweep_data(path, widths, depths=None, segments=10):
    # Parallel transport keeps the sculpted strands from twisting along their length.
    points = [Vector(v) for v in path]
    verts = []
    old_axis = Vector((0,0,1))
    for i,p in enumerate(points):
        tangent = (points[min(len(points)-1,i+1)]-points[max(0,i-1)]).normalized()
        axis = old_axis - tangent * old_axis.dot(tangent)
        if axis.length < .025:
            axis = Vector((0,1,0)) - tangent*tangent.y
        axis.normalize()
        other = tangent.cross(axis).normalized()
        old_axis = axis
        for j in range(segments):
            a = TAU*j/segments
            q = p + axis*cos(a)*(depths[i] if depths else widths[i]) + other*sin(a)*widths[i]
            verts.append(tuple(q))
    faces = [(i*segments+j, (i+1)*segments+j, (i+1)*segments+(j+1)%segments, i*segments+(j+1)%segments)
             for i in range(len(points)-1) for j in range(segments)]
    faces.extend((tuple(range(segments)),tuple(reversed(range((len(points)-1)*segments,len(points)*segments)))))
    return verts, faces


def strand(name,path,widths,mat,parent=head,pivot=head_anchor,depths=None,segments=10):
    vertices, faces = sweep_data(path,widths,depths,segments)
    result = mesh(name,vertices,faces,mat,parent,pivot)
    result.data.update()
    return result


def eye_mesh(side):
    x0, y0 = side*.295, 3.325
    name = "Left" if side < 0 else "Right"
    socket_at = (x0, y0, 0)
    socket = empty("Eye Socket "+name, (x0, y0-head_anchor[1], 0), head)
    path_top, path_bottom = [], []
    vertices, faces = [], []
    for i in range(31):
        u = i/30*2-1
        x = x0 + u*.201
        y_mid = y0 + side*u*.018
        shape = max(0,1-u*u)**.72
        z_edge = face_front(x,y_mid) + .020
        path_top.append((x,y_mid+.084*shape,z_edge+.017*shape))
        path_bottom.append((x,y_mid-.063*shape,z_edge+.011*shape))
        for j in range(9):
            v=j/8
            y=y_mid + (v*.147-.063)*shape
            d=z_edge + .14*shape*(max(0,sin(pi*v))**.67)
            vertices.append((x,y,d))
    for i in range(30):
        for j in range(8):
            k=i*9+j
            faces.append((k,k+9,k+10,k+1))
    mesh("Almond eye",vertices,faces,eye_white,socket,socket_at)
    strand("Upper lash line",path_top,[.004+.013*sin(pi*i/30)**.79 for i in range(31)],lid_color,socket,socket_at)
    strand("Lower lid",path_bottom,[.004+.012*sin(pi*i/30)**.82 for i in range(31)],skin,socket,socket_at)
    eye_at=(x0,y0+.004,face_front(x0,y0)+.168)
    eye = empty("Gaze "+name, (0,eye_at[1]-y0,eye_at[2]), socket)
    ellipsoid("Dark iris edge",eye_at,(.087,.082,.021),iris_rim,eye,eye_at)
    ellipsoid("Brown iris", (x0,y0+.004,eye_at[2]+.014),(.070,.071,.017),iris,eye,eye_at)
    ellipsoid("Pupil",(x0,y0+.004,eye_at[2]+.027),(.038,.045,.013),pupil,eye,eye_at)
    ellipsoid("Eye gloss",(x0-.026,y0+.032,eye_at[2]+.033),(.016,.014,.007),highlight,eye,eye_at)
    ellipsoid("Soft eye gloss",(x0+.026,y0-.022,eye_at[2]+.029),(.007,.006,.004),highlight,eye,eye_at)
    brow_path = []
    for j in range(25):
        t=j/24
        x=side*(.099+.418*t)
        y=3.48+.052*sin(pi*t)-.023*t
        brow_path.append((x,y,face_front(x,y)+.017))
    strand("Sculpted brow",brow_path,[.005+.035*sin(pi*j/24)**.68*(1-.35*j/24) for j in range(25)],hair_colors[1],depths=[.006+.015*sin(pi*j/24) for j in range(25)])


for side in (-1,1):
    eye_mesh(side)
    x = .091*side
    y = 2.976
    ellipsoid("Nostril",(x,y,face_front(x,y)+.006),(.033,.018,.009),nostril,head,head_anchor,side*.24)

def mouth_coords(u):
    x = .27*u
    base = 2.786 + .045*(abs(u)**1.6)
    shape = max(0,1-u*u)**.7
    cupid = .044-.016*gaussian(u,0,.18)+.013*gaussian(abs(u),.29,.14)
    return x, base, shape, cupid


for top, mat in ((True,lip_top),(False,lip_bottom)):
    vertices, faces = [], []
    for i in range(33):
        u=i/32*2-1
        x,y,shape,cupid = mouth_coords(u)
        for j in range(5):
            t=j/4
            ly=y+shape*t*(cupid if top else -.058)
            d=face_front(x,ly)+shape*(.012+.029*sin(pi*t))+.005
            vertices.append((x,ly,d))
    for i in range(32):
        for j in range(4):
            k=i*5+j
            faces.append((k,k+5,k+6,k+1) if top else (k+1,k+6,k+5,k))
    mesh("Upper lip" if top else "Lower lip",vertices,faces,mat,head,head_anchor)

seam = []
for i in range(33):
    x,y,shape,_=mouth_coords(i/32*2-1)
    seam.append((x,y,face_front(x,y)+.018*shape+.009))
strand("Lip seam",seam,[.002+.006*sin(pi*i/32) for i in range(33)],dark_lip)


# Tapered facial hair strokes follow the actual sculpt rather than floating on a decal.
for region in ("jaw", "mustache"):
    verts = [[],[],[]]
    faces = [[],[],[]]
    for i in range(780 if region=="jaw" else 250):
        a=random.uniform(-1.19,1.19)
        if region=="jaw":
            upper = 2.58 + .73*min(1,(abs(a)/1.15)**2.8)
            y=random.uniform(2.405, upper)
            if y>2.65 and abs(a)<.48 and random.random()<.6:
                continue
        else:
            x=random.uniform(-.28,.28)
            if abs(x)<.042 and random.random()<.78:
                continue
            y=random.uniform(2.846 + .125*abs(x), 2.952-.12*abs(x))
            width=lerp_profile(face_profile,y)[0]
            a=atan2(x/width,sqrt(1-(x/width)**2))
        x,y,d=face_surface(y,a)
        d+=.008 + .008*random.random()
        length=random.uniform(.011,.034) if region=="jaw" else random.uniform(.009,.021)
        w=random.uniform(.0016,.0046)
        bucket=random.randrange(3)
        k=len(verts[bucket])
        verts[bucket].extend(((x-w,y,d),(x+w,y,d),(x+x*.025,y-length,d+.004)))
        faces[bucket].append((k,k+2,k+1))
    for i in range(3):
        mesh(region+" fine strokes "+str(i),verts[i],faces[i],stubble[i],head,head_anchor)


def hair_cap(t,a):
    facing = cos(a)
    lower = 3.645 - max(0,-facing)*.55 - sin(a)**2*.36
    angle=t*pi/2
    radio = cos(angle)
    return (.772*radio*sin(a), lower+(4.229-lower)*sin(angle), -.067+.681*radio*cos(a))


ring_shell("Hair mass",hair_cap,26,65,hair_colors[0],head,head_anchor)


def catmull(points, divisions=8):
    keys = [Vector(p) for p in points]
    result=[]
    for j in range(len(keys)-1):
        a,b,c,d=keys[max(0,j-1)],keys[j],keys[j+1],keys[min(len(keys)-1,j+2)]
        for i in range(divisions):
            t=i/divisions
            result.append(tuple(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)))
    return result+[tuple(keys[-1])]


# The silhouette is swept to one side, with visible broad locks and fine edge ridges.
locks = [
    [(-.16,4.05,-.56),(-.53,4.22,-.19),(-.76,4.12,.16),(-.71,4.02,.49),(-.52,3.75,.62)],
    [(-.06,4.05,-.44),(-.46,4.29,.02),(-.61,4.18,.44),(-.68,3.99,.68),(-.43,3.68,.69)],
    [(.02,4.075,-.44),(-.29,4.38,.054),(-.53,4.26,.44),(-.49,3.99,.76),(-.27,3.72,.75)],
    [(.11,4.08,-.42),(-.12,4.39,.03),(-.34,4.35,.42),(-.39,4.09,.84),(-.16,3.69,.81)],
    [(.18,4.08,-.37),(.13,4.41,.08),(-.13,4.36,.49),(-.22,4.12,.85),(.045,3.68,.82)],
    [(.22,4.07,-.34),(.25,4.46,.09),(.122,4.36,.49),(.019,4.12,.90),(.232,3.76,.815)],
    [(.32,4.05,-.29),(.45,4.386,.15),(.36,4.31,.53),(.194,4.11,.88),(.419,3.77,.772)],
    [(.43,3.99,-.29),(.56,4.31,.09),(.61,4.18,.47),(.45,4.03,.75),(.631,3.79,.63)],
    [(.53,3.89,-.33),(.665,4.11,-.02),(.739,4.04,.34),(.698,3.83,.57),(.653,3.63,.53)],
    [(.61,3.78,-.36),(.735,3.90,-.10),(.789,3.82,.18),(.758,3.61,.34),(.683,3.41,.37)],
    [(-.48,3.89,-.39),(-.716,4.05,-.13),(-.807,3.98,.19),(-.745,3.695,.42),(-.666,3.45,.43)],
    [(-.43,3.91,-.49),(-.629,4.035,-.47),(-.714,3.91,-.35),(-.746,3.65,-.20),(-.701,3.42,-.13)],
    [(.4,3.98,-.51),(.583,4.06,-.49),(.711,3.88,-.344),(.766,3.63,-.22),(.703,3.43,-.13)],
    [(-.29,4.087,-.43),(-.23,4.085,-.648),(-.185,3.925,-.706),(-.21,3.65,-.707),(-.27,3.39,-.612)],
    [(.19,4.09,-.42),(.177,4.071,-.665),(.24,3.91,-.737),(.27,3.64,-.714),(.26,3.38,-.61)],
]
for i, anchors in enumerate(locks):
    path=catmull(anchors)
    size=len(path)
    sweep_width=.133 + .017*sin(i*2.2)
    widths=[.018+sweep_width*sin(pi*(j/(size-1)))**.67 for j in range(size)]
    depths=[r*.72 for r in widths]
    strand("Wavy lock "+str(i+1),path,widths,hair_colors[1+(i*5)%3],depths=depths,segments=11)
    if i<11:
        for k in (-1,1):
            finer=[]
            for j,(x,y,d) in enumerate(path):
                dist=sin(pi*j/(size-1))
                finer.append((x+k*.044*dist, y+.075*dist, d+.073*dist))
            strand("Lock ridgeline",finer,[.002+.008*sin(pi*j/(size-1))**.9 for j in range(size)],hair_lines,segments=6)

def body_shell(profile, mat, name, samples=31):
    start,end = profile[0][0],profile[-1][0]
    def sample(t,a):
        y=start + t*(end-start)
        w,d,z=lerp_profile(profile,y)
        return w*sin(a),y,z+d*cos(a)
    return ring_shell(name,sample,samples,48,mat)


body_shell([(1.24,.20,.15,-.015),(1.28,.98,.41,-.02),(1.4,1.20,.52,-.015),(1.75,1.28,.49,-.035),
            (1.86,1.23,.43,-.045),(2.0,1.01,.39,-.071),(2.13,.79,.39,-.076),(2.24,.534,.35,-.08),
            (2.28,.40,.31,-.083)],jacket,"Suit shoulders")
body_shell([(2.0,.25,.21,.104),(2.22,.34,.278,.099),(2.39,.33,.302,.032),(2.58,.37,.29,-.03)],skin,"Neck")
body_shell([(1.3,.235,.135,.40),(1.61,.306,.122,.408),(1.96,.46,.119,.39),(2.19,.465,.088,.32),
            (2.29,.33,.042,.208)],shirt,"Shirt front")


def fashion_panel(name, contour, mat, thickness=.022):
    shape = mesh(name,contour,[tuple(range(len(contour)))],mat)
    modifier=shape.modifiers.new("Tailored thickness","SOLIDIFY")
    modifier.thickness=thickness
    bevel=shape.modifiers.new("Soft seams","BEVEL")
    bevel.width=.016
    bevel.segments=3
    return shape


for side in (-1,1):
    fashion_panel("Satin lapel",[(side*x,y,z) for x,y,z in (
      (.36,2.27,.201),(.70,2.122,.314),(.644,1.941,.446),(.767,1.941,.446),
      (.328,1.31,.440),(.177,1.31,.513),(.385,1.901,.511))],lapel)
    fashion_panel("Point collar",[(side*x,y,z) for x,y,z in (
      (.36,2.276,.252),(.44,2.17,.371),(.246,1.966,.505),(.077,2.091,.497),(.161,2.225,.377))],shirt)
fashion_panel("Tie knot",[(-.09,2.10,.533),(.09,2.10,.533),(.134,2.022,.558),(.071,1.933,.557),(-.066,1.933,.557),(-.135,2.022,.558)],tie,.037)
fashion_panel("Silk tie",[(-.065,1.963,.546),(.064,1.963,.546),(.126,1.371,.563),(0,1.319,.569),(-.119,1.371,.563)],tie,.026)
fashion_panel("Pocket stitch",[(-.955,1.64,.383),(-.725,1.66,.454),(-.725,1.694,.454),(-.955,1.673,.383)],pocket,.016)

out = ROOT / "public/models/arif-avatar.glb"
out.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(out), export_format="GLB", export_apply=True, export_yup=True)
