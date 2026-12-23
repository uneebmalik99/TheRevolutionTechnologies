import type { ImageMetadata } from 'astro';
import aden from '../assets/team/aden.webp';
import ahmar from '../assets/team/ahmar.webp';
import farhan from '../assets/team/farhan.webp';
import haseeb from '../assets/team/haseeb.webp';
import uneeb from '../assets/team/uneeb.webp';
import zeeshan from '../assets/team/zeeshan.webp';

/** Members without a photo show their initials. Photos are square, cropped to head and shoulders, in src/assets/team/. */
export interface Member { name: string; title: string; group: 'Leadership' | 'Team'; photo?: ImageMetadata }
export const team: Member[] = [
  { name: 'Uneeb Ghaznafar', title: 'CEO', group: 'Leadership', photo: uneeb },
  { name: 'Haseeb', title: 'Managing Director', group: 'Leadership', photo: haseeb },
  { name: 'Ahmar Aziz', title: 'Senior Business Analyst', group: 'Team', photo: ahmar },
  { name: 'Farhan Fareed', title: 'Senior Full Stack Developer', group: 'Team', photo: farhan },
  { name: 'Zeeshan Khan', title: 'Customer Support Team Lead', group: 'Team', photo: zeeshan },
  { name: 'M. Aden Azeem', title: 'Sales and Lead Generation Specialist', group: 'Team', photo: aden },
];
export const initials = (n: string) => n.replace(/\./g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
