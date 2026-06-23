export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-black">
      <section className="relative pt-32 pb-20 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 bg-charcoal" />
        <div className="container-main relative z-10">
          <div className="text-center">
            <div className="h-4 w-24 bg-gold/10 mx-auto mb-4 animate-pulse" />
            <div className="h-12 w-96 bg-white/5 mx-auto mb-6 animate-pulse" />
            <div className="h-6 w-[500px] max-w-2xl bg-white/5 mx-auto animate-pulse" />
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-main">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-charcoal border border-border overflow-hidden">
                <div className="aspect-[4/3] bg-white/5 animate-pulse" />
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
