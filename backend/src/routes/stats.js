const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

let statsCache = {
  lastModified: null,
  stats: null
}

// GET /api/stats
router.get('/', (req, res, next) => {

  const fileStat = fs.statSync(DATA_PATH);
  const lastModified = fileStat.mtime.getTime();
  if (statsCache.lastModified === lastModified && statsCache.stats) {
    const stats = {...statsCache.stats, fromCache: true};
    return res.json(stats);

  }

  fs.readFile(DATA_PATH, (err, raw) => {
    if (err) return next(err);

    const items = JSON.parse(raw);
    // Intentional heavy CPU calculation
    let stats = {
      total: items.length,
      averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
    };
    // Caching the stats
    statsCache = {
      lastModified: lastModified,
      stats: stats,
    }
    stats.fromCache = false;
    res.json(stats);
  });
});

module.exports = router;