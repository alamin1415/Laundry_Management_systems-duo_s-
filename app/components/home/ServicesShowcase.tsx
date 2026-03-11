import Link from 'next/link';

const services = [
  {
    title: 'Wash & Fold',
    desc: 'Affordable laundry by kg.',
    slug: 'wash-fold',
  },
  {
    title: 'Dry Cleaning',
    desc: 'Premium dry cleaning for delicate fabrics.',
    slug: 'dry-cleaning',
  },
  {
    title: 'Ironing',
    desc: 'Perfectly pressed clothes every time.',
    slug: 'ironing',
  },
  {
    title: 'Shoe Cleaning',
    desc: 'Professional care for your shoes.',
    slug: 'shoe-cleaning',
  },
];

export default function ServicesShowcase() {
  return (
    <section className="py-16 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-10">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {services.map(s => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="block p-6 border rounded-2xl shadow hover:shadow-lg hover:bg-gray-100 transition"
          >
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p>{s.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
