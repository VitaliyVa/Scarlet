import { Main, Section } from '@/shared/ui/base/Semantic'

interface PostPageProps {
  title: string
  content: string
}

export function PostPage({ title, content }: PostPageProps) {
  return (
    <Main>
      <Section className="container mx-auto px-4 py-16">
        <article>
          <h1 className="text-4xl font-bold text-textColor mb-6">{title}</h1>
          <div className="prose text-placeholder">{content}</div>
        </article>
      </Section>
    </Main>
  )
}

