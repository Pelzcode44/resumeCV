'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Share2, Twitter, Linkedin, Facebook } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface Post {
  id: number
  title: string
  category: string
  excerpt: string
  image: string
  date: string
  author: string
  readTime: string
}

export default function Blog() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  const posts: Post[] = [
    {
      id: 1,
      title: 'Top 5 Resume Mistakes to Avoid in 2025',
      category: 'Career Tips',
      excerpt: 'Learn the common pitfalls that could harm your resume and how to fix them',
      image: '/images/rblog.jpg',
      date: 'Sep 10, 2025',
      author: 'Jane Doe',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'How AI Can Optimize Your Job Application',
      category: 'AI Technology',
      excerpt: 'Discover how AI tools can enhance your resume and cover letter',
      image: '/images/rblog2.jpg',
      date: 'Sep 5, 2025',
      author: 'John Smith',
      readTime: '7 min read',
    },
    {
      id: 3,
      title: 'Crafting a Standout Cover Letter',
      category: 'Career Tips',
      excerpt: 'Tips and tricks to write a compelling cover letter that gets noticed',
      image: '/images/rblog3.jpg',
      date: 'Aug 28, 2025',
      author: 'Emily Chen',
      readTime: '6 min read',
    },
    {
      id: 4,
      title: 'The Future of Resume Building with AI',
      category: 'AI Technology',
      excerpt: 'Explore how AI is transforming the way we create resumes',
      image: '/images/rblog4.jpg',
      date: 'Aug 20, 2025',
      author: 'Michael Brown',
      readTime: '8 min read',
    },
    {
      id: 5,
      title: 'Navigating Career Changes with Confidence',
      category: 'Career Tips',
      excerpt: 'Strategies to transition to a new career path successfully',
      image: '/images/rblog5.jpg',
      date: 'Aug 15, 2025',
      author: 'Sarah Lee',
      readTime: '6 min read',
    },
    {
      id: 6,
      title: 'Leveraging AI for Interview Preparation',
      category: 'AI Technology',
      excerpt: 'Use AI tools to ace your next job interview',
      image: '/images/rblog2.jpg',
      date: 'Aug 10, 2025',
      author: 'David Kim',
      readTime: '7 min read',
    },
  ]

  const filteredPosts = posts.filter(
    (post) =>
      (category === 'all' || post.category === category) &&
      (post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase())),
  )

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  )

  const handleShare = (post: Post, platform: 'twitter' | 'linkedin' | 'facebook') => {
    const url = `https://resumeai.com/blog/${post.id}`
    const text = `${post.title} - ${post.excerpt}`
    let shareUrl = ''
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
        break
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        break
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
        break
    }
    window.open(shareUrl, '_blank')
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    hover: { scale: 1.03, transition: { duration: 0.3 } },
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
              ResumeAI Blog
            </motion.h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-center text-neutral-600 mb-8 sm:mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Discover expert tips, AI-driven insights, and career advice to elevate your job search
            </motion.p>

            {/* Featured Post */}
            {filteredPosts.length > 0 && (
              <motion.div
                className="mb-12 bg-white rounded-xl shadow-medium border border-neutral-200 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex flex-col md:flex-row">
                  <img
                    src={filteredPosts[0].image}
                    alt={filteredPosts[0].title}
                    className="w-full md:w-1/2 h-64 md:h-auto object-cover"
                  />
                  <div className="p-6 md:p-8">
                    <span className="text-sm font-medium text-primary-600">{filteredPosts[0].category}</span>
                    <h2 className="text-xl sm:text-2xl font-heading font-semibold text-neutral-900 mt-2 mb-2">
                      {filteredPosts[0].title}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-600 mb-4">{filteredPosts[0].excerpt}</p>
                    <div className="flex items-center text-sm text-neutral-500 mb-4">
                      <span>{filteredPosts[0].date}</span>
                      <span className="mx-2">•</span>
                      <span>{filteredPosts[0].author}</span>
                      <span className="mx-2">•</span>
                      <span>{filteredPosts[0].readTime}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/blog/${filteredPosts[0].id}`}
                        className="text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Read More →
                      </Link>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleShare(filteredPosts[0], 'twitter')}
                          className="text-neutral-500 hover:text-primary-600"
                          aria-label="Share on Twitter"
                        >
                          <Twitter size={20} />
                        </button>
                        <button
                          onClick={() => handleShare(filteredPosts[0], 'linkedin')}
                          className="text-neutral-500 hover:text-primary-600"
                          aria-label="Share on LinkedIn"
                        >
                          <Linkedin size={20} />
                        </button>
                        <button
                          onClick={() => handleShare(filteredPosts[0], 'facebook')}
                          className="text-neutral-500 hover:text-primary-600"
                          aria-label="Share on Facebook"
                        >
                          <Facebook size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 sticky top-16 z-40 bg-white py-4 shadow-soft">
              <input
                type="text"
                placeholder="Search posts..."
                className="flex-1 p-3 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-600 transition-all duration-400"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="flex gap-2 flex-wrap">
                {['all', 'Career Tips', 'AI Technology'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setCategory(cat); setCurrentPage(1); }}
                    className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-400 shadow-soft hover:shadow-medium ${
                      category === cat
                        ? 'bg-primary-600 text-white'
                        : 'bg-neutral-200 text-neutral-700 hover:bg-primary-100 hover:text-primary-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Blog Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {paginatedPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  className="bg-white rounded-xl shadow-medium border border-neutral-200 overflow-hidden hover:shadow-elevated transition-all duration-400"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <span className="text-sm font-medium text-primary-600">{post.category}</span>
                    <h3 className="text-lg sm:text-xl font-heading font-semibold text-neutral-900 mt-2 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 mb-4">{post.excerpt}</p>
                    <div className="flex items-center text-sm text-neutral-500 mb-4">
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <span>{post.author}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/blog/${post.id}`}
                        className="text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Read More →
                      </Link>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleShare(post, 'twitter')}
                          className="text-neutral-500 hover:text-primary-600"
                          aria-label="Share on Twitter"
                        >
                          <Twitter size={20} />
                        </button>
                        <button
                          onClick={() => handleShare(post, 'linkedin')}
                          className="text-neutral-500 hover:text-primary-600"
                          aria-label="Share on LinkedIn"
                        >
                          <Linkedin size={20} />
                        </button>
                        <button
                          onClick={() => handleShare(post, 'facebook')}
                          className="text-neutral-500 hover:text-primary-600"
                          aria-label="Share on Facebook"
                        >
                          <Facebook size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-12">
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-400 shadow-soft ${
                      currentPage === 1
                        ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                        : 'bg-neutral-200 text-neutral-700 hover:bg-primary-100 hover:text-primary-600'
                    }`}
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-400 shadow-soft ${
                        currentPage === page
                          ? 'bg-primary-600 text-white'
                          : 'bg-neutral-200 text-neutral-700 hover:bg-primary-100 hover:text-primary-600'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-400 shadow-soft ${
                      currentPage === totalPages
                        ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                        : 'bg-neutral-200 text-neutral-700 hover:bg-primary-100 hover:text-primary-600'
                    }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}