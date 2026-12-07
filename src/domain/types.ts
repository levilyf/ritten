export type Currency = 'INR' | (string & {});
export type MinorUnits = number & { readonly __brand: 'MinorUnits' };
export type EntityId = string & { readonly __brand: 'EntityId' };

export type CompanyRole = 'owner' | 'admin' | 'collaborator' | 'bookkeeper';
export type CompanyStatus = 'active' | 'suspended';
export type ContactStatus = 'active' | 'archived';
export type InquiryStatus = 'new' | 'contacted' | 'qualified' | 'proposal_sent' | 'won' | 'lost';
export type ServiceStatus = 'active' | 'archived';
export type JobStatus = 'active' | 'completed' | 'cancelled';

export type Money = {
  amountMinor: MinorUnits;
  currency: Currency;
};

export type Company = {
  id: EntityId;
  ownerUserId: EntityId;
  displayName: string;
  legalName: string | null;
  gstin: string | null;
  address: string | null;
  stateCode: string | null;
  currency: Currency;
  createdAt: string;
  updatedAt: string;
};

export type Membership = {
  companyId: EntityId;
  userId: EntityId;
  role: CompanyRole;
  status: CompanyStatus;
};

export type Contact = {
  id: EntityId;
  companyId: EntityId;
  name: string;
  email: string | null;
  phone: string | null;
  gstin: string | null;
  address: string | null;
  stateCode: string | null;
  source: string | null;
  notes: string | null;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PipelineStage = {
  id: EntityId;
  companyId: EntityId;
  name: string;
  position: number;
  status: InquiryStatus;
};

export type Inquiry = {
  id: EntityId;
  companyId: EntityId;
  contactId: EntityId;
  stageId: EntityId;
  title: string;
  source: string | null;
  notes: string | null;
  valueMinor: MinorUnits;
  currency: Currency;
  jobId: EntityId | null;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Service = {
  id: EntityId;
  companyId: EntityId;
  name: string;
  description: string | null;
  unit: string;
  defaultPriceMinor: MinorUnits;
  currency: Currency;
  taxRateBasisPoints: number;
  hsnSac: string | null;
  depositPercentageBasisPoints: number;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Job = {
  id: EntityId;
  companyId: EntityId;
  contactId: EntityId;
  stageId: EntityId;
  serviceId: EntityId | null;
  title: string;
  valueMinor: MinorUnits;
  currency: Currency;
  status: JobStatus;
  dueAt: string | null;
  timezone: string;
  ownerUserId: EntityId | null;
  clientVisible: boolean;
  createdAt: string;
  updatedAt: string;
};

export function asEntityId(value: string): EntityId {
  if (!value.trim()) throw new Error('Entity ID cannot be empty');
  return value as EntityId;
}

export function asMinorUnits(value: number): MinorUnits {
  if (!Number.isSafeInteger(value)) throw new Error('Minor units must be a safe integer');
  return value as MinorUnits;
}
