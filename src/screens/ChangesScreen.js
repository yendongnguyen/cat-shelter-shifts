import { useState } from 'react';
import { ScrollView, View, Pressable, StyleSheet } from 'react-native';
import { T, colors, styles, StatusWord, Button, SectionTitle, Card, Row } from '../ui';
import { CatFace, ShiftIcon, Paw } from '../icons';
import { nextMyShift, nextSevenDays, isDone, cancelledByMe, myStatus, changeStatus, changeText, missingTraining, nb, dayLabel } from '../logic';

export default function ChangesScreen({ persona, shifts, changes, onTake, onOpen }) {
  const next = nextMyShift(shifts, persona.name);
  const days = nextSevenDays(shifts, persona, changes);
  const [pickedDay, setPickedDay] = useState(null); // day opened in the 7-day strip
  const picked = days.find((d) => d.key === pickedDay);
  const byId = Object.fromEntries(shifts.map((s) => [s.id, s]));
  const order = shifts.map((s) => s.id);
  const list = [...changes].sort((a, b) => order.indexOf(a.shiftId) - order.indexOf(b.shiftId));
  const openCount = list.filter((c) => changeStatus(c, byId[c.shiftId]) === 'Open').length;
  const asUsual = next && myStatus(changes, next) === 'As usual';

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
      {/* UI-1 → R1, R2, R12, R14: my next shift and its status at the top of the first screen (F2, K8).
          It is the one strong orange block of the app, so the eye lands on it first. */}
      {next ? (
        <Pressable onPress={() => onOpen(next.id)} testID="my-next-shift" style={({ pressed }) => [hero.card, pressed && { opacity: 0.92 }]}>
          <View style={hero.bubble1} /><View style={hero.bubble2} />
          <View style={hero.cat}><CatFace size={96} fur="#fdede4" inner="#f6b38f" eyes="#7a2f10" /></View>
          <T size={15} semi color="#ffe9dc">Your next shift</T>
          <T size={30} bold color="#fff" style={{ marginTop: 4, marginRight: 90 }}>{dayLabel(next)} {nb(next.time)}</T>
          <T size={17} color="#fff" style={{ marginRight: 90 }}>{next.type}</T>
          <View style={[styles.word, { backgroundColor: '#fff' }]} testID="my-next-status">
            <T size={14} semi color={myStatus(changes, next) === 'As usual' ? colors.mintInk : colors.orangeInk}>
              {myStatus(changes, next) === 'As usual' ? '✓ As usual' : '! Changed'}
            </T>
          </View>
          {asUsual && <T size={15} color="#ffe9dc" style={{ marginTop: 12 }}>Nothing has changed in your shifts.</T>}
        </Pressable>
      ) : (
        <View testID="my-next-shift" style={hero.card}>
          <View style={hero.bubble1} /><View style={hero.bubble2} />
          <View style={hero.cat}><CatFace size={96} fur="#fdede4" inner="#f6b38f" eyes="#7a2f10" /></View>
          <T size={15} semi color="#ffe9dc">{persona.role}</T>
          <T size={24} bold color="#fff" style={{ marginTop: 4, marginRight: 90 }}>
            {persona.role === 'Coordinator' ? 'All coming changes' : 'No upcoming shifts'}
          </T>
          <T size={16} color="#fff" style={{ marginRight: 90 }}>
            {persona.role === 'Coordinator' ? 'are listed below.' : 'Take an open shift below.'}
          </T>
        </View>
      )}

      {/* Next 7 days: one tile per day from today, with a status word for each day (R13: never colour alone) */}
      <SectionTitle>Next 7 days</SectionTitle>
      <Card style={week.strip} testID="next-7-days">
        {days.map((d) => {
          const look = dayLook[d.status];
          return (
            <Pressable
              key={d.key}
              disabled={d.status === 'None'}
              onPress={() => setPickedDay(pickedDay === d.key ? null : d.key)}
              accessibilityState={{ selected: pickedDay === d.key }}
              testID={`day-${d.key}`}
              accessibilityLabel={`${d.day} ${d.date}: ${look.label}`}
              style={({ pressed }) => [week.day, { backgroundColor: look.bg }, pickedDay === d.key && week.picked, pressed && { opacity: 0.8 }]}
            >
              <T size={13} color={colors.muted} numberOfLines={1} adjustsFontSizeToFit>{d.day}</T>
              {d.status === 'Yours'
                ? <View style={week.icon}><Paw size={20} color={colors.orangeInk} /></View>
                : <T size={20} bold color={look.num} numberOfLines={1} adjustsFontSizeToFit>{d.num}</T>}
              <T size={11} semi={d.status === 'Yours' || d.status === 'Open'} color={look.fg} numberOfLines={1} adjustsFontSizeToFit>{look.label}</T>
            </Pressable>
          );
        })}
      </Card>

      {/* Every shift of the day picked in the strip, also the ones that are already done */}
      {picked && (
        <Card style={{ padding: 0, overflow: 'hidden', marginTop: 10 }} testID="day-shifts">
          {picked.shiftIds.map((id, i) => {
            const s = byId[id];
            const done = isDone(s);
            const who = s.volunteer === persona.name ? 'You' : s.volunteer || 'Nobody yet';
            return (
              <Row key={id} first={i === 0} onPress={() => onOpen(id)} testID={`day-shift-${id}`}>
                <View style={[styles.row, { opacity: done ? 0.6 : 1 }]}>
                  <ShiftIcon type={s.type} size={36} />
                  <View style={{ flex: 1 }}>
                    <T size={15} color={colors.muted}>{dayLabel(s)} {nb(s.time)}</T>
                    <T size={17} semi>{s.type}</T>
                    <T size={15} color={done || cancelledByMe(changes, s, persona.name) ? colors.muted : s.volunteer ? colors.text : colors.orangeInk}>
                      {done ? `✓ Done · ${who}` : s.volunteer ? who : cancelledByMe(changes, s, persona.name) ? '✕ Cancelled by you' : '● Open · nobody yet'}
                    </T>
                  </View>
                </View>
              </Row>
            );
          })}
        </Card>
      )}

      {/* Summary tiles: how many changes of each kind, like the category tiles of the reference */}
      <View style={hero.tiles}>
        {[['Open', openCount, '#fdede4', colors.orangeInk],
          ['Swapped', list.filter((c) => c.kind === 'swapped').length, '#e7f1fb', '#2f5c8a'],
          ['New trips', list.filter((c) => c.kind === 'newTrip').length, '#e6f5ec', colors.mintInk]].map(([label, n, bg, ink]) => (
          <View key={label} style={[hero.tile, { backgroundColor: bg }]}>
            <T size={24} bold color={ink}>{n}</T>
            <T size={14} semi color={ink}>{label}</T>
          </View>
        ))}
      </View>

      {/* UI-2 → R3, R4: every coming change below my own shift (F1, K1) */}
      <SectionTitle right={openCount > 0 && <T size={15} semi color={colors.orangeInk}>{openCount} open</T>}>
        Coming up · {list.length} changes
      </SectionTitle>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {list.map((c, i) => {
          const s = byId[c.shiftId];
          // A shift the persona cancelled is not offered back to them (no Take button).
          const status = cancelledByMe(changes, s, persona.name) ? 'Cancelled' : changeStatus(c, s);
          const missing = missingTraining(persona, s);
          return (
            <Row key={c.id} first={i === 0} accent={status === 'Open'} onPress={() => onOpen(s.id)} testID={`change-${c.id}`}>
              {/* After the P3 walkthrough: text uses the full width, the action sits below (R12) */}
              <View style={[styles.row, { alignItems: 'flex-start' }]}>
                <ShiftIcon type={s.type} size={36} />
                <View style={{ flex: 1 }}>
                  <T size={15} color={colors.muted}>{dayLabel(s)} {nb(s.time)} · {s.type}</T>
                  <T size={17} semi>{changeText(c, s)}</T>
                  <StatusWord status={status} />
                  {status === 'Open' && (missing ? (
                    // UI-4 → R7: the missing training in place of "Take" (F4, K6)
                    <View style={styles.locked} testID={`locked-${s.id}`}>
                      <T size={15} color={colors.neutralInk}>🔒 Needs {missing}</T>
                    </View>
                  ) : (
                    // UI-3 → R6: one tap takes an open shift (F5, K3)
                    <View style={{ alignSelf: 'flex-start', marginTop: 10 }}>
                      <Button title="Take" onPress={() => onTake(s.id)} testID={`take-${s.id}`} />
                    </View>
                  ))}
                </View>
              </View>
            </Row>
          );
        })}
      </Card>
    </ScrollView>
  );
}

