# AI ATS Resume Checker

AI ATS Resume Checker is a resume analysis app that compares a candidate resume against a job description and returns a structured ATS-style evaluation. It extracts text from PDF, DOCX, and TXT files, sends the content to Gemini for analysis, and presents the results in a clean dashboard.

## What it does

- Compares a resume against a job description
- Generates a match score and executive summary
- Highlights missing critical and preferred keywords
- Reviews ATS-friendly formatting issues
- Suggests improved bullet points using the XYZ formula

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Google Gemini API
- pdfjs-dist
- Mammoth

## Getting Started

### Prerequisites

- Node.js
- A Gemini API key

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and add your Gemini API key:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the app in your browser at the local Vite URL shown in the terminal.

## Usage

1. Paste the job description into the form.
2. Upload a resume in PDF, DOCX, or TXT format.
3. Run the analysis.
4. Review the score, keyword gaps, formatting audit, and bullet-point suggestions.

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Type-check the project

## Deployment

This project builds as a standard Vite static site. The production bundle is created in the `dist` folder, so it can be deployed to static hosting platforms such as Vercel, Netlify, or any service that serves static assets.

### Production build

```bash
npm run build
```

### Recommended deployment settings

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `GEMINI_API_KEY`

### Notes for deployment

- Make sure the Gemini API key is configured in the hosting platform before deploying.
- If you move the app to a different hosting setup, confirm that the environment variable is available where the app runs.

## Notes

- Scanned PDFs may not extract clean text if they contain only images.
- The analysis depends on the quality of the job description and resume text provided.
