export default function Toasts({ toasts }) {
  return (
    <div id="notification-container" style={{ position: 'fixed', top: 16, right: 16, zIndex: 2000 }}>
      {toasts.map((t) => (
        <div key={t.id} className={`custom-toast toast-${t.type} p-2 mb-2 rounded shadow-sm`}>
          <i className={`fas ${t.type === 'success' ? 'fa-check-circle' : t.type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'} me-2`} />
          {t.message}
        </div>
      ))}
    </div>
  );
}
