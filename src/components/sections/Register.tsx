import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { CheckCircleIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { races } from '../../data/content';
import styles from './Register.module.css';

// ── Types ─────────────────────────────────────────────────────
interface FormData {
  name: string;
  email: string;
  phone: string;
  race: string;
  gender: string;
  age: string;
  city: string;
  tshirt: string;
  emergencyContact: string;
  healthDeclaration: boolean;
  transactionId: string;
}

const initial: FormData = {
  name: '', email: '', phone: '', race: '',
  gender: '', age: '', city: '', tshirt: '',
  emergencyContact: '', healthDeclaration: false, transactionId: '',
};

// Steps: 0=Race  1=Details  2=T-Shirt  3=Confirm  (4=Success)
const STEP_LABELS = ['Race', 'Details', 'T-Shirt', 'Confirm'];
const TSHIRT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];

// Replace with your actual Google Form link
const PAYMENT_FORM_URL = 'https://forms.gle/REPLACE_WITH_YOUR_GOOGLE_FORM_ID';

// ── Confetti burst ─────────────────────────────────────────────
function fireConfetti() {
  const count = 220;
  const defaults = { origin: { y: 0.6 } };
  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
  }
  fire(0.25, { spread: 26, startVelocity: 55, colors: ['#1B4965', '#CAA968', '#22c55e'] });
  fire(0.20, { spread: 60, colors: ['#1B4965', '#CAA968'] });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.10, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.10, { spread: 120, startVelocity: 45 });
}

