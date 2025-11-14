import tattoo1 from '@/assets/tattoo-1.jpg';
import tattoo2 from '@/assets/tattoo-2.jpg';
import tattoo3 from '@/assets/tattoo-3.jpg';
import tattoo4 from '@/assets/tattoo-4.jpg';
import tattoo5 from '@/assets/tattoo-5.jpg';
import tattoo6 from '@/assets/tattoo-6.jpg';

const Portfolio = () => {
  const tattoos = [
    { id: 1, image: tattoo1, alt: 'Wolf forearm tattoo' },
    { id: 2, image: tattoo2, alt: 'Rose and dagger tattoo' },
    { id: 3, image: tattoo3, alt: 'Mandala back tattoo' },
    { id: 4, image: tattoo4, alt: 'Phoenix arm tattoo' },
    { id: 5, image: tattoo5, alt: 'Skull sleeve tattoo' },
    { id: 6, image: tattoo6, alt: 'Minimalist heart tattoo' },
  ];

  return (
    <section id="portfolio" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Work</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tattoos.map((tattoo) => (
            <div
              key={tattoo.id}
              className="group relative overflow-hidden rounded-lg aspect-[3/4] bg-muted"
            >
              <img
                src={tattoo.image}
                alt={tattoo.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
