#!/usr/bin/env node

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 MongoDB Atlas Setup Helper\n');

const questions = [
  'Enter your MongoDB Atlas username: ',
  'Enter your MongoDB Atlas password: ',
  'Enter your cluster identifier (e.g., cluster0.abc123): ',
  'Enter your database name (default: alumni-connect): '
];

const answers = [];

function askQuestion(index) {
  if (index >= questions.length) {
    generateEnvFile();
    return;
  }

  rl.question(questions[index], (answer) => {
    answers.push(answer.trim());
    askQuestion(index + 1);
  });
}

function generateEnvFile() {
  const [username, password, clusterId, dbName] = answers;
  const databaseName = dbName || 'alumni-connect';
  
  const mongoUri = `mongodb+srv://${username}:${password}@${clusterId}.mongodb.net/${databaseName}?retryWrites=true&w=majority`;
  
  const envContent = `# Database - MongoDB Atlas
MONGODB_URI=${mongoUri}

# JWT
JWT_SECRET=${generateRandomSecret()}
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
`;

  const envPath = path.join(__dirname, '..', '.env');
  
  try {
    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ .env file created successfully!');
    console.log('📍 Location:', envPath);
    console.log('\n🔗 Your MongoDB connection string:');
    console.log(mongoUri);
    console.log('\n🚀 You can now start your server with: npm start');
  } catch (error) {
    console.error('\n❌ Error creating .env file:', error.message);
    console.log('\n📝 Please create the .env file manually with this content:');
    console.log('\n' + envContent);
  }
  
  rl.close();
}

function generateRandomSecret() {
  return require('crypto').randomBytes(64).toString('hex');
}

// Start the setup
askQuestion(0);
