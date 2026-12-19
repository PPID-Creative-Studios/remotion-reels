#!/usr/bin/env python3
"""
Generator Otomatis SP CFD — PPID Creative Studios / Dishub Kota Depok (v2)
Menggunakan metode Template Injection (openpyxl) agar format, warna, border,
merge cell, lebar kolom, tinggi baris, dan margin print 100% utuh.

Pembaruan v2:
- Penamaan file output otomatis anti-nabrak (auto-increment _v2, _v3, dst.
  + fallback timestamp jika file masih terbuka/terkunci di Microsoft Excel).
- Sanitasi karakter ilegal pada nama file output.
- Perbaikan newline string literal.

Struktur folder yang diharapkan:
  dishub-admin-automation/
  ├── templates/
  │   ├── template_sp_cfd_mei2026.xlsx
  │   └── template_sp_cfd_desember2026.xlsx
  ├── inputs/      -> Tempat drop file Excel absensi bulanan (.xlsx)
  ├── outputs/     -> Hasil generate siap print (4 minggu + rekap)
  └── scripts/
      └── generate_sp_cfd.py
"""

import re
import sys
import random
from datetime import datetime
from pathlib import Path
from collections import defaultdict
import pandas as pd
import openpyxl
from openpyxl.styles import Font, Alignment, Border, Side, PatternFill

# ==============================================================================
# KONFIGURASI DEFAULT KOORDINATOR & PATH
# ==============================================================================
DEFAULT_KOORDINATOR = [
    "ANSORI M. SOLEH",
    "YOPIE YUSTIAWAN",
    "UJANG INDRA PERMANA",
]

EXCLUDED_STATUS_KEYWORDS = {"cuti", "sakit", "izin", "ijin", "alpha", "tidak hadir", "off", "libur"}


def detect_base_dir() -> Path:
    """Deteksi folder dishub-admin-automation secara otomatis."""
    script_dir = Path(__file__).resolve().parent
    if (script_dir.parent / "templates").exists():
        return script_dir.parent
    cwd = Path.cwd()
    if (cwd / "dishub-admin-automation" / "templates").exists():
        return cwd / "dishub-admin-automation"
    if (cwd / "templates").exists():
        return cwd
    return script_dir.parent


def sanitize_filename(text: str) -> str:
    """Membersihkan spasi dan karakter terlarang untuk nama file Windows."""
    cleaned = re.sub(r'[\\/:*?"<>|]+', "_", text.strip())
    cleaned = re.sub(r"\s+", "_", cleaned)
    cleaned = re.sub(r"_+", "_", cleaned).strip("_")
    return cleaned or "Bulan_Baru"


def save_workbook_safe(wb, outputs_dir: Path, base_stem: str) -> Path:
    """
    Menyimpan file Excel tanpa menimpa file yang sudah ada atau terkunci.
    Urutan nama: base_stem.xlsx -> base_stem_v2.xlsx -> base_stem_v3.xlsx -> ...
    Jika tetap terkena PermissionError, gunakan fallback timestamp.
    """
    candidate = outputs_dir / f"{base_stem}.xlsx"
    version = 2
    while candidate.exists():
        candidate = outputs_dir / f"{base_stem}_v{version}.xlsx"
        version += 1

    try:
        wb.save(candidate)
        return candidate
    except PermissionError:
        ts = datetime.now().strftime("%Y%m%d_%H%M%S")
        fallback = outputs_dir / f"{base_stem}_{ts}.xlsx"
        wb.save(fallback)
        return fallback


