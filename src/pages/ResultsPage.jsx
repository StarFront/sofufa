import AttributeEditor from '../components/AttributeEditor'
import PositionTable from '../components/PositionTable'

function ResultsPage({
  attributes,
  attributeDefinitions,
  onAttributeChange,
  internationalReputation,
  onInternationalReputationChange,
  onReset,
  ratings,
}) {
  const bestPosition = ratings[0]
  const averageRating =
    ratings.length > 0
      ? Math.round(ratings.reduce((total, item) => total + item.rating, 0) / ratings.length)
      : 0

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-4 px-4 pb-10 pt-4">
      <header className="surface-card p-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            className="btn-secondary !w-auto !px-3 !py-2 text-xs"
            onClick={onReset}
          >
            Inicio
          </button>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1 rounded-full border border-emerald-900/20 bg-white px-2 py-1 text-[11px] font-semibold text-emerald-900">
              <span>IR</span>
              <select
                className="rounded border border-emerald-900/15 bg-white px-1 py-0.5 text-[11px] font-bold outline-none"
                value={internationalReputation}
                onChange={(event) => {
                  onInternationalReputationChange(Number.parseInt(event.target.value, 10) || 1)
                }}
              >
                <option value={1}>1*</option>
                <option value={2}>2*</option>
                <option value={3}>3*</option>
                <option value={4}>4*</option>
                <option value={5}>5*</option>
              </select>
            </label>

            <span className="tag">Modo manual</span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-lime-500 p-4 text-white">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                Posicion ideal
              </p>

              <div className="mt-2 flex items-end justify-between gap-2">
                <p
                  className="text-4xl font-extrabold leading-none"
                  style={{ fontFamily: 'Sora, Manrope, sans-serif' }}
                >
                  {bestPosition?.position ?? '--'}
                </p>

                <p className="text-2xl font-bold tabular-nums">
                  {bestPosition ? bestPosition.rating : '0'}
                </p>
              </div>

              <p className="mt-1 text-xs font-semibold text-white/90">
                {bestPosition?.positionName ?? 'Sin resultado'}
              </p>
            </div>

            <div className="rounded-2xl border border-white/30 bg-white/15 px-3 py-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                Media
              </p>
              <p className="mt-2 text-3xl font-extrabold tabular-nums">{averageRating}</p>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-900/70">
          Formula SoFIFA completa (FC 26) sin OCR
        </p>
      </header>

      <PositionTable ratings={ratings} />

      <AttributeEditor
        attributes={attributes}
        definitions={attributeDefinitions}
        onValueChange={onAttributeChange}
      />
    </main>
  )
}

export default ResultsPage