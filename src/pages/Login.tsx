import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { CookieIcon } from '../components/ui/CookieIcon'
import { useUserStore } from '../store/useUserStore'

export function Login() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const login = useUserStore((state) => state.login)
  const status = useUserStore((state) => state.status)
  const error = useUserStore((state) => state.error)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const success = await login(email, password)
    if (success) {
      navigate('/profile')
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-12 sm:px-6">
      <CookieIcon className="h-12 w-12" />
      <Card className="mt-4 w-full p-6">
        <h1 className="text-center font-display text-2xl font-semibold text-cookie-brown">
          {t('auth.loginTitle')}
        </h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            id="login-email"
            type="email"
            required
            label={t('auth.email')}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            id="login-password"
            type="password"
            required
            label={t('auth.password')}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error && <p className="text-sm text-loss">{t('auth.invalidCredentials')}</p>}
          <Button type="submit" className="w-full" disabled={status === 'loading'}>
            {status === 'loading' ? t('auth.loading') : t('auth.loginButton')}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-cookie-dark/60">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="font-medium text-cookie-brown hover:underline">
            {t('auth.createAccount')}
          </Link>
        </p>
      </Card>
    </div>
  )
}
