
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import './Auth.css'

export default function Auth({
  onLogin,
  onCancel,
  recoveryMode = false,
  onRecoveryComplete,
}) {
  const [mode, setMode] = useState(
    recoveryMode ? 'newPassword' : 'login'
  )
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (recoveryMode) {
      setMode('newPassword')
      setMessage('Введите новый пароль для своего аккаунта.')
    }
  }, [recoveryMode])

  const changeMode = (nextMode) => {
    setMode(nextMode)
    setPassword('')
    setShowPassword(false)
    setMessage('')
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        })

        if (error) throw error

        if (data.session) {
          onLogin?.(data.session.user)
        } else {
          setMessage(
            'Проверьте почту и подтвердите регистрацию по ссылке.'
          )
        }
      }

      if (mode === 'login') {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          })

        if (error) throw error
        onLogin?.(data.user)
      }

      if (mode === 'reset') {
        const { error } =
          await supabase.auth.resetPasswordForEmail(
            email.trim(),
            {
              redirectTo: window.location.origin,
            }
          )

        if (error) throw error

        setMessage(
          'Если адрес зарегистрирован, на него придёт письмо для сброса пароля.'
        )
      }

      if (mode === 'newPassword') {
        const { error } = await supabase.auth.updateUser({
          password,
        })

        if (error) throw error

        setMessage(
          'Пароль успешно изменён. Теперь можно войти в аккаунт.'
        )

        setPassword('')
        setMode('login')
        onRecoveryComplete?.()
      }
    } catch (err) {
      console.error('COINPILOT AUTH ERROR:', err)
      setError(err.message || 'Не удалось выполнить операцию.')
    } finally {
      setLoading(false)
    }
  }

  const isNewPassword = mode === 'newPassword'

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          COIN<span>PILOT</span>
        </div>

        <p className="auth-subtitle">YOUR CRYPTO WORLD</p>

        <h1>
          {mode === 'login' && 'Вход в аккаунт'}
          {mode === 'register' && 'Создать аккаунт'}
          {mode === 'reset' && 'Восстановление пароля'}
          {isNewPassword && 'Новый пароль'}
        </h1>

        <form onSubmit={handleSubmit}>
          {mode !== 'newPassword' && (
            <>
              <label htmlFor="auth-email">Email</label>

              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </>
          )}

          {mode !== 'reset' && (
            <>
              <label htmlFor="auth-password">
                {isNewPassword ? 'Новый пароль' : 'Пароль'}
              </label>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  placeholder="Минимум 6 символов"
                  autoComplete={
                    mode === 'login'
                      ? 'current-password'
                      : 'new-password'
                  }
                  minLength={6}
                  required
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    paddingRight: '52px',
                  }}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? 'Скрыть пароль' : 'Показать пароль'
                  }
                  title={
                    showPassword ? 'Скрыть пароль' : 'Показать пароль'
                  }
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '36px',
                    height: '36px',
                    padding: '6px',
                    margin: 0,
                    background: 'transparent',
                    border: 'none',
                    color: '#8b949e',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      width="21"
                      height="21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                      <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 7 9 7a16 16 0 01-3 3.8" />
                      <path d="M6.2 6.2C3.6 8 3 12 3 12s4 7 9 7a9 9 0 004-.9" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      width="21"
                      height="21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </>
          )}

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-message">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading
              ? 'Подождите...'
              : mode === 'login'
                ? 'Войти'
                : mode === 'register'
                  ? 'Зарегистрироваться'
                  : mode === 'reset'
                    ? 'Отправить ссылку'
                    : 'Сохранить новый пароль'}
          </button>
        </form>

        <div className="auth-links">
          {onCancel && (
            <button type="button" onClick={onCancel}>
              Вернуться к рынку
            </button>
          )}

          {mode === 'login' && (
            <>
              <button
                type="button"
                onClick={() => changeMode('register')}
              >
                Создать аккаунт
              </button>

              <button
                type="button"
                onClick={() => changeMode('reset')}
              >
                Забыли пароль?
              </button>
            </>
          )}

          {mode !== 'login' && !isNewPassword && (
            <button
              type="button"
              onClick={() => changeMode('login')}
            >
              Вернуться ко входу
            </button>
          )}
        </div>
      </div>
    </section>
  )
}


