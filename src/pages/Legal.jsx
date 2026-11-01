export default function Legal({ title, updated, children }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-serif text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-mute">Last updated {updated}</p>
      <div className="mt-8 space-y-6 leading-relaxed text-ink/85 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">{children}</div>
    </article>
  )
}
