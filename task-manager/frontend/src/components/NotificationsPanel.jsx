const NotificationsPanel = ({ notifications }) => (
  <section className="glass rounded-xl p-4">
    <h3 className="font-semibold">Upcoming Deadlines</h3>
    <ul className="mt-3 space-y-2 text-sm">
      {notifications.length === 0 && <li className="text-slate-500">No deadlines in next 48 hours.</li>}
      {notifications.map((notice) => (
        <li key={notice.id} className="rounded-lg border p-2">
          {notice.message}
        </li>
      ))}
    </ul>
  </section>
);

export default NotificationsPanel;
