import { useEffect, useState } from 'react'
import App from './App'
import Auth from './Auth'
import { supabase } from './lib/supabase'
import { translations, translate } from './translations'

export default function AuthGate() {
  function t(key) {
    const savedLanguage = localStorage.getItem('coinpilot-language')
    const language = translations[savedLanguage] ? savedLanguage : 'ru'
    return translate(language, key)
  }
  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [showAuth, setShowAuth] = useState(false)
  const [recoveryMode, setRecoveryMode] = useState(false)

  useEffect(() => {
    let mounted = true

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return

      setUser(session?.user ?? null)

      if (event === 'PASSWORD_RECOVERY') {
        setRecoveryMode(true)
        setShowAuth(true)
      }
    })

    async function restoreSession() {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        console.error('Ошибка восстановления сессии:', error.message)
      }

      const currentUser = data?.session?.user ?? null
      setUser(currentUser)

      const isRecovery =
        window.location.hash.includes('type=recovery') ||
        window.location.search.includes('type=recovery')

      if (isRecovery && currentUser) {
        setRecoveryMode(true)
        setShowAuth(true)
      }

      setCheckingSession(false)
    }

    restoreSession()

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert(`${t('logoutError')} ${error.message}`)
      return
    }

    setUser(null)
    setShowAuth(false)
    setRecoveryMode(false)
  }

  if (checkingSession) {
    return (
      <div className="app">
        <p style={{ padding: '40px', color: '#ffffff' }}>
          {t('sessionLoading')}
        </p>
      </div>
    )
  }

  if (recoveryMode || (showAuth && !user)) {
    return (
      <Auth
        recoveryMode={recoveryMode}
        onLogin={() => {
          setRecoveryMode(false)
          setShowAuth(false)
        }}
        onRecoveryComplete={() => {
          setRecoveryMode(false)
          setShowAuth(false)
        }}
        onCancel={
          recoveryMode ? undefined : () => setShowAuth(false)
        }
      />
    )
  }

  return (
    <App
      user={user}
      onLoginClick={() => setShowAuth(true)}
      onLogout={handleLogout}
    />
  )
}
