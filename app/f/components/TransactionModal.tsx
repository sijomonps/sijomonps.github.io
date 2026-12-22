'use client';

import React, { useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import { supabase } from '@/lib/supabaseClient';
import { TransactionType, Transaction } from '@/lib/financeTypes';
import {
  getTodayLocalDateString,
  parseFormattedAmount,
  formatIndianNumberString,
} from '@/lib/financeUtils';
import AmountInput from './AmountInput';

import Sheet from './Sheet';

export default function TransactionModal({
  transaction,
  initialType,
  onClose,
  onSuccess,
}: {
  transaction: Transaction | null;
  initialType: TransactionType;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [type, setType] = useState(initialType);
  const [title, setTitle] = useState(transaction?.title ?? '');
  const [amount, setAmount] = useState(
    transaction ? formatIndianNumberString(String(transaction.amount)) : '',
  );
  const [date, setDate] = useState(transaction?.transaction_date ?? getTodayLocalDateString());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setErrorMessage('Title is required.');
      return;
    }

    const numericAmount = parseFormattedAmount(amount);
    if (numericAmount <= 0) {
      setErrorMessage('Amount must be a positive number greater than 0.');
      return;
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setErrorMessage('Please select a valid date.');
      return;
    }

    if (!supabase) {
      setErrorMessage('Database client is not available.');
      return;
    }

    try {
      setIsSubmitting(true);

      const fields = { type, title: trimmedTitle, amount: numericAmount, transaction_date: date };
      const table = supabase.from('transactions');
      const request = transaction ? table.update(fields).eq('id', transaction.id) : table.insert(fields);
      const { data, error } = await request.select().single();

      if (error) {
        setErrorMessage(error.message || 'Failed to save transaction.');
      } else if (data) {
        onSuccess();
        onClose();
      }
    } catch {
      setErrorMessage('An unexpected error occurred while saving.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Sheet title={transaction ? 'Edit transaction' : 'Add ' + type} busy={isSubmitting} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {transaction && (
          <div className="switch" role="group" aria-label="Transaction type">
            {(['income', 'expense'] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={type === option}
                onClick={() => setType(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}
        <label>
          Title
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={type === 'income' ? 'Freelance payment' : 'Server hosting'}
          />
        </label>
        <div>
          <label htmlFor="transaction-amount">Amount (₹)</label>
          <AmountInput value={amount} onChange={setAmount} />
        </div>
        <label>
          Date
          <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        {errorMessage && <div role="alert">{errorMessage}</div>}
        <div className="sheet-actions">
          <button type="button" className="secondary" disabled={isSubmitting} onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primary" disabled={isSubmitting}>
            <FiCheck />
            {isSubmitting ? 'Saving…' : transaction ? 'Save changes' : 'Save ' + type}
          </button>
        </div>
      </form>
    </Sheet>
  );
}
