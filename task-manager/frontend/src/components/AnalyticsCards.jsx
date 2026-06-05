const AnalyticsCards = ({ analytics }) => {
  const cards = [
    { label: 'Total', value: analytics.total },
    { label: 'Completed', value: analytics.completed },
    { label: 'Pending', value: analytics.pending },
    { label: 'Upcoming', value: analytics.upcoming }
  ];

  return (
    <section className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className="glass rounded-xl p-4">
          <p className="text-xs uppercase text-slate-500">{card.label}</p>
          <p className="mt-2 text-2xl font-semibold">{card.value ?? 0}</p>
        </article>
      ))}
    </section>
  );
};

export default AnalyticsCards;
