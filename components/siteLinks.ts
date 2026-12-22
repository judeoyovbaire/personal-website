// Primary navigation, shared by the header and the footer.
export const siteLinks = [
  { href: '/work', label: 'Work' },
  { href: '/lab', label: 'Lab' },
  { href: '/blog', label: 'Writing' },
  { href: '/about', label: 'About' },
] as const

// Not linked from the site until the CV is regenerated (JDH-364).
export const CV_PATH = '/JudeOyovbaire-Platform-CV.pdf'
