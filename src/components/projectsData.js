const projects = [
  {
    id: '01',
    title: 'PIXELMM LSPOSED',
    category: 'ANDROID CUSTOMIZATION',
    status: 'RELEASED V0.3.0',
    description:
      'Pixel-style squiggly media bar for Xiaomi HyperOS, hooked into SystemUI at runtime. Tested on one device/ROM.',
    details: [
      'Hooks SystemUI at runtime via reflection',
      'Reuses the existing SquigglyProgress drawable as the seekbar',
      'No modification to /system',
    ],
    tags: ['JAVA', 'LSPOSED', 'REFLECTION', 'HYPEROS'],
    url: 'https://github.com/sabinaya-404/pixelmm-lsposed',
  },
  {
    id: '02',
    title: 'BITCHORD LOCAL SERVER',
    category: 'BACKEND / SELF-HOSTED',
    status: 'WORKING · STILL TESTING',
    description:
      'Self-hosted Python server that streams your own music library to BitChord over your network. Original files only.',
    details: [
      'Scans and searches your local music library',
      'Serves original audio files, no transcoding',
      'HTTP byte-range support for seeking in the client',
    ],
    tags: ['PYTHON', 'HTTP', 'SELF-HOSTED'],
    url: 'https://github.com/sabinaya-404/bitchord-local-server',
    website: 'https://bitaddon.pages.dev/',
  },
  {
    id: '03',
    title: 'PORTFOLIO MANAGEMENT SYSTEM',
    category: 'WEB / DATABASE',
    status: 'COLLEGE PROJECT',
    description:
      'PHP/MySQL app for demat accounts, holdings, companies and IPO news. Local XAMPP project, not production-ready.',
    details: [
      'Manage multiple demat accounts',
      'Track stock holdings and company information',
      'Monitor upcoming IPOs from an admin panel',
    ],
    tags: ['PHP', 'MYSQL', 'JAVASCRIPT'],
    url: 'https://github.com/sabinaya-404/portfolio-management-system',
  },
  {
    id: '04',
    title: 'LINUX SYSTEM DASHBOARD',
    category: 'SYSTEMS / C',
    status: 'IN PROGRESS',
    description:
      'Zero-dependency C monitor reading /proc and /sys, with a terminal UI and HTTP dashboard. Still building it.',
    details: [
      'Live CPU, memory, disk I/O, network and process info',
      'Terminal UI and HTTP dashboard',
    ],
    tags: ['C', 'LINUX', '/PROC · /SYS'],
    url: 'https://github.com/sabinaya-404/Linux_System_Dashboard',
  },
  {
    id: '05',
    title: 'TINYSYS',
    category: 'SCRIPTING / WINDOWS',
    status: 'WORKING SCRIPT',
    description:
      'Tiny Python CLI that prints Windows system info using only the standard library. A C rewrite is planned.',
    details: [
      'Prints OS, hostname, user, CPU, RAM, drive usage and uptime',
      'Python standard library only',
      'C rewrite planned, not done',
    ],
    tags: ['PYTHON', 'WINDOWS', 'CLI'],
    url: 'https://github.com/sabinaya-404/TinySys',
  },
  {
    id: '06',
    title: 'MOTIONART',
    category: 'ANDROID CUSTOMIZATION',
    status: 'RELEASED V1.0.0',
    description:
      'Animated music artwork for the HyperOS lock-screen media player, hooked into SystemUI at runtime. Tested on one device/ROM.',
    details: [
      'Swaps the static lock-screen cover for animated artwork',
      'Downloads MP4/HLS clips and transcodes them into a looping GIF on-device',
      'Falls back to baked zoom/pan motion, then the static cover',
      'Keeps an encrypted artwork cache and restores stock artwork on failure',
      'No modification to /system, can be switched off anytime',
    ],
    tags: ['JAVA', 'LSPOSED', 'HYPEROS', 'BINDER'],
    url: 'https://github.com/sabinaya-404/MotionArt',
  },
]

export default projects
