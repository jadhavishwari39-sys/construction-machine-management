import { motion } from 'motion/react';
import { CheckCircle2, Users, Target, Rocket } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                alt="Construction Team"
                className="w-full h-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 z-20 bg-amber-500 p-8 rounded-3xl shadow-xl transform rotate-3 hover:rotate-0 transition-transform">
              <div className="text-center">
                <span className="block text-5xl font-extrabold text-white mb-1">25+</span>
                <span className="block text-sm font-bold text-white uppercase tracking-widest">Years of <br /> Excellence</span>
              </div>
            </div>
            
            {/* Decorative Grid */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">About Our Company</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-8 leading-tight">
              Precision Engineering For <span className="text-amber-500">Industrial</span> Accuracy
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              ScaleMaster Pro has been the industry leader in scale maintenance and calibration for over 25 years. 
              We understand that in industrial weighing, even the smallest margin of error can lead to 
              significant financial losses. That's why we provide uncompromising precision.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-amber-500 w-6 h-6 shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-1">NIST Traceable</h4>
                  <p className="text-slate-500 text-sm">All calibrations are traceable to national standards.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-amber-500 w-6 h-6 shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-1">ISO Certified</h4>
                  <p className="text-slate-500 text-sm">Strict adherence to ISO/IEC 17025:2017 standards.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-amber-500 w-6 h-6 shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-1">Expert Technicians</h4>
                  <p className="text-slate-500 text-sm">Factory-trained and state-licensed scale experts.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-amber-500 w-6 h-6 shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-1">Rapid Response</h4>
                  <p className="text-slate-500 text-sm">Emergency repair services available 24/7.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-10">
              <div className="text-center">
                <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Users className="text-amber-500 w-6 h-6" />
                </div>
                <span className="block text-white font-bold text-lg">150+</span>
                <span className="block text-slate-500 text-[10px] uppercase font-bold tracking-widest">Employees</span>
              </div>
              <div className="text-center">
                <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Target className="text-blue-500 w-6 h-6" />
                </div>
                <span className="block text-white font-bold text-lg">12</span>
                <span className="block text-slate-500 text-[10px] uppercase font-bold tracking-widest">Awards</span>
              </div>
              <div className="text-center">
                <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Rocket className="text-emerald-500 w-6 h-6" />
                </div>
                <span className="block text-white font-bold text-lg">24/7</span>
                <span className="block text-slate-500 text-[10px] uppercase font-bold tracking-widest">Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
