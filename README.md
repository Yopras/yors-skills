# YORS Skills

Kumpulan skill AI saya untuk Muse, Muse, dan AI agent lain yang mendukung format `SKILL.md`.

## Struktur

```
skills/
  nama-skill/
    SKILL.md          <- wajib, ini yang dibaca AI
    scripts/          <- opsional, script pendukung
    references/       <- opsional, dokumen tambahan
    assets/           <- opsional, gambar/template
```

## Cara pasang

Muse (custom skill):
Salin folder skill ke `~/workspace/custom-skills/nama-skill/`

Muse:
Salin folder skill ke `~/.claude/skills/nama-skill/` (semua project)
atau `.claude/skills/nama-skill/` di dalam project (khusus project itu)

AI lain yang belum mendukung SKILL.md:
Arahkan AI membaca file `skills/nama-skill/SKILL.md` sebelum mengerjakan tugas terkait,
atau salin isinya ke `AGENTS.md` / system prompt.

## Daftar skill

- `contoh-skill` - template kosong, salin dan ubah sesuai kebutuhan
- `video-edukasi-fb` - contoh nyata: aturan video edukasi Facebook Reels dan Story
- `edit-media-jernih` - edit foto, video, grafis, dan audio agar lebih jernih
