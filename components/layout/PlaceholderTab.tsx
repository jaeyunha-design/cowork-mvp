interface PlaceholderTabProps {
  title: string
  description: string
  icon: string
}

export default function PlaceholderTab({ title, description, icon }: PlaceholderTabProps) {
  return (
    <div className="h-full flex items-center justify-center text-center p-8">
      <div>
        <div className="text-6xl mb-4">{icon}</div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">{title}</h2>
        <p className="text-gray-400 text-sm max-w-xs">{description}</p>
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-500 rounded-full text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Coming Soon
        </div>
      </div>
    </div>
  )
}
