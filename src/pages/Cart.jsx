import { C, grad, radius } from '../theme';
import { Btn } from '../components/CourseCard';

export default function Cart({ cart, onRemove, onCheckout, onBrowse }) {
  const total = cart.reduce((sum, course) => sum + course.price, 0);

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '36px 24px' }}>
      <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 28 }}>Your Cart</h1>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '72px 0', color: '#555' }}>
          <div style={{ marginBottom: 20, fontSize: 16 }}>Your cart is empty</div>
          <Btn variant="pink" onClick={onBrowse}>Browse Courses</Btn>
        </div>
      ) : (
        <>
          {cart.map((course) => (
            <div key={course.id} style={{
              display: 'flex',
              gap: 16,
              alignItems: 'center',
              padding: 18,
              borderRadius: radius.lg,
              marginBottom: 12,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}>
              <div style={{
                fontSize: 20,
                width: 72,
                height: 58,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0,247,255,0.07)',
                borderRadius: 10,
                flexShrink: 0,
                fontWeight: 900,
                textAlign: 'center',
                padding: '0 8px',
              }}>
                {course.image}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{course.title}</div>
                <div style={{ fontSize: 12, color: '#666' }}>by {course.instructor} | {course.lessons.length} lessons</div>
              </div>
              <div style={{
                fontWeight: 900,
                fontSize: 18,
                background: grad.cyanLight,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                flexShrink: 0,
              }}>
                ${course.price.toFixed(2)}
              </div>
              <button onClick={() => onRemove(course.id)} style={{
                background: 'none',
                border: 'none',
                color: C.pink,
                cursor: 'pointer',
                fontSize: 13,
                lineHeight: 1,
                padding: 4,
                fontWeight: 700,
              }}>Remove</button>
            </div>
          ))}

          <div style={{
            padding: '20px 0 0',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
            marginTop: 8,
          }}>
            <div>
              <div style={{ color: '#666', fontSize: 13, marginBottom: 2 }}>Order total</div>
              <div style={{
                fontSize: 30,
                fontWeight: 900,
                background: grad.cyanLight,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                ${total.toFixed(2)}
              </div>
            </div>
            <Btn variant="pink" onClick={onCheckout} style={{ padding: '14px 32px', fontSize: 15 }}>
              Checkout
            </Btn>
          </div>
        </>
      )}
    </div>
  );
}
