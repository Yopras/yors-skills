---
name: edit-media-jernih
description: "Edit foto, video, grafis, dan audio agar lebih jernih, tajam, bersih, dan enak didengar. Gunakan saat user minta foto/video/gambar diperjelas, dijernihkan, ditajamkan, di-upscale, noise dihilangkan, warna diperbaiki, atau suara dibersihkan dan dijernihkan."
---

# Edit Media Jernih

Hasil akhir: file hasil edit yang terlihat lebih jernih dan terdengar lebih bersih dari aslinya,
tanpa mengubah isi, wajah, teks, atau makna media aslinya.

## Aturan wajib

1. File asli tidak boleh ditimpa. Hasil edit selalu file baru.
2. Jangan mengubah identitas wajah, bentuk badan, teks, logo, atau isi penting gambar/video.
   Menjernihkan bukan mengganti orang atau mengarang detail baru.
3. Urutan proses selalu: bersihkan noise dulu, baru pertajam. Menajamkan sebelum
   membersihkan noise hanya membuat noise makin jelas.
4. Jangan over-processing: kulit tidak boleh seperti plastik, tepi objek tidak boleh
   berhalo putih, warna tidak boleh jenuh berlebihan, suara tidak boleh cempreng.
5. Kalau sumbernya memang rusak berat (blur parah, resolusi sangat kecil, suara tertutup
   noise), katakan jujur batas hasilnya sebelum mulai. Jangan janji hasil sempurna.
6. Teks di gambar/grafis harus tetap terbaca dan tidak berubah hurufnya. Kalau upscale
   membuat teks rusak, gambar ulang teksnya dengan font mirip, jangan biarkan huruf acak.
7. Kirim versi ringan yang gampang dibuka di HP dulu, versi penuh menyusul bila diminta.

## Langkah kerja

### 1. Periksa sumber dulu
- Foto/grafis: cek resolusi, format, tingkat blur, noise, dan pencahayaan.
- Video: cek resolusi, fps, codec, durasi, dan kondisi audionya (ffprobe).
- Tentukan masalah utamanya: blur, noise, gelap, warna pudar, goyang, atau suara kotor.
  Perbaiki masalah utama itu, jangan asal menerapkan semua filter.

### 2. Foto
1. Luruskan dan crop seperlunya, jangan potong bagian penting.
2. Perbaiki exposure dan white balance secukupnya.
3. Hilangkan noise (denoise) dengan kekuatan sedang.
4. Pertajam detail (sharpen) ringan setelah denoise.
5. Naikkan resolusi (upscale) maksimal 2x dari asli bila perlu, lebih dari itu detail palsu.
6. Koreksi warna terakhir: kontras dan saturasi naik sedikit saja, tetap natural.
7. Simpan sebagai JPG kualitas tinggi atau PNG untuk grafis/teks.

### 3. Grafis dan gambar berisi teks
1. Utamakan gambar ulang elemen teks dan garis agar tajam, bukan upscale membabi buta.
2. Naikkan kontras teks terhadap latar supaya terbaca di layar HP.
3. Bersihkan artefak kompresi di sekitar huruf dan logo.
4. Ekspor PNG untuk grafis, jangan JPG yang membuat teks bergerigi.

### 4. Video
1. Stabilkan gambar bila goyang, selama tidak membuat tepi video terpotong banyak.
2. Denoise ringan, lalu sharpen ringan. Jangan dua-duanya kuat.
3. Koreksi warna: exposure, kontras, saturasi secukupnya, kulit tetap natural.
4. Upscale maksimal 2x bila sumber kecil, jaga fps asli kecuali user minta lain.
5. Encode akhir: MP4 H.264, yuv420p, AAC, faststart, agar langsung bisa diputar di HP
   dan diunggah ke Facebook/WhatsApp. Verifikasi dengan ffprobe.
6. Buat versi ringan (mis. 540x960 untuk video vertikal) untuk dikirim duluan.

Contoh pola perintah ffmpeg (sesuaikan angka dengan kondisi sumber):

```
ffmpeg -i input.mp4 -vf "hqdn3d=2:1.5:3:2.25,unsharp=5:5:0.6:5:5:0.0,eq=contrast=1.05:saturation=1.08" -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart output.mp4
```

### 5. Audio dan suara
1. Hilangkan noise latar (kipas, dengung, desis) secukupnya, suara orang jangan sampai
   terdengar seperti robot atau di dalam kaleng.
2. Potong dengung rendah dengan high-pass sekitar 80 Hz untuk suara manusia.
3. Ratakan volume dengan compressor ringan, lalu normalisasi loudness sekitar -14 LUFS
   untuk media sosial, puncak maksimal -1 dB agar tidak pecah.
4. Jangan menaikkan treble berlebihan, suara jadi cempreng dan melelahkan.

Contoh pola perintah ffmpeg:

```
ffmpeg -i input.mp4 -af "highpass=f=80,afftdn=nf=-25,loudnorm=I=-14:TP=-1:LRA=11" -c:v copy -c:a aac output.mp4
```

## Daftar cek sebelum kirim

- [ ] Bandingkan sebelum dan sesudah berdampingan, hasil memang lebih jernih.
- [ ] Wajah tetap orang yang sama, kulit natural, tidak plastik.
- [ ] Tangan dan jari normal, tidak ada anatomi tambahan hasil upscale/AI.
- [ ] Semua teks terbaca, huruf tidak berubah, tidak ada teks acak.
- [ ] Tidak ada halo putih di tepi objek, warna tidak jenuh berlebihan.
- [ ] Suara bersih, volume rata, tidak pecah, tidak cempreng.
- [ ] File hasil bisa diputar/dibuka, ukuran dan format sesuai tujuan kirim.

## Contoh

Input user: "bos, video ini buram dan suaranya kresek, bikin lebih jernih dong"
Output yang benar: video hasil denoise dan sharpen ringan, warna sedikit lebih hidup,
suara dibersihkan dan volumenya diratakan, dikirim versi ringan dulu plus keterangan
singkat apa saja yang diperbaiki dan batas hasilnya.
