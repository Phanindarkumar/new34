import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// Dummy user data helpers
const getDummyUserName = (email: string): string => {
  if (email.includes('admin')) return 'Admin User';
  if (email.includes('john')) return 'John Doe';
  if (email.includes('sarah')) return 'Sarah Wilson';
  if (email.includes('student')) return 'Student User';
  return email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

const getDummyUserRole = (email: string): string => {
  if (email.includes('admin')) return 'System Administrator';
  if (email.includes('john')) return 'Senior Software Engineer';
  if (email.includes('sarah')) return 'Product Manager';
  if (email.includes('student')) return 'Computer Science Student';
  return 'Alumni Member';
};

const getDummyUserBatch = (email: string): string => {
  if (email.includes('admin')) return '2018';
  if (email.includes('john')) return '2019';
  if (email.includes('sarah')) return '2020';
  if (email.includes('student')) return '2024';
  return '2021';
};

const getDummyUserSkills = (email: string): string[] => {
  if (email.includes('admin')) return ['Management', 'Leadership'];
  if (email.includes('john')) return ['JavaScript', 'React', 'Node.js'];
  if (email.includes('sarah')) return ['Product Strategy', 'Agile'];
  if (email.includes('student')) return ['Java', 'Python'];
  return ['Communication', 'Problem Solving'];
};

const getDummyUserCompany = (email: string): string => {
  if (email.includes('admin')) return 'Alumni Connect';
  if (email.includes('john')) return 'Google';
  if (email.includes('sarah')) return 'Microsoft';
  if (email.includes('student')) return '';
  return 'Tech Company';
};

const getDummyUserLocation = (email: string): string => {
  if (email.includes('admin')) return 'Global';
  if (email.includes('john')) return 'San Francisco, CA';
  if (email.includes('sarah')) return 'Seattle, WA';
  if (email.includes('student')) return 'Mumbai, India';
  return 'Remote';
};

const getDummyUserBio = (email: string): string => {
  if (email.includes('admin')) return 'System administrator managing the Alumni Connect platform.';
  if (email.includes('john')) return 'Passionate software engineer with expertise in full-stack development.';
  if (email.includes('sarah')) return 'Product manager focused on user experience and data-driven decisions.';
  if (email.includes('student')) return 'Computer science student looking for mentorship opportunities.';
  return 'Alumni member of the university community.';
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Dummy authentication - accept any credentials (password ignored for demo)
      console.log('Dummy login with password:', password.length > 0 ? 'provided' : 'empty');
      
      const dummyUser: User = {
        id: '1',
        name: getDummyUserName(email),
        email: email,
        role: getDummyUserRole(email),
        batch: getDummyUserBatch(email),
        skills: getDummyUserSkills(email),
        company: getDummyUserCompany(email),
        location: getDummyUserLocation(email),
        bio: getDummyUserBio(email),
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
        joinDate: new Date().toISOString(),
        token: 'dummy-jwt-token-' + Date.now()
      };

      setUser(dummyUser);
      localStorage.setItem('user', JSON.stringify(dummyUser));
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const signup = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    try {
      // Dummy registration - accept any data (password ignored for demo)
      console.log('Dummy signup with password:', userData.password.length > 0 ? 'provided' : 'empty');
      
      const dummyUser: User = {
        id: Date.now().toString(),
        name: userData.name || getDummyUserName(userData.email || 'user@example.com'),
        email: userData.email || 'user@example.com',
        role: userData.role || 'Alumni Member',
        batch: userData.batch || '2021',
        skills: userData.skills || ['Communication', 'Problem Solving'],
        company: userData.company || '',
        location: userData.location || 'Remote',
        bio: userData.bio || 'New member of the alumni community.',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
        joinDate: new Date().toISOString(),
        token: 'dummy-jwt-token-' + Date.now()
      };

      setUser(dummyUser);
      localStorage.setItem('user', JSON.stringify(dummyUser));
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};