
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Send, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface FAQ {
  question: string
  answer: string
}

interface ContactForm {
  name: string
  email: string
  message: string
}

export default function Support() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [formData, setFormData] = useState<ContactForm>({ name: '', email: '', message: '' })
  const [formErrors, setFormErrors] = useState<Partial<ContactForm>>({})
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [chatInitiated, setChatInitiated] = useState(false)

  const faqs: FAQ[] = [
    {
      question: 'How do I reset my password?',
      answer: 'Navigate to the account settings page and click "Reset Password" to receive a reset link via email. Check your spam or junk folder if the email doesn’t appear within a few minutes',
    },
    {
      question: 'Can I use multiple templates?',
      answer: 'Yes, with our Pro or Enterprise plans, you can access unlimited templates and switch between them seamlessly',
    },
    {
      question: 'How does the AI Assistant work?',
      answer: 'The AI Assistant analyzes your resume in real-time, offering tailored suggestions for content, formatting, and keyword optimization based on your target job role',
    },
    {
      question: 'What file formats can I export?',
      answer: 'All plans support PDF exports. Pro and Enterprise plans also include Word export for added flexibility.',
    },
    {
      question: 'How can I upgrade my plan?',
      answer: 'Visit the Pricing page, select your desired plan, and upgrade instantly to unlock new features.',
    },
    {
      question: 'Is my data secure with ResumeAI?',
      answer: 'Absolutely, we employ industry-standard encryption and security protocols to ensure your resumes and personal information are protected.',
    },
  ]

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const validateForm = () => {
    const errors: Partial<ContactForm> = {}
    if (!formData.name.trim()) errors.name = 'Name is required'
    if (!formData.email.trim()) errors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Invalid email format'
    if (!formData.message.trim()) errors.message = 'Message is required'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setFormSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setFormErrors({})
      setTimeout(() => setFormSubmitted(false), 5000)
    }
  }

  const handleLiveChat = () => {
    setChatInitiated(true)
    setTimeout(() => setChatInitiated(false), 5000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setFormErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const faqVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto', transition: { duration: 0.3 } },
  }

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow pt-16">
        <section className="py-12 sm:py-16 bg-white dark:bg-gray-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                ResumeAI Support
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We're here to help with your ResumeAI questions. Contact our team or explore our FAQs for quick answers
              </p>
            </motion.div>

            {/* Contact Section */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <motion.div
                className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
              >
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Get in Touch</h2>
                <p className="text-base text-gray-600 dark:text-gray-300 mb-6">
                  Reach out to our support team for personalized assistance with your resume-building needs
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center text-base">
                    <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
                    <a href="mailto:support@resumeai.com" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      support@resumeai.com
                    </a>
                  </li>
                  <li className="flex items-center text-base">
                    <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
                    <a href="tel:+1234567890" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      (123) 456-7890
                    </a>
                  </li>
                </ul>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full p-3 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all ${
                        formErrors.name ? 'border-red-500 dark:border-red-400' : 'border-gray-300'
                      }`}
                      placeholder="Your Name"
                    />
                    {formErrors.name && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{formErrors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full p-3 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all ${
                        formErrors.email ? 'border-red-500 dark:border-red-400' : 'border-gray-300'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {formErrors.email && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{formErrors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full p-3 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all ${
                        formErrors.message ? 'border-red-500 dark:border-red-400' : 'border-gray-300'
                      }`}
                      rows={5}
                      placeholder="How can we assist you?"
                    />
                    {formErrors.message && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{formErrors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 dark:bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-400 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send size={18} /> Send Message
                  </button>
                  {formSubmitted && (
                    <motion.p
                      className="text-green-600 dark:text-green-400 text-sm text-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      Thank you for your message! Our team will respond within 24-48 hours
                    </motion.p>
                  )}
                </form>
              </motion.div>
              <motion.div
                className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Live Chat Support</h2>
                <p className="text-base text-gray-600 dark:text-gray-300 mb-6">
                  Connect instantly with our support team for real-time assistance
                </p>
                <button
                  className="w-full bg-blue-600 dark:bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-green-700 dark:hover:bg-green-400 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  onClick={handleLiveChat}
                >
                  <MessageCircle size={18} /> Start Live Chat
                </button>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 text-center">
                  Available Monday - Friday, 9 AM - 5 PM EST
                </p>
                {chatInitiated && (
                  <motion.p
                    className="text-green-600 dark:text-green-400 text-sm text-center mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    >
                    Connecting you to a support agent shortly...
                  </motion.p>
                )}
              </motion.div>
            </div>

            {/* FAQ Section */}
            <motion.div
              className="mb-12"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4 max-w-4xl mx-auto">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <button
                      className="w-full flex justify-between items-center p-4 text-left"
                      onClick={() => toggleFaq(index)}
                    >
                      <span className="text-base sm:text-lg font-medium text-gray-900 dark:text-white">{faq.question}</span>
                      {openFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      )}
                    </button>
                    <motion.div
                      variants={faqVariants}
                      initial="hidden"
                      animate={openFaq === index ? 'visible' : 'hidden'}
                      className="px-4 pb-4 text-base text-gray-600 dark:text-gray-300"
                    >
                      {faq.answer}
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
