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

const getTotalDist = (program) => {
  const result = program.reduce(
    (acc, cur) => {
      acc.dist += getDist(acc.pos, cur);
      acc.pos = cur;
      return acc;
    },
    { pos: 'r', dist: 0 }
  );
  return result.dist;
};

console.log(getTotalDist(input));

/********** Day two part two **********/

const colors = Array.from(new Set(input)).sort(
  (a, b) => waypoint[b] - waypoint[a]
);
const colorsMaxDist = [...colors.slice(-1), ...colors.slice(0, -1)];
const distLost = colors.length * 6 - getTotalDist(colorsMaxDist);
const maxDist = input.length * 6;
console.log(maxDist - distLost);
