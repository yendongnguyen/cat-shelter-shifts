import { trainingLabels } from './data';

export const shiftLabel = (s) => `${s.day} ${s.time} · ${s.type}`;

// The shift that comes after this one in the week (for handover notes).
export function nextShift(shifts, shiftId) {
  const i = shifts.findIndex((s) => s.id === shiftId);
  return i >= 0 && i < shifts.length - 1 ? shifts[i + 1] : null;
}
export function previousShift(shifts, shiftId) {
  const i = shifts.findIndex((s) => s.id === shiftId);
  return i > 0 ? shifts[i - 1] : null;
}

export const myShifts = (shifts, name) => shifts.filter((s) => s.volunteer === name);

// R2: "As usual" while no change affects the volunteer's shift.
export function myStatus(changes, shift) {
  const affected = changes.some((c) => c.shiftId === shift.id && c.kind !== 'newTrip');
  return affected ? 'Changed' : 'As usual';
}

export function changeStatus(change, shift) {
  if (change.kind === 'swapped') return 'Swapped';
  return shift.volunteer ? 'Taken' : 'Open';
}

// R4: day, time, shift type, kind of change and the name of the volunteer.
export function changeText(change, shift) {
  if (change.kind === 'cancelled') {
    const base = `${change.who} can't come`;
    return shift.volunteer ? `${base} · taken by ${shift.volunteer}` : base;
  }
  if (change.kind === 'swapped') return `Swapped: ${change.who} → ${change.to}`;
  if (change.kind === 'newTrip') return `New vet trip: ${shift.volunteer} drives`;
  return '';
}

// R7: the training a persona lacks for a shift, or null.
export function missingTraining(persona, shift) {
  if (!shift.needs) return null;
  return persona.trained.includes(shift.needs) ? null : trainingLabels[shift.needs];
}

// Keep a time like 7–10 on one line, also with large text (R12).
export const nb = (t) => String(t).replace(/–/g, '\u2060–\u2060');
