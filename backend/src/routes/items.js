const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');
const { readData, validateItem } = require('../utils/items');


// GET /api/items
router.get('/', (req, res, next) => {
  
    readData().then(data=>{
      let { limit = 10, offset = 0, q } = req.query;
      
      limit = parseInt(limit);
      offset = parseInt(offset);
      if (q){
        q = q.toLowerCase();
      }
      
      let results = data;
      
      if (q) {
        results = results.filter(item => 
          item.name.toLowerCase().includes(q)
          || item.category.toLowerCase().includes(q)
        );
      }
      const total = results.length;
      
      results = results.slice(offset, offset + limit);
      const response = {
        items: results,
        total,
        limit,
        offset
      }
      res.json(response);
    }).catch(err => {

      console.error(err);
      // next(err)

    });
});

// GET /api/items/:id
router.get('/:id', (req, res, next) => {
  readData().then(data => {
      const item = data.find(i => i.id === parseInt(req.params.id));
      if (!item) {
        const err = new Error('Item not found');
        err.status = 404;
        throw err;
      }
      res.json(item);
  }).catch(err => {
    console.error(err);
    next(err);
  });
});

// POST /api/items

router.post('/', (req, res, next) => {
  try {
    const item = req.body;
    if (!validateItem(item)) {
      const err = new Error('Invalid item data');
      err.status = 400;
      throw err;
    }
    const data = readData();
    item.id = Date.now();
    data.push(item);
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

module.exports = router;