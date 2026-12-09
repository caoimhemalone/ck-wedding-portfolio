import type { ReactNode } from 'react'

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
  children?: ReactNode
}

function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-20 text-neutral-coffee md:px-12 md:py-28">
      <header className="mx-auto max-w-3xl text-center">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted-neutral-coffee">{eyebrow}</p>
        <h1 className="font-display text-4xl leading-tight tracking-wide text-neutral-coffee md:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-neutral-coffee md:text-lg">{description}</p>
      </header>
      {children && <div className="mx-auto mt-16 max-w-4xl">{children}</div>}
    </main>
  )
}

export default PageIntro
