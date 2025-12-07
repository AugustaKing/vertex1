<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Vertex 1 Brokers - Coming Soon Page

A Next.js 15 application featuring a professional "Coming Soon" landing page with an AI-powered chat assistant.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Google Gemini AI** - Chat assistant integration
- **Lucide React** - Icons

## Getting Started

**Prerequisites:** Node.js 18+ and pnpm

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Run the development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3993](http://localhost:3993) in your browser.

## Build for Production

```bash
pnpm build
pnpm start
```

## About the Gemini API Key

The Gemini API key powers the **chat widget** that appears on the bottom-right of the page. Here's what it does:

### Current Functionality (Without Knowledge Base)

Without a custom knowledge base, the chat widget uses:
- **System Instructions**: Pre-configured responses about Vertex 1 Brokers' current status (82% upgrade complete, 30 days estimated completion, etc.)
- **Gemini AI's General Knowledge**: The AI can answer general questions using its training data
- **Branded Responses**: All responses are styled as "Vertex AI" with an institutional, high-tech tone

### What Users Can Do

- Ask about the platform upgrade status
- Inquire about Vertex 1 Brokers' services (general information)
- Get information about the coming soon page
- Ask general questions (the AI will respond but won't have specific Vertex 1 knowledge)

### Limitations Without Knowledge Base

- Cannot answer specific questions about Vertex 1's actual services, products, or history
- Cannot provide company-specific information beyond what's in the system instructions
- Will decline financial advice requests (as configured)

### To Add Custom Knowledge

If you want to add Vertex 1-specific knowledge later, you can:
1. Use Gemini's RAG (Retrieval-Augmented Generation) features
2. Add context to the system instructions with specific company information
3. Integrate with a vector database containing Vertex 1 documentation
4. Use Gemini's file upload feature to provide company documents

**Note**: The chat widget will still work without the API key, but it will show an error message when users try to send messages.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/sync/               # Auth sync endpoint
│   │   ├── chat/                    # API route for Gemini chat
│   │   │   ├── route.ts             # Chat API endpoint
│   │   │   └── systemInstructions.ts # ⭐ Edit here to add Vertex 1 context
│   │   └── webhooks/route-royal/    # Route Royal webhooks
│   ├── globals.css                  # Global styles and Tailwind
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Home page
├── components/                       # React components
│   ├── ChatWidget.tsx
│   ├── Countdown.tsx
│   └── FinancialBackground.tsx
├── lib/                              # Utility libraries
│   ├── routeRoyal/                  # Route Royal service integration
│   └── supabase/                    # Supabase client setup
├── services/                         # Service utilities
│   └── geminiService.ts
├── types/                            # TypeScript type definitions
└── docs/                             # Documentation
```

## Customizing the AI Assistant

To add more context about Vertex 1 Brokers to the chat assistant, edit the file:

**`app/api/chat/systemInstructions.ts`**

This file contains the system instructions that guide the AI's responses. You can add:
- Company information and history
- Services and products
- Target audience
- Brand voice and messaging
- Specific FAQs and answers
- Any other context you want the AI to know

The AI will use this information to provide more accurate and contextual responses to visitors.
