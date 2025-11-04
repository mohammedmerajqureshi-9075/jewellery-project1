import { motion } from 'framer-motion';
import { FileText, Scale, Shield } from 'lucide-react';
import { BUSINESS } from '../constants/data';

const Terms = () => {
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
            <Scale className="w-16 h-16 text-red-600 mx-auto mb-6" />
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Terms & Conditions</h1>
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
                  <FileText className="w-6 h-6 text-red-600" />
                  <h2 className="text-3xl font-bold">1. Introduction</h2>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Welcome to {BUSINESS.name.main}. These Terms and Conditions govern your use of our
                  website and services. By accessing or using our website, you agree to be bound by
                  these terms. If you disagree with any part of these terms, please do not use our
                  website or services.
                </p>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Shield className="w-6 h-6 text-red-600" />
                  <h2 className="text-3xl font-bold">2. Use of Website</h2>
                </div>
                <p className="text-gray-400 leading-relaxed mb-4">
                  You may use our website for lawful purposes only. You agree not to use our website:
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                  <li>In any way that violates any applicable law or regulation</li>
                  <li>To transmit any harmful or malicious code</li>
                  <li>To engage in any activity that interferes with or disrupts our services</li>
                  <li>To collect or harvest any information from our website</li>
                  <li>To impersonate or attempt to impersonate {BUSINESS.name.main} or any employee</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">3. Products and Services</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  All products and services displayed on our website are subject to availability. We
                  reserve the right to:
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                  <li>Limit quantities of any products or services we offer</li>
                  <li>Discontinue any product or service at any time</li>
                  <li>Refuse service to anyone for any reason at any time</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">4. Pricing and Payment</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  All prices are displayed in US Dollars unless otherwise specified. We reserve the
                  right to change prices at any time without prior notice. Payment must be received
                  in full before we begin work on custom orders.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  We accept major credit cards, debit cards, and other payment methods as displayed
                  on our website. All transactions are processed securely through encrypted
                  connections.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">5. Custom Orders</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Custom jewellery orders are subject to the following terms:
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-2 ml-4">
                  <li>A non-refundable deposit is required to begin work</li>
                  <li>Design approval must be provided before production begins</li>
                  <li>Turnaround times are estimates and may vary</li>
                  <li>Custom orders cannot be returned or refunded once completed</li>
                  <li>Minor variations in color, size, and appearance may occur</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">6. Returns and Refunds</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Standard items may be returned within 30 days of purchase in their original
                  condition. Custom and engraved items are final sale and cannot be returned.
                  Refunds will be processed within 10 business days of receiving the returned item.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">7. Warranties</h2>
                <p className="text-gray-400 leading-relaxed">
                  All jewellery comes with our quality guarantee. We warrant our products against
                  defects in materials and craftsmanship for one year from the date of purchase.
                  This warranty does not cover normal wear and tear, damage from misuse, or loss.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">8. Intellectual Property</h2>
                <p className="text-gray-400 leading-relaxed">
                  All content on this website, including text, graphics, logos, images, and designs,
                  is the property of {BUSINESS.name.main} and is protected by copyright and trademark
                  laws. You may not use, reproduce, or distribute any content without our written
                  permission.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">9. Limitation of Liability</h2>
                <p className="text-gray-400 leading-relaxed">
                  {BUSINESS.name.main} shall not be liable for any indirect, incidental, special,
                  consequential, or punitive damages resulting from your use of our website or
                  services. Our total liability shall not exceed the amount paid for the product or
                  service in question.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">10. Modifications</h2>
                <p className="text-gray-400 leading-relaxed">
                  We reserve the right to modify these terms at any time. Changes will be effective
                  immediately upon posting to this page. Your continued use of our website after
                  changes are posted constitutes acceptance of the modified terms.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">11. Governing Law</h2>
                <p className="text-gray-400 leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of the
                  State of New York, without regard to its conflict of law provisions.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">12. Contact Information</h2>
                <p className="text-gray-400 leading-relaxed">
                  If you have any questions about these Terms and Conditions, please contact us at:
                </p>
                <div className="mt-4 space-y-2">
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
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
