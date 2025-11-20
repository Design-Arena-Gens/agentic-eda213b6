const logos = [
  'Atlasion',
  'Zephyr AI',
  'Northwind',
  'Aurora Labs',
  'StellarPay',
  'Horizon Analytics'
];

export function LogoCloud() {
  return (
    <section className="border-y border-slate-200 bg-slate-50/70" id="integrations">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 px-6 py-16 md:flex-row">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
            Trusted by modern teams
          </h2>
          <p className="mt-3 max-w-sm text-base text-slate-600">
            High-growth companies in 27 countries rely on NovaPulse to orchestrate customer journeys and capture revenue momentum.
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-6 text-center text-base font-semibold text-slate-500 md:grid-cols-3">
          {logos.map((logo) => (
            <div
              key={logo}
              className="rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm shadow-slate-200/50"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
