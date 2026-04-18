import { calculatePositionRatings } from '../src/utils/calculator.js'

const attachedStats = {
  crossing: 67,
  finishing: 66,
  heading_accuracy: 55,
  short_passing: 68,
  volleys: 59,
  dribbling: 76,
  curve: 69,
  fk_accuracy: 56,
  long_passing: 59,
  ball_control: 73,
  acceleration: 86,
  sprint_speed: 85,
  agility: 84,
  reactions: 63,
  balance: 79,
  shot_power: 70,
  jumping: 69,
  stamina: 72,
  strength: 54,
  long_shots: 66,
  aggression: 55,
  interceptions: 53,
  positioning: 69, // Extraido de "Attack position"
  vision: 68,
  penalties: 56,
  composure: 65,
  defensive_awareness: 49,
  standing_tackle: 54,
  sliding_tackle: 51,
  gk_diving: 14,
  gk_handling: 9,
  gk_kicking: 13,
  gk_positioning: 7,
  gk_reflexes: 8,
}

const ratings = calculatePositionRatings(attachedStats, {
  internationalReputation: 1,
})

const best = ratings[0] ?? { position: '--', rating: 0 }
const average =
  ratings.length > 0
    ? Math.round(ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length)
    : 0

console.log('Posicion ideal:', best.position)
console.log('Rol ideal:', best.positionName ?? '--')
console.log('Rating ideal:', best.rating)
console.log('Media de posiciones:', average)
console.log('Tabla completa:')
for (const row of ratings) {
  console.log(
    `- ${row.position} (${row.positionName}) [${row.sourcePosition}]: ${row.rating}`,
  )
}
