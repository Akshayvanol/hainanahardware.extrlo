export default function RootLoading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-12 h-12 mx-auto mb-4">
          <div className="absolute inset-0 border-2 border-gold/20 rounded-full" />
          <div className="absolute inset-0 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-gray text-sm tracking-wider">Loading...</p>
      </div>
    </div>
  )
}
