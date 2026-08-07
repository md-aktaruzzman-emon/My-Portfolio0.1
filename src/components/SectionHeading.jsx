export default function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      {label && (
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent-secondary">
          {label}
        </p>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-text md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-secondary">{description}</p>
      )}
    </div>
  )
}
