export interface FooterNavLink {
  label: string;
  href: string;
}

export const FOOTER_NAV_CONTENT = {
  taglineLine1: 'SLIKU: Know Your Limits.',
  taglineLine2: 'Unlock Your Growth',
  description:
    'Pahami batasan finansialmu dan temukan jalan pertumbuhan yang aman dan terencana.',
  mainLinksTitle: 'Halaman Utama',
  mainLinks: [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Cara Kerja', href: '#cara-kerja' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Tentang Kami', href: '#tentang-kami' },
  ] satisfies readonly FooterNavLink[],
  legalLinksTitle: 'Legal & Informasi',
  legalLinks: [
    { label: 'Kebijakan Privasi', href: '#kebijakan-privasi' },
    { label: 'Syarat dan Ketentuan', href: '#syarat-ketentuan' },
    { label: 'Kontak', href: '#kontak' },
  ] satisfies readonly FooterNavLink[],
  contactTitle: 'Hubungi Kami',
  email: 'sliku@gmail.com',
  responseTime: '1 x 24 jam kerja',
  chatHelpLabel: 'Chat Bantuan / Kontak Langsung',
  copyright: '© 2026 SLIKU. Seluruh hak dilindungi.',
  trustLabel: 'Keamanan Terjamin',
} as const;
