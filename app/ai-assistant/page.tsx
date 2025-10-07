'use client'

import { useState, useRef, useEffect } from 'react'
import { Upload, FileText, History, Send, Bot, User, Download, X, Trash2 } from 'lucide-react'
import Navbar from '@/components/Navbar'
import { motion } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp?: Date
}

interface QuickPrompt {
  id: string
  label: string
  prompt: string
}

interface Conversation {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
}

const QUICK_PROMPTS: QuickPrompt[] = [
  { id: 'improve', label: 'Improve my resume', prompt: 'How can I improve my resume for a software engineering role?' },
  { id: 'skills', label: 'Highlight skills', prompt: 'What skills should I highlight for a product manager position?' },
  { id: 'gaps', label: 'Explain gaps', prompt: 'How do I explain employment gaps in my resume?' },
  { id: 'format', label: 'Formatting tips', prompt: 'What are the best formatting tips for a modern resume?' },
  { id: 'cover', label: 'Write cover letter', prompt: 'Help me write a cover letter for a data analyst role.' },
]

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Welcome to ResumeAI\'s AI Assistant! I can help you craft a standout resume, write cover letters, prepare for interviews, or analyze your uploaded resume. Start by asking a question, using a quick prompt, or uploading a PDF resume for personalized feedback',
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showSidebar, setShowSidebar] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Load conversations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('resumeChats')
    if (saved) {
      setConversations(JSON.parse(saved))
    }
  }, [])

  // Save conversations to localStorage
  useEffect(() => {
    localStorage.setItem('resumeChats', JSON.stringify(conversations))
  }, [conversations])

  // Auto-scroll to the bottom of the chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addConversation = (title: string, newMessages: Message[]) => {
    const id = crypto.randomUUID()
    setConversations(prev => [
      ...prev,
      { id, title, messages: newMessages, createdAt: new Date() }
    ])
    setActiveConversationId(id)
  }

  const loadConversation = (id: string) => {
    const conversation = conversations.find(conv => conv.id === id)
    if (conversation) {
      setMessages(conversation.messages)
      setActiveConversationId(id)
      setShowSidebar(false)
    }
  }

  const deleteConversation = (id: string) => {
    setConversations(prev => prev.filter(conv => conv.id !== id))
    if (activeConversationId === id) {
      setMessages([
        {
          role: 'assistant',
          content: 'Conversation deleted. How can I assist you with your resume today?',
          timestamp: new Date(),
        }
      ])
      setActiveConversationId(null)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Chat cleared. How can I assist you with your resume today?',
        timestamp: new Date(),
      }
    ])
    setActiveConversationId(null)
    setSelectedFile(null)
  }

  const exportChat = () => {
    const chatText = messages.map(msg => `${msg.role.toUpperCase()}: ${msg.content}`).join('\n\n')
    const blob = new Blob([chatText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `resume-chat-${new Date().toLocaleDateString()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt)
    handleSubmit({ preventDefault: () => {} } as React.FormEvent)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file)
      setMessages(prev => [...prev, { role: 'user', content: `Uploaded resume: ${file.name}`, timestamp: new Date() }])
      setIsLoading(true)
      // Simulate upload and analysis
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `Analysis of "${file.name}":\n- **Strengths**: Well-organized layout, clear contact details.\n- **Suggestions**: Add quantifiable achievements (e.g., "Increased sales by 20%"). Consider using action verbs like "Led" or "Developed"`,
          timestamp: new Date()
        }])
        setIsLoading(false)
      }, 2000)
    } else {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Please upload a valid PDF resume.',
        timestamp: new Date()
      }])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!input.trim()) return
    
    const userMessage: Message = { role: 'user', content: input, timestamp: new Date() }
    setMessages(prev => [...prev, userMessage])
    
    if (!activeConversationId) {
      addConversation(`Chat on ${new Date().toLocaleDateString()}`, [...messages, userMessage])
    } else {
      setConversations(prev => prev.map(conv =>
        conv.id === activeConversationId
          ? { ...conv, messages: [...conv.messages, userMessage] }
          : conv
      ))
    }
    
    setInput('')
    setIsLoading(true)
    
    try {
      // Simulate API call to /api/chat
      const response = await new Promise<{ message: string }>(resolve => {
        setTimeout(() => {
          resolve({
            message: `Here's my advice for your query "${input}":\n- Focus on tailoring your resume to the job description.\n- Use metrics to quantify impact (e.g., "Reduced processing time by 30%").\n- Keep it concise, ideally one page.\nAsk for more specific guidance if needed!`
          })
        }, 1500)
      })
      
      const assistantMessage: Message = { role: 'assistant', content: response.message, timestamp: new Date() }
      setMessages(prev => [...prev, assistantMessage])
      setConversations(prev => prev.map(conv =>
        conv.id === activeConversationId
          ? { ...conv, messages: [...conv.messages, assistantMessage] }
          : conv
      ))
    } catch (error) {
      console.error('Error:', error)
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again or check your connection',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      setConversations(prev => prev.map(conv =>
        conv.id === activeConversationId
          ? { ...conv, messages: [...conv.messages, errorMessage] }
          : conv
      ))
    } finally {
      setIsLoading(false)
    }
  }

  const messageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } }
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      <Navbar />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-16">
        <motion.div
          className="flex justify-between items-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-neutral-900">AI Resume Assistant</h1>
            <p className="text-base sm:text-lg text-neutral-600 mt-2">Get expert guidance to craft your perfect resume and career documents</p>
          </div>
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="md:hidden p-2 rounded-xl bg-primary-600 text-white hover:bg-primary-700 shadow-soft transition-all duration-400"
            aria-label="Toggle sidebar"
          >
            <Bot size={20} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
          {/* Sidebar */}
          <motion.div
            className={`lg:col-span-1 bg-white rounded-xl shadow-medium border border-neutral-200 p-6 transition-all duration-400 ${showSidebar ? 'block' : 'hidden lg:block'}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                  <Upload size={18} /> Quick Actions
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 p-3 bg-primary-50 border border-primary-200 rounded-xl hover:bg-primary-100 text-primary-700 text-sm font-medium transition-all duration-400 shadow-soft hover:shadow-medium"
                  >
                    <Upload size={16} /> Upload Resume
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  {selectedFile && (
                    <div className="text-sm text-neutral-600 mt-2 flex items-center gap-2">
                      <FileText size={16} /> {selectedFile.name}
                      <button
                        onClick={() => setSelectedFile(null)}
                        className="text-red-600 hover:text-red-700"
                        aria-label="Remove file"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                  <button
                    onClick={clearChat}
                    className="w-full flex items-center justify-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 text-red-700 text-sm font-medium transition-all duration-400 shadow-soft hover:shadow-medium"
                  >
                    <X size={16} /> Clear Chat
                  </button>
                  <button
                    onClick={exportChat}
                    className="w-full flex items-center justify-center gap-2 p-3 bg-accent-50 border border-accent-200 rounded-xl hover:bg-accent-100 text-accent-700 text-sm font-medium transition-all duration-400 shadow-soft hover:shadow-medium"
                  >
                    <Download size={16} /> Export Chat
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                  <FileText size={18} /> Quick Prompts
                </h3>
                <div className="space-y-1">
                  {QUICK_PROMPTS.map(({ id, label, prompt }) => (
                    <button
                      key={id}
                      onClick={() => handleQuickPrompt(prompt)}
                      className="w-full text-left p-2 text-sm text-neutral-700 hover:bg-neutral-100 rounded-xl transition-all duration-400"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                  <History size={18} /> Chat History
                </h3>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {conversations.slice(-5).reverse().map((conv) => (
                    <div key={conv.id} className="flex items-center justify-between p-2 text-sm text-neutral-600 hover:bg-neutral-100 rounded-xl transition-all duration-400">
                      <button
                        onClick={() => loadConversation(conv.id)}
                        className="flex-1 text-left truncate"
                      >
                        {conv.title}
                      </button>
                      <button
                        onClick={() => deleteConversation(conv.id)}
                        className="text-red-600 hover:text-red-700"
                        aria-label="Delete conversation"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Chat */}
          <motion.div
            className="lg:col-span-3 bg-white rounded-xl shadow-medium border border-neutral-200 flex flex-col overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <div
                    className={`flex items-start gap-3 max-w-[70%] p-4 rounded-2xl shadow-soft ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-bl-xl'
                        : 'bg-neutral-50 text-neutral-800 rounded-br-xl border border-neutral-200'
                    }`}
                  >
                    {message.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                    <div>
                      <p className="prose prose-sm max-w-none">{message.content}</p>
                      {message.timestamp && (
                        <p className={`text-xs mt-2 opacity-75 ${
                          message.role === 'user' ? 'text-primary-100' : 'text-neutral-500'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  className="flex justify-start"
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <div className="flex items-center gap-2 p-4 bg-neutral-50 rounded-br-xl border border-neutral-200 rounded-2xl shadow-soft">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-neutral-500">AI is thinking...</span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="border-t border-neutral-200 p-4 bg-neutral-50">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your resume, cover letter, or job search..."
                  className="flex-1 px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent resize-none font-sans text-sm"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2 disabled:cursor-not-allowed shadow-soft hover:shadow-medium transition-all duration-400"
                  disabled={isLoading || !input.trim()}
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-xs text-neutral-500 mt-2 text-center">
                Try quick prompts or upload a resume from the sidebar
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}