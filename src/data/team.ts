export interface Member { name: string; title: string; group: 'Leadership' | 'Team' }
export const team: Member[] = [
  { name: 'Uneeb Ghaznafar', title: 'CEO', group: 'Leadership' },
  { name: 'Haseeb', title: 'Managing Director', group: 'Leadership' },
  { name: 'Ahmar Aziz', title: 'Senior Business Analyst', group: 'Team' },
  { name: 'Farhan Fareed', title: 'Senior Full Stack Developer', group: 'Team' },
  { name: 'Zeeshan Khan', title: 'Customer Support Team Lead', group: 'Team' },
  { name: 'M. Aden Azeem', title: 'Sales and Lead Generation Specialist', group: 'Team' },
];
export const initials = (n: string) => n.replace(/\./g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
