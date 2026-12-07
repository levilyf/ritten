export const tabs = ['home', 'clients', 'jobs', 'calendar', 'more'] as const;
export type Tab = (typeof tabs)[number];

export const tabLabels: Record<Tab, string> = {
  home: 'Home',
  clients: 'Clients',
  jobs: 'Jobs',
  calendar: 'Calendar',
  more: 'More',
};
