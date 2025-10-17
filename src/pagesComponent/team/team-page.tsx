import { Main } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import { HeroTeamSection } from './HeroTeamSection'
import { TeamMembersSection } from './TeamMembersSection'
import { JoinTeamSection } from './JoinTeamSection'
import { ContactSection, VerticalLines } from '../home'

interface TeamPageProps {
  locale: Locale
}

export async function TeamPage({ locale }: TeamPageProps) {
  const { t } = await useServerTranslation(locale, 'team')

  return (
    <Main className="min-h-screen">
      <VerticalLines />
      {/* Hero Section */}
      <HeroTeamSection
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        description={t('hero.description')}
        founder={{
          name: t('hero.founder.name'),
          title: t('hero.founder.title'),
        }}
      />

      {/* Team Members Section */}
      <TeamMembersSection locale={locale} />

      {/* Join Team Section */}
      <JoinTeamSection locale={locale} />

      {/* Contact Section */}
      <ContactSection locale={locale} />
    </Main>
  )
}

