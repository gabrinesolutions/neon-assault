import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User, MembershipTier } from '../types'

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (name: string, email: string, password: string) => Promise<void>
  upgradeMembership: (tier: MembershipTier) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

// Mock user for demo purposes
const MOCK_USER: User = {
  id: 'u-001',
  name: 'Adaeze Okonkwo',
  email: 'adaeze@example.com',
  membershipTier: 'ember',
  joinDate: '2024-01-10',
  avatar: 'AO',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback(async (email: string, _password: string) => {
    // Mock login — in production connect to your backend
    await new Promise((r) => setTimeout(r, 800))
    setUser({ ...MOCK_USER, email })
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const register = useCallback(async (name: string, email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 800))
    setUser({
      id: 'u-new',
      name,
      email,
      membershipTier: 'free',
      joinDate: new Date().toISOString().split('T')[0],
    })
  }, [])

  const upgradeMembership = useCallback((tier: MembershipTier) => {
    setUser((prev) => prev ? { ...prev, membershipTier: tier } : prev)
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, logout, register, upgradeMembership }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
