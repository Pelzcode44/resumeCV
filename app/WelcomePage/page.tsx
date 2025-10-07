'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface FormData {
  jobRole: string
  experience: string
  goal: string
}

const WelcomePage: React.FC = () => {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    jobRole: '',
    experience: '',
    goal: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Store form data or process it as needed (e.g., save to localStorage or API)
    console.log('Form Data:', formData)
    router.push('/dashboard') // Redirect to the navbar page
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Welcome to AI Resume Pro
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Tell us a bit about your job search to get started!
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="jobRole"
              className="block text-sm font-medium text-gray-700"
            >
              What job role are you seeking?
            </label>
            <input
              type="text"
              name="jobRole"
              id="jobRole"
              value={formData.jobRole}
              onChange={handleChange}
              placeholder="e.g., Software Engineer"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2"
              required
            />
          </div>
          <div>
            <label
              htmlFor="experience"
              className="block text-sm font-medium text-gray-700"
            >
              Years of experience
            </label>
            <select
              name="experience"
              id="experience"
              value={formData.experience}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2"
              required
            >
              <option value="">Select experience level</option>
              <option value="0-2">0-2 years</option>
              <option value="3-5">3-5 years</option>
              <option value="6-10">6-10 years</option>
              <option value="10+">10+ years</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="goal"
              className="block text-sm font-medium text-gray-700"
            >
              What’s your primary goal?
            </label>
            <textarea
              name="goal"
              id="goal"
              value={formData.goal}
              onChange={handleChange}
              placeholder="e.g., Create a professional resume"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2"
              rows={4}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-full hover:bg-blue-700 transition-colors duration-200 font-semibold shadow-md"
          >
            Get Started
          </button>
        </form>
      </div>
    </div>
  )
}

export default WelcomePage