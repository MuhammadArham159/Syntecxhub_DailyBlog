export default function SkeletonCard({ variant = 'default' }) {
  if (variant === 'featured') {
    return (
      <div className="bg-white rounded-3xl overflow-hidden border border-cream-border">
        <div className="skeleton h-72 w-full" />
        <div className="p-6 space-y-3">
          <div className="skeleton h-4 w-24 rounded-full" />
          <div className="skeleton h-8 w-full rounded-xl" />
          <div className="skeleton h-8 w-3/4 rounded-xl" />
          <div className="skeleton h-4 w-full rounded-lg" />
          <div className="skeleton h-4 w-2/3 rounded-lg" />
          <div className="flex items-center gap-3 pt-2">
            <div className="skeleton w-8 h-8 rounded-full" />
            <div className="skeleton h-4 w-32 rounded-lg" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-cream-border p-5">
      <div className="skeleton h-48 w-full rounded-2xl mb-4" />
      <div className="space-y-2">
        <div className="skeleton h-3 w-20 rounded-full" />
        <div className="skeleton h-6 w-full rounded-lg" />
        <div className="skeleton h-6 w-3/4 rounded-lg" />
        <div className="skeleton h-4 w-full rounded-md" />
        <div className="skeleton h-4 w-5/6 rounded-md" />
        <div className="flex items-center gap-2 pt-2">
          <div className="skeleton w-6 h-6 rounded-full" />
          <div className="skeleton h-3 w-28 rounded-md" />
          <div className="ml-auto skeleton h-3 w-16 rounded-md" />
        </div>
      </div>
    </div>
  )
}

export function SkeletonGrid({ count = 6, variant = 'default' }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} variant={variant} />
      ))}
    </div>
  )
}