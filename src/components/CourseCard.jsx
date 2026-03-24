import { useState } from 'react';
import { C, grad, radius, shadow } from '../theme';

const stars = (rating) =>
  `${'*'.repeat(Math.floor(rating))}${rating % 1 >= 0.5 ? ' 1/2' : ''}${'.'.repeat(5 - Math.ceil(rating))}`;

export default function CourseCard({ course, owned, onAdd, onDetail, onLearn }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: radius.xl,
        background: C.surface,
        border: `1px solid ${hovered ? 'rgba(0,247,255,0.32)' : 'rgba(0,247,255,0.1)'}`,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s',
        transform: hovered ? 'translateY(-5px)' : 'none',
        boxShadow: hovered ? shadow.cyan : shadow.card,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{
        height: 140,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 28,
        fontWeight: 900,
        background: grad.surface,
        position: 'relative',
        textAlign: 'center',
        padding: '0 16px',
      }}>
        {course.image}
        {owned && (
          <span style={{
            position: 'absolute',
            top: 10,
            right: 10,
            background: C.cyan,
            color: '#000',
            padding: '3px 10px',
            borderRadius: radius.pill,
            fontSize: 10,
            fontWeight: 900,
            letterSpacing: 1,
          }}>
            OWNED
          </span>
        )}
      </div>

      <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          <Pill label={course.category} color={C.cyan} />
          <Pill label={course.level} color={C.pink} />
        </div>

        <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4, lineHeight: 1.3 }}>{course.title}</div>
        <div style={{ fontSize: 12, color: '#666', marginBottom: 6 }}>by {course.instructor}</div>
        <div style={{ fontSize: 13, color: C.lightPink, marginBottom: 8 }}>
          {stars(course.rating)} <span style={{ color: '#666' }}>({course.students.toLocaleString()})</span>
        </div>
        <p style={{ fontSize: 13, color: '#888', marginBottom: 14, lineHeight: 1.6, flex: 1 }}>
          {course.description}
        </p>
        <div style={{ display: 'flex', gap: 10, fontSize: 12, color: '#666', marginBottom: 16, flexWrap: 'wrap' }}>
          <span>Time: {course.duration}</span>
          <span>{course.lessons.length} lessons</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{
            fontSize: 22,
            fontWeight: 900,
            background: grad.cyanLight,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            ${course.price.toFixed(2)}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {owned ? (
              <Btn variant="cyan" onClick={onLearn}>Learn</Btn>
            ) : (
              <>
                <Btn variant="ghost" onClick={onDetail}>Details</Btn>
                <Btn variant="pink" onClick={onAdd}>Add to Cart</Btn>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Pill({ label, color }) {
  const rgb = color === '#00F7FF' ? '0,247,255' : '255,0,135';
  return (
    <span style={{
      padding: '3px 10px',
      borderRadius: 20,
      background: `rgba(${rgb},0.12)`,
      color,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1,
    }}>
      {label}
    </span>
  );
}

export function Btn({ variant = 'pink', onClick, children, style = {}, disabled }) {
  const [hovered, setHovered] = useState(false);
  const base = {
    padding: '9px 18px',
    borderRadius: 9,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: 0.8,
    transition: 'all 0.18s',
    fontFamily: 'inherit',
    opacity: disabled ? 0.45 : 1,
    ...style,
  };

  const variants = {
    pink: { background: grad.pinkLight, color: '#fff' },
    cyan: { background: grad.cyanLight, color: '#000' },
    ghost: { background: hovered ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)', color: '#ccc' },
  };

  return (
    <button
      style={{ ...base, ...variants[variant] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={!disabled ? onClick : undefined}
    >
      {children}
    </button>
  );
}
