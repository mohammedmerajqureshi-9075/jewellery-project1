import { motion } from 'framer-motion';
import { Lock, Eye, Database, UserCheck } from 'lucide-react';
import { BUSINESS } from '../constants/data';

const Privacy = () => {
  return (
    <div className="bg-black text-white pt-20">
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-black to-black" />
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1454177/pexels-photo-1454177.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Lock className="w-16 h-16 text-red-600 mx-auto mb-6" />
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl text-gray-300">
              Last updated: November 4, 2025
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-red-950/30 to-black/50 backdrop-blur-xl p-8 md:p-12 rounded-2xl border border-red-900/30"
          >
            <div className="space-y-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Eye className="w-6 h-6 text-red-600" />
                  <h2 className="text-3xl font-bold">1. Introduction</h2>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  At {BUSINESS.name.main}, we are committed to protecting your privacy and ensuring
                  the security of your personal information. This Privacy Policy explains how we
                  collect, use, disclose, and safeguard your information when you visit our website
                  or use our services.
                </p>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Database className="w-6 h-6 text-red-600" />
                  <h2 className="text-3xl font-bold">2. Information We Collect</h2>
                </div>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We collect several types of information to provide and improve our services:
                </p>

                <h3 className="text-xl font-semibold mb-3 text-white">Personal Information</h3>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4 mb-4">
                  <li>Name, email address, and phone number</li>
                  <li>Billing and shipping addresses</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                  <li>Account credentials if you create an account</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-white">Usage Information</h3>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4 mb-4">
                  <li>IP address and browser type</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referring website and exit pages</li>
                  <li>Device information and operating system</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 text-white">Communication Data</h3>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                  <li>Information from your communications with us via email, phone, or chat</li>
                  <li>Feedback, reviews, and survey responses</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">3. How We Use Your Information</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We use the information we collect for the following purposes:
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                  <li>To process and fulfill your orders</li>
                  <li>To communicate with you about your orders and inquiries</li>
                  <li>To provide customer support and respond to your requests</li>
                  <li>To improve our website, products, and services</li>
                  <li>To send you marketing communications (with your consent)</li>
                  <li>To prevent fraud and enhance security</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">4. Information Sharing</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We do not sell or rent your personal information to third parties. We may share
                  your information with:
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                  <li>Service providers who assist us in operating our business</li>
                  <li>Payment processors to complete transactions</li>
                  <li>Shipping companies to deliver your orders</li>
                  <li>Legal authorities when required by law</li>
                  <li>Business partners with your explicit consent</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">5. Data Security</h2>
                <p className="text-gray-400 leading-relaxed">
                  We implement industry-standard security measures to protect your personal
                  information, including encryption, secure servers, and access controls. However,
                  no method of transmission over the internet is 100% secure, and we cannot
                  guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">6. Cookies and Tracking</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to enhance your browsing
                  experience. You can control cookies through your browser settings, but disabling
                  them may affect website functionality.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Types of cookies we use include:
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4 mt-2">
                  <li>Essential cookies for website functionality</li>
                  <li>Analytics cookies to understand website usage</li>
                  <li>Marketing cookies for targeted advertising</li>
                  <li>Preference cookies to remember your settings</li>
                </ul>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <UserCheck className="w-6 h-6 text-red-600" />
                  <h2 className="text-3xl font-bold">7. Your Rights</h2>
                </div>
                <p className="text-gray-400 leading-relaxed mb-4">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                  <li>Access and receive a copy of your personal data</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to or restrict certain processing activities</li>
                  <li>Withdraw consent for marketing communications</li>
                  <li>Data portability to transfer your information</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">8. Data Retention</h2>
                <p className="text-gray-400 leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the
                  purposes outlined in this policy, unless a longer retention period is required by
                  law. When your information is no longer needed, we will securely delete or
                  anonymize it.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">9. Children's Privacy</h2>
                <p className="text-gray-400 leading-relaxed">
                  Our website is not intended for children under 13 years of age. We do not
                  knowingly collect personal information from children. If you believe we have
                  collected information from a child, please contact us immediately.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">10. International Transfers</h2>
                <p className="text-gray-400 leading-relaxed">
                  Your information may be transferred to and processed in countries other than your
                  own. We ensure appropriate safeguards are in place to protect your information in
                  accordance with this Privacy Policy.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">11. Changes to This Policy</h2>
                <p className="text-gray-400 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any
                  significant changes by posting the new policy on this page and updating the "Last
                  updated" date. We encourage you to review this policy periodically.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">12. Contact Us</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  If you have any questions or concerns about this Privacy Policy or our data
                  practices, please contact us:
                </p>
                <div className="space-y-2">
                  <p className="text-gray-400">
                    Email:{' '}
                    <a
                      href={`mailto:${BUSINESS.contact.email}`}
                      className="text-red-500 hover:text-red-400 transition-colors"
                    >
                      {BUSINESS.contact.email}
                    </a>
                  </p>
                  <p className="text-gray-400">
                    Phone:{' '}
                    <a
                      href={`tel:${BUSINESS.contact.phone}`}
                      className="text-red-500 hover:text-red-400 transition-colors"
                    >
                      {BUSINESS.contact.phone}
                    </a>
                  </p>
                  <p className="text-gray-400">Address: {BUSINESS.contact.address}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
