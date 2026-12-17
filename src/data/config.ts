import { repos } from './repos.js';

export interface TestedSetup {
  board: string;
  os: string;
  // Community report, for setups tested by users rather than the maintainer:
  // its public URL, or true for a report received privately (e.g. by email)
  communityReport?: string | true;
}

export interface HardwarePlatform {
  arch: string;
  // Short caveat shown next to the architecture
  note?: string;
  // Boards expected to work on this architecture
  boards: string;
  // Setups actually tested, by the maintainer or the community
  tested: TestedSetup[];
  incoming: boolean;
}

export const installCmd = 'curl -fsSL https://odio.love/install | bash';

export const supportedOs = 'Raspberry Pi OS Lite (Trixie), Debian 13 or Ubuntu 26.04';

export const hardwarePlatforms: HardwarePlatform[] = [
  {
    arch: 'armv6l',
    note: '800 MHz recommended',
    boards: 'Pi B · B+ · Zero · Zero W',
    tested: [
      { board: 'Raspberry Pi B', os: 'Raspberry Pi OS Lite (Trixie)' },
      { board: 'Raspberry Pi B+', os: 'Raspberry Pi OS Lite (Trixie)' },
      { board: 'Raspberry Pi Zero', os: 'Raspberry Pi OS Lite (Trixie)', communityReport: true },
    ],
    incoming: false,
  },
  {
    arch: 'armv7',
    note: 'Trixie ≥ 13.4',
    boards: 'Pi 2 · Pi 3 (32-bit OS)',
    tested: [
      { board: 'Raspberry Pi 2B', os: 'Raspberry Pi OS Lite (Trixie ≥ 13.4)' },
      { board: 'Raspberry Pi 3B+', os: 'Raspberry Pi OS Lite (Trixie ≥ 13.4)' },
    ],
    incoming: false,
  },
  {
    arch: 'arm64',
    boards: 'Pi 3 · 4 · 5 · Zero 2 W · Radxa Zero 3W',
    tested: [
      { board: 'Raspberry Pi 3B+', os: 'Raspberry Pi OS Lite (Trixie)' },
      { board: 'Raspberry Pi 4', os: 'Raspberry Pi OS (Trixie)', communityReport: 'https://github.com/b0bbywan/odios/discussions/122' },
      { board: 'Radxa Zero 3W', os: 'Debian 13 (Trixie)', communityReport: 'https://github.com/b0bbywan/odios/issues/105' },
    ],
    incoming: false,
  },
  {
    arch: 'x86-64',
    boards: 'Desktop · NAS',
    tested: [
      { board: 'Desktop', os: 'Debian 13 Gnome' },
      { board: 'Desktop', os: 'Fedora ≥ 43 (manual install)' },
      { board: 'NAS', os: 'OpenMediaVault 8' },
    ],
    incoming: false,
  },
];

export const imagerManifestUrl = 'https://odio.love/odio.rpi-imager-manifest';

const numberWords = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
  'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
  'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
];

export const ecosystemCountLabel: string = (() => {
  const n = repos.length;
  const w = numberWords[n] ?? String(n);
  return w.charAt(0).toUpperCase() + w.slice(1);
})();
