# 🔐 Alumni Connect Test Accounts

## Ready-to-Use Login Credentials

### 👨‍💼 **Admin Account**
- **Email**: `admin@alumniconnect.com`
- **Password**: `admin123`
- **Role**: System Administrator
- **Features**: Full access to all admin features

### 👨‍💻 **Alumni Account #1**
- **Email**: `john.doe@gmail.com`
- **Password**: `password123`
- **Name**: John Doe
- **Role**: Senior Software Engineer at Google
- **Batch**: 2019
- **Skills**: JavaScript, React, Node.js, Python
- **Features**: Can mentor students, attend events

### 👩‍💼 **Alumni Account #2**
- **Email**: `sarah.wilson@outlook.com`
- **Password**: `password123`
- **Name**: Sarah Wilson
- **Role**: Product Manager at Microsoft
- **Batch**: 2020
- **Skills**: Product Strategy, Agile, Analytics
- **Features**: Available for mentorship

### 👨‍🔬 **Alumni Account #3**
- **Email**: `mike.johnson@yahoo.com`
- **Password**: `password123`
- **Name**: Mike Johnson
- **Role**: Data Scientist at Netflix
- **Batch**: 2018
- **Skills**: Python, Machine Learning, SQL
- **Features**: Mentor with ML expertise

### 👩‍🎨 **Alumni Account #4**
- **Email**: `emily.chen@gmail.com`
- **Password**: `password123`
- **Name**: Emily Chen
- **Role**: UX Designer at Airbnb
- **Batch**: 2021
- **Skills**: Figma, User Research, Prototyping
- **Features**: Design mentorship available

### 🎓 **Student Account #1**
- **Email**: `student1@college.edu`
- **Password**: `student123`
- **Name**: Priya Sharma
- **Role**: Computer Science Student
- **Batch**: 2024 (Final Year)
- **Skills**: Java, Python, Web Development
- **Features**: Can request mentorship, join events

### 🎓 **Student Account #2**
- **Email**: `student2@college.edu`
- **Password**: `student123`
- **Name**: Rahul Patel
- **Role**: Engineering Student
- **Batch**: 2026 (Sophomore)
- **Skills**: C++, Data Structures, Algorithms
- **Features**: Can seek guidance from alumni

## 🚀 Quick Test Instructions

1. **Start Backend Server**:
   ```bash
   cd backend
   npm start
   ```

2. **Start Frontend**:
   ```bash
   npm run dev
   ```

3. **Login Process**:
   - Go to `/auth` page
   - Use any email/password combination above
   - Test different user roles and features

## 🎯 Testing Scenarios

### **Admin Testing**
- Login with admin credentials
- Access user management
- View analytics and reports

### **Alumni Testing**
- Login as any alumni user
- Update profile information
- Set mentorship availability
- Create/join events

### **Student Testing**
- Login as student
- Browse alumni profiles
- Send mentorship requests
- Register for events

### **Cross-User Testing**
- Login as student → request mentorship from alumni
- Login as alumni → respond to mentorship requests
- Test real-time chat between users

## 📝 Notes

- All passwords are simple for testing purposes
- Users have realistic profiles with companies and skills
- Alumni users are available for mentorship
- Student users can seek guidance
- Admin has full system access

## 🔧 Create Additional Users

You can create more test users by:
1. Using the signup form with new credentials
2. Running the seed script: `node scripts/simple-seed.js`
3. Manually adding users through the admin panel