def load_personnel(input_path: Path) -> pd.DataFrame:
    """Membaca file Excel absensi / database pegawai dari folder inputs/."""
    xls = pd.ExcelFile(input_path)
    df = pd.read_excel(input_path, sheet_name=xls.sheet_names[0])
    df.columns = [str(c).strip() for c in df.columns]

    nama_col = next((c for c in df.columns if "nama" in c.lower()), None)
    if not nama_col:
        raise ValueError(f"Kolom 'Nama' tidak ditemukan di {input_path.name}. Kolom tersedia: {list(df.columns)}")

    zona_col = next((c for c in df.columns if any(k in c.lower() for k in ["zona", "regu", "unor", "penempatan", "lokasi"])), None)
    status_col = next((c for c in df.columns if any(k in c.lower() for k in ["status", "keterangan", "ket", "kehadiran"])), None)

    result = pd.DataFrame()
    result["Nama"] = df[nama_col].astype(str).str.strip()
    result["Zona"] = df[zona_col].astype(str).str.strip() if zona_col else "UMUM"
    result["Status"] = df[status_col].astype(str).str.strip() if status_col else "AKTIF"

    result = result[(result["Nama"] != "") & (result["Nama"].str.lower() != "nan")].copy()
    result = result.drop_duplicates(subset=["Nama"], keep="first").reset_index(drop=True)

    def is_available(status_val: str) -> bool:
        s = status_val.lower()
        return not any(k in s for k in EXCLUDED_STATUS_KEYWORDS)

    result["Tersedia"] = result["Status"].apply(is_available)
    available_df = result[result["Tersedia"]].reset_index(drop=True)

    print(f"[INFO] Total pegawai terbaca : {len(result)}")
    print(f"[INFO] Pegawai tersedia (aktif): {len(available_df)}")
    return available_df


def get_template_slots(ws) -> list[tuple[int, bool]]:
    """Membaca baris template yang memiliki slot nama pada kolom C (mulai baris 4)."""
    slots = []
    for r in range(4, ws.max_row + 1):
        val_a = ws.cell(row=r, column=1).value
        val_b = ws.cell(row=r, column=2).value

        if isinstance(val_b, str) and "KEPALA BIDANG" in val_b.upper():
            break
        val_c = ws.cell(row=r, column=3).value
        if isinstance(val_c, str) and "KEPALA BIDANG" in val_c.upper():
            break

        is_numbered = isinstance(val_a, (int, float))
        is_koor_block = (val_a is None) and (r <= 6) and (len(slots) < 3)

        if is_koor_block:
            slots.append((r, True))
        elif is_numbered:
            slots.append((r, False))

    return slots


