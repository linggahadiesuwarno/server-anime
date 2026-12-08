const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.json({ status: 'Server Scraper Anime Aktif!' });
});

app.get('/api/anime', async (req, res) => {
  try {
    // GANTI URL ini dengan situs katalog/info anime publik yang diizinkan
    const targetUrl = 'https://myanimelist.net';

    const { data } = await axios.get(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    });

    const $ = cheerio.load(data);
    const hasilAnime = [];

    // Contoh selector mengambil daftar top anime MyAnimeList
    $('.ranking-list').each((index, element) => {
      if (index < 20) {
        const judul = $(element).find('.anime_ranking_h3 a').text().trim();
        const gambar = $(element).find('img').attr('data-src') || $(element).find('img').attr('src');
        const info = $(element).find('.information').text().trim().split('\n')[0];

        if (judul) {
          hasilAnime.push({ judul, gambar, info });
        }
      }
    });

    res.json({
      berhasil: true,
      total: hasilAnime.length,
      data: hasilAnime
    });

  } catch (error) {
    res.status(500).json({
      berhasil: false,
      pesan: 'Gagal mengambil data',
      detail: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});

module.exports = app;

