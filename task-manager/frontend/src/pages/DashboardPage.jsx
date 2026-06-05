import { useEffect, useMemo, useState } from 'react';
import Sidebar from '../components/Sidebar';
import AnalyticsCards from '../components/AnalyticsCards';
import TaskForm from '../components/TaskForm';
import KanbanBoard from '../components/KanbanBoard';
import ProgressSection from '../components/ProgressSection';
import NotificationsPanel from '../components/NotificationsPanel';
import { useDarkMode } from '../hooks/useDarkMode';
import api from '../services/api';

const DashboardPage = () => {
  const { isDark, setIsDark } = useDarkMode();
  const [tasks, setTasks] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [filters, setFilters] = useState({ search: '', priority: '' });

  const fetchData = async () => {
    const [tasksRes, analyticsRes, notificationsRes] = await Promise.all([
      api.get('/tasks', { params: filters }),
      api.get('/tasks/analytics'),
      api.get('/notifications')
    ]);
    setTasks(tasksRes.data);
    setAnalytics(analyticsRes.data);
    setNotifications(notificationsRes.data);
  };

  useEffect(() => {
    fetchData();
  }, [filters.search, filters.priority]);

  const handleCreate = async (payload) => {
    await api.post('/tasks', payload);
    fetchData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchData();
  };

  const handleToggleComplete = async (task) => {
    await api.put(`/tasks/${task._id}`, {
      completed: !task.completed,
      status: task.completed ? 'in-progress' : 'done'
    });
    fetchData();
  };

  const onDrop = async ({ destination, source, draggableId }) => {
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    await api.put(`/tasks/${draggableId}`, { status: destination.droppableId, position: destination.index });
    fetchData();
  };

  const upcomingDeadlines = useMemo(
    () => tasks.filter((task) => task.dueDate && !task.completed).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 5),
    [tasks]
  );

  return (
    <main className="min-h-screen p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row">
        <Sidebar isDark={isDark} setIsDark={setIsDark} />

        <section className="flex-1 space-y-4">
          <div className="glass flex flex-col gap-3 rounded-xl p-4 md:flex-row md:items-center">
            <input
              placeholder="Search tasks..."
              className="rounded-lg border p-2 md:w-80"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
            <select className="rounded-lg border p-2" value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
              <option value="">All priorities</option>
              {['Low', 'Medium', 'High'].map((priority) => <option key={priority}>{priority}</option>)}
            </select>
            <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/tasks/export/csv`} className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white dark:bg-white dark:text-slate-900">Export CSV</a>
          </div>

          <AnalyticsCards analytics={analytics} />
          <TaskForm onSubmit={handleCreate} />
          <KanbanBoard tasks={tasks} onDrop={onDrop} onDelete={handleDelete} onToggleComplete={handleToggleComplete} />

          <div className="grid gap-4 md:grid-cols-2">
            <ProgressSection analytics={analytics} />
            <NotificationsPanel notifications={notifications} />
          </div>

          <section className="glass rounded-xl p-4">
            <h3 className="font-semibold">Upcoming Deadlines Snapshot</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {upcomingDeadlines.map((task) => (
                <li key={task._id} className="rounded-lg border p-2">
                  {task.title} — {new Date(task.dueDate).toLocaleDateString()}
                </li>
              ))}
            </ul>
          </section>
        </section>
      </div>
    </main>
  );
};

export default DashboardPage;
