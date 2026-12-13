import { trainingLabels } from './data';

// Weekday and date of a shift, e.g. "Mon 14/12/2026".
export const dayLabel = (s) => (s.date ? `${s.day} ${s.date}` : s.day);

export const shiftLabel = (s) => `${dayLabel(s)} ${s.time} · ${s.type}`;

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

// When a shift is over: its date (DD/MM/YYYY) and the end of its time ("17–19" ends
// at 19:00; a single time like "10:00" counts as the end).
export function shiftEnd(s) {
  const [d, m, y] = s.date.split('/').map(Number);
  const end = String(s.time).split('–').pop();
  const [h, min = 0] = end.split(':').map(Number);
  return new Date(y, m - 1, d, h, min);
}

// The persona said "I can't come" to this shift and it is still open.
export const cancelledByMe = (changes, shift, name) =>
  !shift.volunteer && changes.some((c) => c.shiftId === shift.id && c.kind === 'cancelled' && c.who === name);

// "Next 7 days" strip: one entry per day from today, with the persona's status that day.
// Yours = the persona has a shift; Open = an open shift they can take;
// Cancelled = an open shift the persona said they can't come to;
// Locked = open shifts that need training they lack; Full = every shift is taken;
// None = the schedule has no shifts for that day yet.
export function nextSevenDays(shifts, persona, changes = [], now = new Date()) {
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const pad = (n) => String(n).padStart(2, '0');
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const date = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    const ofDay = shifts.filter((s) => s.date === date);
    const mine = ofDay.find((s) => s.volunteer === persona.name);
    const openAll = ofDay.filter((s) => !s.volunteer && shiftEnd(s) > now);
    const mineCancelled = openAll.find((s) => cancelledByMe(changes, s, persona.name));
    const open = openAll.filter((s) => !cancelledByMe(changes, s, persona.name));
    const takeable = open.find((s) => !missingTraining(persona, s));
    let status = 'Full';
    let shift = null;
    if (ofDay.length === 0) status = 'None';
    else if (mine) { status = 'Yours'; shift = mine; }
    else if (takeable) { status = 'Open'; shift = takeable; }
    else if (mineCancelled) { status = 'Cancelled'; shift = mineCancelled; }
    else if (open.length) { status = 'Locked'; shift = open[0]; }
    return { key: date, day: names[d.getDay()], num: d.getDate(), date, status, shiftId: shift ? shift.id : null, shiftIds: ofDay.map((s) => s.id) };
  });
}

// A shift is done when its end time has passed.
export const isDone = (s, now = new Date()) => !!s.date && shiftEnd(s) <= now;

// R1: the volunteer's next shift is the first one that is not over yet.
export const nextMyShift = (shifts, name, now = new Date()) =>
  myShifts(shifts, name).find((s) => !s.date || shiftEnd(s) > now) || null;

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
