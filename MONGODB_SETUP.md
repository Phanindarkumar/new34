# MongoDB Atlas Free Tier Setup Guide

## Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free" and create an account
3. Choose the FREE tier (M0 Sandbox)

## Step 2: Create a Free Cluster
1. Select a cloud provider (AWS, Google Cloud, or Azure)
2. Choose a region closest to you
3. Keep cluster name as "Cluster0" or choose your own
4. Click "Create Cluster" (takes 1-3 minutes)

## Step 3: Create Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create username and password (save these!)
5. Set privileges to "Read and write to any database"
6. Click "Add User"

## Step 4: Configure Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Choose "Allow Access from Anywhere" (0.0.0.0/0)
4. Or add your specific IP address for better security
5. Click "Confirm"

## Step 5: Get Connection String
1. Go to "Clusters" and click "Connect" on your cluster
2. Choose "Connect your application"
3. Select "Node.js" and version "4.1 or later"
4. Copy the connection string

## Step 6: Update Your .env File
Create a `.env` file in your backend folder with:

```env
# Database - MongoDB Atlas Free Tier
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/alumni-connect?retryWrites=true&w=majority

# JWT
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# CORS
CLIENT_URL=http://localhost:5173

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

Replace:
- `<username>` with your database username
- `<password>` with your database password
- `xxxxx` with your actual cluster identifier

## Alternative: Free MongoDB Hosting Services

### Option 1: MongoDB Atlas (Recommended)
- 512 MB storage
- Shared RAM and vCPU
- No time limit
- Official MongoDB service

### Option 2: Railway.app
1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project → Add MongoDB
4. Get connection string from variables

### Option 3: Render.com
1. Go to [Render.com](https://render.com)
2. Create account
3. Create new PostgreSQL database (free tier)
4. Use with Mongoose (supports MongoDB-like operations)

## Testing Your Connection
After setting up, run:
```bash
cd backend
npm start
```

You should see: "Connected to MongoDB" in the console.

## Free Tier Limitations
- 512 MB storage
- Shared resources
- No backups
- Limited connections
- Perfect for development and small projects
