'use client';

import React, { useState } from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { Transaction } from '@/lib/financeTypes';
import { formatINR, formatLocalDate } from '@/lib/financeUtils';
import Sheet from './Sheet';
import { supabase } from '@/lib/supabaseClient';

interface DeleteConfirmModalProps {
  transaction: Transaction;
  onClose: () => void;
  onDeleted: (deletedId: string) => void;
}

export default function DeleteConfirmModal({ transaction, onClose, onDeleted }: DeleteConfirmModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!supabase) return;

    try {
      setIsDeleting(true);
      setError(null);

      const { error: deleteError } = await supabase
        .from('transactions')
        .delete()
        .eq('id', transaction.id);

      if (deleteError) {
        setError(deleteError.message || 'Failed to delete transaction.');
      } else {
        onDeleted(transaction.id);
        onClose();
      }
    } catch {
      setError('An unexpected error occurred while deleting.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Sheet title="Delete transaction?" busy={isDeleting} onClose={onClose}>
      <p>This will permanently remove the transaction.</p>
      <div className="snapshot">
        <b>{transaction.title}</b>
        <span>{formatLocalDate(transaction.transaction_date)}</span>
        <strong className={transaction.type}>
          {transaction.type === 'income' ? '+' : '−'}
          {formatINR(Number(transaction.amount))}
        </strong>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="sheet-actions">
        <button className="secondary" onClick={onClose} disabled={isDeleting}>
          Cancel
        </button>
        <button className="primary danger" onClick={handleDelete} disabled={isDeleting}>
          <FiTrash2 />
          {isDeleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </Sheet>
  );
}
