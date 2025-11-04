import { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Heart, Users, Sparkles, Target, TrendingUp } from 'lucide-react';
import { BUSINESS } from '../constants/data';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-stat', {
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 80%',
        },
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
      });

      gsap.from('.value-card', {
        scrollTrigger: {
          trigger: '.values-section',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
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
            <h1 className="text-5xl md:text-7xl font-bold mb-6">About Us</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Crafting Excellence Since The Beginning
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent rounded-2xl transform rotate-3" />
                <img
                  src="https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Jewellery craftsmanship"
                  className="relative rounded-2xl w-full h-[500px] object-cover border border-red-900/30"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-bold">Our Story</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                At {BUSINESS.name.main}, we believe that jewellery is more than just an accessory—it's a
                statement of elegance, a symbol of love, and a testament to timeless beauty. Our journey
                began with a passion for creating exceptional pieces that tell unique stories.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Every piece in our collection is meticulously crafted by master artisans who pour their
                heart and soul into creating jewellery that stands the test of time. We source only the
                finest materials and gemstones, ensuring that each creation meets our exacting standards
                of quality and craftsmanship.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Our commitment to excellence has made us a trusted name in luxury jewellery, serving
                discerning clients who appreciate the finer things in life.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="stats-section py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/10 to-black" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="about-stat text-center">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30">
                <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">15+</div>
                <div className="text-gray-400">Years Experience</div>
              </div>
            </div>

            <div className="about-stat text-center">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30">
                <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">10K+</div>
                <div className="text-gray-400">Happy Clients</div>
              </div>
            </div>

            <div className="about-stat text-center">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30">
                <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">50+</div>
                <div className="text-gray-400">Master Artisans</div>
              </div>
            </div>

            <div className="about-stat text-center">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30">
                <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">99%</div>
                <div className="text-gray-400">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="value-card">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30 hover:border-red-600/50 transition-all duration-300 h-full">
                <Award className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Excellence</h3>
                <p className="text-gray-400">
                  We never compromise on quality, ensuring every piece meets the highest standards
                  of craftsmanship.
                </p>
              </div>
            </div>

            <div className="value-card">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30 hover:border-red-600/50 transition-all duration-300 h-full">
                <Heart className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Passion</h3>
                <p className="text-gray-400">
                  Our love for jewellery drives us to create pieces that inspire and delight.
                </p>
              </div>
            </div>

            <div className="value-card">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30 hover:border-red-600/50 transition-all duration-300 h-full">
                <Users className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Customer Focus</h3>
                <p className="text-gray-400">
                  Your satisfaction is our priority. We work closely with you to create the perfect piece.
                </p>
              </div>
            </div>

            <div className="value-card">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30 hover:border-red-600/50 transition-all duration-300 h-full">
                <Sparkles className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Innovation</h3>
                <p className="text-gray-400">
                  We blend traditional techniques with modern design to create timeless masterpieces.
                </p>
              </div>
            </div>

            <div className="value-card">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30 hover:border-red-600/50 transition-all duration-300 h-full">
                <Target className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Integrity</h3>
                <p className="text-gray-400">
                  Honest, transparent, and ethical in all our business practices and relationships.
                </p>
              </div>
            </div>

            <div className="value-card">
              <div className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 rounded-2xl border border-red-900/30 hover:border-red-600/50 transition-all duration-300 h-full">
                <TrendingUp className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-2xl font-bold mb-3">Growth</h3>
                <p className="text-gray-400">
                  Continuously evolving and improving to serve you better with each passing day.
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
              Experience the {BUSINESS.name.main} Difference
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Visit us today and discover why we're the preferred choice for luxury jewellery
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
