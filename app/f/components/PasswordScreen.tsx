'use client';

import ThemeToggle from "../../components/common/ThemeToggle";
import React, { useState } from 'react';
import { Brand, Planet } from './Orbit';
import Link from 'next/link';
import { FiLock, FiArrowRight, FiArrowLeft, FiEye, FiEyeOff } from 'react-icons/fi';
import { supabase, financeLoginEmail, isSupabaseConfigured } from '@/lib/supabaseClient';

export default function PasswordScreen() {
  const [email, setEmail] = useState(financeLoginEmail || '');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const needsEmailInput = !financeLoginEmail;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const targetEmail = (financeLoginEmail || email).trim();

    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage('Supabase is not configured.');
      return;
    }

    if (!targetEmail) {
      setErrorMessage('Please enter an email address.');
      return;
    }

    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    try {
      setIsLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email: targetEmail,
        password: password,
      });

      if (error || !data?.session) {
        setErrorMessage(error?.message || 'Invalid credentials.');
      }
    } catch {
      setErrorMessage('Authentication failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const [visible, setVisible] = useState(false);
  return (
    <main className="lock-screen">
      <div className="lock-scene">
        <Planet />
      </div>
      <div className="lock-content">
        <div className="lock-heading"><Brand /><ThemeToggle /></div>
        <h1>Welcome back.</h1>
        {isSupabaseConfigured ? (
          <form onSubmit={handleSubmit}>
            {needsEmailInput && (
              <label>
                Email
                <input
                  type="email"
                  value={email}
                  autoComplete="email"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
            )}
            <label htmlFor="personal-area-password">Password</label>
            <div className="password-input">
              <FiLock />
              <input
                type={visible ? 'text' : 'password'}
                id="personal-area-password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="icon-btn"
                aria-label={visible ? 'Hide password' : 'Show password'}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errorMessage && <p role="alert">{errorMessage}</p>}
            <button className="primary" disabled={isLoading}>
              {isLoading ? 'Unlocking…' : 'Unlock'} <FiArrowRight />
            </button>
          </form>
        ) : (
          <p role="alert">Supabase environment variables are missing.</p>
        )}
        <Link href="/">
          <FiArrowLeft />
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
