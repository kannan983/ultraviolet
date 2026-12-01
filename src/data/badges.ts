// Homepage badges. Flip `show` to turn one on/off.
// Certs: keep show: false until passed, then set show: true and url to the Credly verify link.
// Platforms: url = your public profile; icon = file name in src/assets/badges/ (optional).

export type Badge = {
  name: string;
  kind: 'cert' | 'platform';
  show: boolean;
  label?: string;
  url?: string;
  icon?: string; // small logo, file name in src/assets/badges/
  image?: string; // official badge image in public/, shown large
};

export const badges: Badge[] = [
  // show: import.meta.env.DEV = visible on localhost only, hidden on the live site. Change to true once passed.
  { name: 'CKA', kind: 'cert', show: import.meta.env.DEV, label: 'Certified Kubernetes Administrator', image: '/images/badges/cka.svg' },
  { name: 'CKS', kind: 'cert', show: import.meta.env.DEV, label: 'Certified Kubernetes Security Specialist', image: '/images/badges/cks.svg' },
  { name: 'PentesterLab', kind: 'platform', show: true, url: 'https://pentesterlab.com/profile/ph0n1x', icon: 'pentesterlab' },
];

// TryHackMe live card (shown under "active on"): the token from your embed code (tryhackme.com/badge/t/<token>). Empty = hidden.
export const tryhackmeBadgeToken =
  '4e818ceebdc54cc03780fbbbe695a870538f3fb1e2d2f00c56ce092fa874119180be48c684f2b87f87a4f4a61040c50f';
