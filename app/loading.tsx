export default function Loading() {
  return (
    <main className="min-h-screen px-6 py-24 md:px-10">
      <div className="content-shell space-y-8">
        <div className="h-12 w-1/2 animate-pulse rounded-xl bg-white/15" />
        <div className="h-6 w-3/4 animate-pulse rounded-xl bg-white/10" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-52 animate-pulse rounded-3xl bg-white/10" />
          ))}
        </div>
      </div>
    </main>
  );
}
