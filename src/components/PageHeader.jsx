import ThemeToggle from './ThemeToggle.jsx'

function PageHeader({ title, subtitle }) {
  return (
    <header className="flex items-start justify-between gap-3 bg-white px-5 pb-4 pt-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      <ThemeToggle />
    </header>
  )
}

export default PageHeader
