'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setIsSubmitted(true);
    setEmail('');
    setTimeout(() => setIsSubmitted(false), 5000); // Reset after 5 seconds
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.footer
      className="bg-neutral-900 text-white py-12 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-xl font-heading font-semibold text-white mb-4">ResumeAI</h3>
            <p className="text-neutral-400 text-sm sm:text-base mb-4">
              Empowering your career with AI-driven resume solutions and expert guidance
            </p>
            <div className="flex gap-4">
              <a
                href="https://x.com/pelumi09778314?s=21"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="http://linkedin.com/in/ridwan-olugbeja-716127317"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://facebook.com/resumeai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link
                  href="/resume-builder"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link
                  href="/cv-templates"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  CV Templates
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-assistant"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  AI Assistant
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link
                  href="/blog"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  Support
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-neutral-400 hover:text-primary-400 transition-colors duration-400"
                >
                  Career Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-white mb-4">Stay Connected</h3>
            <ul className="space-y-3 mb-6 text-sm sm:text-base">
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-primary-400 mr-2" />
                <span className="text-neutral-400">support@resumeai.com</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-primary-400 mr-2" />
                <span className="text-neutral-400">(123) 456-7890</span>
              </li>
            </ul>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <label className="block text-sm font-medium text-neutral-300">Subscribe to Our Newsletter</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your email"
                  className="w-full p-3 pr-12 border border-neutral-700 bg-neutral-800 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 transition-all duration-400"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-primary-400 hover:text-primary-300"
                  aria-label="Submit newsletter"
                >
                  <Send size={18} />
                </button>
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              {isSubmitted && (
                <motion.p
                  className="text-blue-600 text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  Thank you for subscribing! You'll receive our latest updates and career tips soon.
                </motion.p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800 text-center">
          <p className="text-sm text-neutral-400">
            &copy; {new Date().getFullYear()} Pelzcode. All rights reserved.{' '}
            <Link
              href="/privacy-policy"
              className="text-primary-400 hover:text-primary-300 transition-colors duration-400"
            >
              Privacy Policy
            </Link>{' '}
            |{' '}
            <Link
              href="/terms-of-service"
              className="text-primary-400 hover:text-primary-300 transition-colors duration-400"
            >
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </motion.footer>
  );
}