import { View, Image } from 'react-native';
import Svg, { Circle, Path, Rect, G } from 'react-native-svg';

// Round profile picture of a persona: a photo, or a drawn cat on a pastel circle.
export function Avatar({ avatar, size = 40 }) {
  const ring = { width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: '#ffffff', overflow: 'hidden' };
  // The round frame and white ring sit on a View around the photo: an Image that
  // has its own border, radius and overflow can show up empty on the phone.
  if (avatar.photo) {
    return (
      <View style={[ring, { backgroundColor: '#e7e2da' }]}>
        <Image source={require('../assets/profile.jpg')} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
      </View>
    );
  }
  return (
    <View style={[ring, { backgroundColor: avatar.bg, alignItems: 'center', justifyContent: 'center' }]}>
      <CatFace size={size * 0.82} fur={avatar.fur} inner={avatar.inner} stripes={avatar.stripes} eyes={avatar.eyes} />
    </View>
  );
}

// Simple drawn icons. CatFace takes the cat's own colours, so every cat is easy to recognise.
export function CatFace({ size = 40, fur = '#f4a259', inner = '#ffd9b8', stripes = false, eyes = '#2b2623' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Path d="M10 30 L14 6 L28 20 Z" fill={fur} />
      <Path d="M54 30 L50 6 L36 20 Z" fill={fur} />
      <Path d="M15 24 L16.5 12 L24 19 Z" fill={inner} />
      <Path d="M49 24 L47.5 12 L40 19 Z" fill={inner} />
      <Circle cx="32" cy="36" r="22" fill={fur} />
      {stripes && (
        <G stroke="#00000033" strokeWidth="3" strokeLinecap="round">
          <Path d="M32 15 L32 23" /><Path d="M25 16 L27 23" /><Path d="M39 16 L37 23" />
        </G>
      )}
      <Circle cx="19" cy="42" r="4" fill="#ff8fa3" opacity="0.55" />
      <Circle cx="45" cy="42" r="4" fill="#ff8fa3" opacity="0.55" />
      <Circle cx="24" cy="34" r="3.6" fill={eyes} />
      <Circle cx="40" cy="34" r="3.6" fill={eyes} />
      <Circle cx="25.2" cy="32.8" r="1.1" fill="#fff" />
      <Circle cx="41.2" cy="32.8" r="1.1" fill="#fff" />
      <Path d="M29 41 L35 41 L32 44.5 Z" fill="#e5737f" />
      <Path d="M32 44.5 Q29 48 26 46 M32 44.5 Q35 48 38 46" stroke={eyes} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <G stroke={eyes} strokeWidth="1.2" strokeLinecap="round" opacity="0.6">
        <Path d="M12 40 L22 42" /><Path d="M12 46 L22 45" /><Path d="M52 40 L42 42" /><Path d="M52 46 L42 45" />
      </G>
    </Svg>
  );
}

export function Paw({ size = 22, color = '#127c70' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="6" cy="9" r="2.4" fill={color} /><Circle cx="10" cy="5.2" r="2.4" fill={color} />
      <Circle cx="14.5" cy="5.2" r="2.4" fill={color} /><Circle cx="18.5" cy="9" r="2.4" fill={color} />
      <Path d="M12.2 11 C8 11 5.5 15.5 6.8 18.2 C8 20.5 10.5 19.3 12.2 19.3 C14 19.3 16.5 20.5 17.7 18.2 C19 15.5 16.5 11 12.2 11 Z" fill={color} />
    </Svg>
  );
}

export function ListIcon({ size = 22, color = '#127c70' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {[6, 12, 18].map((y) => (
        <G key={y}><Circle cx="4.5" cy={y} r="1.8" fill={color} /><Rect x="8.5" y={y - 1.3} width="12" height="2.6" rx="1.3" fill={color} /></G>
      ))}
    </Svg>
  );
}

// One small picture per kind of shift, in the app's mint colour, always shown next to its name.
const TILE = { 'Morning feeding': ['#fdede4', '#e8713a'], 'Evening feeding': ['#e7f1fb', '#4a7fb5'], 'Vet trip': ['#e6f5ec', '#2e9a5c'], 'Adoption visits': ['#fbe9ec', '#d9536b'] };
export function ShiftIcon({ type, size = 30, ...o }) {
  const [bg, color] = [o.bg || (TILE[type] || TILE['Adoption visits'])[0], o.color || (TILE[type] || TILE['Adoption visits'])[1]];
  const box = (child) => (
    <Svg width={size} height={size} viewBox="0 0 32 32"><Rect width="32" height="32" rx="10" fill={bg} />{child}</Svg>
  );
  if (type === 'Morning feeding')
    return box(<G><Circle cx="16" cy="16" r="5.5" fill={color} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <Rect key={a} x="15" y="4.5" width="2" height="4" rx="1" fill={color} transform={`rotate(${a} 16 16)`} />))}</G>);
  if (type === 'Evening feeding')
    return box(<Path d="M19.5 8 A9 9 0 1 0 24.5 20.5 A7 7 0 1 1 19.5 8 Z" fill={color} />);
  if (type === 'Vet trip')
    return box(<G><Rect x="6" y="13" width="20" height="8.5" rx="3" fill={color} /><Path d="M10 13 L12.8 8.5 H19.2 L22 13 Z" fill={color} />
      <Circle cx="11" cy="22" r="2.5" fill={color} /><Circle cx="21" cy="22" r="2.5" fill={bg} stroke={color} strokeWidth="2" /><Rect x="15" y="14.5" width="2" height="5" fill={bg} /><Rect x="13.5" y="16" width="5" height="2" fill={bg} /></G>);
  return box(<Path d="M16 24.5 C8 19 7 12.5 11 10 C13.3 8.6 15 10 16 11.4 C17 10 18.7 8.6 21 10 C25 12.5 24 19 16 24.5 Z" fill={color} />);
}
