const fs = require('fs');
const path = require('path');
const input = fs
  .readFileSync(path.resolve(__dirname, 'input.txt'))
  .toString()
  .split('\n');

const idObj = input.reduce((acc, cur) => {
  if (acc.hasOwnProperty(cur)) {
    acc[cur]++;
  } else {
    acc[cur] = 1;
  }
  return acc;
}, {});

const getResult = (sortCb) =>
  Object.keys(idObj)
    .sort(sortCb)
    .slice(0, 3)
    .reduce((acc, cur) => acc * Number(cur), 1);

/********** Day one part one **********/

const sorDesc = (a, b) => idObj[b] - idObj[a];

console.log(getResult(sorDesc));

/********** Day one part two **********/

const sortAsc = (a, b) => idObj[a] - idObj[b];

console.log(getResult(sortAsc));
