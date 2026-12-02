import os
os.environ["HF_HOME"] = r"D:\PPID Creative Studios\whisper-cache"
os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"

import re
import subprocess
import numpy as np
import imageio_ffmpeg
from faster_whisper import WhisperModel

audio_path = "public/NarasiMotionGrafisPastiOke.mp3"
ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
cmd = [ffmpeg_exe, "-nostdin", "-threads", "0", "-i", audio_path, "-f", "s16le", "-ac", "1", "-acodec", "pcm_s16le", "-ar", "16000", "-"]
out = subprocess.run(cmd, capture_output=True, check=True).stdout
audio_np = np.frombuffer(out, np.int16).flatten().astype(np.float32) / 32768.0

durasi_total = len(audio_np) / 16000.0
model = WhisperModel("base", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio_np, language="id", word_timestamps=True)

words = []
for s in segments:
    for w in s.words:
        words.append((w.word.strip().lower(), w.start, w.end))

# Scene 1: "Perhatian warga Depok... Tarif umum 6000... tarif khusus 4000"
t1 = 0.0

# Scene 2: "Tarif khusus ini berlaku untuk tiga kategori..."
t2 = next((max(8.0, st - 0.5) for w, st, en in words if "berlaku" in w and st > 8.0), durasi_total * 0.22)

# Scene 3: "Bagaimana cara mendapatkannya? Cukup buka link..."
t3 = next((max(t2 + 3.0, st - 0.4) for w, st, en in words if ("bagaimana" in w or "buka" in w) and st > t2 + 3.5), durasi_total * 0.34)

# Scene 4: "Untuk kategori difabel tanpa batas usia..."
t4 = next((max(t3 + 5.0, st - 0.5) for w, st, en in words if "difabel" in w and st > t3 + 6.0), durasi_total * 0.54)

# Scene 5: "Setelah dokumen siap, klik Registrasi..."
t5 = next((max(t4 + 5.0, st - 0.3) for w, st, en in words if ("setelah" in w or "registrasi" in w) and st > t4 + 6.0), durasi_total * 0.74)

# Scene 6: "Yuk, segera daftar dan nikmati..."
t6 = next((max(t5 + 3.0, st - 0.3) for w, st, en in words if ("yuk" in w or "segera" in w) and st > t5 + 5.0), durasi_total * 0.88)

fps = 30
f2 = int(round(t2 * fps))
f3 = max(f2 + 30, int(round(t3 * fps)))
f4 = max(f3 + 30, int(round(t4 * fps)))
f5 = max(f4 + 30, int(round(t5 * fps)))
f6 = max(f5 + 30, int(round(t6 * fps)))
f_end = max(f6 + 30, int(round((durasi_total + 0.5) * fps)))

print(f"Durasi VO Asli: {durasi_total:.2f} detik ({f_end} frames)")
print(f"S1: 0-{f2} | S2: {f2}-{f3} | S3: {f3}-{f4} | S4: {f4}-{f5} | S5: {f5}-{f6} | S6: {f6}-{f_end}")

with open("src/TransDepokShort.tsx", "r", encoding="utf-8") as f:
    kode = f.read()

kode = re.sub(r"<Sequence from=\{0\} durationInFrames=\{-?\d+\}>", f"<Sequence from={{0}} durationInFrames={{{f2}}}>", kode)
kode = re.sub(r"<Sequence from=\{-?\d+\} durationInFrames=\{-?\d+\}>\s*<Scene2PenerimaManfaat", f"<Sequence from={{{f2}}} durationInFrames={{{f3 - f2}}}>\n        <Scene2PenerimaManfaat", kode)
kode = re.sub(r"<Sequence from=\{-?\d+\} durationInFrames=\{-?\d+\}>\s*<Scene3LinkBarcodeDokumen", f"<Sequence from={{{f3}}} durationInFrames={{{f4 - f3}}}>\n        <Scene3LinkBarcodeDokumen", kode)
kode = re.sub(r"<Sequence from=\{-?\d+\} durationInFrames=\{-?\d+\}>\s*<Scene4SyaratKategori", f"<Sequence from={{{f4}}} durationInFrames={{{f5 - f4}}}>\n        <Scene4SyaratKategori", kode)
kode = re.sub(r"<Sequence from=\{-?\d+\} durationInFrames=\{-?\d+\}>\s*<Scene5CaraDaftarDanCS", f"<Sequence from={{{f5}}} durationInFrames={{{f6 - f5}}}>\n        <Scene5CaraDaftarDanCS", kode)
kode = re.sub(r"<Sequence from=\{-?\d+\} durationInFrames=\{-?\d+\}>\s*<Scene6Closing", f"<Sequence from={{{f6}}} durationInFrames={{{f_end - f6}}}>\n        <Scene6Closing", kode)

with open("src/TransDepokShort.tsx", "w", encoding="utf-8") as f:
    f.write(kode)

with open("src/Root.tsx", "r", encoding="utf-8") as f:
    root_kode = f.read()

root_kode = re.sub(r"durationInFrames=\{-?\d+\}", f"durationInFrames={{{f_end}}}", root_kode)
with open("src/Root.tsx", "w", encoding="utf-8") as f:
    f.write(root_kode)

print("SUKSES: Semua 6 scene & durasi video sudah dikunci pas ke NarasiMotionGrafisPastiOke.mp3!")

