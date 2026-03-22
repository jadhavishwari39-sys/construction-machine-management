import { Scale, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-blue-500 to-emerald-500" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 p-2 rounded-lg">
                <Scale className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                ScaleMaster <span className="text-amber-500">Pro</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              The industry leader in scale maintenance and calibration for over 25 years. 
              Ensuring accuracy and reliability for industrial weighing systems worldwide.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 hover:bg-amber-500 hover:text-white p-3 rounded-xl transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-white/5 hover:bg-amber-500 hover:text-white p-3 rounded-xl transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-white/5 hover:bg-amber-500 hover:text-white p-3 rounded-xl transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-white/5 hover:bg-amber-500 hover:text-white p-3 rounded-xl transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Our Services</a></li>
              <li><a href="#projects" className="hover:text-amber-500 transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-amber-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Residential Construction</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Commercial Projects</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Renovation & Remodeling</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Architectural Design</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Project Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8">Newsletter</h4>
            <p className="text-sm mb-6">Subscribe to our newsletter for the latest updates and construction tips.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 w-full"
              />
              <button className="bg-amber-500 hover:bg-amber-600 text-white p-3 rounded-xl transition-all">
                <ArrowUp size={20} className="rotate-45" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs">
            © 2024 ConstWeb Construction. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
          <button
            onClick={scrollToTop}
            className="bg-white/5 hover:bg-amber-500 hover:text-white p-3 rounded-full transition-all group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
