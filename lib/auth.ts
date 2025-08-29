import { User } from '@/types';

export const AUTH_KEY = 'jowa_auth';
export const USERS_KEY = 'jowa_users';

export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  
  const authData = localStorage.getItem(AUTH_KEY);
  return authData ? JSON.parse(authData) : null;
}

export function setCurrentUser(user: User | null): void {
  if (typeof window === 'undefined') return;
  
  if (user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
}

export function getAllUsers(): User[] {
  if (typeof window === 'undefined') return [];
  
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

export function saveUser(user: User): void {
  if (typeof window === 'undefined') return;
  
  const users = getAllUsers();
  const existingIndex = users.findIndex(u => u.id === user.id);
  
  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }
  
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function authenticateUser(email: string, password: string): User | null {
  const users = getAllUsers();
  // Simple authentication - in production, this would be properly hashed
  const user = users.find(u => u.email === email);
  return user || null;
}

export function registerUser(userData: Omit<User, 'id' | 'createdAt'>): User {
  const user: User = {
    ...userData,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  saveUser(user);
  return user;
}