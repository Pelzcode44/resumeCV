# AI Resume Builder MVP

A responsive, simple MVP website that allows users to create a resume and consult an AI assistant for resume writing advice.

## Features

- **Resume Builder**: A form-based UI where users input their resume details (experience, skills, education, etc.).
- **AI Assistant**: Chat interface powered by OpenAI API to help with resume writing and feedback.
- **Preview & Export**: Page to preview the generated resume and export it as a PDF.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **AI Integration**: OpenAI API

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ai-resume-builder
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Add your OpenAI API key to `.env.local`

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Usage

1. **Home Page**: Navigate to the landing page to see an overview of the application.
2. **Resume Builder**: Fill out the form with your personal information, experience, education, and skills.
3. **AI Assistant**: Chat with the AI assistant to get advice on resume writing and job applications.
4. **Preview & Export**: Preview your resume and export it as a PDF.

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key for the AI assistant functionality.

## License

This project is licensed under the MIT License - see the LICENSE file for details.