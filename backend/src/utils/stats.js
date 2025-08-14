function mean(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}
function meanPriceItems(items) {
  return items.reduce((acc, cur) => acc + cur.price, 0) / items.length;
}
module.exports = { mean , meanPriceItems};