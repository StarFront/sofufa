export const ATTRIBUTE_SECTIONS = [
  {
    title: 'Ritmo',
    attributes: [
      { key: 'sprint_speed', label: 'Sprint -> Sprint Speed' },
      { key: 'acceleration', label: 'Aceleracion -> Acceleration' },
    ],
  },
  {
    title: 'Tiros',
    attributes: [
      { key: 'finishing', label: 'Definicion -> Finishing' },
      { key: 'positioning', label: 'Pos. ataque -> Positioning' },
      { key: 'shot_power', label: 'Fuerza tiro -> Shot Power' },
      { key: 'long_shots', label: 'Tiros largos -> Long Shots' },
      { key: 'penalties', label: 'Penales -> Penalties' },
      { key: 'volleys', label: 'Voleas -> Volleys' },
    ],
  },
  {
    title: 'Pases',
    attributes: [
      { key: 'vision', label: 'Vision -> Vision' },
      { key: 'crossing', label: 'Centros -> Crossing' },
      { key: 'fk_accuracy', label: 'Presicion TL -> FK Accuracy' },
      { key: 'long_passing', label: 'Pase Largo -> Long Passing' },
      { key: 'short_passing', label: 'Pase corto -> Short Passing' },
      { key: 'curve', label: 'Curva -> Curve' },
    ],
  },
  {
    title: 'Regate',
    attributes: [
      { key: 'agility', label: 'Agilidad -> Agility' },
      { key: 'balance', label: 'Balance -> Balance' },
      { key: 'reactions', label: 'Reacciones -> Reactions' },
      { key: 'composure', label: 'Compostura -> Composure' },
      { key: 'ball_control', label: 'Ctrl. balon -> Ball Control' },
      { key: 'dribbling', label: 'Regates -> Dribbling' },
    ],
  },
  {
    title: 'Defensa',
    attributes: [
      { key: 'interceptions', label: 'Intercep. -> Interceptions' },
      { key: 'heading_accuracy', label: 'Cabeceo -> Heading Accuracy' },
      { key: 'defensive_awareness', label: 'Percep. def. -> Defensive Awareness' },
      { key: 'standing_tackle', label: 'Entradas -> Standing Tackle' },
      { key: 'sliding_tackle', label: 'Barridas -> Sliding Tackle' },
    ],
  },
  {
    title: 'Fisico',
    attributes: [
      { key: 'jumping', label: 'Salto -> Jumping' },
      { key: 'stamina', label: 'Energia -> Stamina' },
      { key: 'strength', label: 'Fuerza -> Strength' },
      { key: 'aggression', label: 'Agresividad -> Aggression' },
    ],
  },
  {
    title: 'Porteria',
    attributes: [
      { key: 'gk_diving', label: 'Estiradas -> GK Diving' },
      { key: 'gk_handling', label: 'Paradas -> GK Handling' },
      { key: 'gk_kicking', label: 'Saque -> GK Kicking' },
      { key: 'gk_positioning', label: 'Colocacion -> GK Positioning' },
      { key: 'gk_reflexes', label: 'Reflejos -> GK Reflexes' },
    ],
  },
]

export const ATTRIBUTE_DEFINITIONS = ATTRIBUTE_SECTIONS.flatMap((section) =>
  section.attributes.map((attribute) => ({
    ...attribute,
    group: section.title,
  })),
)

const ATTRIBUTE_KEYS = ATTRIBUTE_DEFINITIONS.map((definition) => definition.key)

function clampAttributeValue(value) {
  const parsedValue = Number.parseInt(value, 10)

  if (!Number.isFinite(parsedValue)) {
    return 0
  }

  return Math.max(0, Math.min(99, parsedValue))
}

export function buildAttributeState(initialValues = {}) {
  return Object.fromEntries(
    ATTRIBUTE_KEYS.map((key) => [key, clampAttributeValue(initialValues[key])]),
  )
}
