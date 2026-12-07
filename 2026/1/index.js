const fs = require('fs');
const path = require('path');
const input = fs
  .readFileSync(path.resolve(__dirname, 'input.txt'))
  .toString()
  .split('\n');

/********** Day one part one **********/

const idObj = input.reduce((acc, cur) => {
  if (acc.hasOwnProperty(cur)) {
    acc[cur]++;
  } else {
    acc[cur] = 1;
  }
  return acc;
}, {});

const result = Object.keys(idObj)
  .sort((a, b) => idObj[b] - idObj[a])
  .slice(0, 3)
  .reduce((acc, cur) => acc * Number(cur), 1);

console.log('input', result);
