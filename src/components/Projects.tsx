import { motion } from 'motion/react';
import { ExternalLink, Tag } from 'lucide-react';

const projects = [
  {
    title: 'Industrial Weighbridge Overhaul',
    category: 'Maintenance',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop',
    location: 'Detroit, MI',
  },
  {
    title: 'Precision Lab Calibration',
    category: 'Calibration',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2070&auto=format&fit=crop',
    location: 'Boston, MA',
  },
  {
    title: 'Truck Scale Installation',
    category: 'Installation',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2070&auto=format&fit=crop',
    location: 'Houston, TX',
  },
  {
    title: 'Conveyor Scale Integration',
    category: 'Automation',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070&auto=format&fit=crop',
    location: 'Chicago, IL',
  },
  {
    title: 'Silo Weighing System Repair',
    category: 'Repair',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop',
    location: 'Denver, CO',
  },
  {
    title: 'Platform Scale Maintenance',
    category: 'Maintenance',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop',
    location: 'Phoenix, AZ',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-amber-600 font-bold uppercase tracking-widest text-sm"
            >
              Our Portfolio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-900 mt-4"
            >
              Showcasing Our <span className="text-amber-500">Masterpieces</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-4"
          >
            <button className="px-6 py-2 rounded-full border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors">
              All Projects
            </button>
            <button className="px-6 py-2 rounded-full bg-amber-500 text-white font-bold hover:bg-amber-600 transition-colors">
              View More
            </button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                    {project.category}
                  </span>
                  <span className="text-slate-300 text-xs flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {project.location}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <button className="bg-white text-slate-900 p-3 rounded-full hover:bg-amber-500 hover:text-white transition-all">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                  <span className="text-white font-bold text-sm">View Details</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
