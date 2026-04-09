# GitHub Explorer

GitHub Explorer is a simple React application that allows you to search for GitHub users and view their profile information and repositories. Built with React and Vite, it provides a fast and modern user experience.

## Features

- 🔍 Search for any GitHub username
- 👤 View user profile details (name, username, avatar, company, bio, followers, following)
- 📦 List all public repositories for the user
- ⭐ See repository stats (stars, forks, language)
- ⚡ Fast, responsive UI with debounced search
- 🚫 Error handling for invalid users or API issues

## Demo

![Screenshot](public/demo.png) <!-- Add a screenshot if available -->

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/github-explorer.git
   cd github-explorer
   ```
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```
3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

- `src/` - Main source code
  - `App.jsx` - Main application component
  - `App.css` - Styles
  - `main.jsx` - Entry point
- `public/` - Static assets
- `index.html` - HTML template

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code

## Dependencies

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Axios](https://axios-http.com/)

## License

This project is licensed under the MIT License.
