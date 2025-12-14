'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '@/lib/types'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check if user is logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - thay bằng API thật
    const mockUsers: User[] = [
      {
        id: '1',
        name: 'Nguyễn Văn An',
        email: 'user@example.com',
        phone: '+84 901 234 567',
        role: 'user',
        createdAt: '2024-01-15',
      },
      {
        id: '2',
        name: 'Trần Thị Bình',
        email: 'admin@example.com',
        phone: '+84 902 345 678',
        role: 'admin',
        createdAt: '2023-06-10',
      },
      {
        id: '3',
        name: 'Lê Văn Cường',
        email: 'tech@example.com',
        phone: '+84 903 456 789',
        role: 'technician',
        createdAt: '2023-08-20',
      },
      {
        id: '4',
        name: 'Phạm Thị Dung',
        email: 'staff@example.com',
        phone: '+84 904 567 890',
        role: 'staff',
        createdAt: '2024-02-01',
      },
    ]

    // Tìm user theo email
    const foundUser = mockUsers.find(u => u.email === email)
    
    // Mock password check (password = "123456" cho tất cả)
    if (foundUser && password === '123456') {
      setUser(foundUser)
      localStorage.setItem('currentUser', JSON.stringify(foundUser))
      return true
    }
    
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}