'use client';

import ThemeToggle from "../components/common/ThemeToggle";
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { type Session } from '@supabase/supabase-js';
import {
  FiArrowUpRight,
  FiLogOut,
  FiHome,
  FiCheckSquare,
  FiCreditCard,
  FiRefreshCw,
  FiAlertCircle,
} from 'react-icons/fi';
import { Brand } from './components/Orbit';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { Transaction, TransactionType } from '@/lib/financeTypes';
import { calculateMetrics } from '@/lib/financeUtils';
import PasswordScreen from './components/PasswordScreen';
import PersonalAreaHome from './components/PersonalAreaHome';
import DashboardView from './components/DashboardView';
import SummaryView from './components/SummaryView';
import TodoView from './components/TodoView';
import TransactionModal from './components/TransactionModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';

export default function PersonalAreaPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  // Section state: 'home' (Selection page) | 'todo' | 'finance'
  const [activeSection, setActiveSection] = useState<'home' | 'todo' | 'finance'>('home');

  // Finance tab state: 'dashboard' | 'summary'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'summary'>('dashboard');

  // Transactions state (Loaded only when Finance is chosen)
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(false);
  const [hasFetchedTransactions, setHasFetchedTransactions] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Finance modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addModalType, setAddModalType] = useState<TransactionType>('income');
  const [editTarget, setEditTarget] = useState<Transaction | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);

  // Synchronize section with URL search parameter (?section=todo | ?section=finance)
  useEffect(() => {
    const syncFromUrl = () => {
      if (typeof window === 'undefined') return;
      const params = new URLSearchParams(window.location.search);
      const sec = params.get('section');
      if (sec === 'todo' || sec === 'finance') {
        setActiveSection(sec);
      } else {
        setActiveSection('home');
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const navigateToSection = (section: 'home' | 'todo' | 'finance') => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (section === activeSection) return;
    setActiveSection(section);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (section === 'home') {
        url.searchParams.delete('section');
      } else {
        url.searchParams.set('section', section);
      }
      window.history.pushState({}, '', url.toString());
    }
  };

  // Check Supabase session on mount
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setIsCheckingSession(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsCheckingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setIsCheckingSession(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Strict email validation to guard against unauthorized sessions
  const financeLoginEmail = process.env.NEXT_PUBLIC_FINANCE_LOGIN_EMAIL;
  useEffect(() => {
    if (session && financeLoginEmail) {
      const userEmail = session.user?.email;
      if (userEmail && userEmail.toLowerCase() !== financeLoginEmail.toLowerCase()) {
        supabase?.auth.signOut();
        setSession(null);
      }
    }
  }, [session, financeLoginEmail]);

  // Fetch transactions only when user enters Finance
  const fetchTransactions = useCallback(async () => {
    if (!supabase) return;

    try {
      setIsLoadingTransactions(true);
      setFetchError(null);

      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('transaction_date', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) {
        setFetchError(error.message || 'Failed to load transactions.');
      } else {
        setTransactions((data as Transaction[]) || []);
        setHasFetchedTransactions(true);
      }
    } catch {
      setFetchError('Could not reach the database. Please verify your connection.');
    } finally {
      setIsLoadingTransactions(false);
    }
  }, []);

  // Trigger transaction fetching strictly when in Finance section
  useEffect(() => {
    if (session && activeSection === 'finance' && !hasFetchedTransactions) {
      fetchTransactions();
    }
  }, [session, activeSection, hasFetchedTransactions, fetchTransactions]);

  // Handle Logout: clear session, state, and URL
  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setTransactions([]);
    setHasFetchedTransactions(false);
    setActiveSection('home');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('section');
      window.history.replaceState({}, '', url.toString());
    }
  };

  // Open Add Transaction modal
  const handleOpenAddModal = (type: TransactionType) => {
    setAddModalType(type);
    setIsAddModalOpen(true);
  };

  // Calculate finance metrics only for the Finance view
  const metrics = useMemo(() => calculateMetrics(transactions), [transactions]);

  useEffect(() => {
    setEditTarget(null);
    setDeleteTarget(null);
    setIsAddModalOpen(false);
  }, [activeSection]);

  // Checking session loading state
  if (isCheckingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-foreground" />
      </div>
    );
  }

  // Step 1: Unauthenticated -> show only the clean login screen
  if (!session) {
    return <PasswordScreen />;
  }

  const links = [
    { id: 'home', label: 'Home', icon: FiHome },
    { id: 'todo', label: 'To-do', icon: FiCheckSquare },
    { id: 'finance', label: 'Finance', icon: FiCreditCard },
  ] as const;

  return (
    <div className="workspace">
      <a className="skip" href="#personal-content">
        Skip to content
      </a>
      <header className="side">
        <Brand />
        <nav aria-label="Personal area">
          {links.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              aria-current={activeSection === id ? 'page' : undefined}
              onClick={() => navigateToSection(id)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </nav>
        <div className="account">
          <ThemeToggle />
          <Link href="/" aria-label="Back to portfolio">
            <FiArrowUpRight />
            <span>Portfolio</span>
          </Link>
          <button onClick={handleLogout} aria-label="Log out">
            <FiLogOut />
            <span>Log out</span>
          </button>
        </div>
      </header>
      <main id="personal-content" key={activeSection}>
        {activeSection === 'home' && <PersonalAreaHome onSelectSection={navigateToSection} />}
        {activeSection === 'todo' && <TodoView session={session} />}
        {activeSection === 'finance' && (
          <>
            <div className="page-heading">
              <h1>Finance</h1>
              <button
                className="icon-btn refresh"
                onClick={fetchTransactions}
                disabled={isLoadingTransactions}
                aria-label="Refresh data"
                title="Refresh data"
              >
                <FiRefreshCw className={isLoadingTransactions ? 'animate-spin' : ''} />
              </button>
              <nav className="switch" aria-label="Finance view">
                {(['dashboard', 'summary'] as const).map((tab) => (
                  <button key={tab} aria-pressed={tab === activeTab} onClick={() => setActiveTab(tab)}>
                    {tab}
                  </button>
                ))}
              </nav>
            </div>
            {fetchError && (
              <div role="alert">
                <FiAlertCircle />
                {fetchError}
                <button onClick={fetchTransactions}>Retry</button>
              </div>
            )}
            {!hasFetchedTransactions && !fetchError ? (
              <div role="status" className="loading">
                Loading transactions…
              </div>
            ) : (
              hasFetchedTransactions &&
              (activeTab === 'dashboard' ? (
                <DashboardView
                  metrics={metrics}
                  transactions={transactions}
                  onOpenAddModal={handleOpenAddModal}
                  onOpenEditModal={setEditTarget}
                  onRequestDelete={setDeleteTarget}
                />
              ) : (
                <SummaryView
                  metrics={metrics}
                  transactions={transactions}
                  dob={
                    session.user.user_metadata?.dob ||
                    (process.env.NODE_ENV === 'development' ? '2004-06-24' : undefined)
                  }
                />
              ))
            )}
          </>
        )}
      </main>
      {(isAddModalOpen || editTarget) && (
        <TransactionModal
          transaction={editTarget}
          initialType={editTarget?.type ?? addModalType}
          onClose={() => {
            setEditTarget(null);
            setIsAddModalOpen(false);
          }}
          onSuccess={fetchTransactions}
        />
      )}
      {deleteTarget && (
        <DeleteConfirmModal
          transaction={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onDeleted={fetchTransactions}
        />
      )}
    </div>
  );
}
