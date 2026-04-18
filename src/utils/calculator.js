const MAX_RATING = 99
const DEFAULT_INTERNATIONAL_REPUTATION = 1
const DEFAULT_POTENTIAL = 99

const FORMULA_WEIGHTS = {
  GK: {
    reactions: 0.11,
    gk_diving: 0.21,
    gk_handling: 0.21,
    gk_kicking: 0.05,
    gk_positioning: 0.21,
    gk_reflexes: 0.21,
  },
  SW: {
    jumping: 0.04,
    strength: 0.1,
    reactions: 0.05,
    aggression: 0.08,
    interceptions: 0.08,
    ball_control: 0.05,
    heading_accuracy: 0.1,
    short_passing: 0.05,
    defensive_awareness: 0.15,
    standing_tackle: 0.15,
    sliding_tackle: 0.15,
  },
  WING_BACK: {
    acceleration: 0.04,
    sprint_speed: 0.06,
    stamina: 0.1,
    reactions: 0.08,
    interceptions: 0.12,
    ball_control: 0.08,
    crossing: 0.12,
    dribbling: 0.04,
    short_passing: 0.1,
    defensive_awareness: 0.07,
    standing_tackle: 0.08,
    sliding_tackle: 0.11,
  },
  FULL_BACK: {
    acceleration: 0.05,
    sprint_speed: 0.07,
    stamina: 0.08,
    reactions: 0.08,
    interceptions: 0.12,
    ball_control: 0.07,
    crossing: 0.09,
    heading_accuracy: 0.04,
    short_passing: 0.07,
    defensive_awareness: 0.08,
    standing_tackle: 0.11,
    sliding_tackle: 0.14,
  },
  CENTER_BACK: {
    sprint_speed: 0.02,
    jumping: 0.03,
    strength: 0.1,
    reactions: 0.05,
    aggression: 0.07,
    interceptions: 0.13,
    ball_control: 0.04,
    heading_accuracy: 0.1,
    short_passing: 0.05,
    defensive_awareness: 0.14,
    standing_tackle: 0.17,
    sliding_tackle: 0.1,
  },
  DEFENSIVE_MID: {
    stamina: 0.06,
    strength: 0.04,
    reactions: 0.07,
    aggression: 0.05,
    interceptions: 0.14,
    vision: 0.04,
    ball_control: 0.1,
    long_passing: 0.1,
    short_passing: 0.14,
    defensive_awareness: 0.09,
    standing_tackle: 0.12,
    sliding_tackle: 0.05,
  },
  WIDE_MID: {
    acceleration: 0.07,
    sprint_speed: 0.06,
    stamina: 0.05,
    reactions: 0.07,
    positioning: 0.08,
    vision: 0.07,
    ball_control: 0.13,
    crossing: 0.1,
    dribbling: 0.15,
    finishing: 0.06,
    long_passing: 0.05,
    short_passing: 0.11,
  },
  CENTER_MID: {
    stamina: 0.06,
    reactions: 0.08,
    interceptions: 0.05,
    positioning: 0.06,
    vision: 0.13,
    ball_control: 0.14,
    dribbling: 0.07,
    finishing: 0.02,
    long_passing: 0.13,
    short_passing: 0.17,
    long_shots: 0.04,
    standing_tackle: 0.05,
  },
  ATTACKING_MID: {
    acceleration: 0.04,
    sprint_speed: 0.03,
    agility: 0.03,
    reactions: 0.07,
    positioning: 0.09,
    vision: 0.14,
    ball_control: 0.15,
    dribbling: 0.13,
    finishing: 0.07,
    long_passing: 0.04,
    short_passing: 0.16,
    long_shots: 0.05,
  },
  FORWARD: {
    acceleration: 0.05,
    sprint_speed: 0.05,
    reactions: 0.09,
    positioning: 0.13,
    vision: 0.08,
    ball_control: 0.15,
    dribbling: 0.14,
    finishing: 0.11,
    heading_accuracy: 0.02,
    short_passing: 0.09,
    shot_power: 0.05,
    long_shots: 0.04,
  },
  WINGER: {
    acceleration: 0.07,
    sprint_speed: 0.06,
    agility: 0.03,
    reactions: 0.07,
    positioning: 0.09,
    vision: 0.06,
    ball_control: 0.14,
    crossing: 0.09,
    dribbling: 0.16,
    finishing: 0.1,
    short_passing: 0.09,
    long_shots: 0.04,
  },
  STRIKER: {
    acceleration: 0.04,
    sprint_speed: 0.05,
    strength: 0.05,
    reactions: 0.08,
    positioning: 0.13,
    ball_control: 0.1,
    dribbling: 0.07,
    finishing: 0.18,
    heading_accuracy: 0.1,
    short_passing: 0.05,
    shot_power: 0.1,
    long_shots: 0.03,
    volleys: 0.02,
  },
}

