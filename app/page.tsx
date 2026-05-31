export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] mb-4 font-semibold">
          For Puzzle Creators &amp; Game Designers
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight mb-6">
          Create and Share{" "}
          <span className="text-[#58a6ff]">Custom Puzzle Types</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mb-10">
          Design, test, and monetize original puzzle formats with a visual editor,
          real-time solving sessions, and a built-in creator marketplace.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Creating — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No lock-in.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["Visual Drag-Drop Editor", "Real-Time Solving", "Creator Marketplace", "Monetize Your Puzzles"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-sm px-4 py-2 rounded-full">
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex justify-center px-6 py-16">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-10 max-w-sm w-full text-center">
          <h2 className="text-xl font-bold text-white mb-1">Creator Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to build and sell puzzles</p>
          <div className="text-5xl font-extrabold text-[#58a6ff] mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-8">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited puzzle designs",
              "Visual drag-drop editor",
              "Real-time multiplayer solving",
              "Creator marketplace listing",
              "Revenue share on puzzle sales",
              "Analytics dashboard"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "What kinds of puzzles can I create?",
              a: "Anything — crosswords, logic grids, visual mazes, word games, or entirely new formats. The visual editor gives you full control over rules, layout, and interactions."
            },
            {
              q: "How does monetization work?",
              a: "List your puzzles on the marketplace and set your own price. We handle payments via Lemon Squeezy and pay out your revenue share monthly."
            },
            {
              q: "Can solvers play in real time with others?",
              a: "Yes. Every puzzle supports live multiplayer solving sessions powered by WebSockets, so players can collaborate or compete in real time."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs py-8 border-t border-[#21262d]">
        &copy; {new Date().getFullYear()} PuzzleCraft. All rights reserved.
      </footer>
    </main>
  );
}
