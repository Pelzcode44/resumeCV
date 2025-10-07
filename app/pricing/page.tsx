'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface Plan {
  name: string
  monthlyPrice: number
  annualPrice: number
  description: string
  features: string[]
  isPopular?: boolean
}

interface FAQ {
  question: string
  answer: string
}

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const plans: Plan[] = [
    {
      name: 'Basic',
      monthlyPrice: 0,
      annualPrice: 0,
      description: 'Perfect for getting started with essential resume tools.',
      features: ['1 Resume Template', 'Basic AI Feedback', 'PDF Export', 'Email Support'],
    },
    {
      name: 'Pro',
      monthlyPrice: 9.99,
      annualPrice: 99.99,
      description: 'Advanced tools for professional resume building',
      features: [
        'Unlimited Templates',
        'Advanced AI Feedback',
        'PDF & Word Export',
        'Priority Email Support',
        'Cover Letter Builder',
      ],
      isPopular: true,
    },
    {
      name: 'Enterprise',
      monthlyPrice: 29.99,
      annualPrice: 299.99,
      description: 'Comprehensive solution for teams and recruiters',
      features: [
        'All Pro Features',
        'Team Collaboration',
        'API Access',
        'Dedicated Support',
        'Analytics Dashboard',
      ],
    },
  ]

  const faqs: FAQ[] = [
    {
      question: 'What is included in the Basic plan?',
      answer: 'The Basic plan includes access to one resume template, basic AI feedback, PDF export, and standard email support, perfect for individuals starting their resume-building journey',
    },
    {
      question: 'Can I switch between monthly and annual billing?',
      answer: 'Yes, you can switch between monthly and annual billing at any time. Annual billing offers a 20% discount compared to monthly billing',
    },
    {
      question: 'What does Advanced AI Feedback include?',
      answer: 'Advanced AI Feedback in the Pro and Enterprise plans provides in-depth suggestions for improving your resume, including tailored content recommendations and formatting tips',
    },
    {
      question: 'Is there a free trial available?',
      answer: 'The Basic plan is free and serves as a great way to try out ResumeAI. For Pro and Enterprise features, we offer a 7-day money-back guarantee',
    },
  ]

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    hover: { scale: 1.03, transition: { duration: 0.3 } },
  }

  const toggleVariants = {
    monthly: { x: 0, transition: { duration: 0.3 } },
    annual: { x: '100%', transition: { duration: 0.3 } },
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow pt-16">
        <section className="py-12 sm:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-center text-neutral-900 mb-4 sm:mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Choose Your ResumeAI Plan
            </motion.h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-center text-neutral-600 mb-8 sm:mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Unlock the full potential of your resume with our flexible plans, tailored to your career needs
            </motion.p>

            {/* Billing Toggle */}
            <div className="flex justify-center mb-12">
              <div className="bg-neutral-200 rounded-full p-1 flex items-center relative w-48">
                <motion.div
                  className="absolute top-1 bottom-1 left-1 w-1/2 bg-primary-600 rounded-full"
                  variants={toggleVariants}
                  animate={isAnnual ? 'annual' : 'monthly'}
                />
                <button
                  className={`relative z-10 w-1/2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-400 ${
                    !isAnnual ? 'text-white' : 'text-neutral-700'
                  }`}
                  onClick={() => setIsAnnual(false)}
                >
                  Monthly
                </button>
                <button
                  className={`relative z-10 w-1/2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-400 ${
                    isAnnual ? 'text-white' : 'text-neutral-700'
                  }`}
                  onClick={() => setIsAnnual(true)}
                >
                  Annual (Save 20%)
                </button>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  className={`bg-white rounded-xl shadow-medium p-6 relative overflow-hidden ${
                    plan.isPopular ? 'border-2 border-primary-600' : 'border border-neutral-200'
                  } hover:shadow-elevated transition-all duration-400`}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {plan.isPopular && (
                    <div className="absolute top-0 right-0 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-bl-md">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl sm:text-2xl font-heading font-semibold text-neutral-900 mb-2">{plan.name}</h3>
                  <p className="text-sm sm:text-base text-neutral-600 mb-4">{plan.description}</p>
                  <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-4">
                    ${isAnnual ? plan.annualPrice.toFixed(2) : plan.monthlyPrice.toFixed(2)}
                    <span className="text-base sm:text-lg font-normal text-neutral-600">
                      {plan.monthlyPrice === 0 ? '' : isAnnual ? '/year' : '/month'}
                    </span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-neutral-600 text-sm sm:text-base">
                        <svg
                          className="h-5 w-5 text-primary-600 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/get-started"
                    className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm sm:text-base transition-all duration-400 shadow-soft hover:shadow-medium ${
                      plan.isPopular
                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                        : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
                    }`}
                  >
                    Select Plan
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Comparison Table */}
            <div className="mt-16">
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-neutral-900 text-center mb-8">
                Compare Plans
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-neutral-100">
                      <th className="p-4 text-left text-sm font-semibold text-neutral-900">Feature</th>
                      {plans.map((plan) => (
                        <th key={plan.name} className="p-4 text-center text-sm font-semibold text-neutral-900">
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      'Resume Templates',
                      'AI Feedback',
                      'Export Options',
                      'Support',
                      'Cover Letter Builder',
                      'Team Collaboration',
                      'API Access',
                      'Analytics Dashboard',
                    ].map((feature, index) => (
                      <tr key={index} className="border-b border-neutral-200">
                        <td className="p-4 text-sm text-neutral-600">{feature}</td>
                        {plans.map((plan) => (
                          <td key={plan.name} className="p-4 text-center">
                            {plan.features.some(f => f.toLowerCase().includes(feature.toLowerCase())) ? (
                              <svg
                                className="h-5 w-5 text-primary-600 mx-auto"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <span className="text-neutral-400">—</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="mt-16">
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-neutral-900 text-center mb-8">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4 max-w-3xl mx-auto">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-xl shadow-soft border border-neutral-200 p-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <button
                      className="w-full flex justify-between items-center text-left text-sm sm:text-base font-semibold text-neutral-900"
                      onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    >
                      {faq.question}
                      {openFAQ === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                    {openFAQ === index && (
                      <motion.p
                        className="mt-2 text-sm sm:text-base text-neutral-600"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}