import PageIntro from '../components/PageIntro'

function ContactPage() {
  return (
    <PageIntro
      eyebrow="Get in touch"
      title="Tell me about your plans"
      description="Share a little about the day you are dreaming of, the date and the people you will be celebrating with. I would love to hear what you have in mind."
    >
      <div className="border-y border-sandstone-ivory py-8 text-center">
        <p className="text-base leading-8 text-muted-neutral-coffee">
          For availability and package details, please use your preferred contact method to get in touch.
        </p>
      </div>
    </PageIntro>
  )
}

export default ContactPage
