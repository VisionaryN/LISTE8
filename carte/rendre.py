"""Rendus de contrôle : python rendre.py scene.blend sortie.png vue [largeur] [échantillons] [poses.json posture]"""
import bpy, sys, math, os
from mathutils import Vector
VUES = {  # nom : (position, cible, focale mm équiv. 36)
    'air': ((60, -420, 190), (-30, -60, 0), 32), 'plage_se': ((22, -122, 4.2), (-60, 60, 34), 27), 'passerelle': ((30.2, -141.5, 3.5), (-60, 20, 24), 28),
    'esplanade': ((14, -8.5, 6.75), (70, 36, 6.6), 30), 'hubba': ((-55, -73, 6.4), (-63.5, -57.5, 6.5), 32), 'marches': ((-138, -186, 6.6), (-147, -203, 5.6), 28), 'rose_haut': ((-105, -245, 34), (-146, -188, 5), 30),
    'fontaine': ((57, 27, 6.8), (78, 45, 7.5), 28), 'gf_avenue': ((-250, -440, 9), (-205, -370, 13), 28), 'sud': ((-60, -238, 4), (40, 60, 32), 26), 'banc': ((40, 13, 7.6), (100, -10, 2), 30), 'avenue': ((-75, -40, 9), (30, 45, 12), 28), 'fente': ((46.2, 10.6, 7.2), (48.5, 14.5, 5.0), 26), 'est': ((-20, -42, 6.7), (30, 5, 7.0), 26), 'fairmont': ((-330, -560, 60), (-60, -120, 25), 40)}
bpy.ops.wm.open_mainfile(filepath=sys.argv[1]); s = bpy.context.scene; v = VUES[sys.argv[3]] if sys.argv[3] in VUES else eval(sys.argv[3]); W = int(sys.argv[4]) if len(sys.argv) > 4 else 960; N = int(sys.argv[5]) if len(sys.argv) > 5 else 24
if len(sys.argv) > 7: sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from poser import pose; pose(sys.argv[6], sys.argv[7])
c = bpy.data.cameras.new('c'); c.lens = v[2]; c.clip_end = 12000; o = bpy.data.objects.new('c', c); s.collection.objects.link(o); o.location = v[0]; o.rotation_euler = (Vector(v[1]) - Vector(v[0])).to_track_quat('-Z', 'Y').to_euler(); s.camera = o
# --- même direction artistique que le clip : plein jour, ciel bleu à nuages blancs (Poly Haven, CC0), contraste franc, optique de cinéma ---
CIEL = os.environ.get('CIEL', ''); el, az = math.radians(float(os.environ.get('HAUT', 46))), math.radians(float(os.environ.get('SOLEIL', 168)))
w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; nt = w.node_tree; bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
if CIEL:
    import json; J = json.load(open(CIEL + '.json')); el = math.radians(J['haut'])          # le vrai soleil de la photo du ciel
    e = nt.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(CIEL); mp = nt.nodes.new('ShaderNodeMapping'); tc = nt.nodes.new('ShaderNodeTexCoord'); mp.inputs['Rotation'].default_value[2] = math.radians(J['angle']) - math.atan2(math.cos(az), math.sin(az)); nt.links.new(tc.outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = float(os.environ.get('FOND', 1) ) * .38 / J['mediane'] * (1)
else: sk = nt.nodes.new('ShaderNodeTexSky'); t = [e.identifier for e in sk.bl_rna.properties['sky_type'].enum_items]; sk.sky_type = 'MULTIPLE_SCATTERING' if 'MULTIPLE_SCATTERING' in t else t[-1]; sk.sun_elevation = el; sk.sun_rotation = az; sk.sun_disc = False; nt.links.new(sk.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .10
l = bpy.data.lights.new('soleil', 'SUN'); l.energy = float(os.environ.get('FORCE', 4.4 if CIEL else 3.6)); l.angle = .0095; l.color = (1, .92, .80); lo = bpy.data.objects.new('soleil', l); s.collection.objects.link(lo); d = Vector((math.sin(az) * math.cos(el), math.cos(az) * math.cos(el), math.sin(el))); lo.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
if len(v) > 3: c.dof.use_dof = True; c.dof.aperture_fstop = v[3]; c.dof.focus_distance = v[4] if len(v) > 4 else (Vector(v[1]) - Vector(v[0])).length
s.render.engine = 'CYCLES'; cy = s.cycles; cy.device = 'CPU'
if os.environ.get('GPU'):
    p_ = bpy.context.preferences.addons['cycles'].preferences; p_.compute_device_type = os.environ['GPU']; p_.get_devices(); [setattr(q, 'use', True) for q in p_.devices]; cy.device = 'GPU'
cy.use_auto_tile = False; cy.samples = N; cy.use_denoising = True; cy.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; cy.denoising_prefilter = 'ACCURATE'; cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.transmission_bounces = 3; cy.transparent_max_bounces = 24; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .03
s.view_settings.view_transform = 'AgX'; s.view_settings.look = os.environ.get('LOOK', 'AgX - High Contrast'); s.view_settings.exposure = float(os.environ.get('EXPO', .25)); H_ = float(os.environ.get('FORMAT', 16 / 9))
s.render.resolution_x = W; s.render.resolution_y = round(W / H_ / 2) * 2; s.render.filepath = os.path.abspath(sys.argv[2]); (hasattr(s.render.image_settings, 'media_type') and setattr(s.render.image_settings, 'media_type', 'IMAGE')); s.render.image_settings.file_format = 'PNG'; bpy.ops.render.render(write_still=True)
