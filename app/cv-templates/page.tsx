'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function CVTemplates() {
  const [filter, setFilter] = useState('all')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [resumeData, setResumeData] = useState({
    name: '',
    jobTitle: '',
    email: '',
    phone: '',
    experience: [{ title: '', company: '', description: '', startMonth: '', startYear: '', endMonth: '', endYear: '', isPresent: false }],
    education: [{ degree: '', institution: '', year: '' }],
    skills: [''],
    other: [''],
  })
  const [errors, setErrors] = useState({})
  const previewRef = useRef(null)

  const templates = [
    {
      id: 1,
      name: 'Tech Innovator',
      category: 'tech',
      image: '/images/cv4.jpg',
      description: 'Sleek and modern layout tailored for software engineers and IT professionals',
      profession: 'Software Engineer',
      bgColor: 'bg-primary-50',
      accentColor: 'border-primary-600',
    },
    {
      id: 2,
      name: 'Corporate Executive',
      category: 'business',
      image: '/images/cv5.jpg',
      description: 'Sophisticated design for business leaders and managers',
      profession: 'Business Manager',
      bgColor: 'bg-neutral-50',
      accentColor: 'border-neutral-600',
    },
    {
      id: 3,
      name: 'Creative Visionary',
      category: 'creative',
      image: '/images/cv7.jpg',
      description: 'Vibrant and artistic layout for graphic designers and creatives.',
      profession: 'Graphic Designer',
      bgColor: 'bg-accent-50',
      accentColor: 'border-accent-600',
    },
    {
      id: 4,
      name: 'Academic Scholar',
      category: 'academic',
      image: '/images/cv8.jpg',
      description: 'Structured and professional format for researchers and educators.',
      profession: 'Academic Researcher',
      bgColor: 'bg-green-50',
      accentColor: 'border-green-600',
    },
    {
      id: 5,
      name: 'Marketing Pro',
      category: 'business',
      image: '/images/cv9.jpg',
      description: 'Dynamic and bold template for marketing and sales professionals',
      profession: 'Marketing Manager',
      bgColor: 'bg-purple-50',
      accentColor: 'border-purple-600',
    },
    {
      id: 6,
      name: 'Healthcare Specialist',
      category: 'healthcare',
      image: '/images/cv10.jpg',
      description: 'Clean and professional design for doctors, nurses, and medical staff.',
      profession: 'Healthcare Professional',
      bgColor: 'bg-teal-50',
      accentColor: 'border-teal-600',
    },
  ]

  const filteredTemplates = filter === 'all' ? templates : templates.filter((t) => t.category === filter)

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]
  const years = Array.from({ length: 50 }, (_, i) => (new Date().getFullYear() - i).toString())

  const validateForm = () => {
    const newErrors = {}
    if (!resumeData.name.trim()) newErrors.name = 'Name is required'
    if (!resumeData.jobTitle.trim()) newErrors.jobTitle = 'Job title is required'
    if (!resumeData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(resumeData.email)) newErrors.email = 'Invalid email format'
    if (!resumeData.phone.trim()) newErrors.phone = 'Phone number is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e, field, index = null, subField = null) => {
    const { name, value, type, checked } = e.target
    setResumeData((prev) => {
      if (index !== null) {
        return {
          ...prev,
          [field]: prev[field].map((item, i) =>
            i === index
              ? subField
                ? { ...item, [subField]: type === 'checkbox' ? checked : value }
                : value
              : item
          ),
        }
      }
      return { ...prev, [name]: value }
    })
    if (['name', 'jobTitle', 'email', 'phone'].includes(name)) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const addField = (field) => {
    setResumeData((prev) => ({
      ...prev,
      [field]:
        field === 'experience'
          ? [...prev.experience, { title: '', company: '', description: '', startMonth: '', startYear: '', endMonth: '', endYear: '', isPresent: false }]
          : field === 'education'
          ? [...prev.education, { degree: '', institution: '', year: '' }]
          : [...prev[field], ''],
    }))
  }

  const removeField = (field, index) => {
    setResumeData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }))
  }

  const handleDownload = async () => {
    if (!previewRef.current || !validateForm()) {
      alert('Please fill in all required fields correctly before downloading')
      return
    }

    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      width: 595,
      height: 842,
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [595, 842],
    })

    pdf.addImage(imgData, 'PNG', 0, 0, 595, 842)
    pdf.save(`${resumeData.name || 'resume'}.pdf`)
  }

  const handleDownloadImage = async () => {
    if (!previewRef.current || !validateForm()) {
      alert('Please fill in all required fields correctly before downloading')
      return
    }

    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      width: 595,
      height: 842,
    })

    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = `${resumeData.name || 'resume'}.png`
    link.click()
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  }

  const previewVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  }

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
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
              Professional CV Templates
            </motion.h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-center text-neutral-600 mb-8 sm:mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Explore our meticulously designed templates, tailor your resume to your needs, and download it seamlessly as a PDF or PNG file
            </motion.p>

            {/* Sticky Filter Bar */}
            <div className="sticky top-16 z-40 bg-white shadow-soft py-4 mb-8 sm:mb-12">
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                {['all', 'tech', 'business', 'creative', 'academic', 'healthcare'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl font-medium text-sm sm:text-base capitalize transition-all duration-400 transform hover:scale-105 shadow-soft ${
                      filter === category
                        ? 'bg-primary-600 text-white ring-2 ring-primary-300'
                        : 'bg-neutral-200 text-neutral-700 hover:bg-primary-100 hover:text-primary-600'
                    }`}
                  >
                    {category === 'all' ? 'All Templates' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Template Grid or Editor */}
            {!selectedTemplate ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {filteredTemplates.map((template, index) => (
                  <motion.div
                    key={template.id}
                    className="bg-white rounded-xl shadow-medium overflow-hidden hover:shadow-elevated transition-all duration-400"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    whileHover="hover"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <img
                      src={template.image}
                      alt={`${template.name} Template`}
                      className="w-full h-40 sm:h-48 md:h-56 object-cover"
                    />
                    <div className="p-4 sm:p-6">
                      <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">{template.name}</h3>
                      <p className="text-sm sm:text-base text-neutral-600 mb-2">{template.profession}</p>
                      <p className="text-sm text-neutral-500 mb-4 line-clamp-2">{template.description}</p>
                      <button
                        onClick={() => setSelectedTemplate(template)}
                        className="inline-block bg-primary-600 text-white hover:bg-primary-700 font-semibold py-2 px-4 rounded-xl text-sm sm:text-base transition-all duration-400 shadow-soft hover:shadow-medium"
                      >
                        Customize Template
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Editor Form */}
                <motion.div
                  className="lg:w-1/2 bg-white p-6 sm:p-8 rounded-xl shadow-medium"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-xl sm:text-2xl font-heading font-semibold text-neutral-900 mb-6">
                    Edit {selectedTemplate.name}
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={resumeData.name}
                        onChange={(e) => handleInputChange(e, 'name')}
                        className={`mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 ${
                          errors.name ? 'border-red-500' : 'border-neutral-300'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Job Title</label>
                      <input
                        type="text"
                        name="jobTitle"
                        value={resumeData.jobTitle}
                        onChange={(e) => handleInputChange(e, 'jobTitle')}
                        className={`mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 ${
                          errors.jobTitle ? 'border-red-500' : 'border-neutral-300'
                        }`}
                        placeholder={selectedTemplate.profession}
                      />
                      {errors.jobTitle && <p className="text-red-500 text-sm mt-1">{errors.jobTitle}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={resumeData.email}
                        onChange={(e) => handleInputChange(e, 'email')}
                        className={`mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 ${
                          errors.email ? 'border-red-500' : 'border-neutral-300'
                        }`}
                        placeholder="john.doe@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={resumeData.phone}
                        onChange={(e) => handleInputChange(e, 'phone')}
                        className={`mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 ${
                          errors.phone ? 'border-red-500' : 'border-neutral-300'
                        }`}
                        placeholder="+1 (123) 456-7890"
                      />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Experience</label>
                      {resumeData.experience.map((exp, index) => (
                        <div key={index} className="mb-4 border-b pb-4 border-neutral-200">
                          <input
                            type="text"
                            value={exp.title}
                            onChange={(e) => handleInputChange(e, 'experience', index, 'title')}
                            className="mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                            placeholder={`Job Title ${index + 1}`}
                          />
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => handleInputChange(e, 'experience', index, 'company')}
                            className="mt-2 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                            placeholder={`Company ${index + 1}`}
                          />
                          <textarea
                            value={exp.description}
                            onChange={(e) => handleInputChange(e, 'experience', index, 'description')}
                            className="mt-2 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                            rows={3}
                            placeholder={`Describe experience ${index + 1}...`}
                          />
                          <div className="flex flex-col sm:flex-row gap-4 mt-2">
                            <div className="w-full sm:w-1/2">
                              <label className="block text-sm font-medium text-neutral-700">Start Date</label>
                              <div className="flex gap-2">
                                <select
                                  value={exp.startMonth}
                                  onChange={(e) => handleInputChange(e, 'experience', index, 'startMonth')}
                                  className="mt-1 w-1/2 p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                                >
                                  <option value="">Month</option>
                                  {months.map((month) => (
                                    <option key={month} value={month}>{month}</option>
                                  ))}
                                </select>
                                <select
                                  value={exp.startYear}
                                  onChange={(e) => handleInputChange(e, 'experience', index, 'startYear')}
                                  className="mt-1 w-1/2 p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                                >
                                  <option value="">Year</option>
                                  {years.map((year) => (
                                    <option key={year} value={year}>{year}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            <div className="w-full sm:w-1/2">
                              <label className="block text-sm font-medium text-neutral-700">End Date</label>
                              <div className="flex gap-2 items-center">
                                <select
                                  value={exp.isPresent ? 'Present' : exp.endMonth}
                                  onChange={(e) => handleInputChange(e, 'experience', index, 'endMonth')}
                                  className="mt-1 w-1/2 p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                                  disabled={exp.isPresent}
                                >
                                  <option value="">Month</option>
                                  {months.map((month) => (
                                    <option key={month} value={month}>{month}</option>
                                  ))}
                                </select>
                                <select
                                  value={exp.isPresent ? '' : exp.endYear}
                                  onChange={(e) => handleInputChange(e, 'experience', index, 'endYear')}
                                  className="mt-1 w-1/2 p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                                  disabled={exp.isPresent}
                                >
                                  <option value="">Year</option>
                                  {years.map((year) => (
                                    <option key={year} value={year}>{year}</option>
                                  ))}
                                </select>
                                <label className="mt-1 flex items-center text-sm">
                                  <input
                                    type="checkbox"
                                    checked={exp.isPresent}
                                    onChange={(e) => handleInputChange(e, 'experience', index, 'isPresent')}
                                    className="mr-2 rounded focus:ring-primary-600"
                                  />
                                  Present
                                </label>
                              </div>
                            </div>
                          </div>
                          {resumeData.experience.length > 1 && (
                            <button
                              onClick={() => removeField('experience', index)}
                              className="mt-2 px-3 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-all duration-400 shadow-soft"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        onClick={() => addField('experience')}
                        className="mt-2 inline-block bg-primary-100 text-primary-600 font-semibold py-2 px-4 rounded-xl hover:bg-primary-200 transition-all duration-400 shadow-soft"
                      >
                        Add Experience
                      </button>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Education</label>
                      {resumeData.education.map((edu, index) => (
                        <div key={index} className="flex flex-col sm:flex-row gap-4 mb-4">
                          <div className="w-full sm:w-1/3">
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) => handleInputChange(e, 'education', index, 'degree')}
                              className="mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                              placeholder={`Degree ${index + 1}`}
                            />
                          </div>
                          <div className="w-full sm:w-1/3">
                            <input
                              type="text"
                              value={edu.institution}
                              onChange={(e) => handleInputChange(e, 'education', index, 'institution')}
                              className="mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                              placeholder={`Institution ${index + 1}`}
                            />
                          </div>
                          <div className="w-full sm:w-1/3">
                            <select
                              value={edu.year}
                              onChange={(e) => handleInputChange(e, 'education', index, 'year')}
                              className="mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                            >
                              <option value="">Year</option>
                              {years.map((year) => (
                                <option key={year} value={year}>{year}</option>
                              ))}
                            </select>
                          </div>
                          {resumeData.education.length > 1 && (
                            <button
                              onClick={() => removeField('education', index)}
                              className="mt-1 px-3 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-all duration-400 shadow-soft"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        onClick={() => addField('education')}
                        className="mt-2 inline-block bg-primary-100 text-primary-600 font-semibold py-2 px-4 rounded-xl hover:bg-primary-200 transition-all duration-400 shadow-soft"
                      >
                        Add Education
                      </button>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Skills</label>
                      {resumeData.skills.map((skill, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <input
                            type="text"
                            value={skill}
                            onChange={(e) => handleInputChange(e, 'skills', index)}
                            className="mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                            placeholder={`Skill ${index + 1} (e.g., JavaScript)`}
                          />
                          {resumeData.skills.length > 1 && (
                            <button
                              onClick={() => removeField('skills', index)}
                              className="mt-1 px-3 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-all duration-400 shadow-soft"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        onClick={() => addField('skills')}
                        className="mt-2 inline-block bg-primary-100 text-primary-600 font-semibold py-2 px-4 rounded-xl hover:bg-primary-200 transition-all duration-400 shadow-soft"
                      >
                        Add Skill
                      </button>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700">Other (e.g., Certifications, Projects)</label>
                      {resumeData.other.map((item, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <textarea
                            value={item}
                            onChange={(e) => handleInputChange(e, 'other', index)}
                            className="mt-1 w-full p-3 border rounded-xl focus:ring-primary-600 focus:border-primary-600 transition-all duration-400 border-neutral-300"
                            rows={2}
                            placeholder={`Other ${index + 1} (e.g., Certification, Project)`}
                          />
                          {resumeData.other.length > 1 && (
                            <button
                              onClick={() => removeField('other', index)}
                              className="mt-1 px-3 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition-all duration-400 shadow-soft"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        onClick={() => addField('other')}
                        className="mt-2 inline-block bg-primary-100 text-primary-600 font-semibold py-2 px-4 rounded-xl hover:bg-primary-200 transition-all duration-400 shadow-soft"
                      >
                        Add Other
                      </button>
                    </div>
                    <div className="flex gap-4 flex-wrap">
                      <button
                        onClick={() => setShowPreviewModal(true)}
                        className="bg-primary-600 text-white hover:bg-primary-700 font-semibold py-2 px-4 rounded-xl transition-all duration-400 shadow-soft hover:shadow-medium"
                      >
                        Preview Resume
                      </button>
                      <button
                        onClick={handleDownload}
                        className="bg-accent-600 text-white hover:bg-accent-700 font-semibold py-2 px-4 rounded-xl transition-all duration-400 shadow-soft hover:shadow-medium"
                      >
                        Download PDF
                      </button>
                      <button
                        onClick={handleDownloadImage}
                        className="bg-accent-600 text-white hover:bg-accent-700 font-semibold py-2 px-4 rounded-xl transition-all duration-400 shadow-soft hover:shadow-medium"
                      >
                        Download PNG
                      </button>
                      <button
                        onClick={() => setSelectedTemplate(null)}
                        className="bg-neutral-200 text-neutral-700 hover:bg-neutral-300 font-semibold py-2 px-4 rounded-xl transition-all duration-400 shadow-soft"
                      >
                        Back to Templates
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* Resume Preview */}
                <motion.div
                  className="lg:w-1/2"
                  variants={previewVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <h2 className="text-xl sm:text-2xl font-heading font-semibold text-neutral-900 mb-6">Live Preview</h2>
                  <div
                    ref={previewRef}
                    className={`p-8 rounded-xl shadow-medium ${selectedTemplate.bgColor} border-l-4 ${selectedTemplate.accentColor} w-full max-w-[595px] min-h-[842px] mx-auto`}
                    style={{ aspectRatio: '595/842' }}
                  >
                    <h1 className="text-2xl sm:text-3xl font-heading font-bold text-neutral-900 mb-2">
                      {resumeData.name || 'Your Name'}
                    </h1>
                    <h2 className="text-lg sm:text-xl text-primary-600 mb-2">
                      {resumeData.jobTitle || selectedTemplate.profession}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-600 mb-4">
                      {resumeData.email || 'email@example.com'} | {resumeData.phone || '+1 (123) 456-7890'}
                    </p>
                    <div className="mb-6">
                      <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Experience</h3>
                      {resumeData.experience.map((exp, index) => (
                        <div key={index} className="mb-4">
                          <p className="text-sm sm:text-base font-medium text-neutral-600">
                            {exp.title || `Job Title ${index + 1}`} | {exp.company || `Company ${index + 1}`}
                          </p>
                          <p className="text-sm sm:text-base text-neutral-600">
                            {(exp.startMonth && exp.startYear ? `${exp.startMonth} ${exp.startYear}` : 'MM/YYYY')} -{' '}
                            {exp.isPresent ? 'Present' : (exp.endMonth && exp.endYear ? `${exp.endMonth} ${exp.endYear}` : 'MM/YYYY')}
                          </p>
                          <p className="text-sm sm:text-base text-neutral-600 whitespace-pre-wrap">
                            {exp.description || `Enter experience ${index + 1}...`}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mb-6">
                      <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Education</h3>
                      {resumeData.education.map((edu, index) => (
                        <p key={index} className="text-sm sm:text-base text-neutral-600 mb-2">
                          {edu.degree || `Degree ${index + 1}`}, {edu.institution || `Institution ${index + 1}`} | {edu.year || 'YYYY'}
                        </p>
                      ))}
                    </div>
                    <div className="mb-6">
                      <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Skills</h3>
                      <ul className="list-disc pl-5 text-sm sm:text-base text-neutral-600">
                        {resumeData.skills.map((skill, index) => (
                          <li key={index}>{skill || `Skill ${index + 1}`}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Other</h3>
                      {resumeData.other.map((item, index) => (
                        <p key={index} className="text-sm sm:text-base text-neutral-600 mb-2 whitespace-pre-wrap">
                          {item || `Other ${index + 1}`}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </section>

        {/* Preview Modal */}
        {showPreviewModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="bg-white rounded-xl shadow-2xl max-w-[595px] w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl sm:text-2xl font-heading font-semibold text-neutral-900 mb-4">Resume Preview</h2>
                <div
                  className={`p-8 rounded-xl ${selectedTemplate.bgColor} border-l-4 ${selectedTemplate.accentColor} w-full max-w-[595px] min-h-[842px] mx-auto`}
                  style={{ aspectRatio: '595/842' }}
                >
                  <h1 className="text-2xl sm:text-3xl font-heading font-bold text-neutral-900 mb-2">
                    {resumeData.name || 'Your Name'}
                  </h1>
                  <h2 className="text-lg sm:text-xl text-primary-600 mb-2">
                    {resumeData.jobTitle || selectedTemplate.profession}
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600 mb-4">
                    {resumeData.email || 'email@example.com'} | {resumeData.phone || '+1 (123) 456-7890'}
                  </p>
                  <div className="mb-6">
                    <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Experience</h3>
                    {resumeData.experience.map((exp, index) => (
                      <div key={index} className="mb-4">
                        <p className="text-sm sm:text-base font-medium text-neutral-600">
                          {exp.title || `Job Title ${index + 1}`} | {exp.company || `Company ${index + 1}`}
                        </p>
                        <p className="text-sm sm:text-base text-neutral-600">
                          {(exp.startMonth && exp.startYear ? `${exp.startMonth} ${exp.startYear}` : 'MM/YYYY')} -{' '}
                          {exp.isPresent ? 'Present' : (exp.endMonth && exp.endYear ? `${exp.endMonth} ${exp.endYear}` : 'MM/YYYY')}
                        </p>
                        <p className="text-sm sm:text-base text-neutral-600 whitespace-pre-wrap">
                          {exp.description || `Enter experience ${index + 1}...`}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mb-6">
                    <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Education</h3>
                    {resumeData.education.map((edu, index) => (
                      <p key={index} className="text-sm sm:text-base text-neutral-600 mb-2">
                        {edu.degree || `Degree ${index + 1}`}, {edu.institution || `Institution ${index + 1}`} | {edu.year || 'YYYY'}
                      </p>
                    ))}
                  </div>
                  <div className="mb-6">
                    <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Skills</h3>
                    <ul className="list-disc pl-5 text-sm sm:text-base text-neutral-600">
                      {resumeData.skills.map((skill, index) => (
                        <li key={index}>{skill || `Skill ${index + 1}`}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-heading font-semibold text-neutral-900 mb-2">Other</h3>
                    {resumeData.other.map((item, index) => (
                      <p key={index} className="text-sm sm:text-base text-neutral-600 mb-2 whitespace-pre-wrap">
                        {item || `Other ${index + 1}`}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex gap-4 justify-end flex-wrap">
                  <button
                    onClick={() => setShowPreviewModal(false)}
                    className="bg-neutral-200 text-neutral-700 hover:bg-neutral-300 font-semibold py-2 px-4 rounded-xl transition-all duration-400 shadow-soft"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleDownload}
                    className="bg-primary-600 text-white hover:bg-primary-700 font-semibold py-2 px-4 rounded-xl transition-all duration-400 shadow-soft hover:shadow-medium"
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={handleDownloadImage}
                    className="bg-accent-600 text-white hover:bg-accent-700 font-semibold py-2 px-4 rounded-xl transition-all duration-400 shadow-soft hover:shadow-medium"
                  >
                    Download PNG
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>
      <Footer />
    </div>
  )
}