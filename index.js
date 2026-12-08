const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.json({ status: 'Server Scraper Anime Aktif!' });
});

app.get('/api/anime', async (req, res) => {
  try {
    // Mengambil data anime populer dari sumber publik yang anti-blokir
    const response = await axios.get('https://jikan.moe');
    
    const hasilAnime = response.data.data.map((item) => ({
      judul: item.title,
      gambar: item.images.jpg.large_image_url,
      info: `Score: ${item.score || '-'} | ${item.episodes || '?'} Eps`
    }));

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

module.exports = app;
