require('dotenv').config();
const axios = require('axios');
const cheerio = require('cheerio');
const mongoose = require('mongoose');
const Book = require('./models/Book');

const BASE = 'https://books.toscrape.com/';

const ratingMap = { 'One':1, 'Two':2, 'Three':3, 'Four':4, 'Five':5 };

async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser:true, useUnifiedTopology:true });
}

async function scrape() {
  let url = BASE;
  await connectDB();

  while (url) {
    console.log('Scraping', url);
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    $('.product_pod').each(async (_, el) => {
      const title = $(el).find('h3 a').attr('title')?.trim();
      const detailRelative = $(el).find('h3 a').attr('href');
      const detailUrl = new URL(detailRelative, url).href;
      const thumbRel = $(el).find('.image_container img').attr('src');
      const thumbnailUrl = new URL(thumbRel, url).href;
      const priceText = $(el).find('.price_color').text().trim(); // e.g. "£51.77"
      const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
      const availText = $(el).find('.availability').text().trim();
      const inStock = /In stock/i.test(availText);
      const starClass = $(el).find('.star-rating').attr('class') || '';
      const ratingWord = starClass.split(' ').find(c => /^[A-Z][a-z]+$/.test(c));
      const rating = ratingMap[ratingWord] || 0;

      // upsert by detailUrl to avoid duplicates
      try {
        await Book.findOneAndUpdate(
          { detailUrl },
          { title, price, inStock, rating, detailUrl, thumbnailUrl, scrapedAt: new Date() },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        );
      } catch (err) {
        console.error('Save err:', err.message);
      }
    });

    // find next page link
    const next = $('li.next a').attr('href');
    if (next) {
      url = new URL(next, url).href;
      // small delay to be polite
      await new Promise(r => setTimeout(r, 300));
    } else {
      url = null;
    }
  }

  console.log('Scraping finished');
  mongoose.disconnect();
}

// run if called directly
if (require.main === module) {
  scrape().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { scrape };
