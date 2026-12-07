const fs = require('fs');
const path = require('path');
const input = fs
  .readFileSync(path.resolve(__dirname, 'input.txt'))
  .toString()
  .split('');

/********** Day two part one **********/

const waypoint = 'roygbv'.split('').reduce((acc, cur, idx) => {
  acc[cur] = idx;
  return acc;
}, {});

getDist = (from, to) => {
  const dist = waypoint[to] - waypoint[from];
  return dist > 0 ? dist : dist + 6;
};

const result = input.reduce(
  (acc, cur) => {
    acc.dist += getDist(acc.pos, cur);
    acc.pos = cur;
    return acc;
  },
  { pos: 'r', dist: 0 }
);

console.log(result.dist);
