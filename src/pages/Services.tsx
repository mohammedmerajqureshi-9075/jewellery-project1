import { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Wrench, Award, MessageCircle, Clock, Shield, Gem, CheckCircle } from 'lucide-react';
import { SERVICES } from '../constants/data';

gsap.registerPlugin(ScrollTrigger);

const iconMap: { [key: string]: React.ElementType } = {
  Sparkles,
  Wrench,
  Award,
  MessageCircle,
};

const Services = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-detail', {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
      });

      gsap.from('.benefit-item', {
        scrollTrigger: {
          trigger: '.benefits-section',
          start: 'top 80%',
        },
        x: -50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-black text-white pt-20">
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-black to-black" />
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1454177/pexels-photo-1454177.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive jewellery solutions tailored to your needs
            </p>
          </motion.div>
        </div>
      </section>

      <section className="services-grid py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICES.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <div key={service.id} className="service-detail group">
                  <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30 hover:border-red-600/50 transition-all duration-300 h-full">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-red-600/20 rounded-xl flex items-center justify-center group-hover:bg-red-600/30 transition-colors">
                          <IconComponent className="w-8 h-8 text-red-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                        <p className="text-gray-400 leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/10 to-black" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Service Details</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore what makes our services exceptional
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-gradient-to-br from-black/50 to-red-950/20 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30">
                <h3 className="text-3xl font-bold mb-6 flex items-center">
                  <Sparkles className="w-8 h-8 text-red-600 mr-3" />
                  Custom Design
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Our custom design service brings your dream jewellery to life. Work with our expert
                  designers to create a unique piece that reflects your personality and style.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">One-on-one consultation with master designers</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">3D rendering and design visualization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">Premium materials and gemstone selection</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">Handcrafted by skilled artisans</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-black/50 to-red-950/20 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30">
                <h3 className="text-3xl font-bold mb-6 flex items-center">
                  <Wrench className="w-8 h-8 text-red-600 mr-3" />
                  Repair & Restoration
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Restore your treasured pieces to their former glory with our expert repair and
                  restoration services. We handle everything from simple fixes to complex restorations.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">Ring resizing and reshaping</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">Stone replacement and setting</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">Chain and clasp repair</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-400">Professional cleaning and polishing</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="benefits-section py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-gray-400 text-lg">
              Benefits that set us apart from the rest
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="benefit-item">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-6 rounded-2xl border border-red-900/30 text-center h-full">
                <Clock className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Fast Turnaround</h3>
                <p className="text-gray-400 text-sm">
                  Quick and efficient service without compromising quality
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-6 rounded-2xl border border-red-900/30 text-center h-full">
                <Shield className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Lifetime Warranty</h3>
                <p className="text-gray-400 text-sm">
                  All our work comes with a comprehensive warranty
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-6 rounded-2xl border border-red-900/30 text-center h-full">
                <Gem className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Premium Materials</h3>
                <p className="text-gray-400 text-sm">
                  Only the finest materials and authentic gemstones
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-6 rounded-2xl border border-red-900/30 text-center h-full">
                <Award className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Expert Craftsmen</h3>
                <p className="text-gray-400 text-sm">
                  Skilled artisans with decades of experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-black to-black" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Contact us today to discuss your jewellery needs
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all duration-300"
            >
              Schedule Consultation
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
