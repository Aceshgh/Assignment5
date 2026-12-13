import { addExpense, calculateCashback } from './expenseService.js';

const item = addExpense('Lunch', 2500, 'food');
console.log('Added:', item);
console.log('Cashback:', calculateCashback(item));