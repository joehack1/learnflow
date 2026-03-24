import { grad, radius } from '../theme';
import { Btn } from '../components/CourseCard';

export default function MyCourses({ purchased, onLearn, onBrowse }) {
  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '36px 24px' }}>
      <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>My Courses</h1>
      <p style={{ color: '#666', marginBottom: 32 }}>
        {purchased.length} course{purchased.length !== 1 ? 's' : ''} in your library
      </p>

      {purchased.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '72px 0', color: '#555' }}>
          <div style={{ marginBottom: 20 }}>No courses yet - start learning today!</div>
          <Btn variant="pink" onClick={onBrowse}>Browse Courses</Btn>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {purchased.map((course, index) => {
            const progress = 20 + ((index + 1) * 13) % 61;
            return (
              <div
                key={course.id}
                onClick={() => onLearn(course)}
                style={{
                  display: 'flex',
                  gap: 18,
                  alignItems: 'center',
                  padding: '18px 20px',
                  borderRadius: radius.lg,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(0,247,255,0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.22s',
                  flexWrap: 'wrap',
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.borderColor = 'rgba(0,247,255,0.32)';
                  event.currentTarget.style.background = 'rgba(0,247,255,0.05)';
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.borderColor = 'rgba(0,247,255,0.1)';
                  event.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
              >
                <div style={{
                  fontSize: 20,
                  width: 72,
                  height: 60,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(0,247,255,0.07)',
                  borderRadius: 12,
                  fontWeight: 900,
                  textAlign: 'center',
                  padding: '0 8px',
                }}>
                  {course.image}
                </div>

                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {course.title}
                  </div>
                  <div style={{ fontSize: 13, color: '#666' }}>
                    by {course.instructor} | {course.lessons.length} lessons | {course.duration}
                  </div>
                </div>

                <div style={{ width: 120, flexShrink: 0 }}>
                  <div style={{ fontSize: 11, color: '#555', marginBottom: 5, textAlign: 'right' }}>
                    {progress}% complete
                  </div>
                  <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      borderRadius: 4,
                      background: grad.cyanLight,
                      width: `${progress}%`,
                    }} />
                  </div>
                </div>

                <Btn variant="cyan" style={{ flexShrink: 0 }}>Continue</Btn>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
