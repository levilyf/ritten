import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';

interface ImportResultProps {
  result: { success: number; failed: number } | null;
}

export function ImportResult({ result }: ImportResultProps) {
  if (!result) return null;
  const isError = result.failed > 0;
  return (
    <View style={[styles.result, isError ? styles.resultError : styles.resultSuccess]}>
      <Text style={styles.resultTitle}>{result.success} imported, {result.failed} failed</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  result: { marginTop: 16, padding: 16, borderRadius: 12 },
  resultSuccess: { backgroundColor: 'rgba(127,175,138,0.15)', borderColor: '#7FAF8A', borderWidth: 1 },
  resultError: { backgroundColor: 'rgba(200,120,120,0.15)', borderColor: '#C87878', borderWidth: 1 },
  resultTitle: { color: '#FFFFFF', fontSize: 14, lineHeight: 20, fontWeight: '500', textAlign: 'center' },
});
