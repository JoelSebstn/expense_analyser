// analyser.js - Expense Analyser
const fs = require('fs');
const _ = require('lodash');   // installed in Step 1 with: npm install lodash (not used further)
// GIVEN: turns the text of the file into an array of objects
// like { category: 'food', amount: 250 }
const parseExpenses = (text) => {
  return text.trim().split('\n').map((line) => {
    const parts = line.trim().split(',');
    return { category: parts[0], amount: Number(parts[1]) };
  });
};
// ---------- Step 3: read the file synchronously ----------
console.time('sync read');
const text = fs.readFileSync('expenses.txt', 'utf8');
console.timeEnd('sync read');
const expenses = parseExpenses(text);
// console.log('First expense:', expenses[0]);
// ---------- Step 4: higher-order functions ----------
const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
const bigExpenses = expenses.filter((e) => e.amount > 500);
const withFee = expenses.map((e) => ({ ...e, amount: e.amount + 50 }));
console.log('Total spent:', totalSpent);
console.log('Big expenses:', bigExpenses);
console.log('With fee:', withFee);
console.log('Original first expense unchanged:', expenses[0]);
// ---------- Step 5: totals per category ----------
const totalsByCategory = {};
// TODO: loop over expenses with for...of. For each one:
//       if totalsByCategory[e.category] is undefined, set it to 0 first,
//       then add e.amount to it.
for (const e of expenses) {
  if (totalsByCategory[e.category] === undefined) {
    totalsByCategory[e.category] = 0;
  }
  totalsByCategory[e.category] += e.amount;
}
console.log('Totals by category:', totalsByCategory);
// ---------- Step 6: switch and ternary ----------
function budgetNote(category) {
  // TODO: use a switch with break. 'food' -> 'Daily need', 'travel' -> 'Commute',
  //       'books' -> 'Study', and a default of 'Other'. Return the text.
  switch (category) {
    case 'food':
      return 'Daily need';
    case 'travel':
      return 'Commute';
    case 'books':
      return 'Study';
    default:
      return 'Other';
  } 
}
const categories = ['food', 'travel', 'books', 'entertainment'];
categories.forEach((category) => {
  const total = totalsByCategory[category];
  console.log(
    `${category} (${budgetNote(category)}): Rs ${total} - ${total > 1500 ? 'OVER 1500' : 'OK'}`
  );
});
// ---------- Step 7: closure ----------
function createBudgetTracker(limit) {
  let spent = 0;
  return function spend(amount) {
    spent += amount;
    return spent > limit
      ? `Over budget by ${spent - limit}`
      : `Remaining: ${limit - spent}`;
  };
}
const tracker = createBudgetTracker(1000);
console.log(tracker(300));
console.log(tracker(500));
console.log(tracker(400));
// ---------- Step 8: read the file asynchronously ----------
fs.readFile('expenses.txt', 'utf8', (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log('Async read finished');
});
for (let i = 0; i < 1000000; i++) {
  // count to 1000000 while the file read continues in the background
}
console.log('Loop finished');
