import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { AppIcon } from '../ui/Icon';
import { ParsedContact, ParsedService } from './ImportScreen';

interface ImportPreviewProps {
  parsed: ParsedContact[] | ParsedService[] | null;
  mode: 'contacts' | 'services';
}

export function ImportPreview({ parsed, mode }: ImportPreviewProps) {
  if (!parsed || parsed.length === 0) return null;
  const isContacts = mode === 'contacts';
  const headers = isContacts
    ? ['name', 'email', 'phone', 'gstin', 'address', 'stateCode', 'source', 'notes']
    : ['name', 'description', 'unit', 'defaultPrice', 'currency', 'taxRate', 'hsnSac', 'depositPercentage'];

  return (
    <View style={styles.preview}>
      <Text style={styles.previewTitle}>Preview ({parsed.length} rows)</Text>
      <View style={styles.headerRow}>
        {headers.map(h => <Text key={h} style={styles.headerCell}>{h}</Text>)}
      </View>
      <View style={styles.rows}>
        {parsed.slice(0, 10).map((row, i) => (
          <View key={i} style={styles.row}>
            {isContacts ? (
              <>
                <Text style={styles.cell}>{(row as any).name}</Text>
                <Text style={styles.cell}>{(row as any).email}</Text>
                <Text style={styles.cell}>{(row as any).phone}</Text>
                <Text style={styles.cell}>{(row as any).gstin}</Text>
                <Text style={styles.cell}>{(row as any).address}</Text>
                <Text style={styles.cell}>{(row as any).stateCode}</Text>
                <Text style={styles.cell}>{(row as any).source}</Text>
                <Text style={styles.cell}>{(row as any).notes}</Text>
              </>
            ) : (
              <>
                <Text style={styles.cell}>{(row as any).name}</Text>
                <Text style={styles.cell}>{(row as any).description}</Text>
                <Text style={styles.cell}>{(row as any).unit}</Text>
                <Text style={styles.cell}>{(row as any).defaultPrice}</Text>
                <Text style={styles.cell}>{(row as any).currency}</Text>
                <Text style={styles.cell}>{(row as any).taxRate}%</Text>
                <Text style={styles.cell}>{(row as any).hsnSac}</Text>
                <Text style={styles.cell}>{(row as any).depositPercentage}%</Text>
              </>
            )}
          </View>
        ))}
        {parsed.length > 10 && <Text style={styles.moreRows}>...and {parsed.length - 10} more rows</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  preview: { backgroundColor: '#1A1A1A', borderColor: '#292929', borderRadius: 16, borderWidth: 1, marginTop: 16, padding: 16 },
  previewTitle: { color: '#FFFFFF', fontSize: 13, lineHeight: 18, fontWeight: '500', marginBottom: 12 },
  headerRow: { flexDirection: 'row', gap: 8, paddingVertical: 4, borderBottomColor: '#292929', borderBottomWidth: StyleSheet.hairlineWidth, marginBottom: 8 },
  headerCell: { color: '#6F6F6F', fontSize: 12, lineHeight: 16, fontWeight: '600', flex: 1 },
  rows: { maxHeight: 300 },
  row: { flexDirection: 'row', gap: 8, paddingVertical: 4, borderBottomColor: '#292929', borderBottomWidth: StyleSheet.hairlineWidth },
  cell: { color: '#FFFFFF', fontSize: 13, lineHeight: 20, flex: 1 },
  moreRows: { color: '#6F6F6F', fontSize: 12, lineHeight: 16, marginTop: 8, textAlign: 'center' },
});
