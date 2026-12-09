import PageIntro from '../components/PageIntro'

function AboutPage() {
  return (
    <PageIntro
      eyebrow="A little about me"
      title="Here for the feeling of it all"
      description="Your wedding photographs should feel like you: full of personality, connection and the people who make your story what it is."
    >
      <div className="grid gap-8 border-t border-sandstone-ivory pt-8 md:grid-cols-2 md:gap-16">
        <p className="text-base leading-8 text-muted-neutral-coffee">
          From the anticipation before the ceremony to the celebration that follows, every part of your day belongs to your story. The photographs are there to help you return to it.
        </p>
        <p className="text-base leading-8 text-muted-neutral-coffee">
          The best photographs make room for the real moments as they happen, so you can stay present with the people around you.
        </p>
      </div>
    </PageIntro>
  )
}

export default AboutPage
