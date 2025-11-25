'use client';

import { useState } from 'react';

export default function PVMSkaiciuokle() {
  // VAT Calculator State
  const [amount, setAmount] = useState('');
  const [vatMode, setVatMode] = useState('exclude'); // exclude or add
  const [vatRate, setVatRate] = useState(21);
  const [vatResult, setVatResult] = useState(null);

  // Percentage Calculator States
  const [percentOf, setPercentOf] = useState({ percent: '', value: '' });
  const [whatPercent, setWhatPercent] = useState({ part: '', whole: '' });
  const [percentChange, setPercentChange] = useState({ from: '', to: '' });
  const [percentResults, setPercentResults] = useState({
    percentOf: null,
    whatPercent: null,
    percentChange: null,
  });

  // Number formatting with thousand separators
  const formatNumber = (num) => {
    return new Intl.NumberFormat('lt-LT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  };

  // VAT Calculation
  const calculateVat = () => {
    const num = parseFloat(amount.replace(/\s/g, '').replace(',', '.'));
    if (isNaN(num)) return;

    const rate = vatRate / 100;
    let netAmount, vatAmount, grossAmount;

    if (vatMode === 'exclude') {
      grossAmount = num;
      netAmount = num / (1 + rate);
      vatAmount = grossAmount - netAmount;
    } else {
      netAmount = num;
      vatAmount = num * rate;
      grossAmount = num + vatAmount;
    }

    setVatResult({
      netAmount: formatNumber(netAmount),
      vatAmount: formatNumber(vatAmount),
      grossAmount: formatNumber(grossAmount),
    });
  };

  // Percentage Calculations
  const calcPercentOf = () => {
    const p = parseFloat(percentOf.percent.replace(/\s/g, '').replace(',', '.'));
    const v = parseFloat(percentOf.value.replace(/\s/g, '').replace(',', '.'));
    if (!isNaN(p) && !isNaN(v)) {
      setPercentResults((prev) => ({
        ...prev,
        percentOf: formatNumber((p / 100) * v),
      }));
    }
  };

  const calcWhatPercent = () => {
    const part = parseFloat(whatPercent.part.replace(/\s/g, '').replace(',', '.'));
    const whole = parseFloat(whatPercent.whole.replace(/\s/g, '').replace(',', '.'));
    if (!isNaN(part) && !isNaN(whole) && whole !== 0) {
      setPercentResults((prev) => ({
        ...prev,
        whatPercent: formatNumber((part / whole) * 100),
      }));
    }
  };

  const calcPercentChange = () => {
    const from = parseFloat(percentChange.from.replace(/\s/g, '').replace(',', '.'));
    const to = parseFloat(percentChange.to.replace(/\s/g, '').replace(',', '.'));
    if (!isNaN(from) && !isNaN(to) && from !== 0) {
      const change = ((to - from) / from) * 100;
      setPercentResults((prev) => ({
        ...prev,
        percentChange: formatNumber(change),
      }));
    }
  };

  return (
    <div style={styles.container}>
      {/* Background Pattern */}
      <div style={styles.backgroundPattern} />

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logoContainer}>
          <div style={styles.logoIcon}>
            <svg viewBox="0 0 40 40" style={{ width: 40, height: 40 }}>
              <rect x="5" y="8" width="6" height="24" rx="2" fill="#FFCC00" />
              <rect x="17" y="4" width="6" height="32" rx="2" fill="#FFCC00" />
              <rect x="29" y="12" width="6" height="20" rx="2" fill="#FFCC00" />
            </svg>
          </div>
          <div style={styles.logoText}>
            <span style={styles.brandName}>TECHNOGYM</span>
            <span style={styles.brandTagline}>Wellness Company</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        {/* VAT Calculator Section */}
        <section style={styles.calculatorSection}>
          <div style={styles.sectionHeader}>
            <h1 style={styles.mainTitle}>PVM Skaičiuoklė</h1>
            <p style={styles.subtitle}>
              Lietuvos PVM skaičiavimas • Standartinis tarifas 21%
            </p>
          </div>

          <div style={styles.calculatorCard}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Suma (€)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Įveskite sumą"
                style={styles.input}
                onKeyPress={(e) => e.key === 'Enter' && calculateVat()}
              />
            </div>

            <div style={styles.modeSelector}>
              <button
                onClick={() => setVatMode('exclude')}
                style={{
                  ...styles.modeButton,
                  ...(vatMode === 'exclude' ? styles.modeButtonActive : {}),
                }}
              >
                <span style={styles.modeIcon}>−</span>
                Atimti PVM
              </button>
              <button
                onClick={() => setVatMode('add')}
                style={{
                  ...styles.modeButton,
                  ...(vatMode === 'add' ? styles.modeButtonActive : {}),
                }}
              >
                <span style={styles.modeIcon}>+</span>
                Pridėti PVM
              </button>
            </div>

            <div style={styles.rateSelector}>
              <label style={styles.label}>PVM tarifas</label>
              <div style={styles.rateButtons}>
                {[21, 9, 5, 0].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setVatRate(rate)}
                    style={{
                      ...styles.rateButton,
                      ...(vatRate === rate ? styles.rateButtonActive : {}),
                    }}
                  >
                    {rate}%
                  </button>
                ))}
              </div>
            </div>

            <button onClick={calculateVat} style={styles.calculateButton}>
              SKAIČIUOTI
            </button>

            {vatResult && (
              <div style={styles.resultCard}>
                <div style={styles.resultRow}>
                  <span style={styles.resultLabel}>Suma be PVM:</span>
                  <span style={styles.resultValue}>€{vatResult.netAmount}</span>
                </div>
                <div style={styles.resultRowHighlight}>
                  <span style={styles.resultLabel}>PVM ({vatRate}%):</span>
                  <span style={styles.resultValueHighlight}>
                    €{vatResult.vatAmount}
                  </span>
                </div>
                <div style={styles.resultRow}>
                  <span style={styles.resultLabel}>Suma su PVM:</span>
                  <span style={styles.resultValue}>
                    €{vatResult.grossAmount}
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Divider */}
        <div style={styles.divider}>
          <div style={styles.dividerLine} />
          <span style={styles.dividerIcon}>%</span>
          <div style={styles.dividerLine} />
        </div>

        {/* Percentage Calculator Section */}
        <section style={styles.percentSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Procentų Skaičiuoklė</h2>
            <p style={styles.sectionSubtitle}>Greiti procentų skaičiavimai</p>
          </div>

          <div style={styles.percentGrid}>
            {/* What is X% of Y */}
            <div style={styles.percentCard}>
              <div style={styles.percentCardHeader}>
                <span style={styles.percentCardIcon}>÷</span>
                <span style={styles.percentCardTitle}>Kiek yra X% nuo Y?</span>
              </div>
              <div style={styles.percentForm}>
                <span style={styles.percentText}>Kiek yra</span>
                <input
                  type="number"
                  value={percentOf.percent}
                  onChange={(e) =>
                    setPercentOf((p) => ({ ...p, percent: e.target.value }))
                  }
                  style={styles.percentInput}
                  placeholder="X"
                />
                <span style={styles.percentText}>% nuo</span>
                <input
                  type="number"
                  value={percentOf.value}
                  onChange={(e) =>
                    setPercentOf((p) => ({ ...p, value: e.target.value }))
                  }
                  style={styles.percentInput}
                  placeholder="Y"
                />
                <span style={styles.percentText}>?</span>
              </div>
              <div style={styles.percentActions}>
                <button onClick={calcPercentOf} style={styles.percentButton}>
                  SKAIČIUOTI
                </button>
                {percentResults.percentOf !== null && (
                  <div style={styles.percentResult}>
                    {percentResults.percentOf}
                  </div>
                )}
              </div>
            </div>

            {/* X is what percent of Y */}
            <div style={styles.percentCard}>
              <div style={styles.percentCardHeader}>
                <span style={styles.percentCardIcon}>?</span>
                <span style={styles.percentCardTitle}>
                  X yra kiek procentų nuo Y?
                </span>
              </div>
              <div style={styles.percentForm}>
                <input
                  type="number"
                  value={whatPercent.part}
                  onChange={(e) =>
                    setWhatPercent((p) => ({ ...p, part: e.target.value }))
                  }
                  style={styles.percentInput}
                  placeholder="X"
                />
                <span style={styles.percentText}>yra kiek % nuo</span>
                <input
                  type="number"
                  value={whatPercent.whole}
                  onChange={(e) =>
                    setWhatPercent((p) => ({ ...p, whole: e.target.value }))
                  }
                  style={styles.percentInput}
                  placeholder="Y"
                />
                <span style={styles.percentText}>?</span>
              </div>
              <div style={styles.percentActions}>
                <button onClick={calcWhatPercent} style={styles.percentButton}>
                  SKAIČIUOTI
                </button>
                {percentResults.whatPercent !== null && (
                  <div style={styles.percentResult}>
                    {percentResults.whatPercent}%
                  </div>
                )}
              </div>
            </div>

            {/* Percentage increase/decrease */}
            <div style={styles.percentCard}>
              <div style={styles.percentCardHeader}>
                <span style={styles.percentCardIcon}>↕</span>
                <span style={styles.percentCardTitle}>
                  Procentinis pokytis nuo X iki Y
                </span>
              </div>
              <div style={styles.percentForm}>
                <span style={styles.percentText}>nuo</span>
                <input
                  type="number"
                  value={percentChange.from}
                  onChange={(e) =>
                    setPercentChange((p) => ({ ...p, from: e.target.value }))
                  }
                  style={styles.percentInput}
                  placeholder="X"
                />
                <span style={styles.percentText}>iki</span>
                <input
                  type="number"
                  value={percentChange.to}
                  onChange={(e) =>
                    setPercentChange((p) => ({ ...p, to: e.target.value }))
                  }
                  style={styles.percentInput}
                  placeholder="Y"
                />
                <span style={styles.percentText}>?</span>
              </div>
              <div style={styles.percentActions}>
                <button onClick={calcPercentChange} style={styles.percentButton}>
                  SKAIČIUOTI
                </button>
                {percentResults.percentChange !== null && (
                  <div
                    style={{
                      ...styles.percentResult,
                      color:
                        parseFloat(percentResults.percentChange) >= 0
                          ? '#22c55e'
                          : '#ef4444',
                    }}
                  >
                    {parseFloat(percentResults.percentChange) >= 0 ? '+' : ''}
                    {percentResults.percentChange}%
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section style={styles.infoSection}>
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>Apie Lietuvos PVM</h3>
            <div style={styles.infoContent}>
              <p>
                <strong>Standartinis tarifas (21%)</strong> – taikomas daugumai
                prekių ir paslaugų
              </p>
              <p>
                <strong>Lengvatinis tarifas (9%)</strong> – keleivių vežimas,
                apgyvendinimo paslaugos
              </p>
              <p>
                <strong>Lengvatinis tarifas (5%)</strong> – vaistai, medicinos
                prekės, knygos
              </p>
              <p>
                <strong>0% tarifas</strong> – eksportas, tarptautiniai pervežimai
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerBrand}>
            <span style={styles.footerLogo}>TECHNOGYM</span>
            <span style={styles.footerTagline}>Let&apos;s Move for a Better World</span>
          </div>
          <p style={styles.footerDisclaimer}>
            Ši skaičiuoklė skirta tik informaciniams tikslams. Oficialiai
            apskaitai kreipkitės į kvalifikuotą buhalterį.
          </p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)',
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: '#ffffff',
    position: 'relative',
    overflow: 'hidden',
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      radial-gradient(circle at 20% 80%, rgba(255, 204, 0, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 204, 0, 0.05) 0%, transparent 50%),
      linear-gradient(90deg, transparent 0%, transparent 49.5%, rgba(255,255,255,0.02) 49.5%, rgba(255,255,255,0.02) 50.5%, transparent 50.5%, transparent 100%)
    `,
    backgroundSize: '100% 100%, 100% 100%, 80px 80px',
    pointerEvents: 'none',
  },
  header: {
    padding: '24px 32px',
    borderBottom: '1px solid rgba(255, 204, 0, 0.2)',
    position: 'relative',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  logoIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    display: 'flex',
    flexDirection: 'column',
  },
  brandName: {
    fontSize: '24px',
    fontWeight: '700',
    letterSpacing: '4px',
    color: '#FFCC00',
  },
  brandTagline: {
    fontSize: '11px',
    letterSpacing: '2px',
    color: '#888888',
    textTransform: 'uppercase',
  },
  main: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '48px 24px',
    position: 'relative',
  },
  calculatorSection: {
    marginBottom: '48px',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  mainTitle: {
    fontSize: '42px',
    fontWeight: '300',
    letterSpacing: '2px',
    marginBottom: '8px',
    background: 'linear-gradient(135deg, #ffffff 0%, #FFCC00 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    fontSize: '14px',
    color: '#888888',
    letterSpacing: '1px',
  },
  calculatorCard: {
    background: 'linear-gradient(145deg, #252525 0%, #1f1f1f 100%)',
    borderRadius: '16px',
    padding: '32px',
    border: '1px solid rgba(255, 204, 0, 0.15)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
  },
  inputGroup: {
    marginBottom: '24px',
  },
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '1px',
    color: '#FFCC00',
    marginBottom: '8px',
    textTransform: 'uppercase',
  },
  input: {
    width: '100%',
    padding: '16px 20px',
    fontSize: '24px',
    fontWeight: '300',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '2px solid rgba(255, 204, 0, 0.2)',
    borderRadius: '8px',
    color: '#ffffff',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  },
  modeSelector: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
  },
  modeButton: {
    flex: 1,
    padding: '16px',
    fontSize: '14px',
    fontWeight: '600',
    letterSpacing: '0.5px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    color: '#888888',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  modeButtonActive: {
    background: 'rgba(255, 204, 0, 0.15)',
    borderColor: '#FFCC00',
    color: '#FFCC00',
  },
  modeIcon: {
    fontSize: '18px',
    fontWeight: '700',
  },
  rateSelector: {
    marginBottom: '24px',
  },
  rateButtons: {
    display: 'flex',
    gap: '8px',
  },
  rateButton: {
    flex: 1,
    padding: '12px',
    fontSize: '16px',
    fontWeight: '600',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    color: '#888888',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  rateButtonActive: {
    background: 'rgba(255, 204, 0, 0.15)',
    borderColor: '#FFCC00',
    color: '#FFCC00',
  },
  calculateButton: {
    width: '100%',
    padding: '18px',
    fontSize: '16px',
    fontWeight: '700',
    letterSpacing: '2px',
    background: 'linear-gradient(135deg, #FFCC00 0%, #e6b800 100%)',
    border: 'none',
    borderRadius: '8px',
    color: '#1a1a1a',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 20px rgba(255, 204, 0, 0.3)',
  },
  resultCard: {
    marginTop: '24px',
    padding: '24px',
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 204, 0, 0.2)',
  },
  resultRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  resultRowHighlight: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    margin: '8px 0',
    background: 'rgba(255, 204, 0, 0.1)',
    borderRadius: '8px',
    border: '1px solid rgba(255, 204, 0, 0.3)',
  },
  resultLabel: {
    fontSize: '14px',
    color: '#888888',
  },
  resultValue: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#ffffff',
  },
  resultValueHighlight: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#FFCC00',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    margin: '48px 0',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background:
      'linear-gradient(90deg, transparent 0%, rgba(255, 204, 0, 0.3) 50%, transparent 100%)',
  },
  dividerIcon: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#FFCC00',
    opacity: 0.5,
  },
  percentSection: {},
  sectionTitle: {
    fontSize: '28px',
    fontWeight: '300',
    letterSpacing: '1px',
    marginBottom: '8px',
    color: '#ffffff',
  },
  sectionSubtitle: {
    fontSize: '14px',
    color: '#888888',
  },
  percentGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  percentCard: {
    background: 'linear-gradient(145deg, #252525 0%, #1f1f1f 100%)',
    borderRadius: '12px',
    padding: '24px',
    border: '1px solid rgba(255, 204, 0, 0.1)',
  },
  percentCardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  percentCardIcon: {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255, 204, 0, 0.15)',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '700',
    color: '#FFCC00',
  },
  percentCardTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: '0.5px',
  },
  percentForm: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '16px',
  },
  percentText: {
    fontSize: '14px',
    color: '#888888',
  },
  percentInput: {
    width: '80px',
    padding: '10px 12px',
    fontSize: '16px',
    fontWeight: '500',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '2px solid rgba(255, 204, 0, 0.2)',
    borderRadius: '6px',
    color: '#ffffff',
    outline: 'none',
    textAlign: 'center',
  },
  percentActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  percentButton: {
    padding: '10px 24px',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '1px',
    background: 'linear-gradient(135deg, #FFCC00 0%, #e6b800 100%)',
    border: 'none',
    borderRadius: '6px',
    color: '#1a1a1a',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  percentResult: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#FFCC00',
  },
  infoSection: {
    marginTop: '48px',
  },
  infoCard: {
    background: 'rgba(255, 204, 0, 0.05)',
    borderRadius: '12px',
    padding: '24px',
    border: '1px solid rgba(255, 204, 0, 0.1)',
  },
  infoTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#FFCC00',
    marginBottom: '16px',
    letterSpacing: '0.5px',
  },
  infoContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: '13px',
    color: '#888888',
    lineHeight: '1.6',
  },
  footer: {
    marginTop: '64px',
    padding: '32px',
    borderTop: '1px solid rgba(255, 204, 0, 0.1)',
    textAlign: 'center',
  },
  footerContent: {},
  footerBrand: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    marginBottom: '16px',
  },
  footerLogo: {
    fontSize: '18px',
    fontWeight: '700',
    letterSpacing: '3px',
    color: '#FFCC00',
  },
  footerTagline: {
    fontSize: '11px',
    letterSpacing: '1px',
    color: '#666666',
    fontStyle: 'italic',
  },
  footerDisclaimer: {
    fontSize: '11px',
    color: '#555555',
    maxWidth: '500px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
};
