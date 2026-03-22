import { motion } from 'motion/react';
import { Scale, Settings, ShieldCheck, Zap, Cog, Activity } from 'lucide-react';

const services = [
  {
    title: 'Scale Calibration',
    description: 'NIST-traceable calibration services for all types of industrial weighing equipment.',
    icon: Scale,
    color: 'bg-amber-500',
  },
  {
    title: 'Preventive Maintenance',
    description: 'Scheduled maintenance programs to prevent downtime and ensure long-term accuracy.',
    icon: Settings,
    color: 'bg-blue-600',
  },
  {
    title: 'Emergency Repairs',
    description: '24/7 rapid response for critical scale failures to minimize production loss.',
    icon: Zap,
    color: 'bg-emerald-600',
  },
  {
    title: 'System Installation',
    description: 'Professional installation and integration of new weighing systems and software.',
    icon: Cog,
    color: 'bg-purple-600',
  },
  {
    title: 'Compliance Testing',
    description: 'Ensuring your scales meet all local and international regulatory standards.',
    icon: ShieldCheck,
    color: 'bg-slate-800',
  },
  {
    title: 'Performance Audits',
    description: 'Comprehensive evaluation of your weighing processes for efficiency and accuracy.',
    icon: Activity,
    color: 'bg-rose-600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-600 font-bold uppercase tracking-widest text-sm"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6"
          >
            Specialized Scale <span className="text-amber-500">Maintenance</span> Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            We specialize in the maintenance, calibration, and repair of all industrial 
            weighing machines, from laboratory scales to heavy-duty weighbridges.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className={`${service.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="text-white w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#" className="text-amber-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn More
                <span className="text-lg">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
