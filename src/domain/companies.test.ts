import { describe, expect, it } from 'vitest';
import {
  companyForMember,
  normalizeGstin,
  normalizeStateCode,
  roleCanManageCompany,
  roleCanManageContent,
  roleCanViewFinancials,
  validateCompany,
  validateContact,
  validateJob,
  validateService,
} from './companies';
import { asEntityId } from './types';

const ids = {
  company: asEntityId('company-1'),
  owner: asEntityId('owner-1'),
  other: asEntityId('owner-2'),
};

describe('Ritten company domain', () => {
  it('accepts valid GSTIN and normalizes case', () => {
    expect(normalizeGstin('27aapcu1234m1z5')).toBe('27AAPCU1234M1Z5');
  });

  it('rejects invalid GSTIN and state code', () => {
    expect(() => normalizeGstin('12345')).toThrow('GSTIN format is invalid');
    expect(() => normalizeStateCode('MH')).toThrow('State code must contain two digits');
  });

  it('validates company identity and currency', () => {
    expect(() => validateCompany({ id: ids.company, ownerUserId: ids.owner, displayName: '  ' })).toThrow('Business name cannot be empty');
    expect(() => validateCompany({ id: ids.company, ownerUserId: ids.owner, displayName: 'Studio', currency: 'INR' })).not.toThrow();
    expect(() => validateCompany({ id: ids.company, ownerUserId: ids.owner, displayName: 'Studio', currency: 'INR ' })).toThrow('Currency must be a three-letter code');
  });

  it('validates client contact channels', () => {
    expect(() => validateContact({ id: ids.company, companyId: ids.company, name: 'Asha', email: 'bad' })).toThrow('Email format is invalid');
    expect(() => validateContact({ id: ids.company, companyId: ids.company, name: 'Asha', phone: '123' })).toThrow('Phone number is invalid');
    expect(() => validateContact({ id: ids.company, companyId: ids.company, name: 'Asha', email: 'asha@example.com', phone: '+91 9876543210' })).not.toThrow();
  });

  it('validates service money and percentages', () => {
    expect(() => validateService({ id: ids.company, companyId: ids.company, name: 'Strategy', defaultPriceMinor: -1 })).toThrow('Service price must be zero or greater');
    expect(() => validateService({ id: ids.company, companyId: ids.company, name: 'Strategy', defaultPriceMinor: 100, taxRateBasisPoints: 10001 })).toThrow('Tax rate must be between 0 and 100 percent');
    expect(() => validateService({ id: ids.company, companyId: ids.company, name: 'Strategy', defaultPriceMinor: 100, depositPercentageBasisPoints: 10001 })).toThrow('Deposit percentage must be between 0 and 100 percent');
  });

  it('validates job value and timezone', () => {
    expect(() => validateJob({ id: ids.company, companyId: ids.company, contactId: ids.company, stageId: ids.company, title: 'Brand sprint', valueMinor: -1 })).toThrow('Job value must be zero or greater');
    expect(() => validateJob({ id: ids.company, companyId: ids.company, contactId: ids.company, stageId: ids.company, title: 'Brand sprint', valueMinor: 100 })).toThrow('Job timezone is required');
  });

  it('enforces role boundaries', () => {
    expect(roleCanManageCompany('owner')).toBe(true);
    expect(roleCanManageCompany('admin')).toBe(true);
    expect(roleCanManageCompany('collaborator')).toBe(false);
    expect(roleCanManageContent('collaborator')).toBe(true);
    expect(roleCanViewFinancials('collaborator')).toBe(false);
    expect(roleCanViewFinancials('bookkeeper')).toBe(true);
  });

  it('returns company only for active member', () => {
    const company = { id: ids.company, ownerUserId: ids.owner, displayName: 'Studio', legalName: null, gstin: null, address: null, stateCode: null, currency: 'INR', createdAt: '', updatedAt: '' } as const;
    expect(companyForMember([company], [{ companyId: ids.company, userId: ids.owner, role: 'owner', status: 'active' }], ids.owner, ids.company)).toBe(company);
    expect(companyForMember([company], [{ companyId: ids.company, userId: ids.other, role: 'owner', status: 'active' }], ids.other, ids.company)).toBe(company);
    expect(companyForMember([company], [], ids.other, ids.company)).toBeUndefined();
    expect(companyForMember([company], [{ companyId: ids.company, userId: ids.owner, role: 'owner', status: 'suspended' }], ids.owner, ids.company)).toBeUndefined();
  });
});
