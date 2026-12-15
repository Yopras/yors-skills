# YORS Skills

**Skill AI buatan Yopras. Tiap skill punya contoh hasil nyata, bukan cuma janji.**

Struktur repo ini terinspirasi [reel-skills](https://github.com/satyaxbt/reel-skills) by satyaxbt (MIT): katalog berkeluarga, aturan inti, pemilih skill, template, dan contoh hasil di tiap skill. Isi skill-nya buatan sendiri.

## Pasang

```bash
git clone --depth 1 https://github.com/Yopras/yors-skills.git
cd yors-skills
node scripts/install.mjs --target ~/.claude/skills --only edit-media-jernih,video-edukasi-fb
```

Tanpa `--only`, semua skill terpasang. Target bisa folder skill agent apa pun.

## Katalog

### Video

| Skill | Buat apa | Contoh |
|---|---|---|
| [video-edukasi-fb](skills/video/video-edukasi-fb/) | Video edukasi vertikal Facebook Reels + Story, animasi flat, subtitle sinkron | [contoh.mp4](skills/video/video-edukasi-fb/contoh.mp4) |

### Media

| Skill | Buat apa | Contoh |
|---|---|---|
| [edit-media-jernih](skills/media/edit-media-jernih/) | Edit foto, video, grafis, dan suara jadi lebih jernih tanpa mengubah isi | [sebelum-sesudah](skills/media/edit-media-jernih/contoh-sebelum-sesudah.jpg) |

## Struktur

| Folder | Isi |
|---|---|
| [catalog/](catalog/) | Daftar semua skill per keluarga |
| [core/](core/) | Aturan inti yang berlaku di semua skill: QA, anti-bug, format hasil |
| [router/](router/) | Skill pemilih: bingung mau pakai skill apa, AI tawarkan yang cocok |
| [template/](template/) | Template kosong buat skill baru |
| [skills/](skills/) | Skill per keluarga: video, media, bisnis, crypto |
| [showcase/](showcase/) | Galeri contoh hasil |
| [scripts/](scripts/) | install.mjs buat pasang, validate.mjs buat cek repo |

## Bikin skill baru

1. Salin [template/](template/) ke `skills/<keluarga>/<nama-skill>/`
2. Nama folder harus sama persis dengan `name:` di SKILL.md
3. Tulis deskripsi yang jelas kapan skill ini dipakai
4. Tambahkan contoh hasil nyata di folder skill-nya
5. Jalankan `node scripts/validate.mjs` sebelum commit

Jangan simpan password atau API key di dalam skill.
