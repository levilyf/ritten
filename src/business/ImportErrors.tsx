import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';

interface ImportErrorsProps {
  errors: string[];
}

export function ImportErrors({ errors }: ImportErrorsProps) {
  return (
    <View style={styles.errors}>
      <Text style={styles.errorTitle}>Parse warnings ({errors.length})</Text>
      {errors.slice(0, 10).map((e, i) => <Text key={i} style={styles.errorItem}>{e}</Text>)}
      {errors.length > 10 && <Text style={styles.errorItem}>...and {errors.length - 10} more</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  errors: { backgroundColor: '#C87878', borderColor: '#C87878', borderRadius: 12, borderWidth: 1, marginTop: 16, padding: 16 },
  errorTitle: { color: '#000000', fontSize: 13, lineHeight: 18, fontWeight: '500', marginBottom: 8 },
  errorItem: { color: '#000000', fontSize: 12, lineHeight: 16, marginBottom: 2 },
});
