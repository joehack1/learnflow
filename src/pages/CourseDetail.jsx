import { C, grad, radius } from '../theme';
import { Btn } from '../components/CourseCard';

const stars = (rating) =>
  `${'*'.repeat(Math.floor(rating))}${rating % 1 >= 0.5 ? ' 1/2' : ''}${'.'.repeat(5 - Math.ceil(rating))}`;

export default function CourseDetail({ course, owned, onBack, onAdd, onLearn }) {
  if (!course) return null;

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '32px 24px' }}>
      <Btn variant="ghost" onClick={onBack} style={{ marginBottom: 28 }}>Back</Btn>

      <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 36 }}>
        <div style={{
          fontSize: 36,
          lineHeight: 1,
          padding: '20px 28px',
          background: 'rgba(0,247,255,0.06)',
          borderRadius: radius.xl,
          border: '1px solid rgba(0,247,255,0.14)',
          flexShrink: 0,
          fontWeight: 900,
          minWidth: 150,
          textAlign: 'center',
        }}>
          {course.image}
        </div>

        <div style={{ flex: 1, minWidth: 200 }}>
          <span style={{
            padding: '3px 12px',
            borderRadius: 20,
            background: 'rgba(0,247,255,0.12)',
            color: C.cyan,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1,
          }}>
            {course.category}
          </span>

          <h1 style={{ fontSize: 'clamp(22px,4vw,32px)', fontWeight: 900, margin: '12px 0 8px', lineHeight: 1.2 }}>
            {course.title}
          </h1>
          <p style={{ color: '#888', marginBottom: 12 }}>By {course.instructor} | {course.level}</p>

          <div style={{ color: C.lightPink, marginBottom: 20 }}>
            {stars(course.rating)} <span style={{ color: '#666' }}>{course.rating} ({course.students.toLocaleString()} students)</span>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
            {[['Time', course.duration, 'Duration'], ['Lessons', course.lessons.length, 'Lessons'], ['Quiz', course.exam.length, 'Quiz Qs']].map(([icon, value, label]) => (
              <div key={label} style={{
                textAlign: 'center',
                padding: '10px 16px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <div style={{ fontSize: 18, fontWeight: 900, color: C.cyan }}>{icon} {value}</div>
                <div style={{ fontSize: 11, color: '#555', letterSpacing: 1 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{
              fontSize: 30,
              fontWeight: 900,
              background: grad.cyanLight,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              ${course.price.toFixed(2)}
            </div>
            {owned
              ? <Btn variant="cyan" onClick={onLearn}>Go to Course</Btn>
              : <Btn variant="pink" onClick={onAdd}>Add to Cart</Btn>}
          </div>
        </div>
      </div>

      <Section title="About This Course">
        <p style={{ color: '#aaa', lineHeight: 1.85, fontSize: 15 }}>
          {course.description} This comprehensive program covers everything you need to become job-ready,
          with hands-on projects, quizzes, and a certificate upon completion.
        </p>
      </Section>

      <Section title="Preview Lesson">
        <div style={{
          borderRadius: radius.lg,
          overflow: 'hidden',
          border: '1px solid rgba(0,247,255,0.14)',
          aspectRatio: '16/9',
          background: '#000',
        }}>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${course.youtubeId}?rel=0`}
            title="Course Preview"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ display: 'block', minHeight: 280 }}
          />
        </div>
      </Section>

      <Section title="Curriculum">
        {course.lessons.map((lesson, index) => (
          <div key={lesson.title} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '13px 18px',
            borderRadius: 11,
            marginBottom: 6,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.07)',
              color: '#555',
              fontWeight: 900,
              fontSize: 12,
            }}>{index + 1}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{lesson.title}</div>
              <div style={{ fontSize: 12, color: '#555' }}>{lesson.duration}</div>
            </div>
            {lesson.free
              ? <span style={{ fontSize: 11, color: C.cyan, fontWeight: 700, background: 'rgba(0,247,255,0.1)', padding: '2px 8px', borderRadius: 10 }}>FREE</span>
              : <span style={{ fontSize: 12, color: '#444' }}>Locked</span>}
          </div>
        ))}
      </Section>

      {!owned && (
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <Btn variant="pink" onClick={onAdd} style={{ padding: '14px 36px', fontSize: 15 }}>
            Enroll Now - ${course.price.toFixed(2)}
          </Btn>
        </div>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <div style={{
        fontSize: 14,
        fontWeight: 900,
        letterSpacing: 2,
        color: '#FF7DB0',
        marginBottom: 16,
        textTransform: 'uppercase',
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}
