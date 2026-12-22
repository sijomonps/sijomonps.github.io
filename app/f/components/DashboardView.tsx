'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import {
  FiPlus,
  FiMinus,
  FiArrowUpRight,
  FiArrowDownLeft,
  FiEdit2,
  FiTrash2,
  FiInbox,
  FiSearch,
  FiRepeat,
  FiX,
} from 'react-icons/fi';
import type { Transaction, FinanceMetrics, TransactionType } from '@/lib/financeTypes';
import {
  formatINR,
  formatLocalDate,
  calculateCandlestickData,
  formatShortMonth,
} from '@/lib/financeUtils';
import { Pager, Ring } from './Indicators';

interface DashboardViewProps {
  metrics: FinanceMetrics;
  transactions: Transaction[];
  onOpenAddModal: (type: TransactionType) => void;
  onOpenEditModal: (transaction: Transaction) => void;
  onRequestDelete: (transaction: Transaction) => void;
}

function Balance({ transactions, metrics }: Pick<DashboardViewProps, 'metrics' | 'transactions'>) {
  const points = useMemo(() => calculateCandlestickData(transactions, '6M'), [transactions]);
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? null : points[index];
  const values = points.map((point) => point.close);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const y = (v: number) => (max === min ? 50 : 88 - (76 * (v - min)) / (max - min));
  // Horizontal tangents keep the curve between the recorded monthly closes.
  const line = values
    .map((v, i) =>
      i === 0 ? 'M0 ' + y(v) : 'S' + (i * 100 - 50) + ' ' + y(v) + ' ' + i * 100 + ' ' + y(v),
    )
    .join(' ');
  return (
    <section className="balance panel">
      <div className="balance-label">
        <h2>{selected ? selected.monthLabel + ' closing balance' : 'Available balance'}</h2>
        {selected && (
          <button onClick={() => setIndex(null)} aria-label="Show available balance">
            <FiX />
          </button>
        )}
      </div>
      <strong className="amount" key={selected?.close ?? metrics.availableBalance}>
        {formatINR(selected?.close ?? metrics.availableBalance)}
      </strong>
      <p>
        Total earned <b>{formatINR(metrics.totalEarned)}</b>
      </p>
      {points.length ? (
        <div
          className="sparkline"
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIndex(null);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setIndex(null);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setIndex(null);
          }}
        >
          <svg viewBox="0 0 500 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="balance-fill" x2="0" y2="1">
                <stop stopColor="#946014" stopOpacity=".4" />
                <stop offset="1" stopColor="#bd7415" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={line + ' V100 H0 Z'} fill="url(#balance-fill)" className="area" />
            <path
              d={line}
              stroke="currentColor"
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="trend"
              pathLength="1"
            />
          </svg>
          {points.map((point, i) => (
            <button
              key={point.monthKey}
              aria-label={point.monthLabel + ' closing balance ' + formatINR(point.close)}
              aria-pressed={index === i}
              data-active={(index ?? 5) === i}
              style={{ left: i * 20 + '%', '--level': y(point.close) + '%' } as CSSProperties}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setIndex(i);
              }}
              onFocus={() => setIndex(i)}
              onClick={() => setIndex(i)}
            >
              <span>{formatShortMonth(point.monthKey)}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-chart">Your balance history will appear here.</div>
      )}
    </section>
  );
}

function ThisMonth({ metrics }: { metrics: FinanceMetrics }) {
  const { incomeThisMonth: income, expensesThisMonth: spent } = metrics;
  const total = income + spent;
  return (
    <section className="month panel">
      <h2>This month</h2>
      <p>{new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
      <div className="month-body" data-wide={Math.max(income, spent) >= 1000000}>
        <div className="meter">
          <Ring fraction={total ? income / total : 0} split={total > 0} />
          <span aria-hidden="true">
            <FiRepeat />
          </span>
        </div>
        <dl>
          <div>
            <dt className="income">Income</dt>
            <dd>{formatINR(income)}</dd>
          </div>
          <div>
            <dt className="expense">Expenses</dt>
            <dd>{formatINR(spent)}</dd>
          </div>
        </dl>
      </div>
      <div className="net">
        <span>Net cash flow</span>
        <strong className={income < spent ? 'expense' : 'income'} key={income - spent}>
          {formatINR(income - spent)}
        </strong>
      </div>
    </section>
  );
}

const PAGE_SIZE = 10;
export default function DashboardView({
  metrics,
  transactions,
  onOpenAddModal,
  onOpenEditModal,
  onRequestDelete,
}: DashboardViewProps) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<'all' | TransactionType>('all');
  const [query, setQuery] = useState('');
  const filtered = transactions.filter(
    (tx) =>
      (filter === 'all' || tx.type === filter) &&
      tx.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const safePage = Math.min(page, Math.ceil(filtered.length / PAGE_SIZE) || 1);
  const start = (safePage - 1) * PAGE_SIZE;
  return (
    <div className="finance-view">
      <div className="overview">
        <Balance transactions={transactions} metrics={metrics} />
        <ThisMonth metrics={metrics} />
      </div>
      <div className="add-actions">
        <button className="primary" onClick={() => onOpenAddModal('income')}>
          <FiPlus />
          Add income
        </button>
        <button className="secondary" onClick={() => onOpenAddModal('expense')}>
          <FiMinus />
          Add expense
        </button>
      </div>
      <section className="panel ledger">
        <div className="ledger-head">
          <h2>Transactions</h2>
          <div className="search">
            <FiSearch />
            <input
              type="search"
              aria-label="Search transactions"
              placeholder="Search transactions"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className="filters">
            {(['all', 'income', 'expense'] as const).map((type) => (
              <button
                key={type}
                aria-pressed={filter === type}
                onClick={() => {
                  setFilter(type);
                  setPage(1);
                }}
              >
                {type === 'expense' ? 'Expenses' : type}
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty">
            <FiInbox />
            {transactions.length ? 'No matching transactions' : 'No transactions yet'}
            {transactions.length ? (
              <button
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                  setPage(1);
                }}
              >
                Clear filters
              </button>
            ) : (
              <p>Add income or an expense to get started.</p>
            )}
          </div>
        ) : (
          <>
            <ul key={safePage + filter}>
              {filtered.slice(start, start + PAGE_SIZE).map((tx, i) => {
                const income = tx.type === 'income';
                return (
                  <li className="entry" key={tx.id} style={{ animationDelay: i * 32 + 'ms' }}>
                    <span className={'entry-icon ' + tx.type}>
                      {income ? <FiArrowDownLeft /> : <FiArrowUpRight />}
                    </span>
                    <b>{tx.title}</b>
                    <time dateTime={tx.transaction_date}>{formatLocalDate(tx.transaction_date)}</time>
                    <span className="entry-type">{tx.type}</span>
                    <strong className={tx.type}>
                      {income ? '+' : '−'}
                      {formatINR(Number(tx.amount))}
                    </strong>
                    <div className="row-actions">
                      <button
                        className="icon-btn"
                        onClick={() => onOpenEditModal(tx)}
                        aria-label={'Edit ' + tx.title}
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="icon-btn"
                        onClick={() => onRequestDelete(tx)}
                        aria-label={'Delete ' + tx.title}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Pager page={safePage} size={PAGE_SIZE} total={filtered.length} onChange={setPage} />
          </>
        )}
      </section>
    </div>
  );
}