export const POSITION_DEFINITIONS = [
  { position: 'GK', formulaKey: 'GK', sofifaIndex: 0 },
  { position: 'RWB', formulaKey: 'WING_BACK', sofifaIndex: 2 },
  { position: 'RB', formulaKey: 'FULL_BACK', sofifaIndex: 3 },
  { position: 'RCB', formulaKey: 'CENTER_BACK', sofifaIndex: 4 },
  { position: 'CB', formulaKey: 'CENTER_BACK', sofifaIndex: 5 },
  { position: 'LCB', formulaKey: 'CENTER_BACK', sofifaIndex: 6 },
  { position: 'LB', formulaKey: 'FULL_BACK', sofifaIndex: 7 },
  { position: 'LWB', formulaKey: 'WING_BACK', sofifaIndex: 8 },
  { position: 'RDM', formulaKey: 'DEFENSIVE_MID', sofifaIndex: 9 },
  { position: 'CDM', formulaKey: 'DEFENSIVE_MID', sofifaIndex: 10 },
  { position: 'LDM', formulaKey: 'DEFENSIVE_MID', sofifaIndex: 11 },
  { position: 'RM', formulaKey: 'WIDE_MID', sofifaIndex: 12 },
  { position: 'RCM', formulaKey: 'CENTER_MID', sofifaIndex: 13 },
  { position: 'CM', formulaKey: 'CENTER_MID', sofifaIndex: 14 },
  { position: 'LCM', formulaKey: 'CENTER_MID', sofifaIndex: 15 },
  { position: 'LM', formulaKey: 'WIDE_MID', sofifaIndex: 16 },
  { position: 'RAM', formulaKey: 'ATTACKING_MID', sofifaIndex: 17 },
  { position: 'CAM', formulaKey: 'ATTACKING_MID', sofifaIndex: 18 },
  { position: 'LAM', formulaKey: 'ATTACKING_MID', sofifaIndex: 19 },
  { position: 'RF', formulaKey: 'FORWARD', sofifaIndex: 20 },
  { position: 'CF', formulaKey: 'FORWARD', sofifaIndex: 21 },
  { position: 'LF', formulaKey: 'FORWARD', sofifaIndex: 22 },
  { position: 'RW', formulaKey: 'WINGER', sofifaIndex: 23 },
  { position: 'RS', formulaKey: 'STRIKER', sofifaIndex: 24 },
  { position: 'ST', formulaKey: 'STRIKER', sofifaIndex: 25 },
  { position: 'LS', formulaKey: 'STRIKER', sofifaIndex: 26 },
  { position: 'LW', formulaKey: 'WINGER', sofifaIndex: 27 },
]

