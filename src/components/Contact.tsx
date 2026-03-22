import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Clock, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/5 -skew-x-12 transform translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-8 leading-tight">
              Ready to Start Your <span className="text-amber-500">Next Project?</span>
            </h2>
            <p className="text-slate-600 text-lg mb-12 leading-relaxed">
              Whether you have a question about our services or are ready to get a quote, 
              our team is here to help you every step of the way.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group-hover:bg-amber-500 group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold mb-1">Call Us</h4>
                  <p className="text-slate-600">+1 (555) 123-4567</p>
                  <p className="text-slate-600">+1 (555) 987-6543</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold mb-1">Email Us</h4>
                  <p className="text-slate-600">info@constweb.com</p>
                  <p className="text-slate-600">support@constweb.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold mb-1">Visit Us</h4>
                  <p className="text-slate-600">123 Construction Way, Suite 100</p>
                  <p className="text-slate-600">New York, NY 10001</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
              <div className="bg-amber-500/10 p-3 rounded-xl">
                <Clock className="text-amber-600 w-6 h-6" />
              </div>
              <div>
                <h5 className="text-slate-900 font-bold text-sm">Working Hours</h5>
                <p className="text-slate-500 text-xs">Mon - Fri: 8:00 AM - 6:00 PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-amber-500 p-3 rounded-2xl">
                <MessageSquare className="text-white w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Send a Message</h3>
            </div>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Subject</label>
                <select className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all appearance-none">
                  <option>Residential Construction</option>
                  <option>Commercial Project</option>
                  <option>Renovation & Remodeling</option>
                  <option>Other Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Your Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                />
              </div>
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-white px-8 py-5 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-3 group shadow-lg shadow-amber-500/20">
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
