const projects = [
  {
    id: '01',
    title: 'PIXELMM LSPOSED',
    category: 'ANDROID CUSTOMIZATION',
    status: 'RELEASED V0.3.0 · TESTED ON ONE DEVICE',
    description:
      'An LSPosed module that gives Xiaomi HyperOS SystemUI the Pixel-style squiggly media progress bar, without modifying /system.',
    features: [
      'Hooks SystemUI at runtime via reflection and installs its existing SquigglyProgress drawable as the media seekbar',
      'Wave animates only while playing, flattens when paused or scrubbing, with rounded track ends',
      'Failed hooks are skipped instead of crashing SystemUI; verified on one device/ROM — Control Center not supported yet',
    ],
    tags: ['JAVA', 'LSPOSED', 'XPOSED API', 'REFLECTION', 'ANDROID / HYPEROS'],
    url: 'https://github.com/sabinaya-404/pixelmm-lsposed',
  },
  {
    id: '02',
    title: 'BITCHORD LOCAL SERVER',
    category: 'BACKEND / SELF-HOSTED',
    status: 'WORKING LOCALLY · STILL TESTING',
    description:
      'A lightweight Python server that exposes your own music library to a BitChord client over your local network — no transcoding, original files only.',
    features: [
      'Scans and searches your local music library, with manifest, search, stream metadata, and artwork endpoints',
      'Serves original audio with HTTP byte-range support, including lossless metadata for FLAC tracks',
      'Automated tests included; Android playback verified over Tailscale — client seeking still to verify',
    ],
    tags: ['PYTHON', 'HTTP', 'TINYTAG', 'SELF-HOSTED'],
    url: 'https://github.com/sabinaya-404/bitchord-local-server',
  },
  {
    id: '03',
    title: 'WINDOCK',
    category: 'DESKTOP / WINDOWS',
    status: 'PRIVATE · PRE-ALPHA · IN PROGRESS',
    description:
      'A native Windows dock with macOS-style icon magnification, written in C++17 with Win32 and Direct2D. Still learning native desktop development through this one.',
    features: [
      'Translucent layered-window panel with real shell icons and spring-based magnification under the pointer',
      'Click launches apps with a bounce; running indicators, click-to-activate, and genie minimize/restore',
      'Working settings window with INI persistence; real blur and multi-monitor support are still open questions',
    ],
    tags: ['C++17', 'WIN32 API', 'DIRECT2D', 'CMAKE', 'NINJA'],
    url: null,
    privateNote: 'PRIVATE REPO — NOT PUBLISHED',
  },
  {
    id: '04',
    title: 'PORTFOLIO MANAGEMENT SYSTEM',
    category: 'WEB / DATABASE',
    status: 'IMPLEMENTED LOCALLY · COLLEGE PROJECT',
    description:
      'A web application for managing demat accounts, holdings, companies, and IPO news, built with procedural PHP and MySQL for local XAMPP use.',
    features: [
      'Session-based registration and login, password reset, and multiple demat account management',
      'Holdings CRUD with purchase/current value tracking and profit/loss calculations',
      'Admin panel for companies, IPO/news publishing, user roles, and reports — a college project, not production-ready',
    ],
    tags: ['HTML', 'CSS', 'JAVASCRIPT', 'PHP', 'MYSQL'],
    url: 'https://github.com/sabinaya-404/portfolio-management-system',
  },
  {
    id: '05',
    title: 'LINUX SYSTEM DASHBOARD',
    category: 'SYSTEMS / C',
    status: 'IN PROGRESS · STILL BUILDING',
    description:
      'A zero-dependency Linux system monitor written in pure C from scratch, while I learn C and Linux internals by building it.',
    features: [
      'Reads /proc and /sys for CPU, memory/swap, disk, network rates, thermal sensors, and top processes',
      'Terminal UI dashboard with ANSI escapes, plus a built-in HTTP server serving real-time JSON',
      'Still building it as a personal project — some of this is new territory for me',
    ],
    tags: ['C', 'LINUX', '/PROC', '/SYS', 'POSIX SOCKETS', 'HTTP'],
    url: 'https://github.com/sabinaya-404/Linux_System_Dashboard',
  },
  {
    id: '06',
    title: 'TINYSYS',
    category: 'SCRIPTING / WINDOWS',
    status: 'WORKING SCRIPT · C REWRITE PLANNED',
    description:
      'A small Windows system-information utility written in Python using only the standard library. Made out of boredom, while really wanting to write C.',
    features: [
      'Reports OS, hostname, user, CPU, RAM, system drive usage, and uptime from the command line',
      'RAM via the Windows API GlobalMemoryStatusEx through ctypes; uptime via PowerShell last-boot time',
      'Runs once and exits, Windows and system drive only — a C rewrite is planned, not done',
    ],
    tags: ['PYTHON', 'WINDOWS', 'CLI', 'CTYPES'],
    url: 'https://github.com/sabinaya-404/TinySys',
  },
]

export default projects
