import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'fs';
import { addExpense, calculateCashback } from '../src/expenseService.js';

describe('Expense Service Baseline', () => {
  beforeEach(() => {
    if (fs.existsSync('./expenses.json')) {
      fs.unlinkSync('./expenses.json');
    }
  });

  it('adds an expense and calculates food cashback', () => {
    const item = addExpense('Coffee', 1000, 'food');
    expect(item.title).toBe('Coffee');
    expect(calculateCashback(item)).toBe(50);
  });
});