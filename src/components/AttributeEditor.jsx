const clampValue = (value) => {
  if (!Number.isFinite(value)) {
    return 0
  }

  return Math.max(0, Math.min(99, value))
}

const NEXT_KEYS = new Set(['Enter', 'NumpadEnter'])

const ALLOWED_EDIT_KEYS = new Set([
  'Backspace',
  'Delete',
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Tab',
  'Home',
  'End',
])

function sanitizeToValidNumber(rawValue) {
  const digits = String(rawValue ?? '')
    .replace(/\D/g, '')
    .slice(0, 2)

  if (digits.length === 0) {
    return 0
  }

  return clampValue(Number.parseInt(digits, 10))
}

function focusNextAttributeInput(currentInput) {
  const inputs = Array.from(document.querySelectorAll('[data-attribute-input="true"]'))
  const currentIndex = inputs.indexOf(currentInput)

  if (currentIndex === -1) {
    return
  }

  const nextInput = inputs[currentIndex + 1]

  if (nextInput) {
    nextInput.focus()
    nextInput.select()
    return
  }

  currentInput.blur()
}

function AttributeEditor({
  attributes,
  definitions,
  onValueChange,
}) {
  const groupedDefinitions = definitions.reduce((groups, definition) => {
    if (!groups[definition.group]) {
      groups[definition.group] = []
    }

    groups[definition.group].push(definition)
    return groups
  }, {})

  return (
    <section className="surface-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="section-title text-lg">Atributos editables</h2>
        <span className="text-xs font-semibold text-emerald-900/70">Rango 0-99</span>
      </div>

      <div className="space-y-4">
        {Object.entries(groupedDefinitions).map(([groupName, groupItems]) => (
          <div
            key={groupName}
            className="rounded-2xl border border-emerald-900/10 p-3"
          >
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-emerald-900/80">
              {groupName}
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-3">
              {groupItems.map((attribute) => {
                return (
                  <label
                    key={attribute.key}
                    className="flex h-full flex-col gap-1 rounded-xl border border-emerald-900/10 p-2 transition"
                  >
                    <span className="flex min-h-[2.1rem] items-start gap-1 text-xs font-semibold text-emerald-900/80">
                      <span>{attribute.label}</span>
                    </span>

                    <input
                      className="input-number"
                      data-attribute-input="true"
                      type="number"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      enterKeyHint="next"
                      step="1"
                      min="0"
                      max="99"
                      maxLength={2}
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      value={attributes[attribute.key] ?? 0}
                      onFocus={(event) => {
                        event.target.select()
                      }}
                      onBeforeInput={(event) => {
                        if (event.data && /\D/.test(event.data)) {
                          event.preventDefault()
                        }
                      }}
                      onKeyDown={(event) => {
                        if (NEXT_KEYS.has(event.code) || NEXT_KEYS.has(event.key)) {
                          event.preventDefault()
                          focusNextAttributeInput(event.currentTarget)
                          return
                        }

                        if (event.ctrlKey || event.metaKey || event.altKey) {
                          return
                        }

                        if (ALLOWED_EDIT_KEYS.has(event.key)) {
                          return
                        }

                        if (!/^\d$/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      onPaste={(event) => {
                        event.preventDefault()
                        const pastedValue = event.clipboardData?.getData('text') ?? ''
                        onValueChange(attribute.key, sanitizeToValidNumber(pastedValue))
                      }}
                      onChange={(event) => {
                        onValueChange(attribute.key, sanitizeToValidNumber(event.target.value))
                      }}
                    />
                  </label>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AttributeEditor