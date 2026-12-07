import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { parseDisplayAmount } from '../domain/money';
import { asEntityId } from '../domain/types';
import { createContact, listContacts } from '../database/contacts';
import { createService, listServices } from '../database/services';
import { openDatabase } from '../database/client';
import { Field, PrimaryButton, Screen } from '../ui/primitives';
import { ImportModeToggle } from './ImportModeToggle';
import { ImportCsvInput } from './ImportCsvInput';
import { ImportErrors } from './ImportErrors';
import { ImportPreview } from './ImportPreview';
import { ImportResult } from './ImportResult';

type ImportMode = 'contacts' | 'services';

export type ParsedContact = { name: string; email: string; phone: string; gstin: string; address: string; stateCode: string; source: string; notes: string };
export type ParsedService = { name: string; description: string; unit: string; defaultPrice: string; currency: string; taxRate: string; hsnSac: string; depositPercentage: string };

export function ImportScreen({ companyId }: { companyId: string }) {
  const [mode, setMode] = useState<ImportMode>('contacts');
  const [csvText, setCsvText] = useState('');
  const [parsed, setParsed] = useState<ParsedContact[] | ParsedService[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<{ success: number; failed: number } | null>(null);

  function parseCSV(text: string): string[][] {
    const lines = text.trim().split('\n');
    return lines.map(line => {
      const result = [];
      let current = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          result.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      result.push(current.trim());
      return result;
    });
  }

  function parseContacts() {
    const rows = parseCSV(csvText);
    if (rows.length < 2) return { items: [], errors: ['CSV must have header and at least one data row'] };
    const header = rows[0].map(h => h.toLowerCase().trim());
    const nameIdx = header.indexOf('name');
    const emailIdx = header.indexOf('email');
    const phoneIdx = header.indexOf('phone');
    const gstinIdx = header.indexOf('gstin');
    const addressIdx = header.indexOf('address');
    const stateCodeIdx = header.indexOf('statecode') !== -1 ? header.indexOf('statecode') : header.indexOf('state_code');
    const sourceIdx = header.indexOf('source');
    const notesIdx = header.indexOf('notes');
    if (nameIdx === -1) return { items: [], errors: ['CSV must have a "name" column'] };
    const items: ParsedContact[] = [];
    const errors: string[] = [];
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row.length <= nameIdx || !row[nameIdx].trim()) {
        errors.push(`Row ${i + 1}: missing name`);
        continue;
      }
      items.push({
        name: row[nameIdx].trim(),
        email: emailIdx !== -1 && row[emailIdx] ? row[emailIdx].trim() : '',
        phone: phoneIdx !== -1 && row[phoneIdx] ? row[phoneIdx].trim() : '',
        gstin: gstinIdx !== -1 && row[gstinIdx] ? row[gstinIdx].trim().toUpperCase() : '',
        address: addressIdx !== -1 && row[addressIdx] ? row[addressIdx].trim() : '',
        stateCode: stateCodeIdx !== -1 && row[stateCodeIdx] ? row[stateCodeIdx].trim() : '',
        source: sourceIdx !== -1 && row[sourceIdx] ? row[sourceIdx].trim() : '',
        notes: notesIdx !== -1 && row[notesIdx] ? row[notesIdx].trim() : '',
      });
    }
    return { items, errors };
  }

  function parseServices() {
    const rows = parseCSV(csvText);
    if (rows.length < 2) return { items: [], errors: ['CSV must have header and at least one data row'] };
    const header = rows[0].map(h => h.toLowerCase().trim());
    const nameIdx = header.indexOf('name');
    const descIdx = header.indexOf('description');
    const unitIdx = header.indexOf('unit');
    const priceIdx = header.indexOf('price') !== -1 ? header.indexOf('price') : header.indexOf('default_price');
    const currencyIdx = header.indexOf('currency');
    const taxIdx = header.indexOf('tax_rate') !== -1 ? header.indexOf('tax_rate') : header.indexOf('tax');
    const hsnIdx = header.indexOf('hsn_sac') !== -1 ? header.indexOf('hsn_sac') : header.indexOf('hsn');
    const depositIdx = header.indexOf('deposit_percentage') !== -1 ? header.indexOf('deposit_percentage') : header.indexOf('deposit');
    if (nameIdx === -1) return { items: [], errors: ['CSV must have a "name" column'] };
    const items: ParsedService[] = [];
    const errors: string[] = [];
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row.length <= nameIdx || !row[nameIdx].trim()) {
        errors.push(`Row ${i + 1}: missing name`);
        continue;
      }
      const price = priceIdx !== -1 && row[priceIdx] ? parseFloat(row[priceIdx]) : 0;
      const tax = taxIdx !== -1 && row[taxIdx] ? parseFloat(row[taxIdx]) : 0;
      const deposit = depositIdx !== -1 && row[depositIdx] ? parseFloat(row[depositIdx]) : 0;
      items.push({
        name: row[nameIdx].trim(),
        description: descIdx !== -1 && row[descIdx] ? row[descIdx].trim() : '',
        unit: unitIdx !== -1 && row[unitIdx] ? row[unitIdx].trim() : 'project',
        defaultPrice: price.toFixed(2),
        currency: currencyIdx !== -1 && row[currencyIdx] ? row[currencyIdx].trim().toUpperCase() : 'INR',
        taxRate: tax.toFixed(2),
        hsnSac: hsnIdx !== -1 && row[hsnIdx] ? row[hsnIdx].trim() : '',
        depositPercentage: deposit.toFixed(2),
      });
    }
    return { items, errors };
  }

  function handleParse() {
    setResult(null);
    if (mode === 'contacts') {
      const { items, errors } = parseContacts();
      setParsed(items);
      setErrors(errors);
    } else {
      const { items, errors } = parseServices();
      setParsed(items);
      setErrors(errors);
    }
  }

  async function handleImport() {
    if (!parsed || parsed.length === 0) return;
    setImporting(true);
    setResult(null);
    try {
      const db = await openDatabase();
      let success = 0;
      let failed = 0;
      if (mode === 'contacts') {
        for (const item of parsed as ParsedContact[]) {
          try {
            const contactInput = {
              id: asEntityId(`contact-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
              companyId: asEntityId(companyId),
              name: item.name,
              email: item.email || null,
              phone: item.phone || null,
              gstin: item.gstin || null,
              address: item.address || null,
              stateCode: item.stateCode || null,
              source: item.source || null,
              notes: item.notes || null,
            };
            await createContact(db, contactInput);
            success++;
          } catch {
            failed++;
          }
        }
      } else {
        for (const item of parsed as ParsedService[]) {
          try {
            const serviceInput = {
              id: asEntityId(`service-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
              companyId: asEntityId(companyId),
              name: item.name,
              description: item.description || null,
              unit: item.unit,
              defaultPriceMinor: Math.round(parseFloat(item.defaultPrice) * 100),
              currency: item.currency,
              taxRateBasisPoints: Math.round(parseFloat(item.taxRate) * 100),
              hsnSac: item.hsnSac || null,
              depositPercentageBasisPoints: Math.round(parseFloat(item.depositPercentage) * 100),
            };
            await createService(db, serviceInput);
            success++;
          } catch {
            failed++;
          }
        }
      }
      setResult({ success, failed });
    } catch (cause) {
      setResult({ success: 0, failed: parsed.length });
    } finally {
      setImporting(false);
    }
  }

  const isContacts = mode === 'contacts';
  const headers = isContacts
    ? ['name', 'email', 'phone', 'gstin', 'address', 'stateCode', 'source', 'notes']
    : ['name', 'description', 'unit', 'defaultPrice', 'currency', 'taxRate', 'hsnSac', 'depositPercentage'];

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ImportModeToggle mode={mode} onChange={setMode} />

        <Text style={styles.label}>Paste CSV</Text>
        <Field
          label="CSV"
          multiline
          numberOfLines={8}
          placeholder={`name${isContacts ? ',email,phone,gstin,address,stateCode,source,notes' : ',description,unit,defaultPrice,currency,taxRate,hsnSac,depositPercentage'}`}
          onChangeText={setCsvText}
          value={csvText}
          style={styles.csvInput}
        />
        <Pressable
          onPress={handleParse}
          disabled={!csvText.trim()}
          style={[styles.primaryButton, !csvText.trim() && styles.primaryButtonDisabled]}
        >
          <Text style={styles.primaryButtonText}>Parse & Preview</Text>
        </Pressable>

        <ImportErrors errors={errors} />

        <ImportPreview parsed={parsed} mode={mode} />

        <ImportResult result={result} />

        <Pressable
          onPress={handleImport}
          disabled={importing || !parsed || parsed.length === 0}
          style={[styles.primaryButton, importing && styles.primaryButtonDisabled, (!parsed || parsed.length === 0) && styles.primaryButtonDisabled]}
        >
          <Text style={styles.primaryButtonText}>{importing ? 'Importing…' : `Import ${parsed?.length || 0} ${mode}`}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000000' },
  content: { padding: 24, paddingBottom: 48, gap: 16 },
  label: { color: '#929292', fontSize: 13, lineHeight: 18, fontWeight: '500', letterSpacing: 0.4, marginBottom: 8 },
  csvInputWrapper: { backgroundColor: '#0A0A0A', borderColor: '#292929', borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  csvInputLabel: { color: '#929292', fontSize: 13, lineHeight: 18, fontWeight: '500', letterSpacing: 0.4, marginBottom: 8 },
  csvInput: { backgroundColor: '#0A0A0A', borderColor: '#292929', borderRadius: 12, borderWidth: 1, color: '#FFFFFF', fontSize: 16, lineHeight: 24, minHeight: 120, padding: 16, textAlignVertical: 'top' },
  primaryButton: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 12, justifyContent: 'center', minHeight: 56, paddingHorizontal: 24 },
  primaryButtonDisabled: { opacity: 0.4 },
  primaryButtonText: { color: '#000000', fontSize: 16, lineHeight: 20, fontWeight: '600' },
});
