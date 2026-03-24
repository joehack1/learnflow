import { useEffect, useState } from 'react';
import { C, radius } from '../theme';
import { Btn } from '../components/CourseCard';

export default function Learn({ course, onBack }) {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [examMode, setExamMode] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLessonIdx(0);
    setExamMode(false);
    setAnswers({});
    setSubmitted(false);
  }, [course]);

  if (!course) return null;

  const lesson = course.lessons[lessonIdx];
  const score = course.exam.filter((question, index) => answers[index] === question.answer).length;
  const passed = score >= Math.ceil(course.exam.length * 0.8);

  if (examMode) {
    return (
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 24px' }}>
        <Btn
          variant="ghost"
          style={{ marginBottom: 24 }}
          onClick={() => {
            setExamMode(false);
            setSubmitted(false);
            setAnswers({});
          }}
        >
          Back to Lessons
        </Btn>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 28, fontWeight: 900, marginBottom: 6 }}>Final Exam</div>
          <div style={{ color: '#666' }}>{course.title}</div>
        </div>

        {submitted && (
          <div style={{
            textAlign: 'center',
            padding: '28px 20px',
            borderRadius: 16,
            marginBottom: 28,
            background: passed ? 'rgba(0,247,255,0.07)' : 'rgba(255,0,135,0.07)',
            border: `2px solid ${passed ? C.cyan : C.pink}`,
          }}>
            <div style={{ fontSize: 32, fontWeight: 900, margin: '10px 0' }}>{score}/{course.exam.length}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: passed ? C.cyan : C.pink }}>
              {passed ? 'Excellent! You passed!' : 'Keep studying and try again!'}
            </div>
            {passed && <div style={{ color: '#666', fontSize: 13, marginTop: 8 }}>Certificate unlocked!</div>}
            <Btn variant="pink" onClick={() => { setAnswers({}); setSubmitted(false); }} style={{ marginTop: 18 }}>
              Retry Exam
            </Btn>
          </div>
        )}

        {course.exam.map((question, questionIndex) => (
          <div key={question.q} style={{
            borderRadius: 14,
            padding: '20px 22px',
            marginBottom: 14,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 15 }}>
              <span style={{ color: C.cyan, marginRight: 8 }}>Q{questionIndex + 1}.</span>{question.q}
            </div>
            {question.options.map((option, optionIndex) => {
              const selected = answers[questionIndex] === optionIndex;
              const correct = submitted && optionIndex === question.answer;
              const wrong = submitted && selected && optionIndex !== question.answer;
              return (
                <button
                  key={option}
                  onClick={() => !submitted && setAnswers({ ...answers, [questionIndex]: optionIndex })}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    padding: '11px 16px',
                    borderRadius: 8,
                    marginTop: 8,
                    background: correct
                      ? 'rgba(0,247,255,0.16)'
                      : wrong
                        ? 'rgba(255,0,135,0.16)'
                        : selected
                          ? 'rgba(0,247,255,0.1)'
                          : 'rgba(255,255,255,0.04)',
                    border: correct
                      ? `1px solid ${C.cyan}`
                      : wrong
                        ? `1px solid ${C.pink}`
                        : selected
                          ? '1px solid rgba(0,247,255,0.4)'
                          : '1px solid rgba(255,255,255,0.08)',
                    color: '#fff',
                    cursor: submitted ? 'default' : 'pointer',
                    fontSize: 14,
                    fontFamily: 'inherit',
                    transition: 'all 0.18s',
                  }}
                >
                  {submitted && correct ? '[Correct] ' : submitted && wrong ? '[Incorrect] ' : ''}{option}
                </button>
              );
            })}
          </div>
        ))}

        {!submitted && (
          <Btn
            variant="pink"
            onClick={() => {
              if (Object.keys(answers).length < course.exam.length) {
                alert('Please answer all questions first!');
                return;
              }
              setSubmitted(true);
            }}
            style={{ width: '100%', padding: '15px', fontSize: 15, marginTop: 8 }}
          >
            Submit Exam
          </Btn>
        )}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        <Btn variant="ghost" onClick={onBack}>My Courses</Btn>
        <span style={{ color: '#444', fontSize: 13 }}>/ {course.title}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        <div>
          <div style={{
            borderRadius: radius.lg,
            overflow: 'hidden',
            border: '1px solid rgba(0,247,255,0.14)',
            aspectRatio: '16/9',
            background: '#000',
            marginBottom: 20,
          }}>
            <iframe
              key={`${course.youtubeId}-${lessonIdx}`}
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${course.youtubeId}?rel=0`}
              title={lesson.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ display: 'block', minHeight: 280 }}
            />
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 4 }}>{lesson.title}</h2>
          <p style={{ color: '#666', marginBottom: 20, fontSize: 14 }}>
            Lesson {lessonIdx + 1} of {course.lessons.length} | {lesson.duration}
          </p>

          <div style={{
            padding: 20,
            borderRadius: 14,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            marginBottom: 22,
          }}>
            <div style={{ fontWeight: 800, marginBottom: 8, color: C.lightCyan }}>Lesson Notes</div>
            <p style={{ color: '#aaa', lineHeight: 1.85, fontSize: 14 }}>
              Welcome to <strong style={{ color: '#fff' }}>{lesson.title}</strong>!
              Follow along with the video, take your own notes, and complete any exercises mentioned.
              When you finish all lessons, take the final exam to earn your certificate.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <Btn variant="ghost" onClick={() => setLessonIdx(Math.max(0, lessonIdx - 1))} disabled={lessonIdx === 0}>
              Prev
            </Btn>
            <Btn variant="cyan" onClick={() => setExamMode(true)}>Take Final Exam</Btn>
            <Btn variant="pink" onClick={() => setLessonIdx(Math.min(course.lessons.length - 1, lessonIdx + 1))} disabled={lessonIdx === course.lessons.length - 1}>
              Next
            </Btn>
          </div>
        </div>

        <div>
          <div style={{
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: 2,
            color: C.lightPink,
            marginBottom: 12,
            textTransform: 'uppercase',
          }}>
            Lessons
          </div>
          <div style={{ maxHeight: 480, overflowY: 'auto', paddingRight: 4 }}>
            {course.lessons.map((item, index) => (
              <div
                key={item.title}
                onClick={() => setLessonIdx(index)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 11,
                  marginBottom: 6,
                  background: index === lessonIdx ? 'rgba(0,247,255,0.1)' : 'rgba(255,255,255,0.03)',
                  border: index === lessonIdx ? '1px solid rgba(0,247,255,0.3)' : '1px solid rgba(255,255,255,0.05)',
                  cursor: 'pointer',
                  transition: 'all 0.18s',
                }}
              >
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: index === lessonIdx ? C.cyan : 'rgba(255,255,255,0.07)',
                  color: index === lessonIdx ? '#000' : '#555',
                  fontWeight: 900,
                  fontSize: 11,
                }}>
                  {index === lessonIdx ? 'Now' : index + 1}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                  <div style={{ fontSize: 11, color: '#555' }}>{item.duration}</div>
                </div>
              </div>
            ))}
          </div>

          <Btn variant="pink" onClick={() => setExamMode(true)} style={{ width: '100%', padding: '12px', marginTop: 16, fontSize: 13 }}>
            Final Exam
          </Btn>
        </div>
      </div>
    </div>
  );
}
