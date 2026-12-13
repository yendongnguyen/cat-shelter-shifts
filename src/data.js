// Hard-coded data for a weekly schedule. There is no backend.
// All names are made up. The vet clinic (Eläinlääkäri Punaturkki, Kuopio) is a real place.

// Each persona has its own round profile picture: one photo and four drawn cats.
export const personas = [
  { id: 'P1', name: 'Sanna', role: 'Coordinator', trained: ['medication'], avatar: { fur: '#4a4a52', inner: '#ffc9d6', eyes: '#f2c14e', bg: '#fdede4' } },
  { id: 'P2', name: 'Aino', role: 'Student volunteer', trained: ['medication'], avatar: { photo: true } },
  { id: 'P3', name: 'Pirkko', role: 'Retired volunteer', trained: [], largeText: true, avatar: { fur: '#f6efe4', inner: '#ffc9d6', bg: '#e7f1fb' } },
  { id: 'P4', name: 'Jari', role: 'Volunteer driver', trained: [], avatar: { fur: '#7e8fa6', inner: '#d6dee8', bg: '#fbe9ec' } },
  { id: 'P5', name: 'Leo', role: 'New volunteer', trained: [], avatar: { fur: '#a9744f', inner: '#e8c4a8', stripes: true, bg: '#e6f5ec' } },
];

export const trainingLabels = {
  medication: 'medication training',
};

export const cats = {
  miro: { name: 'Miro', note: 'Bites when picked up. Use the towel.', fur: '#9aa0a6', inner: '#d9dcdf', stripes: true },
  patka: { name: 'Pätkä', note: 'Medicine at 18:00 · trained volunteer only', fur: '#f4a259', inner: '#ffd9b8', stripes: true },
  nopo: { name: 'Nöpö', note: 'Shy. Feed in the back room.', fur: '#3a3330', inner: '#8c7c74', eyes: '#f2c14e' },
};

// The shifts repeat every week. Dates are worked out from today: the data holds
// the current week (Monday to Sunday) and the week after it, so the "Next 7 days"
// strip always has shifts. My shifts shows next week only on Sunday.
// Dates are shown as DD/MM/YYYY.
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const today = new Date();
const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
function dateOf(day, week = 0) {
  const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + WEEKDAYS.indexOf(day) + 7 * week);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

// One week of shifts in time order. volunteer: null means the shift is open.
const weekShifts = [
  { id: 's1', day: 'Mon', week: 0, date: dateOf('Mon'), time: '7–10', type: 'Morning feeding', volunteer: 'Ville', cats: ['miro', 'nopo'] },
  { id: 's2', day: 'Mon', week: 0, date: dateOf('Mon'), time: '17–19', type: 'Evening feeding', volunteer: 'Elias', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's3', day: 'Tue', week: 0, date: dateOf('Tue'), time: '7–10', type: 'Morning feeding', volunteer: 'Pirkko', cats: ['miro', 'nopo'] },
  { id: 's4', day: 'Tue', week: 0, date: dateOf('Tue'), time: '17–19', type: 'Evening feeding', volunteer: 'Mikko', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's5', day: 'Wed', week: 0, date: dateOf('Wed'), time: '7–10', type: 'Morning feeding', volunteer: 'Elias', cats: ['miro', 'nopo'] },
  { id: 's6', day: 'Wed', week: 0, date: dateOf('Wed'), time: '17–19', type: 'Evening feeding', volunteer: 'Ville', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's7', day: 'Thu', week: 0, date: dateOf('Thu'), time: '7–10', type: 'Morning feeding', volunteer: 'Mikko', cats: ['miro', 'nopo'] },
  { id: 's8', day: 'Thu', week: 0, date: dateOf('Thu'), time: '17–19', type: 'Evening feeding', volunteer: null, needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's9', day: 'Fri', week: 0, date: dateOf('Fri'), time: '7–10', type: 'Morning feeding', volunteer: 'Elias', cats: ['miro', 'nopo'] },
  {
    id: 's10', day: 'Fri', week: 0, date: dateOf('Fri'), time: '10:00', type: 'Vet trip', volunteer: 'Jari', cats: ['miro'],
    trip: { cat: 'miro', carrier: 'Large blue carrier, shelf 2', clinic: 'Eläinlääkäri Punaturkki', address: 'Satamakatu 20, 70100 Kuopio', coordinate: '62.89096,27.69332', appointment: '10:30' },
  },
  { id: 's11', day: 'Fri', week: 0, date: dateOf('Fri'), time: '17–19', type: 'Evening feeding', volunteer: 'Mikko', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's12', day: 'Sat', week: 0, date: dateOf('Sat'), time: '7–10', type: 'Morning feeding', volunteer: 'Leo', cats: ['miro', 'nopo'] },
  { id: 's13', day: 'Sat', week: 0, date: dateOf('Sat'), time: '12–15', type: 'Adoption visits', volunteer: null, cats: [] },
  { id: 's14', day: 'Sat', week: 0, date: dateOf('Sat'), time: '17–19', type: 'Evening feeding', volunteer: 'Elias', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's15', day: 'Sun', week: 0, date: dateOf('Sun'), time: '7–10', type: 'Morning feeding', volunteer: 'Aino', cats: ['miro', 'nopo'] },
  { id: 's16', day: 'Sun', week: 0, date: dateOf('Sun'), time: '17–19', type: 'Evening feeding', volunteer: 'Ville', needs: 'medication', cats: ['patka', 'miro'] },
];

// week 0 is this week. The same shifts are added for next week (week 1),
// with their own ids (s1-next, s2-next, ...).
export const initialShifts = [
  ...weekShifts,
  ...weekShifts.map((s) => ({ ...s, id: `${s.id}-next`, week: 1, date: dateOf(s.day, 1) })),
];

// The coming time of a shift: this week's one if it is not over yet, else next week's.
// So the changes and the handover note always sit on the same days as the
// "Next 7 days" strip and "Your next shift", never on days that have passed.
function isOver(s) {
  const [d, m, y] = s.date.split('/').map(Number);
  const [h, min = 0] = String(s.time).split('–').pop().split(':').map(Number);
  return new Date(y, m - 1, d, h, min) <= today;
}
function coming(id) {
  const s = weekShifts.find((x) => x.id === id);
  return isOver(s) ? { id: `${id}-next`, week: 1 } : { id, week: 0 };
}

// Changes to the regular schedule in the coming days.
// kind: cancelled | swapped | newTrip. takenBy is set when an open shift is taken.
export const initialChanges = [
  { id: 'c1', shiftId: coming('s8').id, kind: 'cancelled', who: 'Aino' },
  { id: 'c2', shiftId: coming('s13').id, kind: 'cancelled', who: 'Mikko' },
  { id: 'c3', shiftId: coming('s5').id, kind: 'swapped', who: 'Ville', to: 'Elias' },
  { id: 'c4', shiftId: coming('s10').id, kind: 'newTrip', who: 'Jari' },
];

// Handover notes, written on a shift and shown on the next shift.
// Mikko's note is written on the Thursday morning shift (s7) just before the
// coming Thursday evening shift (s8), so it is shown there.
const noteWeek = coming('s8').week;
export const initialNotes = {
  [noteWeek ? 's7-next' : 's7']: { text: 'Miro ate little this morning. Cat litter is running low.', by: 'Mikko', time: `Thu ${dateOf('Thu', noteWeek)} 9:50` },
};
