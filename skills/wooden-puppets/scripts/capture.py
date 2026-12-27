"""Contact sheet and video of a scene.
   python3 capture.py ../assets sheet 0.5 2 4 ...                      -> sheet.jpg (single frames too with --stills)
   python3 capture.py ../assets video [--fps 24] [--size 1080x1920]    -> video.mp4 with sound
The folder holds index.html, scene.js, wood.js and stage.js. Each pose is drawn once; repeated frames reuse it."""
import sys, os, base64, subprocess, threading, http.server, socketserver, functools, glob, time, argparse
import numpy as np, cv2
from playwright.sync_api import sync_playwright
from sound import mix
a = argparse.ArgumentParser(); a.add_argument('folder'); a.add_argument('what', choices=['sheet', 'video']); a.add_argument('t', nargs='*', type=float); a.add_argument('--size'); a.add_argument('--fps', type=int, default=24); a.add_argument('--stills', action='store_true'); a.add_argument('--out', default='.'); a = a.parse_args()
size = a.size or ('540x960' if a.what == 'sheet' else '1080x1920'); os.makedirs(a.out, exist_ok=True); o = lambda n: os.path.join(a.out, n)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
sv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=os.path.abspath(a.folder))); threading.Thread(target=sv.serve_forever, daemon=True).start()
ex = next((x for x in ['/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', r'C:\Program Files\Google\Chrome\Application\chrome.exe', *glob.glob('/opt/pw-browsers/chromium*/chrome-linux*/chrome')] if os.path.exists(x)), None)
gl = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] if sys.platform.startswith('linux') else []
SHOT = "()=>{__stage.paint();return document.querySelector('canvas').toDataURL('image/jpeg',.94)}"
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=ex, args=gl + ['--no-proxy-server']); w, h = map(int, size.split('x')); g = b.new_page(viewport=dict(width=w, height=h)); err = []
    g.on('pageerror', lambda e: (err.append(1), print('ERROR', str(e)[:600])))
    g.goto(f'http://127.0.0.1:{sv.server_address[1]}/index.html?capture&size={size}'); g.wait_for_function('window.__ready', timeout=240000); g.evaluate('__stage.restart()'); dur = g.evaluate('__stage.dur')
    shot = lambda: cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate(SHOT).split(',')[1]), 'uint8'), 1)
    if a.what == 'sheet':
        I, now = [], 0
        for t in sorted(a.t or [dur * k / 10.5 for k in range(1, 11)]):
            g.evaluate('n=>{for(let i=0;i<n;i++)__stage.advance(1/120)}', round((t - now) * 120)); now = t; q = shot()
            if a.stills: cv2.imwrite(o(f'frame_{t:.2f}.jpg'), q, [1, 90])
            I.append(cv2.resize(q, (360, round(360 * h / w)), interpolation=cv2.INTER_AREA))
        n = min(5, len(I))
        while len(I) % n: I.append(I[0] * 0)
        cv2.imwrite(o('sheet.jpg'), np.vstack([np.hstack(I[i:i + n]) for i in range(0, len(I), n)]), [1, 88]); print(o('sheet.jpg'))
    else:
        silent = o('_silent.mp4'); ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', size, '-r', str(a.fps), '-i', '-', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE); q = shot(); t0 = time.time(); n = 1
        for i in range(round(dur * a.fps)):
            if i and g.evaluate('s=>__stage.advance(s)', 1 / a.fps): q = shot(); n += 1
            ff.stdin.write(q.tobytes())
        ff.stdin.close(); ff.wait(); print(n, 'poses in', round(time.time() - t0), 's'); mix(g.evaluate('__stage.sounds'), dur, o('_sound.wav'))
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', silent, '-i', o('_sound.wav'), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', o('video.mp4')], check=True); [os.remove(o(x)) for x in ('_silent.mp4', '_sound.wav')]; print(o('video.mp4'))
    b.close()
sys.exit(1 if err else 0)
