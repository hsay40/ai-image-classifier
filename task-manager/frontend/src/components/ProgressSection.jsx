const ProgressSection = ({ analytics }) => {
  const percent = analytics.total ? Math.round((analytics.completed / analytics.total) * 100) : 0;
  return (
    <section className="glass rounded-xl p-4">
      <h3 className="font-semibold">Completed Tasks Progress</h3>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
        <div className="h-full bg-brand-500" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-sm text-slate-500">{percent}% complete</p>
    </section>
  );
};

export default ProgressSection;
