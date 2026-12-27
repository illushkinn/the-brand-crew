/**
 * Team member data for The Brand Crew
 * Centralized data structure for the people behind the studio.
 * No personal names are exposed in the UI — only roles and bios.
 */

type TeamMemberId = 'm1' | 'm2';

export interface TeamLink {
  label: string;
  url: string;
  icon: 'linkedin' | 'link';
}

export interface TeamMember {
  id: TeamMemberId;
  photo: string;
  index: string;
  i18nKeyPrefix: string;
  links?: TeamLink[];
}

export const teamMembers: TeamMember[] = [
  {
    id: 'm1',
    photo: '/assets/profile-illya.webp',
    index: '01',
    i18nKeyPrefix: 'team.m1',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/illya-grytsyk/', icon: 'linkedin' },
    ],
  },
  {
    id: 'm2',
    photo: '/assets/profile-carlos.webp',
    index: '02',
    i18nKeyPrefix: 'team.m2',
    links: [
      { label: 'Linktree', url: 'https://linktr.ee/CarlosGonzalezSegovia', icon: 'link' },
    ],
  },
];
