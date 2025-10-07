'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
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

export default function ResumePreview() {
  const router = useRouter()
  const resumeRef = useRef<HTMLDivElement>(null)
  const [resumeData, setResumeData] = useState<ResumeData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get resume data from localStorage
    const savedResumeData = localStorage.getItem('resumeData')
    
    if (savedResumeData) {
      setResumeData(JSON.parse(savedResumeData))
    } else {
      // If no data, redirect to resume builder
      router.push('/resume-builder')
    }
    
    setLoading(false)
  }, [router])

  // Function to export resume as PDF
  const exportPDF = async () => {
    if (resumeRef.current) {
      try {
        // Dynamically import html2pdf.js only when needed
        const html2pdfModule = await import('html2pdf.js');
        const html2pdf = html2pdfModule.default || html2pdfModule;
        
        const element = resumeRef.current;
        const opt = {
          margin: [0.5, 0.5, 0.5, 0.5],
          filename: `${resumeData?.personalInfo.name.replace(/\s+/g, '_')}_Resume.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        html2pdf().set(opt).from(element).save();
      } catch (error) {
        console.error('Error generating PDF:', error);
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-lg">Loading resume...</p>
        </div>
      </div>
    )
  }

  if (!resumeData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No Resume Data Found</h1>
          <p className="mb-6">Please create a resume first.</p>
          <Link href="/resume-builder" className="btn-primary">
            Create Resume
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Resume Preview</h1>
          <div className="flex gap-4">
            <Link href="/resume-builder" className="btn-secondary">
              Edit Resume
            </Link>
            <button onClick={exportPDF} className="btn-primary">
              Export as PDF
            </button>
          </div>
        </div>
        
        {/* Resume Preview */}
        <div className="bg-white shadow-lg max-w-4xl mx-auto">
          <div ref={resumeRef} className="p-8 bg-white">
            {/* Header / Personal Info */}
            <div className="border-b-2 border-gray-300 pb-4 mb-6">
              <h1 className="text-3xl font-bold text-center mb-2">{resumeData.personalInfo.name}</h1>
              <div className="flex flex-wrap justify-center gap-x-4 text-sm">
                <div>{resumeData.personalInfo.location}</div>
                <div>{resumeData.personalInfo.phone}</div>
                <div>{resumeData.personalInfo.email}</div>
                {resumeData.personalInfo.linkedin && (
                  <div>
                    <a href={resumeData.personalInfo.linkedin} className="text-primary-600 hover:underline">
                      LinkedIn
                    </a>
                  </div>
                )}
                {resumeData.personalInfo.website && (
                  <div>
                    <a href={resumeData.personalInfo.website} className="text-primary-600 hover:underline">
                      Website
                    </a>
                  </div>
                )}
              </div>
            </div>
            
            {/* Summary */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2 text-primary-700 border-b border-gray-200 pb-1">
                Professional Summary
              </h2>
              <p>{resumeData.summary}</p>
            </div>
            
            {/* Experience */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-3 text-primary-700 border-b border-gray-200 pb-1">
                Work Experience
              </h2>
              
              {resumeData.experience.map((exp, index) => (
                <div key={index} className="mb-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                    <h3 className="text-lg font-semibold">{exp.title}</h3>
                    <div className="text-sm text-gray-600">
                      {exp.startDate} - {exp.isCurrentJob ? 'Present' : exp.endDate}
                    </div>
                  </div>
                  <div className="text-base font-medium">{exp.company}, {exp.location}</div>
                  <p className="mt-2 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
            
            {/* Education */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-3 text-primary-700 border-b border-gray-200 pb-1">
                Education
              </h2>
              
              {resumeData.education.map((edu, index) => (
                <div key={index} className="mb-4">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <div className="text-sm text-gray-600">{edu.graduationDate}</div>
                  </div>
                  <div className="text-base font-medium">{edu.institution}, {edu.location}</div>
                  {edu.description && <p className="mt-2">{edu.description}</p>}
                </div>
              ))}
            </div>
            
            {/* Skills */}
            <div>
              <h2 className="text-xl font-bold mb-3 text-primary-700 border-b border-gray-200 pb-1">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, index) => (
                  <div key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}