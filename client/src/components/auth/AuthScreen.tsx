/**
 * Provides the sign-up and sign-in forms shown before the dashboard.
 * Better Auth performs the requests and manages the resulting session cookie.
 */

import { useState } from 'react';
import type { FormEvent } from 'react';

import { authClient } from '../../lib/auth-client';

type AuthMode = 'sign-in' | 'sign-up';

export function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>('sign-in');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSignUp = mode === 'sign-up';

  /**
   * Sends the form to the matching Better Auth email/password endpoint.
   */
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      if (isSignUp) {
        const result = await authClient.signUp.email({
          name: name.trim(),
          email: email.trim(),
          password,
        });

        if (result.error) {
          setErrorMessage(result.error.message || 'Could not create your account.');
        }

        return;
      }

      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (result.error) {
        setErrorMessage(result.error.message || 'Could not sign in.');
      }
    } catch {
      setErrorMessage('Something went wrong. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  /**
   * Switches between registration and sign-in without keeping stale errors.
   */
  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    setErrorMessage('');
  }

  return (
    <main className="auth-screen">
      <section className="auth-panel">
        <div className="auth-brand">
          <div className="brand-mark">R</div>
          <div>
            <strong>ROADMAP TRACKER</strong>
            <span>YOUR PROGRESS, IN ONE PLACE</span>
          </div>
        </div>

        <div className="auth-heading">
          <span className="eyebrow">{isSignUp ? 'GET STARTED' : 'WELCOME BACK'}</span>
          <h1>{isSignUp ? 'Create your account' : 'Pick up where you left off.'}</h1>
          <p>
            {isSignUp
              ? 'Create an account to start organizing your learning journey.'
              : 'Sign in to continue working on your roadmap.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <label className="auth-field">
              <span>Your name</span>
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>
          )}

          <label className="auth-field">
            <span>Email address</span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={isSignUp ? 'At least 8 characters' : 'Enter your password'}
              minLength={8}
              required
            />
          </label>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? 'Please wait...'
              : isSignUp
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>

        <div className="auth-switch">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          <button
            type="button"
            onClick={() => changeMode(isSignUp ? 'sign-in' : 'sign-up')}
          >
            {isSignUp ? 'Sign in' : 'Create one'}
          </button>
        </div>
      </section>

      <aside className="auth-aside">
        <div className="auth-aside-content">
          <span>MAKE PROGRESS VISIBLE</span>
          <h2>Big goals become manageable when you know the next step.</h2>
          <p>
            Keep your learning structured, track what you complete, and build
            momentum one task at a time.
          </p>
        </div>
        <div className="auth-aside-footer">PLAN WITH INTENTION. LEARN WITH CONSISTENCY.</div>
      </aside>
    </main>
  );
}
