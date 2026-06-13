import { useTranslation } from 'react-i18next'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { CookieIcon } from '../components/ui/CookieIcon'
import { OddsButton } from '../components/betting/OddsButton'

const COLORS = [
  { name: 'cookie-dark', value: '#3B2418', className: 'bg-cookie-dark' },
  { name: 'cookie-brown', value: '#7B4B2A', className: 'bg-cookie-brown' },
  { name: 'cookie-tan', value: '#C9956A', className: 'bg-cookie-tan' },
  { name: 'cookie-cream', value: '#FAF3E6', className: 'bg-cookie-cream' },
  { name: 'cookie-gold', value: '#E0A92F', className: 'bg-cookie-gold' },
  { name: 'win', value: '#3F8F5C', className: 'bg-win' },
  { name: 'loss', value: '#C0463C', className: 'bg-loss' },
]

export function DesignSystem() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-cookie-brown">{t('designSystem.title')}</h1>
        <p className="mt-1 text-cookie-dark/60">{t('designSystem.subtitle')}</p>
      </div>

      <section>
        <h2 className="font-display text-xl font-semibold text-cookie-brown">{t('designSystem.colors')}</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLORS.map((color) => (
            <div key={color.name} className="overflow-hidden rounded-xl border border-cookie-tan/30">
              <div className={`h-16 ${color.className}`} />
              <div className="p-2 text-xs">
                <p className="font-semibold">{color.name}</p>
                <p className="text-cookie-dark/60">{color.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-cookie-brown">{t('designSystem.typography')}</h2>
        <Card className="mt-4 space-y-3 p-6">
          <h1 className="font-display text-4xl font-bold">Heading 1 — Fraunces</h1>
          <h2 className="font-display text-2xl font-semibold">Heading 2 — Fraunces</h2>
          <h3 className="font-display text-xl font-semibold">Heading 3 — Fraunces</h3>
          <p className="font-sans text-base">
            Texte courant — Inter. The quick brown fox jumps over the lazy dog.
          </p>
          <p className="font-sans text-sm text-cookie-dark/60">
            Texte secondaire — Inter (small, muted).
          </p>
        </Card>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-cookie-brown">{t('designSystem.buttons')}</h2>
        <Card className="mt-4 flex flex-wrap items-center gap-3 p-6">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="gold">Gold</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="primary" size="sm">
            Small
          </Button>
          <Button variant="primary" size="lg">
            Large
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </Card>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-cookie-brown">{t('designSystem.badges')}</h2>
        <Card className="mt-4 flex flex-wrap gap-3 p-6">
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="brown">Brown</Badge>
          <Badge variant="gold">Gold</Badge>
          <Badge variant="win">Won</Badge>
          <Badge variant="loss">Lost</Badge>
        </Card>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-cookie-brown">{t('designSystem.cards')}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card className="p-6">
            <div className="flex items-center gap-2">
              <CookieIcon className="h-8 w-8" />
              <p className="font-display text-lg font-semibold">Cookie Bets</p>
            </div>
            <p className="mt-2 text-sm text-cookie-dark/60">
              Exemple de carte avec icône, titre et description.
            </p>
          </Card>
          <Card className="flex gap-3 p-4">
            <OddsButton label="1" odds={1.85} />
            <OddsButton label="X" odds={3.4} selected />
            <OddsButton label="2" odds={4.2} />
          </Card>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-cookie-brown">{t('designSystem.inputs')}</h2>
        <Card className="mt-4 grid gap-4 p-6 sm:grid-cols-2">
          <Input label="Email" type="email" placeholder="vous@example.com" />
          <Input label="Mise (cookies)" type="number" placeholder="100" />
        </Card>
      </section>
    </div>
  )
}
