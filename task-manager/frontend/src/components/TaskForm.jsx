import { useState } from 'react';

const defaults = {
  title: '',
  description: '',
  category: 'Work',
  priority: 'Medium',
  dueDate: '',
  status: 'todo',
  tags: ''
};

const TaskForm = ({ onSubmit }) => {
  const [form, setForm] = useState(defaults);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean) });
    setForm(defaults);
  };

  return (
    <form onSubmit={handleSubmit} className="glass grid gap-3 rounded-xl p-4 md:grid-cols-3">
      <input required placeholder="Task title" className="rounded-lg border p-2" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <select className="rounded-lg border p-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
        {['Personal', 'Work', 'School', 'Administrative', 'Events', 'Student Support'].map((category) => <option key={category}>{category}</option>)}
      </select>
      <select className="rounded-lg border p-2" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
        {['Low', 'Medium', 'High'].map((priority) => <option key={priority}>{priority}</option>)}
      </select>
      <input type="date" className="rounded-lg border p-2" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
      <input placeholder="Tags (comma separated)" className="rounded-lg border p-2" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
      <input placeholder="Description" className="rounded-lg border p-2 md:col-span-3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <button className="rounded-lg bg-brand-500 px-4 py-2 font-semibold text-white md:col-span-3">Create Task</button>
    </form>
  );
};

export default TaskForm;
