# SponsorSeek 🚀

SponsorSeek is a minimalist, AI-powered tool designed to help users verify UK sponsorship licenses and discover official career portals for companies in one click.


## ✨ Features

- **UK Sponsorship Verification**: Instantly check if a company is on the official UK Home Office sponsorship list using fuzzy search (`fuse.js`).
- **AI Career Discovery**: Uses **OpenAI GPT-4o** to identify official job boards and career portals, providing helpful snippets for each result.
- **Neobrutalist Aesthetic**: A bold, "cartoonish" black-and-white design system featuring heavy borders, hard shadows, and high contrast.
- **Fast & Responsive**: Built with a lightweight Express backend and a high-performance Vue 3 frontend.

## 🛠️ Tech Stack

- **Frontend**: Vue 3, Vite, TypeScript, Lucide Icons.
- **Backend**: Node.js, Express.
- **AI**: OpenAI API (SDK v4).
- **Styling**: Vanilla CSS (Neobrutalist System).
- **Search**: Fuse.js (Client-side & Server-side fuzzy matching).

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm
- OpenAI API Key

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/sponsor-seek.git
   cd sponsor-seek
   ```

2. **Install Backend Dependencies**:
   ```bash
   npm install
   ```

3. **Install Frontend Dependencies**:
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Environment Setup**:
   Create a `.env` file in the root directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

### Running the App

1. **Start the Backend Server**:
   ```bash
   npm start
   ```

2. **Start the Frontend Dev Server**:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

## 📂 Project Structure

- `/client`: Vue 3 application source code.
- `/node_modules`: Backend dependencies.
- `server.js`: Express API entry point.
- `aiService.js`: OpenAI integration logic.
- `sponsorService.js`: Sponsorship list processing and search logic.
- `2026-01-09_-_Worker_and_Temporary_Worker.csv`: Home Office sponsorship data.

## 📜 License

ISC License. Feel free to use and improve!

---
*Built with ❤️ for job seekers in the UK.*
