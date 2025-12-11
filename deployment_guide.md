# ⚡ Rapid Deployment Guide (Hackathon Mode)

Since time is short (4-5 hours), use **Render** (Backend) and **Vercel** (Frontend). Usually free and fast.

## 1. Backend (Render.com) - Takes ~10 mins
1.  **Sign up** at `render.com` (use GitHub).
2.  Click **New +** -> **Web Service**.
3.  Connect your repo: `smart_city_advComplaintSystem`.
4.  **Settings**:
    *   **Root Directory**: `backend` (Important!)
    *   **Build Command**: `npm install`
    *   **Start Command**: `node server.js`
    *   **Environment Variables** (Add these!):
        *   `MONGODB_URI`: (Your Mongo connection string)
        *   `JWT_SECRET`: (Any secret word, e.g., `hackathon2024`)
5.  Click **Create Service**.
6.  **Copy the URL** Render gives you (e.g., `https://smart-city.onrender.com`). You need this for the Frontend.

## 2. Frontend (Vercel.com) - Takes ~5 mins
1.  **Sign up** at `vercel.com` (use GitHub).
2.  Click **Add New...** -> **Project**.
3.  Import `smart_city_advComplaintSystem`.
4.  **Settings**:
    *   **Root Directory**: Click **Edit** and select `frontend`.
    *   **Environment Variables**:
        *   Name: `VITE_API_URL`
        *   Value: (The Render URL from Step 1, e.g., `https://smart-city.onrender.com`) - **NO trailing slash!**
5.  Click **Deploy**.

## 3. Done! 🚀
Vercel will give you a link (e.g., `smart-city.vercel.app`). Share that URL!