const POSITION_TRANSLATIONS = {
  LS: { code: 'SD', name: 'Segundo Delantero' },
  ST: { code: 'DC', name: 'Delantero Centro' },
  RS: { code: 'SD', name: 'Segundo Delantero' },
  LW: { code: 'EI', name: 'Extremo Izquierdo' },
  LF: { code: 'SD', name: 'Segundo Delantero' },
  CF: { code: 'DC', name: 'Delantero Centro' },
  RF: { code: 'SD', name: 'Segundo Delantero' },
  RW: { code: 'ED', name: 'Extremo Derecho' },
  LAM: { code: 'MCO', name: 'Mediocentro Ofensivo' },
  CAM: { code: 'MCO', name: 'Mediocentro Ofensivo' },
  RAM: { code: 'MCO', name: 'Mediocentro Ofensivo' },
  LM: { code: 'MI', name: 'Mediocampista Izquierdo' },
  LCM: { code: 'MC', name: 'Mediocampista Central' },
  CM: { code: 'MC', name: 'Mediocampista Central' },
  RCM: { code: 'MC', name: 'Mediocampista Central' },
  RM: { code: 'MD', name: 'Mediocampista Derecho' },
  LWB: { code: 'CAI', name: 'Carrilero Izquierdo' },
  LDM: { code: 'MCD', name: 'Mediocampista Defensivo' },
  CDM: { code: 'MCD', name: 'Mediocampista Defensivo' },
  RDM: { code: 'MCD', name: 'Mediocampista Defensivo' },
  RWB: { code: 'CAD', name: 'Carrilero Derecho' },
  LB: { code: 'LI', name: 'Lateral Izquierdo' },
  LCB: { code: 'DFC', name: 'Defensa Central' },
  CB: { code: 'DFC', name: 'Defensa Central' },
  RCB: { code: 'DFC', name: 'Defensa Central' },
  RB: { code: 'LD', name: 'Lateral Derecho' },
  GK: { code: 'POR', name: 'Portero' },
}

export const POSITION_WEIGHTS = POSITION_DEFINITIONS.reduce((accumulator, definition) => {
  accumulator[definition.position] = FORMULA_WEIGHTS[definition.formulaKey]
  return accumulator
}, {})

const POSITION_INDEXES_WITHOUT_REPUTATION_BONUS = new Set([20, 21, 22, 23, 27])

function clampAttributeValue(value) {
  const parsedValue = Number.parseFloat(value)

  if (!Number.isFinite(parsedValue)) {
    return 0
  }

  return Math.max(0, Math.min(99, parsedValue))
}

function sanitizeInternationalReputation(value) {
  const parsedValue = Number.parseInt(value, 10)

  if (!Number.isFinite(parsedValue)) {
    return DEFAULT_INTERNATIONAL_REPUTATION
  }

  return Math.max(1, Math.min(5, parsedValue))
}

function sanitizePotential(value) {
  const parsedValue = Number.parseInt(value, 10)

  if (!Number.isFinite(parsedValue)) {
    return DEFAULT_POTENTIAL
  }

  return Math.max(1, Math.min(MAX_RATING, parsedValue))
}

function calculateBaseRating(weights, attributes) {
  let weightedScore = 0

  Object.entries(weights).forEach(([attributeKey, weight]) => {
    const attributeValue = clampAttributeValue(attributes[attributeKey])
    weightedScore += attributeValue * weight
  })

  return Math.round(weightedScore)
}

function calculateInternationalReputationBonus(
  sofifaIndex,
  baseRating,
  internationalReputation,
  potential,
) {
  if (POSITION_INDEXES_WITHOUT_REPUTATION_BONUS.has(sofifaIndex)) {
    return 0
  }

  const rawBonus = internationalReputation > 2 ? 3 : 2
  const maxAllowedBonus = Math.max(0, potential - baseRating)

  return Math.min(rawBonus, maxAllowedBonus)
}

function translatePosition(sourcePosition) {
  return (
    POSITION_TRANSLATIONS[sourcePosition] ?? {
      code: sourcePosition,
      name: sourcePosition,
    }
  )
}

export function calculatePositionRatings(attributes = {}, options = {}) {
  const internationalReputation = sanitizeInternationalReputation(
    options.internationalReputation,
  )
  const potential = sanitizePotential(options.potential)

  return POSITION_DEFINITIONS.map((definition) => {
    const weights = FORMULA_WEIGHTS[definition.formulaKey]
    const translated = translatePosition(definition.position)
    const baseRating = calculateBaseRating(weights, attributes)
    const reputationBonus = calculateInternationalReputationBonus(
      definition.sofifaIndex,
      baseRating,
      internationalReputation,
      potential,
    )
    const rating = Math.max(0, Math.min(MAX_RATING, baseRating + reputationBonus))

    return {
      position: translated.code,
      positionName: translated.name,
      sourcePosition: definition.position,
      rating,
      sofifaIndex: definition.sofifaIndex,
    }
  })
    .sort((first, second) => second.rating - first.rating || first.sofifaIndex - second.sofifaIndex)
    .map((entry) => ({
      position: entry.position,
      positionName: entry.positionName,
      sourcePosition: entry.sourcePosition,
      rating: entry.rating,
    }))
}
