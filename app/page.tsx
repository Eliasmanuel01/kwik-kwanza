export default function Page() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-black">
      <iframe
        title="KWIK — Kwanza Instantâneo"
        src="/kwik/index.html"
        className="block h-screen min-h-screen w-full border-0"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </main>
  )
}
