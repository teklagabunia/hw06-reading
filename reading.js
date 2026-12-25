// reading.js - a week of reading
let sum = 0;
let bigDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;
  if (day === 4) {
    continue;
  }
  sum += pages;
  if (pages > 13) {
    bigDays++;
  }
}

const average = sum / 7;
console.log("Total pages:", sum);
console.log("Days with more than 13 pages:", bigDays);
console.log("Average pages per day:", average);

let bookPages = 0;
let days = 0;
while (bookPages < 200) {
  bookPages += 15;
  days++;
}
console.log("Days to read a 200-page book:", days);
