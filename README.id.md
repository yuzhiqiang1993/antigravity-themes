<div align="center">

<a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner-light.svg">
    <img src="docs/media/hero-banner-dark.svg" width="100%" alt="Antigravity Themes — Repositori tema sumber terbuka untuk Antigravity App">
  </picture>
</a>

# Antigravity Themes

Repositori tema komunitas sumber terbuka untuk Antigravity App. Satu paket deklaratif `.agtheme` memasang palet antarmuka terang dan gelap, 18 warna sorotan sintaks, latar SVG responsif, dan maskot Composer interaktif tanpa JavaScript.

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [English](README.md) · [日本語](README.ja.md) · [한국어](README.ko.md)<br>
[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · **Bahasa Indonesia** · [Tiếng Việt](README.vi.md) · [Русский](README.ru.md)

[**Coba Dev Evolution langsung**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [**Cloud Run**](https://agy-theme-hub.cloud.run/) · [Pasang dalam 30 detik](#install) · [Semua tema](#theme-gallery) · [Berkontribusi](#contribute)

</div>

https://github.com/user-attachments/assets/6da5cdd1-61fa-4c66-b19d-dded673cbc84

<p align="center">
  <sub>▲ Video panduan 1 menit 27 detik menampilkan <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution"><b>Dev Evolution v1.0.11</b></a> dengan celoteh meja kerja siang dan malam, penyesuaian lebar percakapan dan kontras, evolusi rambut tiga tahap, serta lelucon wig terlempar saat terjadi kesalahan</sub>
</p>

<a name="dev-evolution"></a>

## Dev Evolution (`dev-evolution` v1.0.11)

> PM mengubah spesifikasi di kiri. QA melaporkan bug di kanan. Makin jago mengoding, makin tipis rambutnya.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-light.en.svg" width="100%" alt="Meja kerja Dev Evolution dalam mode terang"/>
      </a><br/>
      <sub><b>Giliran siang</b> memakai latar putih bersih seperti IDEA / Android Studio. PM membuka dengan <i>“Figma belum ada, mulai ngoding dulu?”</i>, berjanji cakupan sudah 100% final, lalu menyelipkan permintaan ekspor CSV.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution">
        <img src="themes/yuzhiqiang1993/dev-evolution/assets/home-dark.en.svg" width="100%" alt="Meja lembur Dev Evolution dalam mode gelap"/>
      </a><br/>
      <sub><b>Lembur malam</b> memadukan latar abu-abu gelap dengan lampu meja hangat. Di kanan, QA terus mengingatkan P0 yang belum selesai dan crash yang muncul sesekali.</sub>
    </td>
  </tr>
</table>

<details>
<summary>Lihat tampilan percakapan dengan 20 celetukan kantor, SVG adaptif berbasis CSS, dan sinkronisasi kontras</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-light.en.svg" width="100%" height="260" alt="Latar percakapan Dev Evolution dalam mode terang"/><br/>
      <sub><b>Percakapan terang</b> menampilkan 20 celetukan bergantian di kedua sisi, seperti <i>“PR sudah digabung? Mau bikin build sekarang.”</i> dan <i>“Sudah kubagi 12 tiket Jira. Selamat menikmati!”</i>. SVG berbasis CSS menyesuaikan skala dengan ruang yang tersisa, termasuk pada laptop atau kolom pesan lebar, sehingga area baca dan kolom pesan tetap terlihat.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="themes/yuzhiqiang1993/dev-evolution/assets/chat-dark.en.svg" width="100%" height="260" alt="Latar percakapan Dev Evolution dalam mode gelap"/><br/>
      <sub><b>Percakapan gelap</b> memakai <code>opacity 0.7</code> secara bawaan. Saat Kontras tinggi diaktifkan melalui Studio, nilainya otomatis naik ke <code>1.0</code>. Kontras seluruh 18 warna kode diverifikasi CI terhadap WCAG AA.</sub>
    </td>
  </tr>
</table>
</details>

Maskot Composer berjalan tanpa JavaScript dan berevolusi mengikuti persentase konteks yang terpakai dalam sesi aktif.

| Konteks terpakai | Tahap maskot interaktif | Dialog dan kejutan |
| :---: | :--- | :--- |
| `0% – 39%` | **Lv.1 Junior** dengan rambut lebat dan bubble tea | Penuh semangat dengan *“Silakan, aku dengarkan”* atau *“Aku memang jenius”* |
| `40% – 69%` | **Lv.2 Menengah** dengan tiga helai rambut dan es kopi | *“Lagi-lagi aku yang menanggung”*. Setiap subagen aktif memunculkan satu klon mini yang ikut bekerja |
| `70%+` | **Lv.3 Senior** dengan kemeja kotak-kotak dan termos | *“Minggir, biar aku”*. Saat API bermasalah, **wig-nya terlempar** dan muncul *“…Jangan bergerak, tangkap wig-ku”* |

Paket sudah menyertakan teks Mandarin dan Inggris AS yang disesuaikan dengan budaya kerja setempat, termasuk Jira / PagerDuty pada versi Inggris. Teks dapat diperluas hingga 12 locale BCP 47. Rak di meja beranda juga menyimpan kejutan bertema proyek, termasuk gurita ungu Antigravity Studio.

[**Coba Dev Evolution langsung →**](https://yuzhiqiang1993.github.io/antigravity-themes/#yuzhiqiang1993/dev-evolution) · [Lihat kode sumber tema](themes/yuzhiqiang1993/dev-evolution) · [Spesifikasi maskot Composer](docs/COMPOSER_PET_SPEC.en.md)

<a name="what-this-registry-provides"></a>

## Isi repositori ini

- **Paket `.agtheme` sepenuhnya deklaratif** — Tema tidak memuat JavaScript. Setiap PR diperiksa CI untuk memastikan varian terang dan gelap, batas minimum kontras WCAG AA, serta sanitasi SVG yang ketat.
- **Latar responsif dan sinkronisasi klien** — SVG berbasis CSS menyesuaikan ukuran dari layar laptop hingga panel lebar. Dengan [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.id.md), lebar percakapan, opasitas kontras, dan pilihan bahasa mengikuti klien secara otomatis.
- **Maskot tanpa JS dan kontribusi melalui AI** — Satu sprite sheet dan beberapa baris JSON cukup untuk membuat maskot bereaksi terhadap Composer HUD serta menampilkan satu maskot mini per subagen. Minta asisten pemrograman AI mengikuti [AGENTS.md](AGENTS.md) untuk memasang tema atau membuat PR.

<details>
<summary>Rekaman langsung lainnya menampilkan Octo’s on Break dan regu maskot yang mengikuti subagen satu per satu</summary>
<br/>
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/pet-states.webp" width="100%" alt="Gurita piksel bereaksi terhadap penalaran, alat, dan keluaran streaming"/><br/>
      <sub><b>Bereaksi langsung pada tiap giliran</b> dengan gerakan berpikir, mendapat ide, memanggil alat, dan menjawab dengan cepat</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/pet-subagent.webp" width="100%" alt="Regu gurita piksel mini mengikuti subagen yang aktif"/><br/>
      <sub><b>Satu maskot per subagen</b> dari satu sprite sheet dan beberapa baris JSON, tanpa JavaScript</sub>
    </td>
  </tr>
</table>
</details>

<a name="install-a-theme"></a>
<a name="install"></a>
<a name="install-in-30-seconds"></a>

## Pasang dalam 30 detik

<a name="1-with-antigravity-studio-recommended-unlocks-composer-sprites"></a>

### 1. Melalui Antigravity Studio, cara yang disarankan untuk memakai maskot Composer

1. Buka [Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.id.md) lalu masuk ke **Kustomisasi → Tema → Galeri tema**. Pilih **Dev Evolution** atau paket lain dan klik **Pasang**. Untuk mengubah warna atau latar sebelum mengekspor `.agtheme`, pilih **Pratinjau dan edit**.
2. Di **Terpasang**, klik **Terapkan sekarang**, lalu aktifkan **Composer HUD** agar maskot interaktif muncul di atas kolom pesan.

<a name="2-let-an-ai-agent-install-it"></a>

### 2. Minta agen AI memasangnya

Kirim teks berikut ke Antigravity atau asisten pemrograman yang dapat mengakses berkas lokal. Asisten akan mengikuti [AGENTS.md](AGENTS.md), memeriksa SHA-256, lalu memasang tema.

```text
Baca AGENTS.md di https://github.com/yuzhiqiang1993/antigravity-themes dan pasangkan Dev Evolution untuk saya, atau sarankan tema gelap terlebih dahulu.
```

<details>
<summary>3. Pasang <code>.agtheme</code> secara manual</summary>

1. Unduh `.agtheme` dari [galeri](#theme-gallery) atau [galeri tema interaktif](https://yuzhiqiang1993.github.io/antigravity-themes/). Cocokkan `sha256` dengan [registry.json](registry.json), misalnya menggunakan `shasum -a 256 dev-evolution-*.agtheme`. Hentikan jika hasilnya berbeda.
2. Ekstrak ZIP ke `~/.gemini/config/plugins/<id>/`. `<id>` adalah nama berkas tanpa `.agtheme`, dengan `plugin.json` tepat di dalam direktori tersebut.
3. Pilih tema di Antigravity App melalui **Settings → Appearance → Preset**.

</details>

<a name="theme-gallery"></a>

## Galeri tema

Lihat [daftar tema terbaru di README utama](README.md#theme-gallery), atau gunakan [galeri tema interaktif](https://yuzhiqiang1993.github.io/antigravity-themes/) untuk mencari, memfilter, dan mencoba pratinjau langsung.

<a name="share-a-theme"></a>
<a name="contribute"></a>

## Berkontribusi

Ajukan Pull Request. CI menjalankan pemeriksaan keamanan dan kontras WCAG, menambahkan kartu pratinjau kedua mode, lalu menerbitkan tema secara otomatis setelah PR digabungkan.

- **Minta agen AI membantu** — Kirim teks berikut ke Antigravity / Claude Code / Codex / Cursor. Dapat digunakan untuk tema baru atau `.agtheme` yang diekspor dari Studio.
  ```text
  Baca AGENTS.md di https://github.com/yuzhiqiang1993/antigravity-themes. Susun tema ini atau berkas .agtheme yang saya ekspor ke themes/<my-github-handle>/<theme-slug>/, pastikan `node scripts/build-registry.mjs --check` lulus, lalu fork dan ajukan PR.
  ```
- **Ajukan PR sendiri** — Letakkan varian terang dan gelap di `themes/<github-handle>/<theme-slug>/`. Ubah hanya direktori milik Anda. Jalankan `node scripts/preview-local.mjs` untuk pratinjau dan pastikan `node scripts/build-registry.mjs --check` lulus sebelum mengajukan PR. Petunjuk lengkap tersedia di [CONTRIBUTING.en.md](CONTRIBUTING.en.md).
- **Hapus tema sendiri** — Penulis asli dapat menghapus seluruh direktori `themes/<github-handle>/<theme-slug>/` melalui PR dengan **alasan penghapusan**. CI memeriksa identitas penulis dan pengelola meninjaunya sebelum digabungkan. Lihat [alur penghapusan tema](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<details>
<summary>Ajukan Issue jika tidak dapat memakai Git atau agen AI</summary>

Pengajuan melalui Issue tidak menjalankan pemeriksaan CI maupun kartu pratinjau otomatis, dan pembaruan berikutnya lebih sulit dikelola. Jika tidak dapat membuat PR, gunakan [formulir pengajuan alternatif](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=submit-theme.yml). Unggah `.agtheme` yang sudah diekspor dengan mengganti nama menjadi `.agtheme.zip`, atau sertakan tautan repositori publik.

</details>

<a name="popular-themes"></a>

## Tema populer

Peringkat pemasangan dan suka terbaru tersedia di [tema populer pada README utama](README.md#popular-themes).

<a name="creators"></a>

## Kreator

Lihat [peringkat kreator terbaru](README.md#creators) untuk tema, pemasangan, suka, skor, dan karya pilihan tiap kreator.

<a name="maintainers"></a>

### Pengelola

Daftar pengelola proyek dan kontribusinya juga tersedia di [bagian kreator pada README utama](README.md#creators).

<a name="companion-app-antigravity-studio"></a>

## Aplikasi pendamping Antigravity Studio

**[Antigravity Studio](https://github.com/yuzhiqiang1993/antigravity-studio/blob/main/readme/README.id.md)** adalah aplikasi desktop lokal dari penulis yang sama untuk macOS, Windows, dan Linux.

- **Lokakarya tema dan Composer HUD** — Pasang atau perbarui tema sekali klik, edit palet serta latar secara visual, dan tampilkan maskot Composer interaktif di atas kolom pesan.
- **Grup multiakun dan proksi BYOK** — Terhubung otomatis ke App / IDE / CLI / VS Code, berganti akun saat terkena batas permintaan, dan mendukung lebih dari 30 prasetel model kustom maupun lokal.
- **Perutean subagen dan analitik lokal** — Gunakan model lebih ringan untuk subagen, jelajahi riwayat lintas klien, pantau penggunaan Token lokal, dan sinkronkan konfigurasi terenkripsi.

Studio menyediakan 10 bahasa antarmuka. Paket tema juga dapat menyertakan terjemahan bahasa Prancis dan Jerman. Nama, deskripsi, latar, dan dialog maskot tema mengikuti terjemahan yang benar-benar disertakan dalam paket. Jika terjemahan tidak tersedia, konten dapat kembali ke bahasa cadangan paket.

[Unduh rilis terbaru](https://github.com/yuzhiqiang1993/antigravity-studio/releases/latest) · [Panduan pengguna](https://yuzhiqiang1993.github.io/antigravity-studio/)

<a name="content-policy--takedown"></a>

## Kebijakan konten dan penghapusan

- **Gratis dan sumber terbuka** — **Antigravity Themes** dan **Antigravity Studio** sama-sama gratis dan sumber terbuka. Tema komunitas dibagikan gratis oleh kreatornya masing-masing. Pembagian ini tidak menyiratkan dukungan atau lisensi dari pemegang kekayaan intelektual pihak ketiga.
- **Karya asli dan tanggung jawab atas IP pihak ketiga** — Karya orisinal dianjurkan. Repositori ini tidak mendorong atau mendukung penggunaan kekayaan intelektual pihak ketiga tanpa izin. Kontributor bertanggung jawab atas keabsahan materi yang diajukan. Tema yang memakai unsur IP pihak ketiga harus memiliki izin yang sesuai atau memenuhi ketentuan lisensi pemegang hak, serta dijelaskan sebagai penghormatan tidak resmi tanpa menyiratkan afiliasi resmi. **Dilarang keras** mendistribusikan ulang ilustrasi atau gambar karakter resmi, tangkapan layar, aset hasil ekstraksi game, maupun logo atau merek resmi. Konten NSFW, iklan, dan skrip juga dilarang. Tema komunitas yang melibatkan IP pihak ketiga tidak akan dimasukkan ke produk berbayar atau dipasang secara bawaan.
- **Pemberitahuan dan penghapusan** — Pemegang hak cipta atau merek yang menduga suatu tema melanggar haknya dapat mengajukan [permintaan penghapusan](https://github.com/yuzhiqiang1993/antigravity-themes/issues/new?template=takedown-request.yml) dengan UID atau jalur tema serta bukti kepemilikan. Permintaan yang terverifikasi segera ditindaklanjuti dengan menghapus tema, paket `dist/`, dan cache CDN.
- **Penghapusan oleh penulis melalui PR** — Penulis dapat menghapus temanya kapan saja melalui PR yang menghapus `themes/<github-handle>/<theme-slug>/` dan mencantumkan **alasan penghapusan**. CI mencocokkan akun GitHub pengaju dengan namespace direktori serta `author.url` di `plugin.json`. Pengelola memeriksa identitas dan alasan sebelum menggabungkan PR. Lihat [CONTRIBUTING.en.md](CONTRIBUTING.en.md#removing-a-theme-pr-workflow).

<a name="license"></a>

## Lisensi

[![Lisensi](https://img.shields.io/github/license/yuzhiqiang1993/antigravity-themes?style=flat-square)](LICENSE)

MIT — lihat [LICENSE](LICENSE).
