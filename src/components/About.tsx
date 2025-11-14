import { Button } from '@/components/ui/button';
import artistPhoto from '@/assets/artist-photo.jpg';

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">About The Artist</h2>
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <img
            src={artistPhoto}
            alt="Prasad Chandima"
            className="w-48 h-48 md:w-64 md:h-64 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Prasad Chandima</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              With over a decade of experience, Prasad Chandima traditional techniques with modern
              artistry. Our studio is founded on the philosophy of creating unique, personal
              masterpieces for every client, ensuring a collaborative and comfortable experience
              from concept to completion.
            </p>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
