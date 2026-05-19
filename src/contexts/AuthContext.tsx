import React, { useState, useEffect, createContext, useContext, PropsWithChildren } from 'react'
import { Session, User } from '@supabase/supabase-js'
import { supabase } from '../supabase/client'

type AuthProps = {
  user: User | null
  session: Session | null
  initialized: boolean
  signOut: () => Promise<void>
  isLoading: boolean
}

export const AuthContext = createContext<Partial<AuthProps>>({})

export function useAuth() {
  return useContext(AuthContext)
}

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [initialized, setInitialized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for active session on mount
    const initializeAuth = async () => {
      try {
        const { data: { session: activeSession } } = await supabase.auth.getSession()
        setSession(activeSession)
        setUser(activeSession?.user ?? null)
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        setInitialized(true)
        setIsLoading(false)
      }
    }

    initializeAuth()

    // Listen for changes to authentication state
    const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      setInitialized(true)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  const signOut = async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
      setSession(null)
    } catch (error) {
      console.error('Error signing out:', error)
      throw error
    }
  }

  const value: AuthProps = {
    user,
    session,
    initialized,
    signOut,
    isLoading,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Protected route component
export function requireAuth<P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> {
  return function AuthenticatedComponent(props: P) {
    const { initialized, user, isLoading } = useAuth()

    if (!initialized || isLoading) {
      return null // Or a loading spinner
    }

    if (!user) {
      // Navigation will be handled by the component using this
      return null
    }

    return <Component {...props} />
  }
}