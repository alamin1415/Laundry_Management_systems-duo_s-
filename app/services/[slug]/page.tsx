import { notFound } from 'next/navigation';

// Dummy service details
const services = [
  {
    title: 'Wash & Fold',
    desc: 'Affordable laundry by kg.',
    slug: 'wash-fold',
    types: ['Regular', 'Express'],
    price: { Regular: '$5/kg', Express: '$8/kg' },
  },
  {
    title: 'Dry Cleaning',
    desc: 'Premium dry cleaning for delicate fabrics.',
    slug: 'dry-cleaning',
    types: ['Shirt', 'Suit', 'Dress'],
    price: { Shirt: '$3', Suit: '$10', Dress: '$12' },
  },
  {
    title: 'Ironing',
    desc: 'Perfectly pressed clothes every time.',
    slug: 'ironing',
    types: ['Shirt', 'Pants', 'Bed Sheet'],
    price: { Shirt: '$1', Pants: '$2', 'Bed Sheet': '$4' },
  },
  {
    title: 'Shoe Cleaning',
    desc: 'Professional care for your shoes.',
    slug: 'shoe-cleaning',
    types: ['Sneakers', 'Leather', 'Canvas'],
    price: { Sneakers: '$3', Leather: '$5', Canvas: '$2' },
  },
];

interface PageProps {
  params: { slug: string };
}

export default function ServiceDetail({ params }: PageProps) {
  const service = services.find(s => s.slug === params.slug);

  if (!service) {
    notFound(); // Show 404 if slug is invalid
  }

  return (
    <div className="py-16 max-w-4xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4">{service.title}</h1>
      <p className="mb-6">{service.desc}</p>

      <h2 className="text-2xl font-semibold mb-2">Types & Prices</h2>
      <ul className="mb-6">
        {service.types.map(type => (
          <li key={type} className="mb-1">
            {type}: {service.price[type]}
          </li>
        ))}
      </ul>

      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        Book {service.title}
      </button>
    </div>
  );
}
