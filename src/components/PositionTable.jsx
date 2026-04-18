function PositionTable({ ratings = [] }) {
  if (ratings.length === 0) {
    return null
  }

  return (
    <section className="surface-card p-4">
      <h2 className="section-title text-lg">Tabla de posiciones</h2>
      <p className="mt-1 text-sm text-emerald-900/75">
        El rating se calcula con la formula oficial del calculador SoFIFA.
      </p>

      <div className="mt-3 overflow-hidden rounded-2xl border border-emerald-900/10">
        <table className="min-w-full table-fixed bg-white/80 text-sm">
          <thead className="bg-emerald-100/70 text-xs uppercase tracking-wide text-emerald-900/80">
            <tr>
              <th className="w-10 px-2 py-2 text-left">#</th>
              <th className="w-24 px-2 py-2 text-left">POS</th>
              <th className="px-2 py-2 text-left">Rating</th>
            </tr>
          </thead>

          <tbody>
            {ratings.map((item, index) => (
              <tr
                key={`${item.sourcePosition}-${index}`}
                className={index === 0 ? 'bg-lime-100/50' : 'border-t border-emerald-900/10'}
              >
                <td className="px-2 py-2 font-semibold text-emerald-900/70">{index + 1}</td>
                <td className="px-2 py-2">
                  <p className="font-extrabold text-emerald-950">{item.position}</p>
                  <p className="text-[11px] font-semibold text-emerald-900/70">{item.positionName}</p>
                </td>
                <td className="px-2 py-2">
                  <div className="flex items-center gap-2">
                    <span className="w-10 text-right font-bold tabular-nums text-emerald-950">
                      {item.rating}
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-emerald-100">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${item.rating}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default PositionTable