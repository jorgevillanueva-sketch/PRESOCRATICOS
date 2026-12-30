#!/usr/bin/env python3
"""Graba las voces de las escenas animadas (escena.js de cada app) con Kokoro-82M (licencia Apache 2.0), en español.

Uso:  python3 herramientas/voces.py CARPETA_DEL_MODELO [todas | apps…] [--todo]
Necesita node, ffmpeg, kokoro-onnx y los archivos kokoro-v1.0.onnx y voices-v1.0.bin de
github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0). Kokoro solo trae dos voces naturales en español:
cada personaje usa una de ellas con su propio tono (VOZ), que se cambia sin alterar la velocidad.
Solo graba lo que falta o cambió: escena/huellas.json guarda la huella de cada frase.
"""
import hashlib, json, os, subprocess, sys, tempfile, wave
import numpy as np
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APPS = "arje clasicos ataraxia confessio summa rinascita cogito tabularasa luces sapereaude geist sospecha utilidad existencia lenguaje critica abyayala".split()
F, M = "ef_dora", "em_alex"
# personaje: voz, tono (1 = original; más alto, más agudo), velocidad
VOZ = dict(nati=(F, 1.09, 1.0), mateo=(M, 1.13, 1.0), elisabeth=(F, .98, .94), lou=(F, 1.0, .98), harriet=(F, .95, .95), beauvoir=(F, .93, .97),
  tales=(M, .92, .92), anaximandro=(M, 1.03, .97), socrates=(M, .9, .93), platon=(M, 1.07, .97), epicuro=(M, 1.0, .9), zenon=(M, .9, .92), agustin=(M, .96, .9), posidio=(M, 1.08, .97),
  tomas=(M, .87, .88), alberto=(M, .98, .94), leonardo=(M, .94, .93), maquiavelo=(M, 1.06, .97), descartes=(M, .97, .94), locke=(M, .93, .92), molyneux=(M, 1.05, .97), diderot=(M, 1.04, 1.0), rousseau=(M, .95, .94),
  kant=(M, .98, .93), lampe=(M, .89, .92), hegel=(M, .9, .92), nietzsche=(M, .92, .92), mill=(M, .97, .94), sartre=(M, .94, .96), wittgenstein=(M, 1.02, .95), turing=(M, 1.08, .98), benjamin=(M, .95, .93), adorno=(M, 1.04, .95), falsborda=(M, .95, .94), chano=(M, .88, .9))
# nombres extranjeros escritos como suenan, solo para la voz
DICE = {"Jean-Jacques": "Yan Yak", "Molyneux": "Móliniu", "Turing": "Tiúrin", "Imola": "Ímola", "Locke": "Lok", "Descartes": "Decárt", "Friedrich": "Frídrij", "John": "Yon", "«": "", "»": ""}
SR = 24000
def leer(app):
    d = RAIZ if app == "arje" else os.path.join(RAIZ, app)
    return d, json.loads(subprocess.check_output(["node", "-e", 'const fs=require("fs");console.log(JSON.stringify(eval(fs.readFileSync(process.argv[1],"utf8")+";ESCENA")))', os.path.join(d, "escena.js")]))
def main():
    modelo, arg = sys.argv[1], [a for a in sys.argv[2:] if not a.startswith("--")] or ["todas"]
    from kokoro_onnx import Kokoro
    K = Kokoro(os.path.join(modelo, "kokoro-v1.0.onnx"), os.path.join(modelo, "voices-v1.0.bin"))
    for app in (APPS if arg == ["todas"] else arg):
        d, E = leer(app); car = os.path.join(d, "escena"); os.makedirs(car, exist_ok=True); hp = os.path.join(car, "huellas.json")
        H = json.load(open(hp)) if os.path.exists(hp) and "--todo" not in sys.argv else {}; N = {}; hechas = 0
        for i, (q, txt) in enumerate(E["d"], 1):
            voz, tono, vel = VOZ[q]; n = f"{i:02d}.mp3"; dst = os.path.join(car, n); h = hashlib.sha1(f"{voz}{tono}{vel}{txt}".encode()).hexdigest()[:10]; N[n] = h
            if H.get(n) == h and os.path.exists(dst): continue
            dicho = txt
            for x, y in DICE.items(): dicho = dicho.replace(x, y)
            fon = K.tokenizer.phonemize(dicho, "es-419")
            a, sr = K.create(fon, voice=voz, speed=vel, lang="es-419", is_phonemes=True); a = np.asarray(a, np.float32)
            rms = float(np.sqrt(np.mean(a ** 2))) or 1; a = a * min(.12 / rms, .95 / (float(np.abs(a).max()) or 1)); z = np.nonzero(np.abs(a) > .012)[0]
            a = np.concatenate([a[max(0, z[0] - 480):z[-1] + 1400], np.zeros(int(SR * .2), np.float32)])
            with tempfile.NamedTemporaryFile(suffix=".wav") as w:
                with wave.open(w.name, "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((a * 32767).astype(np.int16).tobytes())
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w.name, "-af", f"asetrate={int(SR * tono)},aresample={SR},atempo={1 / tono:.4f}", "-ac", "1", "-b:a", "40k", dst], check=True)
            hechas += 1
        for f in os.listdir(car):
            if f.endswith(".mp3") and f not in N: os.remove(os.path.join(car, f))
        json.dump(N, open(hp, "w")); print(app, len(N), "frases,", hechas, "nuevas", flush=True)
if __name__ == "__main__": main()
