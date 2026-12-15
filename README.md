# Chronos Atelier

An AI-powered time-travel photo booth. Capture your portrait, choose a historical era, and see yourself reimagined in it.

## Features

- Capture a portrait with your camera
- Transform it into a chosen era
- Get an AI analysis of the result
- Refine the image with text prompts

## Available Eras

Victorian London, Edo Period Japan, Renaissance Florence, Ancient Egypt, Roaring Twenties and Cybernetic Future.

## Tech Stack

React 19, TypeScript, Vite 6, Google Gemini API and Tailwind CSS (CDN).

## Getting Started

You need Node.js 20.19+ or 22.12+, a [Gemini API key](https://aistudio.google.com/apikey) and a camera.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 and allow camera access.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |

## Security Note

The API key is embedded in the client-side code at build time. Before deploying publicly, move the Gemini calls to a backend.

## Author

Crafted by pavan
