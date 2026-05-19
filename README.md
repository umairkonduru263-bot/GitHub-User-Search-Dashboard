# GitHub User Search Dashboard

## Project Overview
A modern, responsive React application built with Vite and plain CSS that allows users to search for GitHub profiles. The dashboard fetches real-time data using the GitHub REST API and presents user details alongside their top 5 repositories.

## Features
- **User Search**: Search for any GitHub user by their username.
- **Profile Data**: View avatars, bio, location, followers, following, and public repository counts.
- **Top Repositories**: Dynamically fetch and display the user's top 5 repositories, sorted by star count.
- **Robust Error Handling**: Clean UI messages for 404 Not Found, rate limit errors, network failures, and empty search queries.
- **Recent Searches**: Search history is saved locally and quickly accessible.
- **Dark Mode**: Fully functional dark mode toggle.
- **Responsive Design**: Mobile-first architecture that seamlessly scales to tablet and desktop.

## Tech Stack
- ReactJS (Hooks, Functional Components)
- Vite
- Axios
- Plain CSS (CSS Variables, Flexbox, CSS Grid)
- Lucide React (Icons)

## Installation Steps
1. Clone the repository or download the source code.
2. Open a terminal in the project root directory.
3. Install the dependencies:
   ```bash
   npm install
   ```

## Usage Guide
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).
3. Enter a valid GitHub username in the search bar and press Enter or click the Search button.
4. Toggle dark mode using the icon in the top right corner.

## GitHub API Details
This project integrates with the public GitHub REST API.
- **User Profile Endpoint**: `https://api.github.com/users/{username}`
- **User Repositories Endpoint**: `https://api.github.com/users/{username}/repos?per_page=100`

*Note: The unauthenticated GitHub API has a rate limit of 60 requests per hour per IP address. If exceeded, the app will gracefully show a rate limit error message.*

## Deployment steps for Vercel
This project is configured and ready to be deployed on Vercel.
1. Push the code to a GitHub repository.
2. Log in to Vercel and click "Add New..." -> "Project".
3. Import your GitHub repository.
4. Vercel will automatically detect the **Vite** framework.
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Click **Deploy**. Your app will be live in a few minutes.
