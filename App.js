import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Pressable, Modal, Platform, StyleSheet } from 'react-native';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold } from '@expo-google-fonts/poppins';
import { personas, initialShifts, initialChanges, initialNotes } from './src/data';
import { colors, T, Button, ScaleContext } from './src/ui';
import { CatFace, Paw, ListIcon, Avatar } from './src/icons';
import { nb, dayLabel } from './src/logic';
import ChangesScreen from './src/screens/ChangesScreen';
import ShiftDetailScreen from './src/screens/ShiftDetailScreen';
import MyShiftsScreen from './src/screens/MyShiftsScreen';

export default function App() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold });
  const [persona, setPersona] = useState(personas[4]); // start as Leo (P5)
  const [tab, setTab] = useState('changes');           // 'changes' | 'mine'
  const [openId, setOpenId] = useState(null);          // shift shown in Shift details
  const [shifts, setShifts] = useState(initialShifts);
  const [changes, setChanges] = useState(initialChanges);
  const [notes, setNotes] = useState(initialNotes);
  const [pickPersona, setPickPersona] = useState(false);
  const [confirmId, setConfirmId] = useState(null);    // shift waiting for "I can't come" confirmation
  // R14: large text is a setting of each volunteer (on for Pirkko, P3)
  const [large, setLarge] = useState(Object.fromEntries(personas.map((p) => [p.id, !!p.largeText])));
  const scale = large[persona.id] ? 1.3 : 1;

  // R6: "Take" assigns the open shift to the current volunteer.
  const take = (shiftId) => {
    setShifts((all) => all.map((s) => (s.id === shiftId ? { ...s, volunteer: persona.name } : s)));
  };

  // R5: a confirmed "I can't come" opens the shift and adds it to the changes.
  const cantCome = (shiftId) => {
    setShifts((all) => all.map((s) => (s.id === shiftId ? { ...s, volunteer: null } : s)));
    setChanges((all) => [...all, { id: `c${Date.now()}`, shiftId, kind: 'cancelled', who: persona.name }]);
    setConfirmId(null);
  };

  // R9: the note is saved with the writer's name and time, and shown on the next shift.
  const saveNote = (shiftId, text) => {
    const s = shifts.find((x) => x.id === shiftId);
    const now = new Date();
    const time = `${dayLabel(s)} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    setNotes((all) => ({ ...all, [shiftId]: { text, by: persona.name, time } }));
  };

  if (!fontsLoaded) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;

  const openShift = shifts.find((s) => s.id === openId);
  const confirmShift = shifts.find((s) => s.id === confirmId);
  const title = tab === 'changes' ? 'Changes' : 'My shifts';

  return (
    <ScaleContext.Provider value={scale}>
      <View style={s.app}>
        <StatusBar style="dark" />
        {/* Header: light, title in the middle, round back button and profile picture (persona switcher) */}
        <View style={s.header}>
          <View style={s.side}>
            {openShift ? (
              <Pressable onPress={() => setOpenId(null)} testID="back" style={s.round} accessibilityLabel="Back">
                <T size={20} bold>←</T>
              </Pressable>
            ) : (
              <View style={[s.round, { backgroundColor: colors.orangeSoft, borderColor: colors.orangeSoft }]}>
                <CatFace size={28} fur="#e8713a" inner="#fdede4" />
              </View>
            )}
          </View>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <T size={13} color={colors.muted}>Cat Shelter Shifts</T>
            <T size={22} bold style={{ textAlign: 'center' }}>{openShift ? 'Shift details' : title}</T>
          </View>
          {/* UI-11: persona switcher, only for testing the five personas */}
          <View style={[s.side, { alignItems: 'flex-end' }]}>
            <Pressable onPress={() => setPickPersona(true)} testID="persona-chip" accessibilityLabel={`Change persona, now ${persona.name} (${persona.id})`} style={{ alignItems: 'center' }}>
              <Avatar avatar={persona.avatar} size={44} />
              <T size={12} semi>{persona.name} ({persona.id}) ▾</T>
            </Pressable>
          </View>
        </View>

        <View style={s.sheetBody}>
          {openShift ? (
            <ShiftDetailScreen persona={persona} shift={openShift} shifts={shifts} changes={changes} notes={notes} onSaveNote={saveNote} onTake={take} />
          ) : tab === 'changes' ? (
            <ChangesScreen persona={persona} shifts={shifts} changes={changes} onTake={take} onOpen={setOpenId} />
          ) : (
            <MyShiftsScreen
              persona={persona} shifts={shifts} changes={changes} onOpen={setOpenId} onCantCome={setConfirmId}
              largeText={!!large[persona.id]} onLargeText={(v) => setLarge((all) => ({ ...all, [persona.id]: v }))}
            />
          )}
        </View>

        <View style={s.tabs}>
          {[['changes', 'Changes', ListIcon], ['mine', 'My shifts', Paw]].map(([key, label, Icon]) => {
            const on = tab === key && !openShift;
            return (
              <Pressable key={key} style={s.tab} onPress={() => { setTab(key); setOpenId(null); }} testID={`tab-${key}`} accessibilityRole="tab" accessibilityState={{ selected: on }}>
                <Icon size={24} color={on ? colors.orange : '#a6a6a6'} />
                <T size={14} semi={on} color={on ? colors.orangeInk : colors.muted}>{label}</T>
                <View style={[s.dot, on && { backgroundColor: colors.orange }]} />
              </Pressable>
            );
          })}
        </View>

        {/* UI-11: choose a persona */}
        <Modal visible={pickPersona} transparent animationType="fade" onRequestClose={() => setPickPersona(false)}>
          <Pressable style={s.overlay} onPress={() => setPickPersona(false)}>
            <View style={s.sheet}>
              <T size={21} bold style={{ marginBottom: 8 }}>Show the app as…</T>
              {personas.map((p) => (
                <Pressable key={p.id} style={[s.personaRow, p.id === persona.id && { backgroundColor: colors.orangeSoft }]} onPress={() => { setPersona(p); setPickPersona(false); setOpenId(null); }} testID={`persona-${p.id}`}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Avatar avatar={p.avatar} size={44} />
                    <T size={17} style={{ flex: 1 }}><T size={17} bold>{p.name}</T> · {p.id} {p.role}</T>
                  </View>
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Modal>

        {/* UI-9 → R5: confirmation before giving up a shift */}
        <Modal visible={!!confirmShift} transparent animationType="slide" onRequestClose={() => setConfirmId(null)}>
          <View style={s.overlay}>
            {confirmShift && (
              <View style={s.sheet} testID="confirm-sheet">
                <T size={22} bold>Give up {dayLabel(confirmShift)} {nb(confirmShift.time)}?</T>
                <T size={17} style={{ marginVertical: 12 }}>
                  The shift will show as open to everyone, so another volunteer can take it.
                </T>
                <View style={{ gap: 10 }}>
                  <Button title="Yes, I can't come" kind="warnSolid" onPress={() => cantCome(confirmShift.id)} testID="confirm-yes" />
                  <Button title="Keep my shift" kind="outline" onPress={() => setConfirmId(null)} testID="confirm-no" />
                </View>
              </View>
            )}
          </View>
        </Modal>
      </View>
    </ScaleContext.Provider>
  );
}

const s = StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.bg, paddingTop: Platform.OS === 'web' ? 14 : 56, paddingHorizontal: 16, paddingBottom: 10 },
  side: { width: 112 },
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  sheetBody: { flex: 1, backgroundColor: colors.bg },
  tabs: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, paddingBottom: Platform.OS === 'ios' ? 26 : 8 },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 2, backgroundColor: 'transparent' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 36 },
  personaRow: { paddingVertical: 12, paddingHorizontal: 12, borderRadius: 16, marginBottom: 4 },
});
