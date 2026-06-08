export type BusinessIconName =
  | 'back'
  | 'chevronLeft'
  | 'chevronRight'
  | 'pin'
  | 'seo'
  | 'verified'
  | 'star'
  | 'eye'
  | 'clock'
  | 'chevronDown'
  | 'phone'
  | 'message'
  | 'whatsapp'
  | 'globe'
  | 'serviceCheck'
  | 'wifi'
  | 'conference'
  | 'waitingArea'
  | 'lounge'
  | 'seoTool'
  | 'megaphone'
  | 'emailSystem'
  | 'networkBackup'
  | 'webSetup'
  | 'softwareTools'
  | 'cloudAccess'
  | 'technicalSupport'
  | 'meetingRoom'
  | 'washrooms'
  | 'reception'
  | 'internetTower'
  | 'customerSupport'
  | 'officeSetup'
  | 'analyticsSetup'
  | 'adPlatform'
  | 'availability'
  | 'creditCard'
  | 'bank'
  | 'upi'
  | 'cash'
  | 'calendar'
  | 'usefulInfo';

type IconOptions = {
  color?: string;
  secondaryColor?: string;
};

const colorOf = (options?: IconOptions) => options?.color ?? '#111111';
const secondaryOf = (options?: IconOptions) => options?.secondaryColor ?? '#FFFFFF';

