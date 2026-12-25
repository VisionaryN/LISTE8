"""Lance un script du dossier depuis Blender : blender -b --python-use-system-env --python lance.py -- construire.py scene.blend"""
import sys, os, runpy
ici = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[sys.argv.index('--') + 1:]; sys.path.insert(0, ici); sys.argv = [os.path.join(ici, a[0])] + a[1:]; runpy.run_path(sys.argv[0], run_name='__main__')
