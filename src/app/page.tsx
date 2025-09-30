export default function CanadaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-red-700 text-white flex flex-col items-center justify-center p-8">
      {/* Title */}
      <h1 className="text-5xl font-extrabold mb-6 text-center drop-shadow-lg">
        Welcome to Canada 🍁
      </h1>

      {/* Flag emoji style */}
      <div className="text-8xl mb-8 animate-bounce">🇨🇦</div>

      {/* Content Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 max-w-2xl text-center">
        <h2 className="text-2xl font-bold mb-4">About Canada</h2>
        <p className="text-lg leading-relaxed">
          Canada is the <span className="font-semibold">second largest country</span> 
          in the world by land area. Known for its breathtaking natural landscapes,
          multicultural society, and friendly people, Canada is often ranked among 
          the best places to live globally.
        </p>
        <p className="mt-4 text-lg leading-relaxed">
          Its major cities include <strong>Toronto</strong>, <strong>Vancouver</strong>, 
          <strong>Montreal</strong>, and the capital <strong>Ottawa</strong>. Canada is
          also famous for <em>ice hockey, maple syrup, and the Northern Lights</em>.
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-10 text-sm opacity-80">
        Created by Ali Ahmad ✨
      </footer>
    </main>
  )
}
