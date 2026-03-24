import { C } from '../theme';

export default function Notification({ notification }) {
  if (!notification) return null;
  const { msg, type } = notification;
  const borderColor = type === 'success' ? C.cyan : type === 'info' ? C.lightPink : C.pink;
  const bg = type === 'success'
    ? 'rgba(0,247,255,0.12)'
    : type === 'info'
    ? 'rgba(255,125,176,0.12)'
    : 'rgba(255,0,135,0.12)';

  return (
    <div
      className="notif-enter"
      style={{
        position: 'fixed', top: 76, right: 20, zIndex: 999,
        padding: '14px 22px', borderRadius: 12,
        background: bg, border: `1px solid ${borderColor}`,
        color: '#fff', fontWeight: 700, fontSize: 14,
        boxShadow: `0 4px 28px rgba(0,247,255,0.18)`,
        maxWidth: 340, pointerEvents: 'none',
      }}
    >
      {msg}
    </div>
  );
}
