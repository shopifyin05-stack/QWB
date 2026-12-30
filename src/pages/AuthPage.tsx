import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Bookmark, Lock, Mail } from 'lucide-react';
import { MarkerUnderline } from '../components/Icons';
import { RecoveryBanner } from '../components/RecoveryBanner';
import { triggerHaptic } from '../utils/feedback';

interface AuthPageProps {
  initialEmail?: string;
  backLabel?: string;
  onBack: () => void;
  onVerified: (email: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialEmail = '',
  backLabel = 'Back',
  onBack,
  onVerified,
}) => {
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState(initialEmail);
  const [emailError, setEmailError] = useState('');
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [expiredPreview, setExpiredPreview] = useState(false);
  const [otpFocused, setOtpFocused] = useState(false);
  const [resentNotice, setResentNotice] = useState(false);
  const otpRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 'code') {
      setTimeout(() => otpRef.current?.focus(), 60);
    }
  }, [step]);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      triggerHaptic('error');
      setEmailError('Please enter a valid email address.');
      return;
    }
    triggerHaptic('tap');
    setEmailError('');
    setExpiredPreview(false);
    setCode('');
    setCodeError('');
    setStep('code');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (expiredPreview) {
      triggerHaptic('error');
      setCodeError('Request a new code before continuing.');
      return;
    }
    const clean = code.replace(/\D/g, '');
    if (clean.length !== 6) {
      triggerHaptic('error');
      setCodeError('Enter the 6-digit verification code (any 6 digits work in this demo).');
      otpRef.current?.focus();
      return;
    }
    triggerHaptic('success');
    setCodeError('');
    onVerified(email.trim());
  };

  const handleResend = () => {
    setExpiredPreview(false);
    setCode('');
    setCodeError('');
    setResentNotice(true);
    setTimeout(() => setResentNotice(false), 3500);
    otpRef.current?.focus();
  };

  const activeBox = Math.min(code.length, 5);

  return (
    <div className="bg-graph-page flex min-h-[calc(100dvh-71px)] items-start justify-center px-4 py-6 sm:px-6 md:items-center md:py-10 lg:px-8">
      {/* Mobile dedicated centered layout for verification code matching Screen 14b */}
      {step === 'code' && (
        <div className="qwb-tab-enter w-full max-w-[420px] py-2 text-center md:hidden">
          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setStep('email')}
              className="mb-2 inline-flex min-h-[40px] items-center gap-1.5 text-[0.98rem] font-bold text-action"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              <span>Back</span>
            </button>
          </div>

          <img
            src="/images/auth-mobile-hero.png"
            alt="NEET UG and JEE Main books with a verified email envelope"
            width={464}
            height={338}
            className="mx-auto h-auto max-h-[225px] w-auto object-contain"
          />

          <h1 className="mt-3 font-display text-[2.1rem] font-extrabold leading-tight text-ink">
            Check your{' '}
            <MarkerUnderline offsetClass="-bottom-[0.12em]">email</MarkerUnderline>
          </h1>

          <p className="mt-3 text-[1rem] text-ink-secondary">
            Enter the 6-digit code we sent to
            <br />
            <span className="font-bold text-ink">{email}</span>{' '}
            <button
              type="button"
              onClick={() => setStep('email')}
              className="font-bold text-action underline underline-offset-2"
            >
              Change
            </button>
          </p>

          {expiredPreview ? (
            <div className="mt-5 text-left">
              <RecoveryBanner stateKey="email-expired" onAction={handleResend} />
            </div>
          ) : (
            <form onSubmit={handleVerify} className="mt-6">
              <label htmlFor="otp-mobile" className="visually-hidden">
                6-digit verification code
              </label>
              <div className="relative mx-auto flex max-w-[360px] justify-center gap-2">
                <input
                  id="otp-mobile"
                  ref={otpRef}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={code}
                  onFocus={() => setOtpFocused(true)}
                  onBlur={() => setOtpFocused(false)}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setCode(digits);
                    if (codeError) setCodeError('');
                  }}
                  aria-describedby={codeError ? 'otp-err-mob' : 'otp-hint-mob'}
                  className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
                />
                {Array.from({ length: 6 }).map((_, idx) => {
                  const char = code[idx] || '';
                  const isActive = otpFocused && idx === activeBox && code.length < 6;
                  return (
                    <div
                      key={idx}
                      aria-hidden="true"
                      className={`flex h-14 flex-1 items-center justify-center rounded-[10px] bg-white font-display text-[1.45rem] font-extrabold text-ink transition ${
                        isActive
                          ? 'border-2 border-action ring-2 ring-action/20'
                          : char
                            ? 'border-2 border-action/65'
                            : 'border border-[#7C8CA8]'
                      }`}
                    >
                      {char ? (
                        <span key={`${idx}-${char}`} className="qwb-otp-digit">
                          {char}
                        </span>
                      ) : isActive ? (
                        <span className="h-6 w-[2px] animate-pulse bg-action" />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {codeError && (
                <p id="otp-err-mob" role="alert" className="mt-2.5 text-[0.88rem] font-semibold text-danger">
                  {codeError}
                </p>
              )}

              <button type="submit" className="btn-primary mt-6 w-full text-[1.05rem]">
                <span>Verify and continue</span>
                <span aria-hidden="true">→</span>
              </button>

              <p id="otp-hint-mob" className="mt-2.5 text-[0.82rem] text-ink-muted">
                Demo: enter any 6 digits (e.g. 123456)
              </p>

              <div className="mt-4 flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-[1rem] font-bold text-action underline underline-offset-4"
                >
                  Resend code
                </button>
                {resentNotice && (
                  <span role="status" className="text-[0.85rem] font-semibold text-success">
                    A fresh 6-digit code was sent.
                  </span>
                )}
              </div>

              <div className="mt-7 flex items-center justify-center gap-2 text-[0.94rem] text-ink">
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Use this email to access your <em>library later.</em>
                </span>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Desktop split card (Screens 08 & 09) + Mobile Step 1 Email Entry */}
      <div
        className={`w-full max-w-[1060px] overflow-hidden rounded-[20px] border border-[#C6D4EC] bg-white shadow-card md:grid md:grid-cols-12 ${
          step === 'code' ? 'hidden md:grid' : 'grid'
        }`}
      >
        {/* Left royal-blue art panel matching Screens 08 & 09 */}
        <div className="bg-graph-blue relative hidden flex-col justify-between overflow-hidden pt-10 text-white md:col-span-6 md:flex">
          <div className="relative z-10 px-9 pt-2 lg:px-11">
            <h2 className="font-display text-[2.2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white lg:text-[2.65rem]">
              One account for
              <br />
              every{' '}
              <MarkerUnderline offsetClass="-bottom-[0.14em]">pack.</MarkerUnderline>
            </h2>
          </div>

          <div className="relative z-10 mt-2">
            <img
              src="/images/auth-panel-art.png"
              alt="NEET UG and JEE Main question bank books with verified envelope and QWB mug"
              width={774}
              height={554}
              className="block h-auto w-full object-cover object-bottom"
            />
          </div>
        </div>

        {/* Right clean white auth form panel */}
        <div className="flex flex-col justify-center p-6 sm:p-10 md:col-span-6 lg:p-12">
          <button
            type="button"
            onClick={() => (step === 'code' ? setStep('email') : onBack())}
            className="mb-4 inline-flex min-h-[38px] w-fit items-center gap-1.5 rounded-lg text-[1rem] font-bold text-action hover:underline"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
            <span>{step === 'code' ? 'Back' : backLabel}</span>
          </button>

          {step === 'email' ? (
            <form onSubmit={handleSendCode} noValidate>
              <h1 className="font-display text-[2rem] font-extrabold leading-[1.1] text-ink lg:text-[2.55rem]">
                Log in or sign up
              </h1>
              <p className="mt-3 max-w-[38ch] text-[1.06rem] leading-relaxed text-ink-secondary">
                Use the email where you want to receive your question bank.
              </p>

              <div className="mt-7">
                <label
                  htmlFor="auth-email"
                  className="mb-2 block text-[1rem] font-extrabold text-ink"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-secondary"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="student@example.com"
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'auth-email-err' : undefined}
                    className={`min-h-[54px] w-full rounded-[10px] border-2 bg-white pl-12 pr-4 text-[1.04rem] font-medium text-ink placeholder:text-ink-muted focus:outline-none ${
                      emailError
                        ? 'border-danger focus:border-danger'
                        : 'border-action focus:border-action focus:ring-2 focus:ring-action/20'
                    }`}
                  />
                </div>
                {emailError && (
                  <p id="auth-email-err" role="alert" className="qwb-shake mt-2 text-[0.9rem] font-semibold text-danger">
                    {emailError}
                  </p>
                )}
              </div>

              <button type="submit" className="btn-primary mt-5 w-full text-[1.06rem]">
                <span>Send code</span>
                <span aria-hidden="true">→</span>
              </button>

              <p className="mt-3.5 text-center text-[0.98rem] text-ink-secondary">
                We’ll email you a 6-digit code.
              </p>

              <div className="my-7 border-t border-[#DCE4F2]" />

              <div className="flex items-center gap-2.5 text-[0.98rem] font-medium text-ink">
                <Bookmark className="h-5 w-5 shrink-0 text-ink" strokeWidth={2} aria-hidden="true" />
                <span>Use this email to access your library later.</span>
              </div>
            </form>
          ) : (
            <div>
              <h1 className="font-display text-[2rem] font-extrabold leading-[1.1] text-ink lg:text-[2.55rem]">
                Check your email
              </h1>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-secondary">
                Enter the 6-digit code we sent to
                <br />
                <span className="font-bold text-ink">{email}</span>
                <button
                  type="button"
                  onClick={() => setStep('email')}
                  className="ml-2.5 font-bold text-action underline underline-offset-2 hover:text-action-hover"
                >
                  Change
                </button>
              </p>

              {expiredPreview ? (
                <div className="mt-6">
                  <RecoveryBanner stateKey="email-expired" onAction={handleResend} />
                </div>
              ) : (
                <form onSubmit={handleVerify} className="mt-7">
                  <label htmlFor="otp-desktop" className="visually-hidden">
                    6-digit verification code
                  </label>
                  <div className="relative flex justify-between gap-2.5 sm:gap-3">
                    <input
                      id="otp-desktop"
                      ref={otpRef}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      enterKeyHint="done"
                      maxLength={6}
                      value={code}
                      onFocus={() => setOtpFocused(true)}
                      onBlur={() => setOtpFocused(false)}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
                        setCode(digits);
                        if (codeError) setCodeError('');
                      }}
                      aria-describedby={codeError ? 'otp-err-desk' : 'otp-hint-desk'}
                      className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
                    />
                    {Array.from({ length: 6 }).map((_, idx) => {
                      const char = code[idx] || '';
                      const isActive = otpFocused && idx === activeBox && code.length < 6;
                      return (
                        <div
                          key={idx}
                          aria-hidden="true"
                          className={`flex h-16 flex-1 items-center justify-center rounded-[12px] bg-white font-display text-[1.6rem] font-extrabold text-ink transition ${
                            isActive
                              ? 'border-2 border-action ring-2 ring-action/15'
                              : char
                                ? 'border-2 border-action/65'
                                : 'border border-[#7C8CA8]'
                          }`}
                        >
                          {char ? (
                            <span key={`${idx}-${char}`} className="qwb-otp-digit">
                              {char}
                            </span>
                          ) : isActive ? (
                            <span className="h-7 w-[2.5px] animate-pulse bg-action" />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  {codeError && (
                    <p id="otp-err-desk" role="alert" className="mt-2.5 text-[0.9rem] font-semibold text-danger">
                      {codeError}
                    </p>
                  )}

                  <button type="submit" className="btn-primary mt-6 w-full text-[1.06rem]">
                    <span>Verify and continue</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[0.98rem] text-ink-secondary">
                    <span>Didn’t get a code?</span>
                    <button
                      type="button"
                      onClick={handleResend}
                      className="font-bold text-action underline underline-offset-2 hover:text-action-hover"
                    >
                      Resend code
                    </button>
                  </div>

                  {resentNotice && (
                    <p role="status" className="mt-2 text-center text-[0.88rem] font-semibold text-success">
                      New 6-digit code sent to {email}.
                    </p>
                  )}

                  <p id="otp-hint-desk" className="mt-2 text-center text-[0.8rem] text-ink-muted">
                    Demo: enter any 6 digits (e.g. 123456) ·{' '}
                    <button
                      type="button"
                      onClick={() => setExpiredPreview(true)}
                      className="underline hover:text-ink"
                    >
                      Preview expired code
                    </button>
                  </p>
                </form>
              )}

              <div className="my-7 border-t border-[#DCE4F2]" />

              <div className="flex items-center gap-2.5 text-[0.98rem] font-medium text-ink">
                <Bookmark className="h-5 w-5 shrink-0 text-ink" strokeWidth={2} aria-hidden="true" />
                <span>Use this email to access your library later.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
