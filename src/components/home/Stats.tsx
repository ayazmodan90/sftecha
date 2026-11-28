
export default function Stats() {
  const stats = [
    {
      number: "100+",
      title: "Projects Delivered",
    },
    {
      number: "98%",
      title: "Client Satisfaction",
    },
    {
      number: "10+",
      title: "Expert Team",
    },
    {
      number: "1+",
      title: "Years Experience",
    },
  ];

  return (
    <section className="px-5 pb-24 pt-16">
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        
        {stats.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-[#d7e1f5] bg-white/80 px-8 py-8 shadow-sm"
          >
            <h2 className="text-5xl font-bold tracking-tight text-blue-600">
              {item.number}
            </h2>

            <p className="mt-3 text-xl text-gray-600">
              {item.title}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}
