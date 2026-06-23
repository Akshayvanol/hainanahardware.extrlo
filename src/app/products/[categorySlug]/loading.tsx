export default function CategoryLoading() {
  return (
    <div className="min-h-screen bg-black">
      <section className="relative pt-32 pb-20 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 bg-charcoal" />
        <div className="container-main relative z-10">
          <div className="h-3 w-32 bg-white/5 animate-pulse mb-8" />
          <div className="h-4 w-20 bg-gold/10 animate-pulse mb-4" />
          <div className="h-12 w-80 bg-white/5 animate-pulse mb-6" />
          <div className="h-6 w-[600px] max-w-3xl bg-white/5 animate-pulse" />
        </div>
      </section>
      <section className="section-padding">
        <div className="container-main">
          <div className="h-12 w-full max-w-md bg-white/5 animate-pulse mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-charcoal border border-border overflow-hidden">
                <div className="aspect-square bg-white/5 animate-pulse" />
                <div className="p-5">
                  <div className="h-5 w-3/4 bg-white/5 animate-pulse mb-3" />
                  <div className="h-4 w-full bg-white/5 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
