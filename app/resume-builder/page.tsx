'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'

// Define the resume data structure
interface ResumeData {
  personalInfo: {
    name: string
    email: string
    phone: string
    location: string
    linkedin?: string
    website?: string
  }
  summary: string
  experience: {
    title: string
    company: string
    location: string
    startDate: string
    endDate: string
    description: string
    isCurrentJob?: boolean
  }[]
  education: {
    degree: string
    institution: string
    location: string
    graduationDate: string
    description?: string
  }[]
  skills: string[]
}

export default function ResumeBuilder() {
  const router = useRouter()
  
  // Initialize with empty resume data
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
    },
    summary: '',
    experience: [
      {
        title: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        description: '',
        isCurrentJob: false,
      },
    ],
    education: [
      {
        degree: '',
        institution: '',
        location: '',
        graduationDate: '',
        description: '',
      },
    ],
    skills: [''],
  })

  // Handle form input changes for personal info
  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setResumeData({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [name]: value,
      },
    })
  }

  // Handle summary changes
  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResumeData({
      ...resumeData,
      summary: e.target.value,
    })
  }

  // Handle experience changes
  const handleExperienceChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    const updatedExperience = [...resumeData.experience]
    updatedExperience[index] = {
      ...updatedExperience[index],
      [name]: value,
    }
    setResumeData({
      ...resumeData,
      experience: updatedExperience,
    })
  }

  // Handle checkbox for current job
  const handleCurrentJobChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target
    const updatedExperience = [...resumeData.experience]
    updatedExperience[index] = {
      ...updatedExperience[index],
      isCurrentJob: checked,
      endDate: checked ? 'Present' : '',
    }
    setResumeData({
      ...resumeData,
      experience: updatedExperience,
    })
  }

  // Add new experience entry
  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [
        ...resumeData.experience,
        {
          title: '',
          company: '',
          location: '',
          startDate: '',
          endDate: '',
          description: '',
          isCurrentJob: false,
        },
      ],
    })
  }

  // Remove experience entry
  const removeExperience = (index: number) => {
    if (resumeData.experience.length > 1) {
      const updatedExperience = [...resumeData.experience]
      updatedExperience.splice(index, 1)
      setResumeData({
        ...resumeData,
        experience: updatedExperience,
      })
    }
  }

  // Handle education changes
  const handleEducationChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    const updatedEducation = [...resumeData.education]
    updatedEducation[index] = {
      ...updatedEducation[index],
      [name]: value,
    }
    setResumeData({
      ...resumeData,
      education: updatedEducation,
    })
  }

  // Add new education entry
  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [
        ...resumeData.education,
        {
          degree: '',
          institution: '',
          location: '',
          graduationDate: '',
          description: '',
        },
      ],
    })
  }

  // Remove education entry
  const removeEducation = (index: number) => {
    if (resumeData.education.length > 1) {
      const updatedEducation = [...resumeData.education]
      updatedEducation.splice(index, 1)
      setResumeData({
        ...resumeData,
        education: updatedEducation,
      })
    }
  }

  // Handle skills changes
  const handleSkillChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target
    const updatedSkills = [...resumeData.skills]
    updatedSkills[index] = value
    setResumeData({
      ...resumeData,
      skills: updatedSkills,
    })
  }

  // Add new skill entry
  const addSkill = () => {
    setResumeData({
      ...resumeData,
      skills: [...resumeData.skills, ''],
    })
  }

  // Remove skill entry
  const removeSkill = (index: number) => {
    if (resumeData.skills.length > 1) {
      const updatedSkills = [...resumeData.skills]
      updatedSkills.splice(index, 1)
      setResumeData({
        ...resumeData,
        skills: updatedSkills,
      })
    }
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Save resume data to localStorage
    localStorage.setItem('resumeData', JSON.stringify(resumeData))
    
    // Navigate to preview page
    router.push('/resume-preview')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Resume Builder</h1>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 text-primary-700">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={resumeData.personalInfo.name}
                  onChange={handlePersonalInfoChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={resumeData.personalInfo.email}
                  onChange={handlePersonalInfoChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={resumeData.personalInfo.phone}
                  onChange={handlePersonalInfoChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={resumeData.personalInfo.location}
                  onChange={handlePersonalInfoChange}
                  className="input-field"
                  required
                  placeholder="City, State"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn (optional)</label>
                <input
                  type="url"
                  name="linkedin"
                  value={resumeData.personalInfo.linkedin}
                  onChange={handlePersonalInfoChange}
                  className="input-field"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website (optional)</label>
                <input
                  type="url"
                  name="website"
                  value={resumeData.personalInfo.website}
                  onChange={handlePersonalInfoChange}
                  className="input-field"
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 text-primary-700">Professional Summary</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Summary *</label>
              <textarea
                name="summary"
                value={resumeData.summary}
                onChange={handleSummaryChange}
                className="input-field h-32"
                required
                placeholder="Please provide a concise overview of your professional experience along with your core skills and areas of expertise"
              />
            </div>
          </div>

          {/* Work Experience */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 text-primary-700">Work Experience</h2>
            
            {resumeData.experience.map((exp, index) => (
              <div key={index} className="mb-6 p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium">Experience #{index + 1}</h3>
                  {resumeData.experience.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeExperience(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={exp.title}
                      onChange={(e) => handleExperienceChange(index, e)}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                    <input
                      type="text"
                      name="company"
                      value={exp.company}
                      onChange={(e) => handleExperienceChange(index, e)}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={exp.location}
                      onChange={(e) => handleExperienceChange(index, e)}
                      className="input-field"
                      required
                      placeholder="City, State or Remote"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                    <input
                      type="text"
                      name="startDate"
                      value={exp.startDate}
                      onChange={(e) => handleExperienceChange(index, e)}
                      className="input-field"
                      required
                      placeholder="MM/YYYY"
                    />
                  </div>
                  <div>
                    <div className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        id={`currentJob-${index}`}
                        checked={exp.isCurrentJob}
                        onChange={(e) => handleCurrentJobChange(index, e)}
                        className="mr-2"
                      />
                      <label htmlFor={`currentJob-${index}`} className="text-sm font-medium text-gray-700">
                        Current Job
                      </label>
                    </div>
                    {!exp.isCurrentJob && (
                      <>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
                        <input
                          type="text"
                          name="endDate"
                          value={exp.endDate}
                          onChange={(e) => handleExperienceChange(index, e)}
                          className="input-field"
                          required={!exp.isCurrentJob}
                          placeholder="MM/YYYY"
                        />
                      </>
                    )}
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    name="description"
                    value={exp.description}
                    onChange={(e) => handleExperienceChange(index, e)}
                    className="input-field h-32"
                    required
                    placeholder="outline your primary responsibilities, significant achievements, and the skills you leveraged to deliver results"
                  />
                </div>
              </div>
            ))}
            
            <button
              type="button"
              onClick={addExperience}
              className="btn-secondary mt-2"
            >
              + Add Another Experience
            </button>
          </div>

          {/* Education */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 text-primary-700">Education</h2>
            
            {resumeData.education.map((edu, index) => (
              <div key={index} className="mb-6 p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium">Education #{index + 1}</h3>
                  {resumeData.education.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEducation(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Degree/Certificate *</label>
                    <input
                      type="text"
                      name="degree"
                      value={edu.degree}
                      onChange={(e) => handleEducationChange(index, e)}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Institution *</label>
                    <input
                      type="text"
                      name="institution"
                      value={edu.institution}
                      onChange={(e) => handleEducationChange(index, e)}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={edu.location}
                      onChange={(e) => handleEducationChange(index, e)}
                      className="input-field"
                      required
                      placeholder="City, State"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Graduation Date *</label>
                    <input
                      type="text"
                      name="graduationDate"
                      value={edu.graduationDate}
                      onChange={(e) => handleEducationChange(index, e)}
                      className="input-field"
                      required
                      placeholder="MM/YYYY"
                    />
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
                  <textarea
                    name="description"
                    value={edu.description}
                    onChange={(e) => handleEducationChange(index, e)}
                    className="input-field h-24"
                    placeholder="Include coursework, honors, GPA, and other notable academic details"
                  />
                </div>
              </div>
            ))}
            
            <button
              type="button"
              onClick={addEducation}
              className="btn-secondary mt-2"
            >
              + Add Another Education
            </button>
          </div>

          {/* Skills */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 text-primary-700">Skills</h2>
            
            <div className="space-y-4">
              {resumeData.skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={skill}
                    onChange={(e) => handleSkillChange(index, e)}
                    className="input-field"
                    placeholder="e.g., JavaScript, Project Management, Customer Service"
                    required
                  />
                  {resumeData.skills.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            <button
              type="button"
              onClick={addSkill}
              className="btn-secondary mt-4"
            >
              + Add Another Skill
            </button>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-between">
            <Link href="/" className="btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn-primary">
              Preview Resume
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}