export const svgIcons: Record<BusinessIconName, (options?: IconOptions) => string> = {
  back: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M15 5L8 12L15 19" stroke="${colorOf(options)}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  chevronLeft: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M14.5 6.5L9 12L14.5 17.5" stroke="${colorOf(options)}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  chevronRight: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M9.5 6.5L15 12L9.5 17.5" stroke="${colorOf(options)}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  pin: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 22S4.8 14.9 4.8 9.6C4.8 5.65 7.95 2.5 12 2.5C16.05 2.5 19.2 5.65 19.2 9.6C19.2 14.9 12 22 12 22Z" fill="${colorOf(options)}"/>
      <circle cx="12" cy="9.6" r="3" fill="${secondaryOf(options)}"/>
    </svg>
  `,
  seo: () => `
    <svg viewBox="0 0 48 48" fill="none">
      <rect x="5" y="4" width="38" height="31" rx="2" fill="#BDE4F1" stroke="#176BA9" stroke-width="3"/>
      <path d="M15 40H33" stroke="#176BA9" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 35V40" stroke="#176BA9" stroke-width="3" stroke-linecap="round"/>
      <text x="24" y="24" text-anchor="middle" font-size="14" font-family="Arial" font-weight="800" fill="#176BA9">SEO</text>
      <path d="M13 29H35" stroke="#176BA9" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  verified: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" fill="${colorOf(options)}"/>
      <path d="M7 12.2L10.3 15.5L17.2 8.6" stroke="${secondaryOf(options)}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  serviceCheck: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="12" fill="${secondaryOf(options)}"/>
      <path d="M6.5 12.1L10 15.5L17.8 7.8" stroke="${colorOf(options)}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  star: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5L14.9 8.4L21.4 9.35L16.7 13.9L17.8 20.35L12 17.3L6.2 20.35L7.3 13.9L2.6 9.35L9.1 8.4L12 2.5Z" fill="${colorOf(options)}"/>
    </svg>
  `,
  eye: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M2.6 12C4.7 7.8 8 5.7 12 5.7C16 5.7 19.3 7.8 21.4 12C19.3 16.2 16 18.3 12 18.3C8 18.3 4.7 16.2 2.6 12Z" stroke="${colorOf(options)}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="3.2" stroke="${colorOf(options)}" stroke-width="2"/>
      <circle cx="12" cy="12" r="1.1" fill="${colorOf(options)}"/>
    </svg>
  `,
  clock: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.4" stroke="${colorOf(options)}" stroke-width="2.2"/>
      <path d="M12 6.8V12.4L15.8 14.5" stroke="${colorOf(options)}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  chevronDown: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M7 9.5L12 14.5L17 9.5" stroke="${colorOf(options)}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  phone: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M8.2 4.2L10.1 8.5L7.9 10.2C9.2 12.9 11.1 14.8 13.8 16.1L15.5 13.9L19.8 15.8C20.35 16.05 20.65 16.65 20.5 17.25L19.8 20.15C19.65 20.8 19.05 21.2 18.4 21.15C9.8 20.55 3.45 14.2 2.85 5.6C2.8 4.95 3.2 4.35 3.85 4.2L6.75 3.5C7.35 3.35 7.95 3.65 8.2 4.2Z" fill="${colorOf(options)}"/>
    </svg>
  `,
  message: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3.6" y="4.8" width="16.8" height="12.4" rx="2.8" stroke="${colorOf(options)}" stroke-width="2"/>
      <path d="M8.3 17.2L5.4 20.1V16.7" stroke="${colorOf(options)}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8 9H16M8 13H13.5" stroke="${colorOf(options)}" stroke-width="1.9" stroke-linecap="round"/>
    </svg>
  `,
  whatsapp: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4.1 20L5.25 15.95C4.55 14.75 4.18 13.4 4.18 12C4.18 7.62 7.72 4.08 12.1 4.08C16.48 4.08 20.02 7.62 20.02 12C20.02 16.38 16.48 19.92 12.1 19.92C10.75 19.92 9.42 19.58 8.25 18.93L4.1 20Z" stroke="${colorOf(options)}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M9.1 8.6C9.35 8.1 9.55 8.05 9.9 8.05H10.45C10.62 8.05 10.82 8.1 10.93 8.38L11.62 10.05C11.72 10.28 11.68 10.48 11.5 10.68L11.05 11.2C11.68 12.32 12.55 13.1 13.75 13.72L14.32 13.02C14.48 12.82 14.72 12.75 14.95 12.85L16.58 13.62C16.82 13.73 16.92 13.9 16.9 14.18C16.83 15.18 15.98 15.9 15.05 15.9C12.4 15.9 8.2 12.38 8.2 9.72C8.2 9.28 8.8 8.78 9.1 8.6Z" fill="${colorOf(options)}"/>
    </svg>
  `,
  globe: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.4" stroke="${colorOf(options)}" stroke-width="2"/>
      <path d="M3.2 12H20.8M12 2.8C14.4 5.35 15.65 8.4 15.65 12C15.65 15.6 14.4 18.65 12 21.2C9.6 18.65 8.35 15.6 8.35 12C8.35 8.4 9.6 5.35 12 2.8Z" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  wifi: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M3.2 8.8C7.95 4.85 16.05 4.85 20.8 8.8M6.6 12.1C9.55 9.75 14.45 9.75 17.4 12.1M9.35 15.2C10.75 14.15 13.25 14.15 14.65 15.2" stroke="${colorOf(options)}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="12" cy="18.4" r="1.45" fill="${colorOf(options)}"/>
    </svg>
  `,
  conference: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="6.2" cy="6.5" r="2" stroke="${colorOf(options)}" stroke-width="1.8"/>
      <circle cx="12" cy="5.3" r="2.1" stroke="${colorOf(options)}" stroke-width="1.8"/>
      <circle cx="17.8" cy="6.5" r="2" stroke="${colorOf(options)}" stroke-width="1.8"/>
      <path d="M2.8 19.4V15.7C2.8 13.7 4.35 12.3 6.2 12.3C8.05 12.3 9.55 13.7 9.55 15.7V19.4M9.35 19.4V14.7C9.35 12.6 10.85 11.1 12 11.1C13.15 11.1 14.65 12.6 14.65 14.7V19.4M14.45 19.4V15.7C14.45 13.7 15.95 12.3 17.8 12.3C19.65 12.3 21.2 13.7 21.2 15.7V19.4" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  waitingArea: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="13" cy="5" r="1.9" stroke="${colorOf(options)}" stroke-width="1.8"/>
      <path d="M8 11.4L11.3 9.2H14.7L17.2 12.2M11.5 9.5L10.7 14.5L7.9 19.8M14.1 10L15 15.5L18.5 20M9.8 15.2H16.2" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="5" cy="5.8" r="1.4" stroke="${colorOf(options)}" stroke-width="1.5"/>
      <path d="M4.2 10.5H6.5" stroke="${colorOf(options)}" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,
  lounge: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5.5 12V8.5C5.5 7.4 6.4 6.5 7.5 6.5H16.5C17.6 6.5 18.5 7.4 18.5 8.5V12M4 12.2H20C20.9 12.2 21.5 12.9 21.5 13.8V17.2H2.5V13.8C2.5 12.9 3.1 12.2 4 12.2Z" stroke="${colorOf(options)}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M4 20V17.2M20 20V17.2" stroke="${colorOf(options)}" stroke-width="1.9" stroke-linecap="round"/>
    </svg>
  `,
  seoTool: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="10.5" cy="10.5" r="7" stroke="${colorOf(options)}" stroke-width="2"/>
      <path d="M15.8 15.8L21 21" stroke="${colorOf(options)}" stroke-width="2.2" stroke-linecap="round"/>
      <text x="10.5" y="12.8" text-anchor="middle" font-size="5.4" font-family="Arial" font-weight="800" fill="${colorOf(options)}">SEO</text>
    </svg>
  `,
  megaphone: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4 13.7H7L17.5 18V6L7 10.3H4V13.7Z" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M7.2 14L9 20M19.2 9.2L21.2 7.6M19.8 12H22M19.2 14.8L21.2 16.4" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  emailSystem: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="13" rx="1.8" stroke="${colorOf(options)}" stroke-width="1.8"/>
      <path d="M4 6.5L12 12.3L20 6.5" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="18" cy="18" r="3.1" fill="${secondaryOf(options)}" stroke="${colorOf(options)}" stroke-width="1.5"/>
      <path d="M17.1 18L18 18.8L19.5 16.9" stroke="${colorOf(options)}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  networkBackup: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M6.2 16.2H18.5C20.2 16.2 21.6 14.9 21.6 13.2C21.6 11.5 20.3 10.2 18.7 10.1C18.1 7.05 15.45 4.8 12.3 4.8C9.55 4.8 7.2 6.5 6.25 9.1C4.15 9.35 2.5 11.1 2.5 13.25C2.5 15 3.85 16.2 6.2 16.2Z" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M12 18.8V10.2M8.8 13.3L12 10.1L15.2 13.3" stroke="${colorOf(options)}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  webSetup: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="10" cy="10" r="7" stroke="${colorOf(options)}" stroke-width="1.8"/>
      <path d="M3 10H17M10 3C12 5 13 7.35 13 10C13 12.65 12 15 10 17C8 15 7 12.65 7 10C7 7.35 8 5 10 3ZM15.2 15.2L21 21" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  softwareTools: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="3.5" width="11" height="17" rx="1.8" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M6.2 7H12.5M6.2 10H12.5M6.2 13H10.2M17 7.2L19.2 9.4L17 11.6M18.8 9.4H21M17 14.8L19.2 17L17 19.2M18.8 17H21" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  cloudAccess: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M6.2 17.2H18.5C20.2 17.2 21.6 15.9 21.6 14.2C21.6 12.5 20.3 11.2 18.7 11.1C18.1 8.05 15.45 5.8 12.3 5.8C9.55 5.8 7.2 7.5 6.25 10.1C4.15 10.35 2.5 12.1 2.5 14.25C2.5 16 3.85 17.2 6.2 17.2Z" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M7.8 13.1H16.2M12 8.9V17.8" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  technicalSupport: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 4V2.5M12 21.5V20M4 12H2.5M21.5 12H20M6.35 6.35L5.3 5.3M18.7 18.7L17.65 17.65M17.65 6.35L18.7 5.3M5.3 18.7L6.35 17.65" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M8.2 14.8C7.4 14 7 13 7 12C7 9.8 8.8 8 11 8C13.2 8 15 9.8 15 12C15 13.05 14.6 14 13.95 14.7L16.2 16.95C17.65 15.6 18.5 13.65 18.5 12C18.5 8.4 15.6 5.5 12 5.5C8.4 5.5 5.5 8.4 5.5 12C5.5 13.65 6.15 15.35 7.55 16.95L8.2 14.8Z" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linejoin="round"/>
    </svg>
  `,
  meetingRoom: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="6" cy="7" r="2" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <circle cx="18" cy="7" r="2" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M3 19V15.5C3 13.8 4.2 12.5 6 12.5C7.8 12.5 9 13.8 9 15.5V19M15 19V15.5C15 13.8 16.2 12.5 18 12.5C19.8 12.5 21 13.8 21 15.5V19M9 11H15V19H9V11Z" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  washrooms: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="7" cy="4" r="1.6" stroke="${colorOf(options)}" stroke-width="1.6"/>
      <path d="M5 20L5.6 12.5L4.2 15.2M9 20L8.4 12.5L9.8 15.2M5.4 8H8.6L10.3 12.5H3.7L5.4 8Z" stroke="${colorOf(options)}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="16.5" cy="4" r="1.6" stroke="${colorOf(options)}" stroke-width="1.6"/>
      <path d="M14.3 20V8H18.7V20M14.1 12.2H18.9" stroke="${colorOf(options)}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  reception: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="12" width="18" height="7" rx="1.2" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M6 12V9.8C6 8.3 7.2 7.1 8.7 7.1H15.3C16.8 7.1 18 8.3 18 9.8V12M9 15.5H15" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="12" cy="15.5" r="1.8" stroke="${colorOf(options)}" stroke-width="1.4"/>
      <circle cx="12" cy="4.1" r="1.6" stroke="${colorOf(options)}" stroke-width="1.5"/>
    </svg>
  `,
  internetTower: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 10L7.8 21M12 10L16.2 21M9.2 15.5H14.8M8 21H16" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M8.2 7.8C7.15 6.75 7.15 5.05 8.2 4M15.8 7.8C16.85 6.75 16.85 5.05 15.8 4M5.4 10.4C3.8 8.4 3.8 5.1 5.4 3.1M18.6 10.4C20.2 8.4 20.2 5.1 18.6 3.1" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="12" cy="10" r="1.6" fill="${colorOf(options)}"/>
    </svg>
  `,
  customerSupport: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4.5 13V11C4.5 6.9 7.6 4 12 4C16.4 4 19.5 6.9 19.5 11V13" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="3.4" y="11.5" width="3.4" height="6" rx="1.2" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <rect x="17.2" y="11.5" width="3.4" height="6" rx="1.2" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M19.2 17.2C18.5 19.3 16.8 20.4 14.3 20.4H12.6" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round"/>
    </svg>
  `,
  officeSetup: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M3.5 21V7.5H10V21M10 21V3.5H17V21M17 21V10H21V21M2.5 21H22" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M6 10H7.5M6 13H7.5M6 16H7.5M12.8 7H14.2M12.8 10H14.2M12.8 13H14.2M12.8 16H14.2" stroke="${colorOf(options)}" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `,
  analyticsSetup: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="14" rx="1.4" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M7 15V11M12 15V8M17 15V10M6 20H18M12 18V20" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M6.8 8.4L10.4 10.4L14.2 7.8L17.4 8.8" stroke="${colorOf(options)}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  adPlatform: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3.3" y="4" width="17.4" height="13" rx="1.4" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M7 8H13M7 11H17M7 14H12M8 21H16M12 17V21" stroke="${colorOf(options)}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M15.2 7.2L17.2 9.2L19 6.2" stroke="${colorOf(options)}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  availability: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="7" cy="5.5" r="2" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M3.5 18V14.5C3.5 12.8 4.8 11.5 7 11.5C9.2 11.5 10.5 12.8 10.5 14.5V18" stroke="${colorOf(options)}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M14 6H21M14 11H21M14 16H21" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  creditCard: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5.2" width="18" height="13.6" rx="2" stroke="${colorOf(options)}" stroke-width="1.9"/>
      <path d="M3.8 9.2H20.2" stroke="${colorOf(options)}" stroke-width="1.9"/>
      <path d="M6.5 15H12.5M17 15H18.2" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  bank: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M3.5 9.2L12 4L20.5 9.2V11H3.5V9.2Z" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M5 11V18M9.7 11V18M14.3 11V18M19 11V18M3.8 20H20.2M4.5 18H19.5" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  upi: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5 5V12.5C5 16.1 7.9 19 11.5 19H13.2" stroke="${colorOf(options)}" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M14.2 5L19 9.8L14.2 14.6M18.7 9.8H10.2" stroke="${colorOf(options)}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  cash: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="6.8" width="18" height="11" rx="1.7" stroke="${colorOf(options)}" stroke-width="1.9"/>
      <circle cx="12" cy="12.3" r="2.6" stroke="${colorOf(options)}" stroke-width="1.7"/>
      <path d="M5.5 9.5H7.4M16.6 14.8H18.5" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  calendar: options => `
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="5.5" width="16" height="15" rx="1.8" stroke="${colorOf(options)}" stroke-width="1.8"/>
      <path d="M8 3.5V7.5M16 3.5V7.5M4.8 10H19.2" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  usefulInfo: options => `
    <svg viewBox="0 0 32 32" fill="none">
      <path d="M4.5 5.8C4.5 4.7 5.55 3.9 6.6 4.2L15.5 6.7V27.5L6.45 24.9C5.6 24.65 4.5 23.7 4.5 22.55V5.8Z" stroke="${colorOf(options)}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M27.5 5.8C27.5 4.7 26.45 3.9 25.4 4.2L16.5 6.7V27.5L25.55 24.9C26.4 24.65 27.5 23.7 27.5 22.55V5.8Z" stroke="${colorOf(options)}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M8.8 10.5L12.2 11.5M8.8 15.1L12.2 16.1M8.8 19.7L12.2 20.7M20 11L23.4 10M20 15.6L23.4 14.6" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M24.2 18.2V24M21.3 21.1H27.1" stroke="${colorOf(options)}" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
};
