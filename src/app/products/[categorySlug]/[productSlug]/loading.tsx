export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-black">
      <section className="pt-28 pb-16 bg-charcoal">
        <div className="container-main">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-3 w-10 bg-white/5 animate-pulse" />
            <div className="h-3 w-2 bg-white/5 animate-pulse" />
            <div className="h-3 w-16 bg-white/5 animate-pulse" />
            <div className="h-3 w-2 bg-white/5 animate-pulse" />
            <div className="h-3 w-20 bg-white/5 animate-pulse" />
          </div>
        </div>
      </section>
      <section className="section-padding pt-0">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <div className="aspect-square bg-charcoal border border-border animate-pulse" />
              <div className="flex gap-2 mt-4">
                <div className="w-20 h-20 bg-white/5 animate-pulse" />
                <div className="w-20 h-20 bg-white/5 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="h-8 w-3/4 bg-white/5 animate-pulse mb-4" />
              <div className="h-4 w-1/2 bg-gold/10 animate-pulse mb-6" />
              <div className="h-5 w-40 bg-gold/10 animate-pulse mb-4" />
              <div className="space-y-3 mb-8">
                <div className="h-4 w-full bg-white/5 animate-pulse" />
                <div className="h-4 w-5/6 bg-white/5 animate-pulse" />
                <div className="h-4 w-4/5 bg-white/5 animate-pulse" />
              </div>
              <div className="flex gap-3 mb-8">
                <div className="h-12 flex-1 bg-gold/10 animate-pulse" />
                <div className="h-12 flex-1 bg-white/5 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
