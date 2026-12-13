import fs from 'fs';

// Слабость 1 (Risk): жестко зашитый путь и синхронное чтение без try/catch при битом JSON
const DB_FILE = './expenses.json';

export function loadExpenses() {
    if (!fs.existsSync(DB_FILE)) {
      return [];
    }
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      throw new Error('Corrupted storage file: unable to parse expenses.json');
    }
  }
  
  export function addExpense(title, amount, category) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new Error('Title must be a non-empty string');
    }
    if (typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0) {
      throw new Error('Amount must be a positive number');
    }
    const expenses = loadExpenses();
    const newItem = {
      id: Date.now(),
      title: title.trim(),
      amount,
      category: category || 'other'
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