// Feeds the CSS design tokens from theme.css into Clerk's sign-in and account modals.
const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export const clerkAppearance = {
  variables: {
    colorPrimary: token('--primary'),
    colorPrimaryForeground: token('--on-primary'),
    colorBackground: token('--surface'),
    colorForeground: token('--ink'),
    colorMutedForeground: token('--muted'),
    colorNeutral: token('--ink'),
    colorInput: token('--surface'),
    colorInputForeground: token('--ink'),
    colorRing: token('--focus'),
    colorDanger: token('--danger'),
    colorSuccess: token('--success'),
    colorWarning: token('--warning'),
    colorModalBackdrop: 'var(--backdrop)',
    fontFamily: token('--font-body'),
    fontFamilyButtons: token('--font-body'),
    fontFamilyMono: token('--font-mono'),
    borderRadius: token('--radius-md'),
  },
  elements: {
    cardBox: { border: 'var(--border-strong) solid var(--rule)', boxShadow: 'var(--shadow-lg)' },
    headerTitle: { fontFamily: 'var(--font-display)', fontWeight: 700 },
    formButtonPrimary: { boxShadow: 'none' },
    userButtonAvatarBox: { borderRadius: 'var(--radius-sm)' },
    userButtonPopoverCard: { border: 'var(--border-strong) solid var(--rule)', boxShadow: 'var(--shadow-md)' },
  },
};
