import { useState } from 'react';
import { COURSES, CATEGORIES } from '../data/courses';
import CourseCard from '../components/CourseCard';
import { C, grad } from '../theme';

export default function Home({ purchased, onAdd, onDetail, onLearn }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = COURSES.filter((course) => {
    const query = search.toLowerCase();
    const matchSearch =
      course.title.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query);
    const matchCategory = category === 'All' || course.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div>
      <section style={{
        padding: '80px 24px 56px',
        textAlign: 'center',
        position: 'relative',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(0,247,255,0.07) 0%, transparent 65%)',
        overflow: 'hidden',
      }}>
        {[...Array(10)].map((_, index) => (
          <span key={index} style={{
            position: 'absolute',
            width: 3,
            height: 3,
            borderRadius: '50%',
            background: index % 2 === 0 ? C.cyan : C.pink,
            opacity: 0.5,
            top: `${8 + index * 8}%`,
            left: `${4 + index * 9.2}%`,
            boxShadow: `0 0 14px 5px ${index % 2 === 0 ? C.cyan : C.pink}`,
            animation: `pulse ${1.8 + index * 0.3}s ease-in-out infinite`,
            animationDelay: `${index * 0.2}s`,
          }} />
        ))}

        <h1 style={{ fontSize: 'clamp(34px,6vw,72px)', fontWeight: 900, lineHeight: 1.08, marginBottom: 20, letterSpacing: -1 }}>
          <span style={{ color: C.white }}>Learn Skills.</span><br />
          <span style={{ background: grad.cyanPink, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Build Futures.
          </span>
        </h1>

        <p style={{ fontSize: 18, color: '#aaa', maxWidth: 540, margin: '0 auto 36px', lineHeight: 1.75 }}>
          World-class courses with video lessons, hands-on exams, and certificates.
          Pay once, learn forever.
        </p>

        <div style={{ display: 'flex', gap: 10, maxWidth: 560, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses, topics, instructors..."
            style={{
              flex: 1,
              minWidth: 220,
              padding: '14px 20px',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(0,247,255,0.25)',
              color: '#fff',
              fontSize: 15,
              outline: 'none',
              fontFamily: 'inherit',
            }}
          />
          <button style={{
            padding: '14px 28px',
            borderRadius: 12,
            background: grad.cyanLight,
            color: '#000',
            fontWeight: 800,
            border: 'none',
            cursor: 'pointer',
            fontSize: 14,
            letterSpacing: 1,
            fontFamily: 'inherit',
          }}>
            Search
          </button>
        </div>
      </section>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', padding: '0 24px 36px' }}>
        {CATEGORIES.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            style={{
              padding: '8px 20px',
              borderRadius: 30,
              background: category === item ? grad.pinkLight : 'rgba(255,255,255,0.06)',
              color: category === item ? '#fff' : '#aaa',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: 1,
              transition: 'all 0.2s',
              fontFamily: 'inherit',
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginBottom: 28, color: '#555', fontSize: 13, letterSpacing: 1 }}>
        {filtered.length} course{filtered.length !== 1 ? 's' : ''} found
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 24,
        padding: '0 24px 72px',
        maxWidth: 1240,
        margin: '0 auto',
      }}>
        {filtered.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            owned={!!purchased.find((item) => item.id === course.id)}
            onAdd={() => onAdd(course)}
            onDetail={() => onDetail(course)}
            onLearn={() => onLearn(course)}
          />
        ))}
      </div>

      <div style={{
        margin: '0 24px 72px',
        padding: '32px 40px',
        borderRadius: 20,
        background: 'linear-gradient(135deg, rgba(0,247,255,0.06), rgba(255,0,135,0.06))',
        border: '1px solid rgba(0,247,255,0.12)',
        display: 'flex',
        gap: 40,
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: 1240,
        marginLeft: 'auto',
        marginRight: 'auto',
      }}>
        {[['59K+', 'Students enrolled'], ['6', 'Expert courses'], ['4.8/5', 'Average rating'], ['100%', 'Lifetime access']].map(([number, label]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 34, fontWeight: 900, background: grad.cyanLight, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{number}</div>
            <div style={{ fontSize: 13, color: '#666', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
