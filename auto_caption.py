import json
import sys
import os
import librosa
from faster_whisper import WhisperModel

def generate_captions(audio_path, output_json="public/captions.json"):
    if not os.path.exists(audio_path):
        print(f"Error: File {audio_path} tidak ditemukan!")
        return

    print("Memuat model Faster-Whisper (base, ringan untuk CPU)...")
    model = WhisperModel("base", device="cpu", compute_type="int8")

    print(f"Membaca dan mentranskripsi {audio_path}...")
    audio_array, _ = librosa.load(audio_path, sr=16000, mono=True)
    segments, info = model.transcribe(audio_array, language="id", word_timestamps=True)

    captions = []
    for segment in segments:
        if segment.words:
            for word in segment.words:
                captions.append({
                    "text": word.word.strip(),
                    "startMs": int(word.start * 1000),
                    "endMs": int(word.end * 1000)
                })

    os.makedirs(os.path.dirname(output_json), exist_ok=True)
    with open(output_json, "w", encoding="utf-8") as f:
        json.dump(captions, f, indent=2, ensure_ascii=False)

    total_sec = captions[-1]["endMs"] / 1000 if captions else 0
    print(f"Selesai! {len(captions)} kata tersimpan di {output_json}")
    print(f"Total durasi suara: {total_sec:.2f} detik ({int(total_sec * 30)} frames di 30fps)")

if __name__ == "__main__":
    target_audio = sys.argv[1] if len(sys.argv) > 1 else "public/NarasiMotionGrafisPastiOke.mp3"
    generate_captions(target_audio)