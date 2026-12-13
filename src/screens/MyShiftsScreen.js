import { ScrollView, View, Switch } from 'react-native';
import { T, colors, styles, StatusWord, Button, SectionTitle, Card, Row } from '../ui';
import { ShiftIcon } from '../icons';
import { myShifts, myStatus, nb, dayLabel } from '../logic';

export default function MyShiftsScreen({ persona, shifts, changes, onOpen, onCantCome, largeText, onLargeText }) {
  const mine = myShifts(shifts, persona.name);
  // On Sunday the schedule also holds next week (week 1): show it as its own section.
  const weeks = shifts.some((s) => s.week === 1) ? [0, 1] : [0];
  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
      {weeks.map((w) => {
        const list = mine.filter((s) => (s.week || 0) === w);
        return (
          <View key={w}>
            <SectionTitle>{w === 0 ? 'This week' : 'Next week'}</SectionTitle>
            {list.length === 0 ? (
              <Card>
                <T size={17}>
                  {persona.role === 'Coordinator'
                    ? 'You have no shifts. As the coordinator you see every change on the Changes screen.'
                    : w === 0 ? 'You have no shifts this week.' : 'You have no shifts next week.'}
                </T>
              </Card>
            ) : (
              <Card style={{ padding: 0, overflow: 'hidden' }}>
                {list.map((s, i) => (
                  <Row key={s.id} first={i === 0} onPress={() => onOpen(s.id)} testID={`my-${s.id}`}>
                    <View style={[styles.row, { alignItems: 'flex-start' }]}>
                      <ShiftIcon type={s.type} size={44} />
                      <View style={{ flex: 1 }}>
                        <T size={21} bold>{dayLabel(s)} {nb(s.time)}</T>
                        <T size={16} color={colors.muted}>{s.type}</T>
                        <StatusWord status={myStatus(changes, s)} />
                        {/* UI-9 → R5: "I can't come", confirmed in a second step (F3, K2) */}
                        <View style={{ alignSelf: 'flex-start', marginTop: 12 }}>
                          <Button title="I can't come" kind="warn" onPress={() => onCantCome(s.id)} testID={`cant-${s.id}`} />
                        </View>
                      </View>
                    </View>
                  </Row>
                ))}
              </Card>
            )}
          </View>
        );
      })}

      {/* UI-12 → R14: large text, remembered for each volunteer (F2, K8) */}
      <SectionTitle>Settings</SectionTitle>
      <Card style={[styles.row, { justifyContent: 'space-between' }]}>
        <View style={{ flex: 1 }}>
          <T size={18} bold>Large text</T>
          <T size={15} color={colors.muted}>Makes every text in the app bigger.</T>
        </View>
        <Switch
          value={largeText}
          onValueChange={onLargeText}
          trackColor={{ true: colors.orange, false: '#d9d9d9' }}
          thumbColor="#fff"
          testID="large-text"
          accessibilityLabel="Large text"
        />
      </Card>
    </ScrollView>
  );
}
