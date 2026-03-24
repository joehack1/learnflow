import { useState } from 'react';
import { C, grad, radius } from '../theme';
import { Btn } from '../components/CourseCard';

export default function Checkout({ cart, onSuccess, onBack }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: '', email: '', card: '', expiry: '', cvv: '' });
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, course) => sum + course.price, 0);
  const updateField = (key) => (event) => setData((current) => ({ ...current, [key]: event.target.value }));

  const formatCard = (value) =>
    value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const pay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1600);
  };

  const inputStyle = {
    width: '100%',
    padding: '13px 16px',
    borderRadius: 10,
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    color: '#fff',
    fontSize: 15,
    outline: 'none',
    marginBottom: 14,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
  };

  const labelStyle = {
    fontSize: 12,
    color: '#888',
    marginBottom: 6,
    letterSpacing: 1,
    display: 'block',
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: '36px 24px' }}>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 32, flexWrap: 'wrap' }}>
        {['Contact', 'Payment', 'Confirm'].map((label, index) => {
          const number = index + 1;
          const active = number === step;
          const done = number < step;
          return (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: done || active ? grad.cyanLight : 'rgba(255,255,255,0.07)',
                color: done || active ? '#000' : '#444',
                fontWeight: 900,
                fontSize: 13,
              }}>
                {done ? 'OK' : number}
              </div>
              <span style={{ fontSize: 12, color: active ? C.cyan : '#555', fontWeight: 700 }}>{label}</span>
              {index < 2 && <span style={{ color: '#333', fontSize: 18, marginLeft: 2 }}>{'>'}</span>}
            </div>
          );
        })}
      </div>

      <div style={{
        borderRadius: radius.xl,
        padding: 28,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(0,247,255,0.14)',
      }}>
        {step === 1 && (
          <>
            <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 22 }}>Contact Information</h2>
            <label style={labelStyle}>Full Name</label>
            <input style={inputStyle} placeholder="Jane Doe" value={data.name} onChange={updateField('name')} />
            <label style={labelStyle}>Email Address</label>
            <input style={inputStyle} placeholder="you@email.com" value={data.email} onChange={updateField('email')} type="email" />
            <Btn
              variant="pink"
              style={{ width: '100%', padding: 14, marginTop: 4, fontSize: 15 }}
              onClick={() => {
                if (!data.name || !data.email) {
                  alert('Fill in all fields');
                  return;
                }
                setStep(2);
              }}
            >
              Continue
            </Btn>
          </>
        )}

        {step === 2 && (
          <>
            <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 22 }}>Card Details</h2>
            <label style={labelStyle}>Card Number</label>
            <input
              style={inputStyle}
              placeholder="1234 5678 9012 3456"
              value={data.card}
              onChange={(event) => setData((current) => ({ ...current, card: formatCard(event.target.value) }))}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <label style={labelStyle}>Expiry</label>
                <input style={{ ...inputStyle, marginBottom: 0 }} placeholder="MM/YY" maxLength={5} value={data.expiry} onChange={updateField('expiry')} />
              </div>
              <div>
                <label style={labelStyle}>CVV</label>
                <input style={{ ...inputStyle, marginBottom: 0 }} placeholder="123" maxLength={3} value={data.cvv} onChange={updateField('cvv')} />
              </div>
            </div>
            <Btn
              variant="pink"
              style={{ width: '100%', padding: 14, marginTop: 18, fontSize: 15 }}
              onClick={() => {
                if (!data.card || !data.expiry || !data.cvv) {
                  alert('Fill card details');
                  return;
                }
                setStep(3);
              }}
            >
              Review Order
            </Btn>
          </>
        )}

        {step === 3 && (
          <>
            <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 22 }}>Confirm Order</h2>
            {cart.map((course) => (
              <div key={course.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
                padding: '11px 0',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                fontSize: 14,
              }}>
                <span>{course.image} {course.title}</span>
                <span style={{ color: C.cyan, fontWeight: 700 }}>${course.price.toFixed(2)}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 16, fontSize: 20, fontWeight: 900 }}>
              <span>Total</span>
              <span style={{ background: grad.cyanLight, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>${total.toFixed(2)}</span>
            </div>
            <div style={{ textAlign: 'center', color: '#555', fontSize: 12, marginTop: 16, marginBottom: 18 }}>
              Secured with 256-bit SSL encryption
            </div>
            <Btn variant="cyan" onClick={pay} style={{ width: '100%', padding: '16px', fontSize: 16, fontWeight: 900 }}>
              {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
            </Btn>
          </>
        )}
      </div>

      {step > 1 && (
        <Btn variant="ghost" onClick={() => setStep((current) => current - 1)} style={{ width: '100%', marginTop: 12 }}>
          Back
        </Btn>
      )}
      {step === 1 && (
        <Btn variant="ghost" onClick={onBack} style={{ width: '100%', marginTop: 12 }}>
          Back to Cart
        </Btn>
      )}
    </div>
  );
}