// ── Component ─────────────────────────────────────────────────
export default function Register() {
  const [step, setStep]       = useState(0);
  const [form, setForm]       = useState<FormData>(initial);
  const [loading, setLoading] = useState(false);
  const [dir, setDir]         = useState(1);
  const { ref, inView }       = useInView({ triggerOnce: true, threshold: 0.1 });

  const set = useCallback((field: keyof FormData, value: string | boolean) => {
    setForm((f) => ({ ...f, [field]: value }));
  }, []);

  const selectedRace = races.find((r) => r.id === form.race);

  // ── Step validation ───────────────────────────────────────
  const canNext = () => {
    if (step === 0) return !!form.race;
    if (step === 1) return !!(form.name && form.email && form.phone && form.gender && form.age && form.city);
    if (step === 2) return !!form.tshirt;
    return true;
  };

  // ── Submit (step 3 → step 4) ─────────────────────────────
  const handleSubmit = async () => {
    if (!form.healthDeclaration) {
      toast.error('Please accept the declaration to continue.');
      return;
    }
    if (form.transactionId.trim().length < 6) {
      toast.error('Please enter a valid Transaction ID.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error((err as { error?: string }).error || 'Registration failed');
      }
      setStep(4);
      setTimeout(fireConfetti, 300);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Slide variants ────────────────────────────────────────
  const variants = {
    enter:  (d: number) => ({ opacity: 0, x: d > 0 ? 48 : -48 }),
    center: { opacity: 1, x: 0 },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -48 : 48 }),
  };

  const goNext = () => {
    if (!canNext()) { toast.error('Please fill in all required fields.'); return; }
    setDir(1);
    setStep((s) => s + 1);
  };
  const goPrev = () => { setDir(-1); setStep((s) => s - 1); };

  return (
    <section id="register" className={styles.section} ref={ref}>
      <div className={styles.inner}>

        {/* ── Header ─────────────────────────────────────────── */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.eyebrow}>Limited Spots</span>
          <h2 className={styles.heading}>Register for ATAL RUN 2026</h2>
          <p className={styles.subheading}>Secure your bib in under 3 minutes. Spots fill fast.</p>
        </motion.div>

        {/* ── Card ───────────────────────────────────────────── */}
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          {/* Step bar */}
          {step < 4 && (
            <div className={styles.stepBar}>
              {STEP_LABELS.map((label, i) => (
                <div
                  key={label}
                  className={[
                    styles.stepItem,
                    i <= step ? styles.stepActive : '',
                    i < step  ? styles.stepDone  : '',
                  ].join(' ')}
                >
                  <div className={styles.stepCircle}>
                    {i < step
                      ? <CheckCircleIcon className={styles.stepCheck} />
                      : <span>{i + 1}</span>}
                  </div>
                  <span className={styles.stepLabel}>{label}</span>
                  {i < STEP_LABELS.length - 1 && (
                    <div className={`${styles.stepLine} ${i < step ? styles.stepLineDone : ''}`} />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Step content */}
          <div className={styles.stepContent}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.26, ease: 'easeOut' }}
              >

                {/* ──── STEP 0 — Race ─────────────────────────── */}
                {step === 0 && (
                  <div>
                    <p className={styles.stepTitle}>Choose Your Distance</p>
                    <div className={styles.raceCards}>
                      {races.map((race) => {
                        const sel = form.race === race.id;
                        return (
                          <button
                            key={race.id}
                            type="button"
                            className={`${styles.raceCard} ${sel ? styles.raceCardSelected : ''}`}
                            onClick={() => set('race', race.id)}
                            style={{ '--rc': race.color } as React.CSSProperties}
                          >
                            <div className={styles.raceAccentBar} />
                            <span className={styles.raceEmoji}>{race.emoji}</span>
                            <div className={styles.raceInfo}>
                              <span className={styles.raceDist}>{race.distance} {race.unit}</span>
                              <span className={styles.raceName}>{race.title}</span>
                            </div>
                            <div className={styles.raceRight}>
                              <span className={styles.racePrice}>₹{race.price}</span>
                              {race.badge && <span className={styles.raceBadge}>{race.badge}</span>}
                            </div>
                            {sel && <CheckCircleIcon className={styles.raceCheck} />}
                          </button>
                        );
                      })}
                    </div>
                    <p className={styles.raceNote}>
                      🏅 All registrations include finisher medal, chip timing &amp; hydration support.
                    </p>
                  </div>
                )}

                {/* ──── STEP 1 — Details ──────────────────────── */}
                {step === 1 && (
                  <div>
                    <p className={styles.stepTitle}>Your Details</p>
                    <div className={styles.formGrid}>
                      {([
                        { id: 'f-name',  label: 'Full Name',       type: 'text',   field: 'name',             req: true  },
                        { id: 'f-email', label: 'Email Address',    type: 'email',  field: 'email',            req: true  },
                        { id: 'f-phone', label: 'Phone Number',     type: 'tel',    field: 'phone',            req: true  },
                        { id: 'f-age',   label: 'Age',              type: 'number', field: 'age',              req: true  },
                        { id: 'f-city',  label: 'City',             type: 'text',   field: 'city',             req: true  },
                        { id: 'f-emer',  label: 'Emergency Contact',type: 'tel',    field: 'emergencyContact', req: false },
                      ] as const).map(({ id, label, type, field, req }) => (
                        <div className={styles.fieldGroup} key={id}>
                          <label className={styles.fieldLabel} htmlFor={id}>
                            {label}{req && <span className={styles.req}> *</span>}
                          </label>
                          <input
                            id={id}
                            type={type}
                            className={styles.input}
                            value={form[field] as string}
                            onChange={(e) => set(field, e.target.value)}
                            min={type === 'number' ? '10' : undefined}
                            max={type === 'number' ? '90' : undefined}
                          />
                        </div>
                      ))}
                      <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel} htmlFor="f-gender">
                          Gender<span className={styles.req}> *</span>
                        </label>
                        <select
                          id="f-gender"
                          className={`${styles.input} ${styles.select}`}
                          value={form.gender}
                          onChange={(e) => set('gender', e.target.value)}
                        >
                          <option value="">Select…</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="nonbinary">Non-binary</option>
                          <option value="prefer_not">Prefer not to say</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* ──── STEP 2 — T-Shirt ──────────────────────── */}
                {step === 2 && (
                  <div>
                    <p className={styles.stepTitle}>T-Shirt Size</p>
                    <p className={styles.sizeNote}>Pick your size — included with every registration.</p>
                    <div className={styles.sizeGrid}>
                      {TSHIRT_SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`${styles.sizeBtn} ${form.tshirt === s ? styles.sizeBtnSel : ''}`}
                          onClick={() => set('tshirt', s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <p className={styles.sizeHint}>
                      Size chart — XS: 34" · S: 36" · M: 38" · L: 40" · XL: 42" · XXL: 44" · 3XL: 46"
                    </p>
                  </div>
                )}

                {/* ──── STEP 3 — Confirm ──────────────────────── */}
                {step === 3 && (
                  <div>
                    <p className={styles.stepTitle}>Review &amp; Confirm</p>

                    {/* Registration summary */}
                    <div className={styles.reviewCard}>
                      {selectedRace && (
                        <div className={styles.reviewRace} style={{ '--rc': selectedRace.color } as React.CSSProperties}>
                          <span className={styles.reviewRaceEmoji}>{selectedRace.emoji}</span>
                          <div>
                            <strong>{selectedRace.distance} {selectedRace.unit}</strong>
                            <span>{selectedRace.title}</span>
                          </div>
                          <span className={styles.reviewPrice}>₹{selectedRace.price}</span>
                        </div>
                      )}
                      <div className={styles.reviewGrid}>
                        {(
                          [
                            ['Name', form.name],
                            ['Email', form.email],
                            ['Phone', form.phone],
                            ['Age', form.age],
                            ['Gender', form.gender],
                            ['City', form.city],
                            ['T-Shirt', form.tshirt],
                            ...(form.emergencyContact ? [['Emergency', form.emergencyContact]] : []),
                          ] as [string, string][]
                        ).map(([label, value]) => (
                          <div key={label} className={styles.reviewRow}>
                            <span className={styles.reviewLabel}>{label}</span>
                            <span className={styles.reviewValue}>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Payment instructions via Google Form */}
                    <div className={styles.paySection}>
                      <div className={styles.paySectionHead}>
                        <span className={styles.paySectionIcon}>💳</span>
                        <div>
                          <strong>Complete Your Payment</strong>
                          <p>
                            The Google Form below contains UPI payment details and instructions.
                            Make your payment, upload the screenshot there, then enter your
                            Transaction ID below.
                          </p>
                        </div>
                      </div>
                      <a
                        href={PAYMENT_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.payFormBtn}
                      >
                        Open Payment Form ↗
                      </a>
                    </div>

                    {/* Transaction ID */}
                    <div className={styles.fieldGroup} style={{ marginTop: '20px' }}>
                      <label className={styles.fieldLabel} htmlFor="f-txn">
                        Transaction / UTR ID<span className={styles.req}> *</span>
                      </label>
                      <input
                        id="f-txn"
                        className={styles.input}
                        value={form.transactionId}
                        onChange={(e) => set('transactionId', e.target.value)}
                        placeholder="e.g. 423610987654"
                        minLength={6}
                      />
                      <p className={styles.inputHint}>
                        12-digit UTR reference number shown in your payment app after a successful transfer.
                      </p>
                    </div>

                    {/* Consent checkbox */}
                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={form.healthDeclaration}
                        onChange={(e) => set('healthDeclaration', e.target.checked)}
                      />
                      <span>
                        I am medically fit to participate, accept the{' '}
                        <a href="#" className={styles.termsLink}>terms &amp; conditions</a>, and confirm
                        that payment of <strong>₹{selectedRace?.price}</strong> is complete and the
                        screenshot has been submitted via the form above.
                      </span>
                    </label>
                  </div>
                )}

                {/* ──── STEP 4 — Success ──────────────────────── */}
                {step === 4 && (
                  <div className={styles.success}>
                    <div className={styles.successIcon}>🎉</div>
                    <h3 className={styles.successHeading}>You're In!</h3>
                    <p className={styles.successText}>
                      Welcome, <strong>{form.name}</strong>! Your registration is received.
                      A confirmation will be sent to <strong>{form.email}</strong> once payment is verified (within 24 hrs).
                    </p>
                    <div className={styles.successDetails}>
                      <div className={styles.successRow}>
                        <span>Race</span>
                        <strong>{selectedRace?.distance} {selectedRace?.unit} — {selectedRace?.title}</strong>
                      </div>
                      <div className={styles.successRow}>
                        <span>T-Shirt</span>
                        <strong>{form.tshirt}</strong>
                      </div>
                      <div className={styles.successRow}>
                        <span>Transaction ID</span>
                        <strong>{form.transactionId}</strong>
                      </div>
                    </div>
                    <div className={styles.successBib}>🏃 See you at the start line!</div>
                    <button
                      type="button"
                      className={styles.resetBtn}
                      onClick={() => { setForm(initial); setStep(0); }}
                    >
                      Register Another Person
                    </button>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Navigation ───────────────────────────────────── */}
          {step < 4 && (
            <div className={styles.navBtns}>
              {step > 0
                ? <button type="button" className={styles.btnBack} onClick={goPrev}>
                    <ChevronLeftIcon className={styles.btnIcon} /> Back
                  </button>
                : <div />}
              {step < 3
                ? <button type="button" className={styles.btnNext} onClick={goNext}>
                    Continue <ChevronRightIcon className={styles.btnIcon} />
                  </button>
                : <button type="button" className={styles.btnSubmit} onClick={handleSubmit} disabled={loading}>
                    {loading
                      ? <span className={styles.spinner} />
                      : <><CheckCircleIcon className={styles.btnIcon} /> Confirm Registration</>}
                  </button>}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
