import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

export default function About() {
  const { about } = site

  return (
    <SectionShell id="about">
      <SectionHeading
        label="About"
        title={about.title}
        description={about.description}
      />
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
        <p className="text-base leading-relaxed text-secondary lg:col-span-3">
          {about.paragraph}
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          {about.highlights.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-5 shadow-lg shadow-black/10"
            >
              <h3 className="text-sm font-semibold text-accent-secondary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  )
}
