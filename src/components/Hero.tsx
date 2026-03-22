import { motion } from 'motion/react';
import { ChevronRight, Play, ShieldCheck, Clock, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
          alt="Construction Site"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Building Excellence Since 1998
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Precision <span className="text-amber-500">Scale</span> Maintenance & Calibration
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
              Ensuring accuracy and reliability for your industrial weighing systems. 
              From heavy-duty truck scales to high-precision laboratory balances.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all flex items-center gap-2 group shadow-lg shadow-amber-500/20">
                Explore Projects
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-lg font-bold transition-all border border-white/20 flex items-center gap-2">
                <div className="bg-white/20 p-1 rounded-full">
                  <Play className="w-4 h-4 fill-white" />
                </div>
                Watch Process
              </button>
            </div>

            {/* Stats/Trust Badges */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">500+</span>
                <span className="text-sm text-slate-400 font-medium">Projects Done</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">25+</span>
                <span className="text-sm text-slate-400 font-medium">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">100%</span>
                <span className="text-sm text-slate-400 font-medium">Safety Record</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Card/Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-500 p-3 rounded-2xl">
                    <ShieldCheck className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Certified Quality</h3>
                    <p className="text-slate-400 text-sm">ISO 9001:2015 certified construction standards.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-500 p-3 rounded-2xl">
                    <Clock className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">On-Time Delivery</h3>
                    <p className="text-slate-400 text-sm">We respect your timelines with 99% on-time completion.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-500 p-3 rounded-2xl">
                    <Award className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Award Winning</h3>
                    <p className="text-slate-400 text-sm">Recognized for architectural excellence in 2023.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
