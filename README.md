# Chuck Norris Joke App

A full-stack web application for fetching, saving, and sharing Chuck Norris jokes.

## Features

- **Random Jokes**: Fetch random jokes from the Chuck Norris API with category selection and impersonation.
- **User Authentication**: Register and login with JWT-based authentication.
- **My Jokes**: Save your favorite jokes and manage them.
- **Add Custom Jokes**: Create and save your own jokes.

## Tech Stack

### Backend
- **NestJS**: Node.js framework for building efficient server-side applications.
- **Prisma**: Database ORM for SQLite.
- **JWT**: Authentication with JSON Web Tokens.
- **Axios**: HTTP client for external API calls.

### Frontend
- **React**: UI library with TypeScript.
- **Vite**: Build tool for fast development.
- **Tailwind CSS**: Utility-first CSS framework.
- **Material-UI**: React components for enhanced UI.
- **React Router**: Client-side routing.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/chuck-norris-joke-app.git
   cd chuck-norris-joke-app
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

4. Set up the database:
   ```bash
   cd ../backend
   npx prisma generate
   npx prisma db push
   ```

5. Start the backend:
   ```bash
   npm run start:dev
   ```

6. In a new terminal, start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

7. Open your browser to `http://localhost:5173` for the frontend and `http://localhost:3000` for the backend API.

## Usage

1. Register a new account or login.
2. Navigate to the Dashboard.
3. Select a category and optionally enter an impersonation name.
4. Click "Draw a random joke" to fetch a joke.
5. Save jokes to "My Jokes" or add your own in the "Add Joke" tab.

## API Endpoints

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /jokes` - Get random joke (requires auth)
- `GET /jokes/categories` - Get joke categories (requires auth)
- `POST /jokes` - Save a joke (requires auth)
- `GET /jokes/my` - Get user's saved jokes (requires auth)
- `DELETE /jokes/:id` - Delete a saved joke (requires auth)

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

## License

This project is licensed under the MIT License.