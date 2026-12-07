import { StyleSheet, Text } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { Field, PrimaryButton, Screen } from '../ui/primitives';

interface ImportCsvInputProps {
  mode: 'contacts' | 'services';
  csvText: string;
  onChangeText: (text: string) => void;
  onParse: () => void;
  disabled: boolean;
}

export function ImportCsvInput({ mode, csvText, onChangeText, onParse, disabled }: ImportCsvInputProps) {
  const isContacts = mode === 'contacts';
  const placeholder = isContacts
    ? 'name,email,phone,gstin,address,stateCode,source,notes'
    : 'name,description,unit,defaultPrice,currency,taxRate,hsnSac,depositPercentage';

  return (
    <>
      <Text style={styles.label}>Paste CSV</Text>
      <Field
        label="CSV"
        multiline
        numberOfLines={8}
        placeholder={`name${isContacts ? ',email,phone,gstin,address,stateCode,source,notes' : ',description,unit,defaultPrice,currency,taxRate,hsnSac,depositPercentage'}`}
        onChangeText={csvText => { /* handled by parent */ }}
        value={csvText}
        style={styles.csvInput}
      />
      <PrimaryButton onPress={onParse} disabled={disabled}>Parse & Preview</PrimaryButton>
    </>
  );
}

const styles = StyleSheet.create({
  label: { color: '#929292', fontSize: 13, lineHeight: 18, fontWeight: '500', letterSpacing: 0.4, marginBottom: 8 },
  csvInput: { backgroundColor: '#0A0A0A', borderColor: '#292929', borderRadius: 12, borderWidth: 1, color: '#FFFFFF', fontSize: 16, lineHeight: 24, minHeight: 120, padding: 16, textAlignVertical: 'top' },
});
