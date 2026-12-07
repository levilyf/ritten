import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../design/tokens';

type ImportMode = 'contacts' | 'services';

interface ImportModeToggleProps {
  mode: ImportMode;
  onChange: (mode: ImportMode) => void;
}

export function ImportModeToggle({ mode, onChange }: ImportModeToggleProps) {
  return (
    <View style={styles.modeToggle}>
      {(['contacts', 'services'] as const).map((m) => (
        <Pressable
          key={m}
          onPress={() => onChange(m)}
          style={[styles.modeBtn, mode === m && styles.modeBtnActive]}
        >
          <Text style={[styles.modeBtnText, mode === m && styles.modeBtnTextActive]}>
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  modeToggle: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  modeBtn: { flex: 1, backgroundColor: '#1A1A1A', borderColor: '#292929', borderRadius: 12, borderWidth: 1, paddingVertical: 16, alignItems: 'center' },
  modeBtnActive: { backgroundColor: '#FFFFFF', borderColor: '#FFFFFF' },
  modeBtnText: { color: '#FFFFFF', fontSize: 13, lineHeight: 18, fontWeight: '500' },
  modeBtnTextActive: { color: '#000000' },
});
