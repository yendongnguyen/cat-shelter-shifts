import { createContext, useContext } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';

// Colours after the reference design: light page, white cards,
// orange for actions, soft pastel tiles for the kinds of shift.
export const colors = {
  dark: '#1e1e1e',
  bg: '#fafafa',
  card: '#ffffff',
  border: '#eeeeee',
  text: '#1e1e1e',
  muted: '#6b6b6b',
  mint: '#e8713a',        // accent (orange)
  mintSoft: '#e6f5ec',
  mintInk: '#1e7a45',     // green for "As usual" / "Taken"
  orange: '#e8713a',      // main buttons (white text, 19 px bold)
  orangeSoft: '#fdede4',
  orangeInk: '#a8491a',
  neutralSoft: '#f4f4f4',
  neutralInk: '#1e1e1e',
  blueSoft: '#e7f1fb', blueInk: '#2f5c8a',
};

// Soft tile colour for each kind of shift, like the category tiles of the reference.
export const tile = {
  'Morning feeding': '#fdede4',
  'Evening feeding': '#e7f1fb',
  'Vet trip': '#e6f5ec',
  'Adoption visits': '#fbe9ec',
};

export const font = { regular: 'Poppins_400Regular', semi: 'Poppins_500Medium', bold: 'Poppins_600SemiBold' };

// UI-12 → R14: a large-text setting per volunteer. Every text size goes through this scale.
export const ScaleContext = createContext(1);
export function T({ size = 17, bold, semi, color = colors.text, style, ...rest }) {
  const k = useContext(ScaleContext);
  return (
    <Text
      style={[{ fontSize: size * k, lineHeight: Math.round(size * k * 1.38), color, fontFamily: bold ? font.bold : semi ? font.semi : font.regular }, style]}
      {...rest}
    />
  );
}

// UI-10 → R13: every status is a word with a symbol, never colour alone.
const statusStyles = {
  'As usual': { label: '✓ As usual', bg: colors.mintSoft, fg: colors.mintInk },
  Taken: { label: '✓ Taken', bg: colors.mintSoft, fg: colors.mintInk },
  Open: { label: '● Open – needs a volunteer', bg: colors.orangeSoft, fg: colors.orangeInk },
  Swapped: { label: '⇄ Swapped', bg: colors.blueSoft, fg: colors.blueInk },
  Changed: { label: '! Changed', bg: colors.orangeSoft, fg: colors.orangeInk },
  Cancelled: { label: '✕ Cancelled by you', bg: colors.neutralSoft, fg: colors.neutralInk },
};
export function StatusWord({ status, testID }) {
  const s = statusStyles[status];
  return (
    <View style={[styles.word, { backgroundColor: s.bg }]} testID={testID}>
      <T size={14} semi color={s.fg}>{s.label}</T>
    </View>
  );
}

export function Button({ title, onPress, kind = 'primary', testID }) {
  const k = {
    primary: [{ backgroundColor: colors.orange }, '#ffffff'],
    outline: [{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.orange }, colors.orangeInk],
    warn: [{ backgroundColor: colors.orangeSoft }, colors.orangeInk],
    warnSolid: [{ backgroundColor: colors.orange }, '#ffffff'],
  }[kind];
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, k[0], pressed && { opacity: 0.85 }]} testID={testID} accessibilityRole="button">
      <T size={19} bold color={k[1]} style={{ textAlign: 'center' }}>{title}</T>
    </Pressable>
  );
}

export function SectionTitle({ children, right }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 22, marginBottom: 8, paddingHorizontal: 4 }}>
      <T size={17} bold>{children}</T>
      {right}
    </View>
  );
}

// A white rounded card. Rows inside a card are separated by thin lines (see Row).
export function Card({ children, style, onPress, testID }) {
  const body = [styles.card, style];
  return onPress ? (
    <Pressable onPress={onPress} style={({ pressed }) => [body, pressed && { opacity: 0.9 }]} testID={testID}>{children}</Pressable>
  ) : (
    <View style={body} testID={testID}>{children}</View>
  );
}
export function Row({ children, onPress, testID, first, accent }) {
  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [styles.rowItem, !first && styles.rowLine, accent && styles.rowAccent, pressed && { backgroundColor: '#f7f6f2' }]}
    >
      {children}
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card, borderRadius: 20, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 1,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowItem: { paddingVertical: 14, paddingHorizontal: 16 },
  rowLine: { borderTopWidth: 1, borderTopColor: colors.border },
  rowAccent: { borderLeftWidth: 5, borderLeftColor: colors.orange, paddingLeft: 11 },
  word: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, marginTop: 8 },
  btn: { borderRadius: 14, paddingVertical: 11, paddingHorizontal: 24, alignItems: 'center', minHeight: 48, justifyContent: 'center' },
  locked: { backgroundColor: colors.neutralSoft, borderRadius: 999, paddingVertical: 7, paddingHorizontal: 14, alignSelf: 'flex-start', marginTop: 10 },
});