// Colour and word for each day status of the "Next 7 days" strip.
const dayLook = {
  Yours: { label: 'Yours', bg: '#f8c99a', fg: colors.orangeInk, num: colors.orangeInk },
  Open: { label: 'Open', bg: colors.orangeSoft, fg: colors.orangeInk, num: colors.text },
  Cancelled: { label: 'Cancelled', bg: colors.neutralSoft, fg: colors.neutralInk, num: colors.muted },
  Locked: { label: 'Locked', bg: 'transparent', fg: colors.muted, num: colors.text },
  Full: { label: 'Full', bg: 'transparent', fg: colors.muted, num: colors.text },
  None: { label: '–', bg: 'transparent', fg: colors.muted, num: colors.muted },
};

const week = StyleSheet.create({
  strip: { flexDirection: 'row', padding: 6, gap: 2 },
  day: { flex: 1, alignItems: 'center', paddingVertical: 10, paddingHorizontal: 2, borderRadius: 14, minWidth: 0 },
  icon: { height: 28, justifyContent: 'center' },
  picked: { borderWidth: 2, borderColor: colors.orange },
});

const hero = StyleSheet.create({
  card: { backgroundColor: '#c4541f', borderRadius: 26, padding: 20, marginBottom: 14, overflow: 'hidden',
    shadowColor: '#c4541f', shadowOpacity: 0.35, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
  bubble1: { position: 'absolute', width: 180, height: 180, borderRadius: 90, backgroundColor: '#e8713a', right: -50, top: -60 },
  bubble2: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: '#d9622b', right: 40, bottom: -70 },
  cat: { position: 'absolute', right: 10, top: 18 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 4 },
  tile: { flexGrow: 1, flexShrink: 0, flexBasis: 'auto', minWidth: 90, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 12 },
});
