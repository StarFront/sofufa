import { useMemo, useState } from 'react'
import ResultsPage from './pages/ResultsPage'
import { calculatePositionRatings } from './utils/calculator.js'
import {
  ATTRIBUTE_DEFINITIONS,
  buildAttributeState,
} from './utils/parser.js'

function App() {
  const [internationalReputation, setInternationalReputation] = useState(1)
  const [attributes, setAttributes] = useState(() => buildAttributeState({}))

  const ratings = useMemo(
    () =>
      calculatePositionRatings(attributes, {
        internationalReputation,
      }),
    [attributes, internationalReputation],
  )

  const handleAttributeChange = (key, nextValue) => {
    setAttributes((current) => ({
      ...current,
      [key]: nextValue,
    }))
  }

  const handleReset = () => {
    setAttributes(buildAttributeState({}))
    setInternationalReputation(1)
  }

  return (
    <ResultsPage
      attributes={attributes}
      attributeDefinitions={ATTRIBUTE_DEFINITIONS}
      onAttributeChange={handleAttributeChange}
      internationalReputation={internationalReputation}
      onInternationalReputationChange={setInternationalReputation}
      onReset={handleReset}
      ratings={ratings}
    />
  )
}

export default App
