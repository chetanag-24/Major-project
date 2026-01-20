# Research Literature Review Tool

This project consists of a React frontend and a Node.js/Express backend with AI Agents.

## Setup & Running

You need to run **two separate terminals** to start the application.

### 1. Start the Backend Server
This handles authentication, database, and the AI Agents.

```bash
cd server
npm install   # (First time only)
node index.js
```
The backend runs on `http://localhost:3001`.

### 2. Start the Frontend Application
This serves the user interface.

Open a **new terminal** in the root directory:

```bash
npm install   # (First time only)
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Usage
1. Open `http://localhost:5173`.
2. **Sign Up** for a new account.
3. Go to **Dashboard** -> **New Survey**.
4. Enter your research topic to start the agents.