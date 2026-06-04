const features = [
  {
    title: 'Pipeline visibility',
    body: 'Track trial accounts, expansion leads, and renewals from one revenue workspace.',
  },
  {
    title: 'Automated handoffs',
    body: 'Route qualified accounts to the right owner with activity, fit, and timing attached.',
  },
  {
    title: 'Live reporting',
    body: 'See conversion, activation, and revenue movement before the weekly review.',
  },
]

function App() {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a className="flex items-center gap-3 font-semibold text-slate-950" href="#">
          <span className="grid size-9 place-items-center rounded-lg bg-slate-950 text-sm font-bold text-white">
            A
          </span>
          AscendHQ
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a className="hover:text-slate-950" href="#features">
            Features
          </a>
          <a className="hover:text-slate-950" href="#pricing">
            Pricing
          </a>
          <a className="hover:text-slate-950" href="#contact">
            Contact
          </a>
        </div>
        <a
          className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-slate-950/15 hover:bg-slate-800"
          href="#contact"
        >
          Book demo
        </a>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:pb-24 lg:pt-16">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-semibold text-cyan-800">
            Revenue operations for focused SaaS teams
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] text-slate-950 sm:text-6xl">
            Turn product signals into predictable pipeline.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            AscendHQ connects signups, customer activity, and revenue workflows
            so small teams can act on the accounts most likely to convert.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              className="rounded-lg bg-teal-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-teal-600/20 hover:bg-teal-500"
              href="#contact"
            >
              Start free trial
            </a>
            <a
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800 hover:border-slate-400"
              href="#features"
            >
              View platform
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-10 h-40 w-40 rounded-full bg-teal-200/55 blur-3xl"></div>
          <div className="absolute -right-5 bottom-6 h-48 w-48 rounded-full bg-amber-200/60 blur-3xl"></div>
          <div className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/12">
            <div className="rounded-xl border border-slate-200 bg-slate-950 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase text-slate-400">
                    Pipeline value
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-white">$428K</p>
                </div>
                <div className="rounded-lg bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                  +18.4%
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {['Qualified', 'Trial active', 'Ready to buy'].map((label, index) => (
                  <div className="rounded-lg bg-white/8 p-3" key={label}>
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-2 text-xl font-semibold text-white">
                      {[148, 92, 36][index]}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg bg-white p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-semibold text-slate-950">Account momentum</p>
                  <p className="text-sm font-medium text-teal-700">Live</p>
                </div>
                <div className="space-y-3">
                  {[
                    ['Northstar Labs', 'Enterprise trial', '86%'],
                    ['Orbitstack', 'Expansion signal', '72%'],
                    ['Brightdesk', 'Renewal risk', '41%'],
                  ].map(([name, note, score]) => (
                    <div
                      className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg border border-slate-200 p-3"
                      key={name}
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-950">{name}</p>
                        <p className="text-xs text-slate-500">{note}</p>
                      </div>
                      <p className="text-sm font-semibold text-slate-800">{score}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-slate-200 bg-white px-5 py-12 sm:px-8"
        id="features"
      >
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <article className="rounded-lg border border-slate-200 p-6" key={feature.title}>
              <h2 className="text-xl font-semibold text-slate-950">{feature.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]"
        id="pricing"
      >
        <div>
          <h2 className="text-3xl font-semibold text-slate-950">
            Simple pricing for teams that need momentum.
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Launch with the core workspace, then add seats and automation as your
            revenue process matures.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Launch', '$29', 'For founders validating the motion'],
            ['Scale', '$79', 'For teams building repeatable pipeline'],
          ].map(([plan, price, detail]) => (
            <article className="rounded-lg border border-slate-200 bg-white p-6" key={plan}>
              <h3 className="text-lg font-semibold text-slate-950">{plan}</h3>
              <p className="mt-4 text-4xl font-semibold text-slate-950">{price}</p>
              <p className="mt-2 text-sm text-slate-500">per seat / month</p>
              <p className="mt-5 leading-7 text-slate-600">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-14 text-white sm:px-8" id="contact">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">Build your SaaS launch page.</h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              React, Vite, and Tailwind CSS v4 are ready for development and deployment.
            </p>
          </div>
          <a
            className="rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-slate-950 hover:bg-slate-100"
            href="mailto:hello@example.com"
          >
            Contact sales
          </a>
        </div>
      </section>
    </main>
  )
}

export default App
