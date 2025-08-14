
const fs = require('fs');
const path = require('path');
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

const readData = () => {
  return new Promise((resolve, reject) => {

    fs.readFile(DATA_PATH,'utf8',(err, data) => {

      if (err) {
        console.error('Error reading data file:', err);
        return reject(err);
      }
      try{
        data = JSON.parse(data);
        resolve(data);
      }
      catch (parseError) {
        console.error('Error parsing data file:', parseError);
        reject(parseError);
      }
    });
  })
};

const validateItem = (item) => {
  return item && item.name && typeof item.name === 'string'  && item.category && typeof item.category === 'string' && typeof item.price === 'number';
};

module.exports = {
  readData,
  validateItem
};