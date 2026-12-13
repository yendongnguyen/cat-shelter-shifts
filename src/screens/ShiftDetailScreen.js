import { useState, useContext } from 'react';
import { ScrollView, View, TextInput, Linking } from 'react-native';
import { T, colors, styles, Button, SectionTitle, StatusWord, Card, Row, ScaleContext } from '../ui';
import { CatFace, ShiftIcon } from '../icons';
import { cats } from '../data';
import { previousShift, missingTraining, cancelledByMe, nb, dayLabel } from '../logic';

export default function ShiftDetailScreen({ persona, shift, shifts, changes = [], notes, onSaveNote, onTake }) {
  const [draft, setDraft] = useState('');
  const k = useContext(ScaleContext);
  const prev = previousShift(shifts, shift.id);
  const handover = prev ? notes[prev.id] : null;
  const isMine = shift.volunteer === persona.name;
  const missing = missingTraining(persona, shift);
  const cancelled = cancelledByMe(changes, shift, persona.name); // not offered back to the one who cancelled
  const myNote = notes[shift.id];

  const openMap = () => {
    // UI-8 → R11: open the phone's map app with the clinic's address (F8)
    // Drop the pin on the clinic's coordinate, with the clinic's name on the place card,
    // so Maps does not have to guess the place from a name or an address.
    const { coordinate, clinic } = shift.trip;
    Linking.openURL(`https://maps.apple.com/place?coordinate=${coordinate}&name=${encodeURIComponent(clinic)}`);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
      <Card>
        <View style={styles.row}>
          <ShiftIcon type={shift.type} size={56} />
          <View style={{ flex: 1 }}>
            <T size={26} bold>{dayLabel(shift)} {nb(shift.time)}</T>
            <T size={17} color={colors.muted}>{shift.type}</T>
          </View>
        </View>
        <T size={16} color={colors.muted} style={{ marginTop: 10 }} testID="detail-volunteer">
          {shift.volunteer ? `Volunteer: ${shift.volunteer}` : 'Volunteer: nobody yet'}
          {shift.needs ? ' · needs medication training' : ''}
        </T>
        <StatusWord status={shift.volunteer ? 'Taken' : cancelled ? 'Cancelled' : 'Open'} />
        {!shift.volunteer && !cancelled && (missing ? (
          <View style={styles.locked} testID={`locked-detail-${shift.id}`}>
            <T size={15} color={colors.neutralInk}>🔒 Needs {missing}</T>
          </View>
        ) : (
          <View style={{ marginTop: 12 }}><Button title="Take this shift" onPress={() => onTake(shift.id)} testID={`take-detail-${shift.id}`} /></View>
        ))}
      </Card>

      {/* UI-8 → R10: trip card with cat, carrier, clinic address and time (F8, K7) */}
      {shift.trip && (
        <>
          <SectionTitle>Trip</SectionTitle>
          <Card testID="trip-card">
            <T size={14} semi color={colors.muted}>Carrier</T>
            <T size={17} style={{ marginBottom: 10 }}>{shift.trip.carrier}</T>
            <T size={14} semi color={colors.muted}>Clinic</T>
            <T size={17} bold>{shift.trip.clinic}</T>
            <T size={17}>{shift.trip.address}</T>
            <T size={17} style={{ marginTop: 10, marginBottom: 14 }}>Appointment <T size={17} bold>{shift.trip.appointment}</T> · cat <T size={17} bold>{cats[shift.trip.cat].name}</T></T>
            <Button title="Open in Maps ↗" kind="outline" onPress={openMap} testID="open-maps" />
          </Card>
        </>
      )}

      {/* UI-5 → R8: handover note from the previous shift (F6, K4) */}
      {!shift.trip && (
        <>
          <SectionTitle>Handover from the previous shift</SectionTitle>
          <Card testID="handover" style={{ backgroundColor: colors.orangeSoft, borderColor: colors.orangeSoft }}>
            {handover ? (
              <>
                <T size={17}>“{handover.text}”</T>
                <T size={15} color={colors.muted} style={{ marginTop: 4 }}>{handover.by} · {handover.time}</T>
              </>
            ) : (
              <T size={17}>No note from the previous shift.</T>
            )}
          </Card>
        </>
      )}

      {/* UI-6 → R8: notes of every cat in this shift (F6, K5) */}
      {shift.cats.length > 0 && (
        <>
          <SectionTitle>{shift.trip ? 'Cat' : 'Cats in this shift'}</SectionTitle>
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            {shift.cats.map((id, i) => {
              const c = cats[id];
              return (
                <Row key={id} first={i === 0} testID={`cat-${id}`}>
                  <View style={styles.row}>
                    <CatFace size={50} fur={c.fur} inner={c.inner} stripes={c.stripes} eyes={c.eyes} />
                    <View style={{ flex: 1 }}>
                      <T size={18} bold>{c.name}</T>
                      <T size={16} color={colors.muted}>{c.note}</T>
                    </View>
                  </View>
                </Row>
              );
            })}
          </Card>
        </>
      )}

      {/* UI-7 → R9: a note for the next shift, only on my own shift (F7, K4) */}
      {isMine && !shift.trip && (
        <>
          <SectionTitle>Note for the next shift</SectionTitle>
          <Card>
            {myNote && (
              <View testID="my-saved-note" style={{ marginBottom: 10 }}>
                <T size={17}>“{myNote.text}”</T>
                <T size={15} color={colors.muted}>Saved · {myNote.time}</T>
              </View>
            )}
            <TextInput
              value={draft}
              onChangeText={setDraft}
              maxLength={200}
              multiline
              placeholder="Write a short note…"
              placeholderTextColor="#9a8f86"
              style={{ borderColor: colors.border, borderWidth: 2, borderRadius: 16, padding: 12, fontSize: 17 * k, fontFamily: 'Poppins_400Regular', backgroundColor: colors.bg, marginBottom: 12, minHeight: 72, color: colors.text }}
              testID="note-input"
            />
            <Button
              title="Save note"
              kind="outline"
              onPress={() => { if (draft.trim()) { onSaveNote(shift.id, draft.trim()); setDraft(''); } }}
              testID="save-note"
            />
          </Card>
        </>
      )}
    </ScrollView>
  );
}
