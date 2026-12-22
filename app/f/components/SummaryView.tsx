'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { Transaction, FinanceMetrics, ChartRange, CandleData } from '@/lib/financeTypes';
import {
  formatINR,
  formatCompactINR,
  calculateCandlestickData,
  calculateMonthlyTableSummaries,
  calculateAgeAnalytics,
} from '@/lib/financeUtils';
import { Pager } from './Indicators';

function History({ candles }: { candles: CandleData[] }) {
  const latest = [...candles].reverse().find((c) => c.transactionCount) ?? candles[candles.length - 1];
  const [selected, setSelected] = useState(latest.monthKey);
  const month = candles.find((c) => c.monthKey === selected) ?? latest;
  const active = useRef<HTMLButtonElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const current = active.current;
    const viewport = plot.current;
    if (current && viewport)
      viewport.scrollLeft = current.offsetLeft + current.offsetWidth - viewport.clientWidth;
  }, []);
  const min = Math.min(...candles.map((c) => c.low));
  const max = Math.max(...candles.map((c) => c.high));
  const pad = (max - min || 1000) * 0.12;
  const bottom = min - pad;
  const height = max - min + 2 * pad;
  const level = (amount: number) => ((amount - bottom) / height) * 100 + '%';
  return (
    <>
      <div className="chart">
        <div className="axis" aria-hidden="true">
          {[1, 0.75, 0.5, 0.25, 0].map((f) => (
            <span key={f}>{formatCompactINR(Math.round(bottom + height * f))}</span>
          ))}
        </div>
        <div ref={plot} className="candles">
          {candles.map((c, index) => (
            <button
              key={c.monthKey}
              ref={c === month ? active : undefined}
              aria-pressed={c === month}
              aria-label={c.monthLabel + ', closing balance ' + formatINR(c.close)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setSelected(c.monthKey);
              }}
              onFocus={() => setSelected(c.monthKey)}
              onClick={() => setSelected(c.monthKey)}
              className={c.isNeutral ? '' : c.isBullish ? 'income' : 'expense'}
            >
              <span className="stick" style={{ animationDelay: Math.min(index, 12) * 40 + 'ms' }}>
                <i style={{ bottom: level(c.low), height: ((c.high - c.low) / height) * 100 + '%' }} />
                <b
                  style={{
                    bottom: level(Math.min(c.open, c.close)),
                    height: (Math.abs(c.change) / height) * 100 + '%',
                  }}
                />
              </span>
              <span>{c.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="legend">
        <span className="income">Gain</span>
        <span className="expense">Loss</span>
        <span>Unchanged</span>
      </div>
      <div className="month-detail" aria-live="polite">
        <h3>
          {month.monthLabel}{' '}
          <span>
            {month.transactionCount} {month.transactionCount === 1 ? 'entry' : 'entries'}
          </span>
        </h3>
        <strong className={month.change < 0 ? 'expense' : month.change > 0 ? 'income' : ''}>
          {month.change > 0 ? '+' : ''}
          {formatINR(month.change)} {month.open !== 0 && '(' + month.changePercent.toFixed(1) + '%)'}
        </strong>
      </div>
      <dl key={month.monthKey} className="ohlc">
        {(['open', 'high', 'low', 'close'] as const).map((key) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{formatINR(month[key])}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

const PAGE_SIZE = 6;

export default function SummaryView({
  metrics,
  transactions,
  dob,
}: {
  metrics: FinanceMetrics;
  transactions: Transaction[];
  dob?: string | null;
}) {
  const [range, setRange] = useState<ChartRange>('6M');
  const [page, setPage] = useState(1);
  const ages = useMemo(() => calculateAgeAnalytics(transactions, dob), [transactions, dob]);
  const candles = useMemo(() => calculateCandlestickData(transactions, range), [transactions, range]);
  const table = useMemo(() => calculateMonthlyTableSummaries(transactions), [transactions]);
  const current = Math.min(page, Math.ceil(table.length / PAGE_SIZE) || 1);
  return (
    <div className="finance-view">
      <div className="summary-grid">
        <section className="history panel">
          <div className="chart-head">
            <h2>Balance history</h2>
            <div className="filters">
              {(['6M', '1Y', 'ALL'] as const).map((r) => (
                <button key={r} aria-pressed={range === r} onClick={() => setRange(r)}>
                  {r === 'ALL' ? 'All' : r}
                </button>
              ))}
            </div>
          </div>
          {candles.length ? (
            <History key={range} candles={candles} />
          ) : (
            <div className="empty">Add a transaction to see your balance history.</div>
          )}
        </section>
        <section className="earnings panel">
          <h2>Lifetime earnings</h2>
          <strong className="amount">{formatINR(metrics.totalEarned)}</strong>
          {ages ? (
            <>
              <p>
                {formatINR(ages.earnedAtCurrentAge)} earned at age {ages.currentAge}
              </p>
              <h3>Earnings by age</h3>
              {!ages.lifetimeEarned && <p>No income recorded yet.</p>}
              {ages.lifetimeEarned > 0 &&
                ages.groups.map((group, i) => (
                  <div key={group.label + i} className="age-line">
                    <span>
                      {group.label}{' '}
                      {group.isFuture ? '· Upcoming' : group.isCurrentAge ? '· Current' : ''}
                    </span>
                    <b>{formatINR(group.totalEarned)}</b>
                    <div>
                      <i
                        style={
                          {
                            width: group.progressPercent + '%',
                            animationDelay: i * 65 + 'ms',
                          } as CSSProperties
                        }
                      />
                    </div>
                    <small>
                      {group.transactionCount} {group.transactionCount === 1 ? 'entry' : 'entries'}
                    </small>
                  </div>
                ))}
            </>
          ) : (
            <dl className="more-totals">
              <div>
                <dt>All-time expenses</dt>
                <dd>{formatINR(metrics.allTimeExpenses)}</dd>
              </div>
              <div>
                <dt>Available balance</dt>
                <dd>{formatINR(metrics.availableBalance)}</dd>
              </div>
            </dl>
          )}
        </section>
      </div>
      <section className="panel breakdown">
        <h2>Monthly breakdown</h2>
        {table.length === 0 ? (
          <div className="empty">No monthly data yet.</div>
        ) : (
          <>
            <table>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Income</th>
                  <th>Expenses</th>
                  <th>Net cash flow</th>
                </tr>
              </thead>
              <tbody key={current}>
                {table.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map((row, i) => (
                  <tr key={row.monthKey} style={{ animationDelay: i * 35 + 'ms' }}>
                    <th scope="row">{row.monthLabel}</th>
                    <td data-label="Income">{formatINR(row.income)}</td>
                    <td data-label="Expenses">{formatINR(row.expenses)}</td>
                    <td className={row.net >= 0 ? 'income' : 'expense'}>
                      <span className="sr-only">Net </span>
                      {row.net > 0 ? '+' : ''}
                      {formatINR(row.net)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pager page={current} size={PAGE_SIZE} total={table.length} onChange={setPage} />
          </>
        )}
      </section>
    </div>
  );
}
