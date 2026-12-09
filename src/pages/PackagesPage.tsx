import PageIntro from '../components/PageIntro'

const details = [
  ['Coverage for your day', 'A plan shaped around the moments and people that matter most to you.'],
  ['A considered experience', 'From the first conversation through to receiving your photographs, every detail has a place.'],
  ['Your own collection', 'A thoughtfully prepared set of images to revisit, share and keep close.'],
]

function PackagesPage() {
  return (
    <PageIntro
      eyebrow="Packages"
      title="Coverage shaped around your day"
      description="Every celebration has its own rhythm. We can talk through your plans and find the coverage that feels right for you."
    >
      <div className="grid divide-y divide-sandstone-ivory border-y border-sandstone-ivory md:grid-cols-3 md:divide-x md:divide-y-0">
        {details.map(([title, description], index) => (
          <article key={title} className="px-6 py-8 md:px-8">
            <span className="text-xs tracking-[0.2em] text-muted-neutral-coffee">0{index + 1}</span>
            <h2 className="mt-4 font-display text-xl tracking-wide text-neutral-coffee">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-neutral-coffee">{description}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm leading-7 text-muted-neutral-coffee">
        Get in touch to share your date and plans, and receive information tailored to your celebration.
      </p>
    </PageIntro>
  )
}

export default PackagesPage
