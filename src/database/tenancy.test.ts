import { describe, expect, it } from 'vitest';
import { assertCompanyScope, contactsForCompany } from './tenancy';
import { asEntityId } from '../domain/types';

const companyA = asEntityId('company-a');
const companyB = asEntityId('company-b');

const contacts = [
  { id: asEntityId('c1'), companyId: companyA, name: 'A', email: null, phone: null, gstin: null, address: null, stateCode: null, source: null, notes: null, archivedAt: null, createdAt: '', updatedAt: '' },
  { id: asEntityId('c2'), companyId: companyB, name: 'B', email: null, phone: null, gstin: null, address: null, stateCode: null, source: null, notes: null, archivedAt: null, createdAt: '', updatedAt: '' },
];

describe('Ritten company tenancy', () => {
  it('returns only contacts in requested company', () => {
    expect(contactsForCompany(contacts, companyA).map((contact) => contact.id)).toEqual(['c1']);
  });

  it('rejects cross-company record access', () => {
    expect(() => assertCompanyScope(contacts[1], companyA)).toThrow('Record belongs to another company');
    expect(() => assertCompanyScope(contacts[0], companyA)).not.toThrow();
  });
});
