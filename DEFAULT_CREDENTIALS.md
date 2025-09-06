# Default Test Credentials for Alumni Connect

## 🔐 Test User Accounts

### Admin User
- **Email**: admin@alumniconnect.com
- **Password**: admin123
- **Name**: Admin User
- **Role**: System Administrator
- **Batch**: 2018
- **Skills**: Management, Leadership, System Administration

### Alumni Users

#### 1. Senior Software Engineer
- **Email**: john.doe@gmail.com
- **Password**: password123
- **Name**: John Doe
- **Role**: Senior Software Engineer
- **Batch**: 2019
- **Company**: Google
- **Skills**: JavaScript, React, Node.js, Python
- **Location**: San Francisco, CA

#### 2. Product Manager
- **Email**: sarah.wilson@outlook.com
- **Password**: password123
- **Name**: Sarah Wilson
- **Role**: Product Manager
- **Batch**: 2020
- **Company**: Microsoft
- **Skills**: Product Strategy, Agile, Analytics
- **Location**: Seattle, WA

#### 3. Data Scientist
- **Email**: mike.johnson@yahoo.com
- **Password**: password123
- **Name**: Mike Johnson
- **Role**: Data Scientist
- **Batch**: 2018
- **Company**: Netflix
- **Skills**: Python, Machine Learning, SQL, Statistics
- **Location**: Los Gatos, CA

#### 4. UX Designer
- **Email**: emily.chen@gmail.com
- **Password**: password123
- **Name**: Emily Chen
- **Role**: UX Designer
- **Batch**: 2021
- **Company**: Airbnb
- **Skills**: Figma, User Research, Prototyping
- **Location**: San Francisco, CA

#### 5. DevOps Engineer
- **Email**: alex.kumar@gmail.com
- **Password**: password123
- **Name**: Alex Kumar
- **Role**: DevOps Engineer
- **Batch**: 2017
- **Company**: Amazon
- **Skills**: AWS, Docker, Kubernetes, CI/CD
- **Location**: Austin, TX

### Student Users

#### 1. Final Year Student
- **Email**: student1@college.edu
- **Password**: student123
- **Name**: Priya Sharma
- **Role**: Computer Science Student
- **Batch**: 2024
- **Skills**: Java, Python, Web Development
- **Location**: Mumbai, India

#### 2. Sophomore Student
- **Email**: student2@college.edu
- **Password**: student123
- **Name**: Rahul Patel
- **Role**: Engineering Student
- **Batch**: 2026
- **Skills**: C++, Data Structures, Algorithms
- **Location**: Delhi, India

## 🚀 Quick Login Instructions

1. Start your backend server: `npm start`
2. Open your frontend: `npm run dev`
3. Go to `/auth` page
4. Use any of the above credentials to login
5. Test different features with different user roles

## 📝 Notes

- All passwords are simple for testing purposes
- In production, use strong passwords and proper authentication
- These users will be created automatically when you run the seed script
- Admin user has full access to all features
- Alumni users can mentor students and attend events
- Student users can seek mentorship and join events

## 🔧 Creating These Users

Run the seed script to create these users:
```bash
cd backend
node scripts/seed-database.js
```

Or create them manually through the signup process using the credentials above.
