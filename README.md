# ASBL Project Showcase

This is a React application that showcases ASBL's apartment projects. It uses Vite, React, TypeScript, Tailwind CSS, and **Firebase** for the backend.

## Features
- List of ASBL projects with details (Spire, Springs, Spectra, Loft).
- Responsive grid layout.
- Filtering by project status.
- **Dynamic Data**: Fetches project data from Firebase Firestore.

## Prerequisites

1.  **Node.js**: Install from [nodejs.org](https://nodejs.org/).
2.  **Firebase Account**: Create a free account at [firebase.google.com](https://firebase.google.com/).

## Setup Instructions

1.  **Clone and Install**
    ```bash
    npm install
    ```

2.  **Firebase Setup**
    1.  Go to the [Firebase Console](https://console.firebase.google.com/).
    2.  Click "Add project" and follow the steps.
    3.  Once created, click the **Web** icon (</>) to add a web app.
    4.  Copy the `firebaseConfig` object keys.
    5.  Enable **Cloud Firestore**:
        - Go to "Build" -> "Firestore Database".
        - Click "Create Database".
        - Start in **Test mode** (for development).
    6.  Create a `.env.local` file in the root directory and add your credentials:
        ```env
        VITE_FIREBASE_API_KEY=your_api_key
        VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
        VITE_FIREBASE_PROJECT_ID=your_project_id
        VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
        VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
        VITE_FIREBASE_APP_ID=your_app_id
        ```

3.  **Run the App**
    ```bash
    npm run dev
    ```

4.  **Initialize Data**
    - Open the app in your browser.
    - Since the database is empty, you will see a green **"Initialize Database with Sample Data"** button.
    - Click it to upload the initial project data to Firestore.

## How to Deploy

### Option 1: Netlify (Recommended)
1.  Build the project:
    ```bash
    npm run build
    ```
2.  Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop).
3.  **Important**: In Netlify Site Settings, go to **Environment variables** and add the same Firebase keys you put in `.env.local`.

### Option 2: Vercel
1.  Install Vercel CLI:
    ```bash
    npm install -g vercel
    ```
2.  Run `vercel` and follow the prompts.
3.  Add environment variables in the Vercel dashboard.
