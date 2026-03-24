import { C, grad } from '../theme';

export default function Navbar({ page, setPage, cartCount }) {
  const linkStyle = (active) => ({
    padding: '6px 14px',
    borderRadius: 8,
    background: active ? 'rgba(0,247,255,0.12)' : 'transparent',
    color: active ? C.cyan : '#aaa',
    border: active ? '1px solid rgba(0,247,255,0.3)' : '1px solid transparent',
    cursor: 'pointer',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 1,
    transition: 'all 0.2s',
    fontFamily: 'inherit',
  });

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      minHeight: 64,
      background: 'rgba(4,5,10,0.97)',
      borderBottom: '1px solid rgba(0,247,255,0.12)',
      position: 'sticky',
      top: 0,
      zIndex: 200,
      backdropFilter: 'blur(16px)',
      gap: 16,
      flexWrap: 'wrap',
    }}>
      <div
        onClick={() => setPage('home')}
        style={{
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: 2,
          cursor: 'pointer',
          background: grad.cyanPink,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontFamily: "'Orbitron', sans-serif",
        }}
      >
        LearnFlow
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        <button style={linkStyle(page === 'home')} onClick={() => setPage('home')}>Explore</button>
        <button style={linkStyle(page === 'my-courses')} onClick={() => setPage('my-courses')}>My Courses</button>

        <button
          onClick={() => setPage('cart')}
          style={{
            position: 'relative',
            padding: '7px 18px',
            borderRadius: 8,
            background: grad.pinkLight,
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 800,
            fontSize: 13,
            letterSpacing: 1,
            fontFamily: 'inherit',
          }}
        >
          Cart
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: -6,
              right: -6,
              background: C.cyan,
              color: '#000',
              borderRadius: '50%',
              width: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 10,
              fontWeight: 900,
            }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
