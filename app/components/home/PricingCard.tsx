const pricing = [
  { plan: 'Wash & Fold', price: '₹49/kg' },
  { plan: 'Ironing', price: '₹89/kg' },
  { plan: 'Premium Dry Clean', price: '₹139/kg' },
];

export default function PricingCard() {
  return (
    <section className="bg-green-100 py-16 px-4 md:px-16 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Pricing</h2>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8">
        {pricing.map((p, i) => (
          <div
            key={i}
            className="p-6 w-full sm:w-80 md:w-64 bg-white rounded-2xl shadow hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-xl md:text-2xl font-semibold mb-2">{p.plan}</h3>
            <p className="text-green-600 font-bold text-2xl md:text-3xl">
              {p.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
