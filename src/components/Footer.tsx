import { Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-primary"></div>
              <span className="font-bold text-lg">Ink Haven Studio</span>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Location</h3>
            <p className="text-muted-foreground">No 45 Welinton Cinema,Kantale, Sri Lanka</p>
            <p className="text-muted-foreground mt-2">Mon - Sat: 12pm - 8pm</p>
            <p className="text-muted-foreground">077 889 4269</p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61567764895597" className="text-foreground hover:text-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-muted-foreground border-t border-border pt-8">
          <p>© 2025 Tattooist FABLO. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