def assign_four_weeks(df: pd.DataFrame, num_slots: int, mode: str, seed: int = 42) -> list[list[str]]:
    """Menghasilkan daftar penempatan untuk 4 minggu (Minggu 1-4) tanpa duplikasi dalam 1 minggu."""
    rng = random.Random(seed)
    names_all = df["Nama"].tolist()

    grouped = defaultdict(list)
    for _, row in df.iterrows():
        grouped[row["Zona"]].append(row["Nama"])

    ordered_by_zone = []
    for z in sorted(grouped.keys()):
        ordered_by_zone.extend(grouped[z])

    weeks = []

    if mode == "1":
        # OPSI 1: POLA LAMA (85% tetap, ~15% rolling kecil di slot akhir/gang)
        base_pool = ordered_by_zone[:]
        if len(base_pool) < num_slots:
            raise ValueError(f"Jumlah pegawai tersedia ({len(base_pool)}) kurang dari slot template ({num_slots}).")

        core_count = int(num_slots * 0.85)
        core_team = base_pool[:core_count]
        reserve_pool = base_pool[core_count:]

        for w in range(4):
            rotated_reserve = reserve_pool[:]
            shift = (w * max(1, num_slots - core_count)) % len(rotated_reserve)
            rotated_reserve = rotated_reserve[shift:] + rotated_reserve[:shift]
            needed_extra = num_slots - core_count
            weeks.append(core_team + rotated_reserve[:needed_extra])

    elif mode == "2":
        # OPSI 2: HYBRID (Kawasan tetap, anggota di dalam zona bergilir mingguan)
        for w in range(4):
            week_list = []
            zone_rotated = {}
            for z, members in grouped.items():
                shift = (w * max(1, len(members) // 4)) % len(members)
                zone_rotated[z] = members[shift:] + members[:shift]

            for z in sorted(zone_rotated.keys()):
                week_list.extend(zone_rotated[z])

            if len(week_list) < num_slots:
                raise ValueError(f"Jumlah pegawai tersedia ({len(week_list)}) kurang dari slot template ({num_slots}).")

            weeks.append(week_list[:num_slots])

    elif mode == "3":
        # OPSI 3: FULL ROUND-ROBIN (Rolling rata seluruh pegawai)
        pool = names_all[:]
        rng.shuffle(pool)
        if len(pool) < num_slots:
            raise ValueError(f"Jumlah pegawai tersedia ({len(pool)}) kurang dari slot template ({num_slots}).")

        cursor = 0
        total = len(pool)
        for _ in range(4):
            week_list = []
            seen = set()
            while len(week_list) < num_slots:
                candidate = pool[cursor % total]
                cursor += 1
                if candidate not in seen:
                    week_list.append(candidate)
                    seen.add(candidate)
            weeks.append(week_list)
    else:
        raise ValueError("Mode tidak valid. Pilih 1, 2, atau 3.")

    return weeks


def build_rekap_sheet(wb, all_names: list[str], weeks: list[list[str]], mode_label: str, bulan_label: str):
    """Menambahkan sheet Rekap Beban Kerja untuk transparansi jumlah tugas per pegawai."""
    ws = wb.create_sheet(title="Rekap Beban Kerja")
    ws.column_dimensions["A"].width = 6
    ws.column_dimensions["B"].width = 36
    for col_letter in ["C", "D", "E", "F"]:
        ws.column_dimensions[col_letter].width = 12
    ws.column_dimensions["G"].width = 14

    thin = Side(border_style="thin", color="000000")
    border_all = Border(left=thin, right=thin, top=thin, bottom=thin)
    fill_hdr = PatternFill(start_color="1F4E78", end_color="1F4E78", fill_type="solid")
    font_hdr = Font(name="Arial", size=10, bold=True, color="FFFFFF")
    font_reg = Font(name="Arial", size=10)
    align_c = Alignment(horizontal="center", vertical="center")
    align_l = Alignment(horizontal="left", vertical="center")

    ws.merge_cells("A1:G1")
    ws["A1"] = f"REKAP BEBAN KERJA SP CFD — {bulan_label.upper()} ({mode_label})"
    ws["A1"].font = Font(name="Arial", size=11, bold=True)
    ws["A1"].alignment = align_c
    ws.row_dimensions[1].height = 24

    headers = ["NO", "NAMA PETUGAS", "MINGGU 1", "MINGGU 2", "MINGGU 3", "MINGGU 4", "TOTAL"]
    for idx, h in enumerate(headers, start=1):
        c = ws.cell(row=2, column=idx, value=h)
        c.font = font_hdr
        c.fill = fill_hdr
        c.alignment = align_c
        c.border = border_all
    ws.row_dimensions[2].height = 22

    week_sets = [set(w) for w in weeks]
    sorted_names = sorted(set(all_names))

    for i, name in enumerate(sorted_names, start=1):
        r = i + 2
        counts = [1 if name in ws_set else 0 for ws_set in week_sets]
        total = sum(counts)

        vals = [i, name, *counts, total]
        for col_idx, val in enumerate(vals, start=1):
            c = ws.cell(row=r, column=col_idx, value=val)
            c.font = font_reg
            c.border = border_all
            c.alignment = align_l if col_idx == 2 else align_c
        ws.row_dimensions[r].height = 18

    ws.freeze_panes = "A3"


def main():
    base_dir = detect_base_dir()
    templates_dir = base_dir / "templates"
    inputs_dir = base_dir / "inputs"
    outputs_dir = base_dir / "outputs"
    outputs_dir.mkdir(parents=True, exist_ok=True)

    print("=" * 55)
    print("   GENERATOR OTOMATIS SP CFD — DISHUB KOTA DEPOK")
    print("=" * 55)

    # 1. Pilih Template
    print()
    print("1. Pilih Template:")
    print("   [1] Versi Mei 2026 (104 slot lengkap)")
    print("   [2] Versi Desember 2026 (82 slot ringkas)")
    tpl_choice = input("   Pilihan [1/2]: ").strip()
    if tpl_choice == "1":
        template_path = templates_dir / "template_sp_cfd_mei2026.xlsx"
        tpl_tag = "Mei2026"
    elif tpl_choice == "2":
        template_path = templates_dir / "template_sp_cfd_desember2026.xlsx"
        tpl_tag = "Des2026"
    else:
        print("[ERROR] Pilihan template tidak valid.")
        sys.exit(1)

    if not template_path.exists():
        print(f"[ERROR] File template tidak ditemukan: {template_path}")
        sys.exit(1)

    # 2. Pilih Mode Rotasi
    print()
    print("2. Pilih Mode Rotasi:")
    print("   [1] Pola Lama (Copy-paste regu tetap + rolling kecil)")
    print("   [2] Hybrid (Kawasan regu tetap, anggota bergilir mingguan)")
    print("   [3] Full Round-Robin (Rolling rata semua pegawai)")
    mode_choice = input("   Pilihan [1/2/3]: ").strip()
    mode_labels = {
        "1": "Pola_Lama",
        "2": "Hybrid",
        "3": "Round_Robin",
    }
    if mode_choice not in mode_labels:
        print("[ERROR] Pilihan mode tidak valid.")
        sys.exit(1)
    mode_label = mode_labels[mode_choice]

    # 3. Bulan & Tahun
    print()
    bulan_label = input("3. Masukkan Bulan & Tahun (misal: Januari 2027): ").strip()
    if not bulan_label:
        bulan_label = "Bulan_Baru"

    # 4. Pilih File Input Absensi
    excel_files = sorted(inputs_dir.glob("*.xlsx"))
    if not excel_files:
        print()
        print(f"[ERROR] Belum ada file .xlsx di folder: {inputs_dir}")
        print("Silakan taruh file absensi bulanan (.xlsx) di folder inputs/ lalu jalankan ulang.")
        sys.exit(1)

    print()
    print("4. Pilih File Absensi di folder inputs/:")
    for idx, f in enumerate(excel_files, start=1):
        print(f"   [{idx}] {f.name}")
    file_idx_str = input(f"   Pilihan [1-{len(excel_files)}]: ").strip()
    try:
        input_path = excel_files[int(file_idx_str) - 1]
    except (ValueError, IndexError):
        print("[ERROR] Pilihan file tidak valid.")
        sys.exit(1)

    # 5. Nama file output kustom (opsional)
    safe_bulan = sanitize_filename(bulan_label)
    default_stem = f"SP_CFD_{safe_bulan}_{tpl_tag}_{mode_label}"
    print()
    custom_name = input(f"5. Nama file output (Enter = otomatis '{default_stem}'): ").strip()
    base_stem = sanitize_filename(custom_name[:-5] if custom_name.lower().endswith(".xlsx") else custom_name) if custom_name else default_stem

    # Eksekusi Load Data & Template Injection
    df = load_personnel(input_path)
    wb = openpyxl.load_workbook(template_path)
    template_ws = wb.active

    slots = get_template_slots(template_ws)
    koor_rows = [r for r, is_k in slots if is_k]
    numbered_rows = [r for r, is_k in slots if not is_k]

    print(f"[INFO] Slot template terdeteksi: {len(koor_rows)} Koordinator + {len(numbered_rows)} Petugas")

    weeks = assign_four_weeks(df, len(numbered_rows), mode_choice)

    for w_idx in range(4):
        ws = wb.copy_worksheet(template_ws)
        ws.title = f"Minggu {w_idx + 1}"
        ws.cell(row=3, column=3, value=f"MINGGU {w_idx + 1} - {bulan_label.upper()}")

        for k_i, r in enumerate(koor_rows):
            if k_i < len(DEFAULT_KOORDINATOR):
                ws.cell(row=r, column=3, value=DEFAULT_KOORDINATOR[k_i])

        week_names = weeks[w_idx]
        for n_i, r in enumerate(numbered_rows):
            ws.cell(row=r, column=3, value=week_names[n_i])

        ws.page_setup.paperSize = template_ws.page_setup.paperSize
        ws.page_setup.orientation = template_ws.page_setup.orientation
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.page_setup.fitToWidth = 1
        ws.page_setup.fitToHeight = 0
        ws.print_area = template_ws.print_area
        ws.print_title_rows = template_ws.print_title_rows

    wb.remove(template_ws)

    build_rekap_sheet(wb, df["Nama"].tolist(), weeks, mode_label.replace("_", " "), bulan_label)

    output_path = save_workbook_safe(wb, outputs_dir, base_stem)

    print()
    print("=" * 55)
    print("[SUKSES] File berhasil dibuat!")
    print(f"Lokasi : {output_path}")
    print("Tinggal buka di Microsoft Excel lalu Ctrl + P.")
    print("=" * 55)


if __name__ == "__main__":
    main()
