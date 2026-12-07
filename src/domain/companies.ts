import type { Company, CompanyRole, EntityId, Membership } from './types';

const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const STATE_CODE_PATTERN = /^[0-9]{2}$/;

export type NewCompany = {
  id: EntityId;
  ownerUserId: EntityId;
  displayName: string;
  legalName?: string | null;
  gstin?: string | null;
  address?: string | null;
  stateCode?: string | null;
  currency?: string;
};

export type NewContact = {
  id: EntityId;
  companyId: EntityId;
  name: string;
  email?: string | null;
  phone?: string | null;
  gstin?: string | null;
  address?: string | null;
  stateCode?: string | null;
  source?: string | null;
  notes?: string | null;
};

export type NewService = {
  id: EntityId;
  companyId: EntityId;
  name: string;
  description?: string | null;
  unit?: string;
  defaultPriceMinor: number;
  currency?: string;
  taxRateBasisPoints?: number;
  hsnSac?: string | null;
  depositPercentageBasisPoints?: number;
};

export type NewJob = {
  id: EntityId;
  companyId: EntityId;
  contactId: EntityId;
  stageId: EntityId;
  serviceId?: EntityId | null;
  title: string;
  valueMinor: number;
  currency?: string;
  status?: 'active' | 'completed' | 'cancelled';
  dueAt?: string | null;
  timezone?: string;
  ownerUserId?: EntityId | null;
  clientVisible?: boolean;
};

export function normalizeGstin(value?: string | null): string | null {
  const normalized = value?.trim().toUpperCase();
  if (!normalized) return null;
  if (!GSTIN_PATTERN.test(normalized)) throw new Error('GSTIN format is invalid');
  return normalized;
}

export function normalizeStateCode(value?: string | null): string | null {
  const normalized = value?.trim();
  if (!normalized) return null;
  if (!STATE_CODE_PATTERN.test(normalized)) throw new Error('State code must contain two digits');
  return normalized;
}

export function validateCompany(input: NewCompany): void {
  if (!input.displayName.trim()) throw new Error('Business name cannot be empty');
  if (input.displayName.trim().length > 120) throw new Error('Business name is too long');
  if (input.legalName && input.legalName.trim().length > 160) throw new Error('Legal name is too long');
  normalizeGstin(input.gstin);
  normalizeStateCode(input.stateCode);
  if (input.currency && !/^[A-Z]{3}$/.test(input.currency)) throw new Error('Currency must be a three-letter code');
}

export function validateContact(input: NewContact): void {
  if (!input.name.trim()) throw new Error('Client name cannot be empty');
  if (input.name.trim().length > 120) throw new Error('Client name is too long');
  if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) throw new Error('Email format is invalid');
  if (input.phone && !/^\+?[0-9 ()-]{7,18}$/.test(input.phone.trim())) throw new Error('Phone number is invalid');
  normalizeGstin(input.gstin);
  normalizeStateCode(input.stateCode);
}

export function validateService(input: NewService): void {
  if (!input.name.trim()) throw new Error('Service name cannot be empty');
  if (!Number.isSafeInteger(input.defaultPriceMinor) || input.defaultPriceMinor < 0) throw new Error('Service price must be zero or greater');
  if (!Number.isSafeInteger(input.taxRateBasisPoints ?? 0) || (input.taxRateBasisPoints ?? 0) < 0 || (input.taxRateBasisPoints ?? 0) > 10000) {
    throw new Error('Tax rate must be between 0 and 100 percent');
  }
  if (!Number.isSafeInteger(input.depositPercentageBasisPoints ?? 0) || (input.depositPercentageBasisPoints ?? 0) < 0 || (input.depositPercentageBasisPoints ?? 0) > 10000) {
    throw new Error('Deposit percentage must be between 0 and 100 percent');
  }
}

export function validateJob(input: NewJob): void {
  if (!input.title.trim()) throw new Error('Job title cannot be empty');
  if (!Number.isSafeInteger(input.valueMinor) || input.valueMinor < 0) throw new Error('Job value must be zero or greater');
  if (!input.timezone?.trim()) throw new Error('Job timezone is required');
}

export function roleCanManageCompany(role: CompanyRole): boolean {
  return role === 'owner' || role === 'admin';
}

export function roleCanManageContent(role: CompanyRole): boolean {
  return role === 'owner' || role === 'admin' || role === 'collaborator';
}

export function roleCanViewFinancials(role: CompanyRole): boolean {
  return role !== 'collaborator';
}

export function companyForMember(companies: Company[], memberships: Membership[], userId: string, companyId: string): Company | undefined {
  const membership = memberships.find((item) => item.companyId === companyId && item.userId === userId && item.status === 'active');
  if (!membership) return undefined;
  return companies.find((company) => company.id === companyId);
}
