import fs from 'fs';

// Слабость 1 (Risk): жестко зашитый путь и синхронное чтение без try/catch при битом JSON
const DB_FILE = './expenses.json';

export function loadExpenses() {
  if (!fs.existsSync(DB_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(raw);
}

export function addExpense(title, amount, category) {
  // Слабость 2 (Risk): нет валидации отрицательных сумм, NaN или пустого названия
  const expenses = loadExpenses();
  const newItem = {
    id: Date.now(),
    title,
    amount,
    category
  };
  expenses.push(newItem);
  fs.writeFileSync(DB_FILE, JSON.stringify(expenses, null, 2));
  return newItem;
}

const CASHBACK_STRATEGIES = {
    food: (amount) => amount * 0.05,
    transport: (amount) => amount * 0.03,
    tech: (amount) => amount * 0.01,
    default: () => 0
  };
  
  export function calculateCashback(expense) {
    const strategy = CASHBACK_STRATEGIES[expense.category] || CASHBACK_STRATEGIES.default;
    return strategy(expense.amount);
  }