import { ScenePrimaryProps, SceneSecondaryProps } from '~/components/ScenesPage/types'

export const laneWidthCalculationText = (scene: ScenePrimaryProps | SceneSecondaryProps) => {
  if (!('bicycleLaneWidthWithoutBufferAndDooringZoneNumber' in scene)) return null

  const base = `${Number(scene.bicycleLaneWidthNumber).toLocaleString('de-DE')} m Gesamtbreite`

  const left = `abzüglich ${Number(scene.bufferLeftWidthNumber).toLocaleString(
    'de-DE',
  )} m Markierung Links`

  let right
  if (scene.bufferRightDooringZoneNumber === scene.bufferRightWidthNumber) {
    right = `abzüglich ${Number(scene.bufferRightWidthNumber).toLocaleString(
      'de-DE',
    )} m Markierung Rechts (entspricht Schutzraum Dooring Zone)`
  } else if (scene.bufferRightDooringZoneNumber) {
    right = [
      `(statt der Markierung Rechts von ${Number(scene.bufferRightWidthNumber).toLocaleString(
        'de-DE',
      )} m berücksichtigen wir die Dooring Zone)`,
      `abzüglich ${Number(scene.bufferRightDooringZoneNumber).toLocaleString(
        'de-DE',
      )} m Dooring Zone Rechts`,
    ]
  } else {
    right = `abzüglich ${Number(scene.bufferRightWidthNumber).toLocaleString('de-DE')} m Markierung Rechts`
  }

  const sum = `= ${Number(scene.bicycleLaneWidthWithoutBufferAndDooringZoneNumber).toLocaleString('de-DE')} m nutzbare Breite`

  return [base, left, right, sum].flat().join('\n')
}
