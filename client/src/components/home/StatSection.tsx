import StatCard from "../ui/StatCard";

const stats = [
  { value: "100%", label: "Free forever" },
  { value: "Open", label: "Source code" },
  { value: "∞", label: "Boards & posts" },
];

const StatsSection = () => (
  <section className="grid grid-cols-3 gap-4 max-w-2xl mx-auto w-full px-4">
    {stats.map((stat) => (
      <StatCard key={stat.label} {...stat} />
    ))}
  </section>
);

export default StatsSection;
