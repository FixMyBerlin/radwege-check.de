import { parse } from 'csv-parse/sync'
import { type SceneKind, scenePath } from './scene-path'

const voteFields = [
  'vote0Unsafe',
  'vote1RatherUnsafe',
  'vote2Save',
  'vote3VerySave',
  'voteCount',
  'voteMeans',
  'voteScore',
  'voteCar0Unsafe',
  'voteCar1RatherUnsafe',
  'voteCar2Save',
  'voteCar3VerySave',
  'voteCarCount',
  'voteCarMeans',
  'voteCarScore',
]

/** Columns the pages use (same selection as the former Gatsby GraphQL queries). */
const sceneFields: Record<SceneKind, string[]> = {
  primary: [
    'sceneId',
    'sceneIdCar',
    'sceneIdPedestrian',
    'location',
    'bicycleLaneSurface',
    'bicycleLaneWidth',
    'bicycleLaneWidthNumber',
    'bicycleLaneWidthWithoutBufferAndDooringZoneNumber',
    'bicycleLaneWidthWithoutBufferNumber',
    'bufferHasPhysicalProtection',
    'bufferLeftMarking',
    'bufferLeftPhysicalProtection',
    'bufferLeftWidth',
    'bufferLeftWidthNumber',
    'bufferRightDooringZoneNumber',
    'bufferRightMarking',
    'bufferRightWidth',
    'bufferRightWidthNumber',
    'leftOfBicycleLane',
    'parking',
    'pavementHasShops',
    'pavementWidth',
    'pavementWidthNumber',
    'vehicleLaneMaxspeed',
    'vehicleLaneUsage',
    'vehicleTrafficVolume',
    ...voteFields,
    'votePedestrian0Unsafe',
    'votePedestrian1RatherUnsafe',
    'votePedestrian2Save',
    'votePedestrian3VerySave',
    'votePedestrianCount',
    'votePedestrianMeans',
    'votePedestrianScore',
  ],
  secondary: [
    'sceneId',
    'sceneIdCar',
    'bicycleStreetType',
    'carriagewayDirection',
    'carriagewayWidth',
    'carriagewayWidthNumber',
    'motorVehicleTrafficVolumen',
    'parkingCategory',
    ...voteFields,
  ],
}

/** Parse a scenes CSV export (Google Spreadsheet) into rows with an `id` and the scene `path`. */
export function parseScenesCsv(text: string, kind: SceneKind) {
  const rows = parse(text, {
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
  }) as Record<string, string>[]
  return rows.map((row) => ({
    id: row.sceneId,
    ...row,
    path: scenePath(kind, String(row.sceneId)),
  }))
}

/** Keep only the columns the client needs, plus `path`. */
export function pickSceneFields(row: Record<string, string>, kind: SceneKind) {
  return Object.fromEntries(
    [...sceneFields[kind], 'path'].filter((key) => key in row).map((key) => [key, row[key]]),
  )
}
