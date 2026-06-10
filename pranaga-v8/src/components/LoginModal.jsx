import { useState, useEffect } from 'react';
import { X, Eye, EyeOff, Zap, ArrowRight, Lock } from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1',  flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+971',flag: '🇦🇪', name: 'UAE' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+86', flag: '🇨🇳', name: 'China' },
];

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePhone(phone) {
  return /^\d{7,15}$/.test(phone.replace(/\s/g, ''));
}
function validatePassword(pw) {
  // min 8 chars, 1 uppercase, 1 number
  return pw.length >= 8 && /[A-Z]/.test(pw) && /\d/.test(pw);
}

export default function LoginModal({ isOpen, onClose }) {
  const [tab, setTab] = useState('login');
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [touched, setTouched] = useState({});

  // Sign In form
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  // Sign Up form
  const [signupForm, setSignupForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    password: '',
    confirmPassword: '',
    gender: '',
  });

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSuccess(false);
      setLoading(false);
      setTouched({});
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const markTouched = (field) => setTouched(t => ({ ...t, [field]: true }));

  // Validation errors for signup
  const errors = {
    firstName: !signupForm.firstName.trim() ? 'First name is required' : '',
    lastName: !signupForm.lastName.trim() ? 'Last name is required' : '',
    email: !signupForm.email.trim()
      ? 'Email is required'
      : !validateEmail(signupForm.email)
      ? 'Enter a valid email address'
      : '',
    phone: !signupForm.phone.trim()
      ? 'Mobile number is required'
      : !validatePhone(signupForm.phone)
      ? 'Enter a valid mobile number'
      : '',
    password: !signupForm.password
      ? 'Password is required'
      : !validatePassword(signupForm.password)
      ? 'Min 8 chars, 1 uppercase letter & 1 number'
      : '',
    confirmPassword: !signupForm.confirmPassword
      ? 'Please confirm your password'
      : signupForm.confirmPassword !== signupForm.password
      ? 'Passwords do not match'
      : '',
    gender: !signupForm.gender ? 'Please select a gender' : '',
  };

  const signupValid = Object.values(errors).every(e => !e);

  // Login validation
  const loginErrors = {
    email: !loginForm.email.trim() ? 'Email is required' : '',
    password: !loginForm.password ? 'Password is required' : '',
  };
  const loginValid = Object.values(loginErrors).every(e => !e);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setTouched({ lemail: true, lpassword: true });
    if (!loginValid) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); setTimeout(onClose, 1800); }, 1400);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(errors).map(k => [k, true])));
    if (!signupValid) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); setTimeout(onClose, 1800); }, 1400);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-container" role="dialog" aria-modal="true" aria-label="Login to PraNaga">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        {/* Left panel */}
        <div className="modal-left">
          <div className="modal-brand">
            <div className="modal-logo-icon">
              <Zap size={22} strokeWidth={2.5} />
            </div>
            <span className="modal-logo-text">Pra<span>Naga</span></span>
          </div>
          <h2 className="modal-left-title">
            Welcome Back to<br />India's Best Billing Platform
          </h2>
          <ul className="modal-perks">
            {[
              'Instant GST invoices & E-way bills',
              'Real-time inventory tracking',
              'UPI & card payment collection',
              'Works on mobile, desktop & offline',
            ].map((perk, i) => (
              <li key={i} className="modal-perk">
                <span className="perk-dot" />
                {perk}
              </li>
            ))}
          </ul>
          <div className="modal-trusted">
            <span>Trusted by</span>
            <strong>1 Cr+</strong>
            <span>businesses</span>
          </div>
        </div>

        {/* Right form panel */}
        <div className="modal-right">
          {success ? (
            <div className="modal-success">
              <div className="success-icon">✓</div>
              <h3>{tab === 'login' ? 'Welcome back!' : 'Account created!'}</h3>
              <p>Redirecting to your dashboard…</p>
            </div>
          ) : (
            <>
              <div className="modal-tabs">
                <button
                  className={`modal-tab${tab === 'login' ? ' active' : ''}`}
                  onClick={() => { setTab('login'); setTouched({}); }}
                >
                  Sign In
                </button>
                <button
                  className={`modal-tab${tab === 'signup' ? ' active' : ''}`}
                  onClick={() => { setTab('signup'); setTouched({}); }}
                >
                  Create Account
                </button>
              </div>

              {tab === 'login' ? (
                <form className="modal-form" onSubmit={handleLoginSubmit} noValidate>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className={`form-input${touched.lemail && loginErrors.email ? ' input-error' : ''}`}
                      placeholder="email@company.com"
                      value={loginForm.email}
                      onChange={e => setLoginForm({...loginForm, email: e.target.value})}
                      onBlur={() => markTouched('lemail')}
                    />
                    {touched.lemail && loginErrors.email && <span className="error-msg">{loginErrors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <div className="password-wrap">
                      <input
                        type={showPw ? 'text' : 'password'}
                        className={`form-input${touched.lpassword && loginErrors.password ? ' input-error' : ''}`}
                        placeholder="••••••••"
                        value={loginForm.password}
                        onChange={e => setLoginForm({...loginForm, password: e.target.value})}
                        onBlur={() => markTouched('lpassword')}
                      />
                      <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)} aria-label={showPw ? 'Hide password' : 'Show password'}>
                        {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {touched.lpassword && loginErrors.password && <span className="error-msg">{loginErrors.password}</span>}
                  </div>

                  <a href="#" className="forgot-link" onClick={e => e.preventDefault()}>
                    Forgot password?
                  </a>

                  <button type="submit" className={`modal-submit${loading ? ' loading' : ''}`} disabled={loading}>
                    {loading ? <span className="spinner" /> : <><span>Sign In</span><ArrowRight size={16} strokeWidth={2.5} /></>}
                  </button>

                  <div className="modal-divider"><span>or continue with</span></div>

                  <button type="button" className="google-btn" onClick={() => {}}>
                    <svg width="18" height="18" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </button>
                </form>
              ) : (
                <form className="modal-form" onSubmit={handleSignupSubmit} noValidate>
                  {/* First Name + Last Name */}
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        className={`form-input${touched.firstName && errors.firstName ? ' input-error' : ''}`}
                        placeholder="Rajesh"
                        value={signupForm.firstName}
                        onChange={e => setSignupForm({...signupForm, firstName: e.target.value})}
                        onBlur={() => markTouched('firstName')}
                      />
                      {touched.firstName && errors.firstName && <span className="error-msg">{errors.firstName}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        className={`form-input${touched.lastName && errors.lastName ? ' input-error' : ''}`}
                        placeholder="Sharma"
                        value={signupForm.lastName}
                        onChange={e => setSignupForm({...signupForm, lastName: e.target.value})}
                        onBlur={() => markTouched('lastName')}
                      />
                      {touched.lastName && errors.lastName && <span className="error-msg">{errors.lastName}</span>}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className={`form-input${touched.email && errors.email ? ' input-error' : ''}`}
                      placeholder="email@company.com"
                      value={signupForm.email}
                      onChange={e => setSignupForm({...signupForm, email: e.target.value})}
                      onBlur={() => markTouched('email')}
                    />
                    {touched.email && errors.email && <span className="error-msg">{errors.email}</span>}
                  </div>

                  {/* Mobile with country code */}
                  <div className="form-group">
                    <label className="form-label">Mobile Number</label>
                    <div className="phone-wrap">
                      <select
                        className="country-code-select"
                        value={signupForm.countryCode}
                        onChange={e => setSignupForm({...signupForm, countryCode: e.target.value})}
                      >
                        {COUNTRY_CODES.map(c => (
                          <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        className={`form-input phone-input${touched.phone && errors.phone ? ' input-error' : ''}`}
                        placeholder="9999999999"
                        value={signupForm.phone}
                        onChange={e => setSignupForm({...signupForm, phone: e.target.value.replace(/[^\d\s]/g, '')})}
                        onBlur={() => markTouched('phone')}
                      />
                    </div>
                    {touched.phone && errors.phone && <span className="error-msg">{errors.phone}</span>}
                  </div>

                  {/* Gender */}
                  <div className="form-group">
                    <label className="form-label">Gender</label>
                    <div className="gender-group">
                      {['Male', 'Female', 'Other', 'Prefer not to say'].map(g => (
                        <label key={g} className={`gender-option${signupForm.gender === g ? ' selected' : ''}`}>
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={signupForm.gender === g}
                            onChange={() => { setSignupForm({...signupForm, gender: g}); markTouched('gender'); }}
                          />
                          {g}
                        </label>
                      ))}
                    </div>
                    {touched.gender && errors.gender && <span className="error-msg">{errors.gender}</span>}
                  </div>

                  {/* Password */}
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <div className="password-wrap">
                      <input
                        type={showPw ? 'text' : 'password'}
                        className={`form-input${touched.password && errors.password ? ' input-error' : ''}`}
                        placeholder="Min 8 chars, 1 uppercase, 1 number"
                        value={signupForm.password}
                        onChange={e => setSignupForm({...signupForm, password: e.target.value})}
                        onBlur={() => markTouched('password')}
                      />
                      <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)} aria-label={showPw ? 'Hide' : 'Show'}>
                        {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {touched.password && errors.password && <span className="error-msg">{errors.password}</span>}
                    {signupForm.password && !errors.password && (
                      <span className="success-msg">✓ Strong password</span>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="form-group">
                    <label className="form-label">Confirm Password</label>
                    <div className="password-wrap">
                      <input
                        type={showConfirmPw ? 'text' : 'password'}
                        className={`form-input${touched.confirmPassword && errors.confirmPassword ? ' input-error' : ''}${touched.confirmPassword && !errors.confirmPassword && signupForm.confirmPassword ? ' input-success' : ''}`}
                        placeholder="Re-enter password"
                        value={signupForm.confirmPassword}
                        onChange={e => setSignupForm({...signupForm, confirmPassword: e.target.value})}
                        onBlur={() => markTouched('confirmPassword')}
                      />
                      <button type="button" className="pw-toggle" onClick={() => setShowConfirmPw(!showConfirmPw)} aria-label={showConfirmPw ? 'Hide' : 'Show'}>
                        {showConfirmPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {touched.confirmPassword && errors.confirmPassword && <span className="error-msg">{errors.confirmPassword}</span>}
                    {touched.confirmPassword && !errors.confirmPassword && signupForm.confirmPassword && (
                      <span className="success-msg">✓ Passwords match</span>
                    )}
                  </div>

                  <p className="signup-consent">
                    By creating an account, you agree to our{' '}
                    <a href="#" onClick={e => e.preventDefault()}>Terms of Service</a>{' '}
                    and{' '}
                    <a href="#" onClick={e => e.preventDefault()}>Privacy Policy</a>.
                  </p>

                  <button type="submit" className={`modal-submit${loading ? ' loading' : ''}`} disabled={loading}>
                    {loading ? <span className="spinner" /> : <><span>Create Free Account</span><ArrowRight size={16} strokeWidth={2.5} /></>}
                  </button>

                  <div className="modal-divider"><span>or continue with</span></div>

                  <button type="button" className="google-btn" onClick={() => {}}>
                    <svg width="18" height="18" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </button>
                </form>
              )}

              <p className="modal-security">
                <Lock size={12} />
                256-bit SSL encryption. Your data is always secure.
              </p>
            </>
          )}
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15,23,42,0.6);
          backdrop-filter: blur(6px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.2s ease;
        }
        .modal-container {
          background: white;
          border-radius: var(--radius-xl);
          width: 100%;
          max-width: 900px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
          position: relative;
          box-shadow: 0 40px 100px rgba(0,0,0,0.25);
          animation: scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1);
          max-height: 92vh;
          overflow-y: auto;
        }
        @media (max-width: 700px) {
          .modal-container { grid-template-columns: 1fr; max-width: 420px; }
          .modal-left { display: none; }
        }
        .modal-close {
          position: absolute;
          top: 16px; right: 16px;
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          border: none;
          cursor: pointer;
          color: white;
          z-index: 10;
          transition: all 0.18s;
        }
        .modal-close:hover { background: rgba(255,255,255,0.25); }
        @media (max-width: 700px) {
          .modal-close { background: var(--gray-100); color: var(--gray-600); }
          .modal-close:hover { background: var(--gray-200); }
        }

        /* Left Panel */
        .modal-left {
          background: linear-gradient(145deg, #1e40af 0%, #1a56db 60%, #1d4ed8 100%);
          padding: clamp(28px, 4vw, 48px);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .modal-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .modal-logo-icon {
          width: 38px; height: 38px;
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: white;
        }
        .modal-logo-text {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: white;
        }
        .modal-logo-text span { color: rgba(255,255,255,0.7); }
        .modal-left-title {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          color: white;
        }
        .modal-perks { display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .modal-perk {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.85);
        }
        .perk-dot {
          width: 7px; height: 7px;
          background: rgba(255,255,255,0.6);
          border-radius: 50%;
          flex-shrink: 0;
        }
        .modal-trusted {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.7);
          background: rgba(255,255,255,0.1);
          padding: 10px 16px;
          border-radius: var(--radius-md);
        }
        .modal-trusted strong { color: white; font-size: 1rem; }

        /* Right Panel */
        .modal-right {
          padding: clamp(24px, 4vw, 40px);
          display: flex;
          flex-direction: column;
          gap: 16px;
          overflow-y: auto;
        }
        .modal-tabs {
          display: flex;
          background: var(--gray-100);
          border-radius: var(--radius-md);
          padding: 4px;
        }
        .modal-tab {
          flex: 1;
          padding: 9px;
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--gray-500);
          border-radius: calc(var(--radius-md) - 4px);
          transition: all var(--transition);
          cursor: pointer;
          border: none;
          background: none;
          font-family: 'Poppins', sans-serif;
        }
        .modal-tab.active {
          background: white;
          color: var(--blue-600);
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .modal-form { display: flex; flex-direction: column; gap: 12px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 500px) { .form-row { grid-template-columns: 1fr; } }
        .form-group { display: flex; flex-direction: column; gap: 5px; }
        .form-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--gray-600);
        }
        .form-input {
          width: 100%;
          padding: 10px 13px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          font-family: 'Poppins', sans-serif;
          color: var(--gray-800);
          outline: none;
          transition: border-color var(--transition), box-shadow var(--transition);
          background: var(--gray-50);
          box-sizing: border-box;
        }
        .form-input:focus {
          border-color: var(--blue-400);
          background: white;
          box-shadow: 0 0 0 3px rgba(26,86,219,0.1);
        }
        .form-input.input-error {
          border-color: #ef4444 !important;
          background: #fef2f2;
          box-shadow: 0 0 0 3px rgba(239,68,68,0.1) !important;
        }
        .form-input.input-success {
          border-color: #22c55e !important;
          background: #f0fdf4;
        }
        .error-msg {
          font-size: 0.72rem;
          color: #ef4444;
          font-family: 'Poppins', sans-serif;
        }
        .success-msg {
          font-size: 0.72rem;
          color: #22c55e;
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
        }

        /* Phone */
        .phone-wrap { display: flex; gap: 8px; }
        .country-code-select {
          padding: 10px 8px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.83rem;
          font-family: 'Poppins', sans-serif;
          color: var(--gray-700);
          background: var(--gray-50);
          outline: none;
          cursor: pointer;
          min-width: 90px;
          flex-shrink: 0;
          transition: border-color var(--transition);
        }
        .country-code-select:focus { border-color: var(--blue-400); background: white; }
        .phone-input { flex: 1; min-width: 0; }

        /* Gender */
        .gender-group {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .gender-option {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-family: 'Poppins', sans-serif;
          font-weight: 500;
          color: var(--gray-600);
          cursor: pointer;
          transition: all 0.18s;
          background: var(--gray-50);
          user-select: none;
        }
        .gender-option input[type="radio"] { display: none; }
        .gender-option:hover { border-color: var(--blue-300); color: var(--blue-500); background: var(--blue-50); }
        .gender-option.selected {
          border-color: var(--blue-500);
          background: var(--blue-50);
          color: var(--blue-600);
          font-weight: 600;
        }

        /* Password */
        .password-wrap { position: relative; }
        .password-wrap .form-input { padding-right: 44px; }
        .pw-toggle {
          position: absolute;
          right: 12px; top: 50%; transform: translateY(-50%);
          color: var(--gray-400);
          cursor: pointer;
          background: none;
          border: none;
          display: flex;
          align-items: center;
          transition: color var(--transition);
        }
        .pw-toggle:hover { color: var(--blue-500); }
        .forgot-link {
          font-size: 0.8rem;
          color: var(--blue-500);
          font-weight: 600;
          text-align: right;
          text-decoration: none;
          align-self: flex-end;
        }
        .signup-consent {
          font-size: 0.74rem;
          color: var(--gray-400);
          line-height: 1.5;
        }
        .signup-consent a { color: var(--blue-500); text-decoration: none; }
        .modal-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 13px;
          background: var(--blue-500);
          color: white;
          border-radius: var(--radius-full);
          font-size: 0.95rem;
          font-weight: 700;
          font-family: 'Poppins', sans-serif;
          border: none;
          cursor: pointer;
          transition: all var(--transition);
          min-height: 48px;
          margin-top: 4px;
        }
        .modal-submit:hover:not(.loading) {
          background: var(--blue-400);
          transform: translateY(-1px);
          box-shadow: var(--shadow-blue);
        }
        .modal-submit.loading { opacity: 0.8; cursor: not-allowed; }
        .spinner {
          width: 20px; height: 20px;
          border: 2.5px solid rgba(255,255,255,0.4);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .modal-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.78rem;
          color: var(--gray-400);
        }
        .modal-divider::before, .modal-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--gray-200);
        }
        .google-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 11px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-full);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--gray-700);
          background: white;
          cursor: pointer;
          font-family: 'Poppins', sans-serif;
          transition: all var(--transition);
        }
        .google-btn:hover {
          border-color: var(--gray-300);
          background: var(--gray-50);
        }
        .modal-security {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--gray-400);
          justify-content: center;
        }
        .modal-security svg { color: var(--accent-green); }

        /* Success state */
        .modal-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex: 1;
          text-align: center;
          padding: 40px 0;
        }
        .success-icon {
          width: 64px; height: 64px;
          background: var(--accent-green);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.8rem;
          font-weight: 800;
          animation: scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        .modal-success h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--gray-900);
        }
        .modal-success p { font-size: 0.88rem; color: var(--gray-400); }
      `}</style>
    </div>
  );
}
