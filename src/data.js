// Hard-coded data for one week. There is no backend.
// All names, the clinic and the address are made up.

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

// One week of shifts in time order. volunteer: null means the shift is open.
export const initialShifts = [
  { id: 's1', day: 'Mon', time: '7–10', type: 'Morning feeding', volunteer: 'Ville', cats: ['miro', 'nopo'] },
  { id: 's2', day: 'Mon', time: '17–19', type: 'Evening feeding', volunteer: 'Elias', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's3', day: 'Tue', time: '7–10', type: 'Morning feeding', volunteer: 'Pirkko', cats: ['miro', 'nopo'] },
  { id: 's4', day: 'Tue', time: '17–19', type: 'Evening feeding', volunteer: 'Mikko', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's5', day: 'Wed', time: '7–10', type: 'Morning feeding', volunteer: 'Elias', cats: ['miro', 'nopo'] },
  { id: 's6', day: 'Wed', time: '17–19', type: 'Evening feeding', volunteer: 'Ville', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's7', day: 'Thu', time: '7–10', type: 'Morning feeding', volunteer: 'Mikko', cats: ['miro', 'nopo'] },
  { id: 's8', day: 'Thu', time: '17–19', type: 'Evening feeding', volunteer: null, needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's9', day: 'Fri', time: '7–10', type: 'Morning feeding', volunteer: 'Elias', cats: ['miro', 'nopo'] },
  {
    id: 's10', day: 'Fri', time: '10:00', type: 'Vet trip', volunteer: 'Jari', cats: ['miro'],
    trip: { cat: 'miro', carrier: 'Large blue carrier, shelf 2', clinic: 'Tassu Vet Clinic', address: 'Koivukatu 5, Juva', appointment: '10:30' },
  },
  { id: 's11', day: 'Fri', time: '17–19', type: 'Evening feeding', volunteer: 'Mikko', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's12', day: 'Sat', time: '7–10', type: 'Morning feeding', volunteer: 'Leo', cats: ['miro', 'nopo'] },
  { id: 's13', day: 'Sat', time: '12–15', type: 'Adoption visits', volunteer: null, cats: [] },
  { id: 's14', day: 'Sat', time: '17–19', type: 'Evening feeding', volunteer: 'Elias', needs: 'medication', cats: ['patka', 'miro'] },
  { id: 's15', day: 'Sun', time: '7–10', type: 'Morning feeding', volunteer: 'Aino', cats: ['miro', 'nopo'] },
  { id: 's16', day: 'Sun', time: '17–19', type: 'Evening feeding', volunteer: 'Ville', needs: 'medication', cats: ['patka', 'miro'] },
];

// Changes to the regular schedule this week.
// kind: cancelled | swapped | newTrip. takenBy is set when an open shift is taken.
export const initialChanges = [
  { id: 'c1', shiftId: 's8', kind: 'cancelled', who: 'Aino' },
  { id: 'c2', shiftId: 's13', kind: 'cancelled', who: 'Mikko' },
  { id: 'c3', shiftId: 's5', kind: 'swapped', who: 'Ville', to: 'Elias' },
  { id: 'c4', shiftId: 's10', kind: 'newTrip', who: 'Jari' },
];

// Handover notes, written on a shift and shown on the next shift.
export const initialNotes = {
  s7: { text: 'Miro ate little this morning. Cat litter is running low.', by: 'Mikko', time: 'Thu 9:50' },
};
