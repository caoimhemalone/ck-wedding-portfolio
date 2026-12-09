import PageIntro from '../components/PageIntro'

const moments = ['The quiet moments', 'The joyful chaos', 'The people you love']

function PortfolioPage() {
  return (
    <PageIntro
      eyebrow="The portfolio"
      title="The moments that make it yours"
      description="A wedding day is made up of more than the big moments. This is a place for the little glances, happy tears and all the in-between memories, too."
    >
      <div className="grid gap-5 sm:grid-cols-3">
        {moments.map((moment, index) => (
          <article key={moment} className="flex aspect-[4/5] flex-col justify-end border border-sandstone-ivory bg-sandstone-ivory/20 p-6 md:p-8">
            <span className="mb-3 text-xs tracking-[0.2em] text-muted-neutral-coffee">0{index + 1}</span>
            <h2 className="font-display text-xl tracking-wide text-neutral-coffee">{moment}</h2>
          </article>
        ))}
      </div>
    </PageIntro>
  )
}

export default PortfolioPage
