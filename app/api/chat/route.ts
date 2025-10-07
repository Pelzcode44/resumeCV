import { NextResponse } from 'next/server'
import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: Request) {
  try {
    const { messages } = await request.json()

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { 
          message: "OpenAI API key not configured. Please set the OPENAI_API_KEY environment variable." 
        },
        { status: 500 }
      )
    }

    // Format messages for OpenAI API
    const formattedMessages = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    }))

    // Add system message to guide the AI
    formattedMessages.unshift({
      role: 'system',
      content: `You are a helpful resume writing assistant. 
      Provide concise, practical advice on resume writing, formatting, and job application strategies. 
      Focus on helping users create effective resumes that highlight their skills and experiences. 
      Be encouraging and professional. Limit responses to 2-3 paragraphs maximum.`
    })

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: formattedMessages,
      max_tokens: 500,
      temperature: 0.7,
    })

    // Return the AI response
    return NextResponse.json({ 
      message: response.choices[0].message.content 
    })
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { message: 'An error occurred while processing your request.' },
      { status: 500 }
    )
  }
}