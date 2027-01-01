import { Bluetooth, Headphones, Airplay, Speaker, Share2, Disc, Wifi, House, Smartphone, Remote, MonitorPlay, Settings } from '../icons';

export type IconComponent = (props: Record<string, unknown>) => unknown;

export interface Feature {
  id: string;
  name: string;
  desc: string;
  icon: IconComponent;
  docs: string;
}

export const features: Feature[] = [
  {
    id: 'bluetooth',
    name: 'Bluetooth Audio',
    desc: 'Works like any commercial speaker, in aptX or aptX HD with phones that support it. Control power and pairing from the UI, PWA or Home Assistant.',
    icon: Bluetooth,
    docs: '/guides/bluetooth/',
  },
  {
    id: 'bluetooth-out',
    name: 'Bluetooth Output',
    desc: 'Route any source (Spotify, AirPlay, CD, MPD) to a Bluetooth speaker or headphones. Scan, pair, select it as output, with volume sync over AVRCP.',
    icon: Headphones,
    docs: '/guides/bluetooth-output/',
  },
  {
    id: 'airplay',
    name: 'AirPlay 2',
    desc: 'Stream from any Apple device directly to your Pi with zero configuration.',
    icon: Airplay,
    docs: '/guides/airplay/',
  },
  {
    id: 'multiroom',
    name: 'Multi-room',
    desc: 'Snapcast integration for perfectly synchronized audio across every room.',
    icon: Speaker,
    docs: '/guides/snapcast/',
  },
  {
    id: 'upnp',
    name: 'UPnP / DLNA',
    desc: 'Full UPnP renderer and server via upmpdcli — works with every media client.',
    icon: Share2,
    docs: '/guides/dlna/',
  },
  {
    id: 'cd',
    name: 'CD & USB Auto-play',
    desc: 'Insert a disc or USB drive — playback starts automatically with full metadata and cover art via GnuDB and MusicBrainz. Replay or eject it from the web UI.',
    icon: Disc,
    docs: '/guides/audio-cd/',
  },
  {
    id: 'network',
    name: 'Network Streaming',
    desc: 'PulseAudio TCP sink — any Linux machine running PulseAudio or PipeWire streams to the Pi natively, no extra client needed.',
    icon: Wifi,
    docs: '/guides/network-audio/',
  },
  {
    id: 'ha',
    name: 'Home Assistant',
    desc: 'Not just a media player card. Services, outputs, Bluetooth, power: complete odio stack as native HA entities.',
    icon: House,
    docs: '/guides/home-assistant/',
  },
  {
    id: 'pwa',
    name: 'PWA Interface',
    desc: 'One installable web app for every node: it finds them on your network, shows what each one plays, and controls playback or opens its full UI.',
    icon: Smartphone,
    docs: '/guides/pwa/',
  },
  {
    id: 'remote',
    name: 'Remote Controls',
    desc: 'Play/pause, skip and volume from your TV remote over HDMI-CEC, an IR receiver, GPIO buttons or a Bluetooth / USB remote.',
    icon: Remote,
    docs: '/control/remote/',
  },
  {
    id: 'local-screen',
    name: 'Local Screen',
    desc: 'Plug a screen or a touchscreen into the node and the web UI shows up on it. Experimental, arm64 and x86-64.',
    icon: MonitorPlay,
    docs: '/control/local-screen/',
  },
  {
    id: 'settings',
    name: 'Settings Page',
    desc: 'Upgrades, Audio HAT, streaming sign-ins and optional components, from the web UI.',
    icon: Settings,
    docs: '/operations/settings/',
  },
];
