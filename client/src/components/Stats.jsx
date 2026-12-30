export default function Stats({ stats }) {
  if (!stats) return null;

  const cards = [
    ["Total", stats.total],
    ["Open", stats.open],
    ["In Progress", stats.inProgress],
    ["Resolved", stats.resolved],
    ["Avg. hours to resolve", stats.avgResolutionHours],
  ];

  return (
    <section className="stats">
      {cards.map(([label, value]) => (
        <div className="card" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}