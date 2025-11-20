const metrics = [
  { value: '182%', label: 'Pipeline velocity increase' },
  { value: '4.7x', label: 'Faster experiment launch' },
  { value: '96%', label: 'Customer retention rate' },
  { value: '21 days', label: 'Average time-to-value' }
];

export function Metrics() {
  return (
    <section className="bg-white" id="solutions">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-16 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-500">Impact</p>
            <h2 className="section-heading mt-6">Outpace targets with compounding momentum</h2>
            <p className="section-subtitle">
              We partner with go-to-market teams who must operate with precision. NovaPulse delivers the insights, automations, and guardrails that help them move faster without losing control.
            </p>
            <div className="mt-8 space-y-6 text-sm text-slate-500">
              <p>• Dedicated revenue scientists calibrate signals from your first 90 days.</p>
              <p>• Adaptive playbooks monitor performance and suggest new experiments weekly.</p>
              <p>• Shared scorecards align marketing, sales, and success around the same truth.</p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-slate-200 bg-slate-50/60 p-8 text-center shadow-sm"
              >
                <div className="text-3xl font-semibold text-slate-900 md:text-4xl">{metric.value}</div>
                <div className="mt-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
