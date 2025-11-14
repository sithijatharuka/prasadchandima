import { Star } from 'lucide-react';
import { Card } from '@/components/ui/card';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "An absolutely incredible experience. Alex is a true artist who brought my vision to life perfectly. The studio is clean, professional, and has a great vibe.",
      author: "Jessica L.",
      rating: 5,
    },
    {
      id: 2,
      text: "I've gotten multiple pieces done here and I wouldn't go anywhere else. The quality and attention to detail are unmatched. Highly recommend!",
      author: "Mike R.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">What Our Clients Say</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6 bg-card border-border">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
              <p className="text-muted-foreground font-semibold">- {testimonial.author}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
