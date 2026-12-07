import type { Contact, EntityId } from '../domain/types';

export function contactsForCompany(contacts: Contact[], companyId: string): Contact[] {
  return contacts.filter((contact) => contact.companyId === companyId);
}

export function assertCompanyScope(record: { companyId: EntityId }, companyId: EntityId): void {
  if (record.companyId !== companyId) throw new Error('Record belongs to another company');
}
