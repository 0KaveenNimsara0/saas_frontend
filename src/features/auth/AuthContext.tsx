import type { User } from "@/features/users/types"
import { mockCurrentUser } from "@/mocks/users"
import React,{ createContext,useContext,useState } from "react"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(mockCurrentUser)

  const login = async (email: string) => {
    setUser({
      ...mockCurrentUser,
      email: email || mockCurrentUser.email,
    })
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
