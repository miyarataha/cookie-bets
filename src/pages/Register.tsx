import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { CookieIcon } from '../components/ui/CookieIcon'
import { useUserStore } from '../store/useUserStore'

export function Register() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const register = useUserStore((state) => state.register)
  const status = useUserStore((state) => state.status)
  const error = useUserStore((state) => state.error)
  const confirmationRequired = useUserStore((state) => state.confirmationRequired)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordMismatch, setPasswordMismatch] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()

    if (password !== confirmPassword) {
      setPasswordMismatch(true)
      return
    }
    setPasswordMismatch(false)

    const success = await register(username, email, password)
    if (success) {
      navigate('/profile')
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-12 sm:px-6">
      <CookieIcon className="h-12 w-12" />
      <Card className="mt-4 w-full p-6">
        <h1 className="text-center font-display text-2xl font-semibold text-cookie-brown">
          {t('auth.registerTitle')}
        </h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            id="register-username"
            type="text"
            required
            label={t('auth.username')}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <Input
            id="register-email"
            type="email"
            required
            label={t('auth.email')}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            id="register-password"
            type="password"
            required
            label={t('auth.password')}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Input
            id="register-confirm-password"
            type="password"
            required
            label={t('auth.confirmPassword')}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
          {passwordMismatch && (
            <p className="text-sm text-loss">{t('auth.passwordMismatch')}</p>
          )}
          {error && !passwordMismatch && (
            <p className="text-sm text-loss">{t('auth.registerError')}</p>
          )}
          {confirmationRequired && (
            <p className="text-sm text-cookie-brown">{t('auth.confirmEmail')}</p>
          )}
          <Button type="submit" className="w-full" disabled={status === 'loading'}>
            {status === 'loading' ? t('auth.loading') : t('auth.registerButton')}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-cookie-dark/60">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="font-medium text-cookie-brown hover:underline">
            {t('auth.signIn')}
          </Link>
        </p>
      </Card>
    </div>
  )
}
