require('dotenv').config();
const express = require('express');
const os = require('os');
const info = require('./data/info.json');

const app = express();
require('./lib/auth')(app, { brand: 'Kantor Notaris Andi Rahmah, S.H., M.Kn.', warna: '#3b3b58', slogan: 'Akta dan dokumen klien tersimpan di satu tempat dan bisa diakses staf dari mana saja.', loginBg: '', aksi: {} });
app.use(express.static(__dirname + '/public'));
const PORT = process.env.PORT || 5001;
const HOST = process.env.HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const FOLDER = [process.env.FOLDER_1, process.env.FOLDER_2];
const link = f => `${NC}/index.php/apps/files/?dir=/${encodeURIComponent(f || '')}`;

app.get('/', (req, res) => {
  const baris = info.rak.map(r => `<tr><td><b>${r.nama}</b><br><span style="color:#666;font-size:12px">${r.isi}</span></td>
    <td>${r.akses}</td><td><a href="${link(FOLDER[r.folder])}" target="_blank">Buka folder</a></td></tr>`).join('');
  const news = info.berita.map(b => `<li><span class="d">${b[0]}</span><b>${b[1]}</b>${b[2]}</li>`).join('');
  res.send(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Kantor Notaris Andi Rahmah, S.H., M.Kn.</title><link rel="stylesheet" href="/style.css"></head><body>
    <div class="head"><div class="in"><div class="logo">Kantor Notaris Andi Rahmah, S.H., M.Kn.<small>Ruang Berkas Klien</small></div>
    <div class="tabs"><a class="on" href="/">Beranda</a><a href="${NC}" target="_blank">Dokumen</a><a href="/health">Status</a></div></div></div><section class="hero"><div class="hin"><div><h2>Ruang Berkas Kantor</h2><p>Akta dan dokumen klien tersimpan di satu tempat dan bisa diakses staf dari mana saja.</p><div class="chips"><span>SK Kemenkumham</span><span>Senin&ndash;Jumat</span><span>Akses staf saja</span></div></div><svg viewBox="0 0 150 150"><rect x="72" y="25" width="6" height="95"/><rect x="40" y="118" width="70" height="8" rx="3"/><rect x="25" y="38" width="100" height="6"/><path d="M30 44l-18 40h36zM120 44l-18 40h36z"/></svg></div></section>
    <div class="wrap"><div>
      <div class="box"><h3>Folder Berkas</h3><table><tr><th>Folder</th><th>Akses</th><th></th></tr>${baris}</table></div>
      <div class="box"><h3>Pengumuman</h3><ul class="news">${news}</ul></div></div>
    <div><div class="box"><h3>Akses Dokumen</h3><div class="bd">Masuk ke Nextcloud dengan akun staf.
      <p><a href="${NC}" target="_blank">Buka Nextcloud &rarr;</a></p>
      <p style="font-size:12px">Alamat server: <span class="url">${NC || '<span class="warn">NEXTCLOUD_URL belum diatur</span>'}</span></p></div></div>
      <div class="box"><h3>Kontak</h3><div class="bd">Telp. (0411) 455-210<br>Senin&ndash;Jumat 09.00&ndash;16.00</div></div></div></div>
    <div class="foot">Server ${os.hostname()} &middot; Akses melalui jaringan privat.</div></body></html>`);
});

app.get('/health', (req, res) => res.json({ status: 'ok', nextcloud: NC }));
app.listen(PORT, HOST, () => console.log(`Kantor Notaris Andi Rahmah, S.H., M.Kn. berjalan di http://${HOST}:${PORT}`));
