import heroAndroidLab from '../assets/images/hero_android_lab_1797791289873.jpg';
import devicePocoF3Gt from '../assets/images/device_poco_f3_gt_1797791289919.jpg';
import deviceRedmiK40 from '../assets/images/device_redmi_k40_1797791291393.jpg';
import projectHardwareMacro from '../assets/images/project_hardware_macro_1797791289334.jpg';
import rawReadme from '../../README.md?raw';

export const PROFILE = {
  displayName: 'ABROHIM',
  wordmark: 'abrohim',
  username: 'abrohim0786',
  role: 'Android Keyboard Modder · Zero-PC Cloud CI/CD Architect',
  location: 'Mobile-First · GitHub Actions',
  quote: "Don't flash what's ready — build what didn't exist.",
  telegramHandle: '@abrohim786',
  telegramUrl: 'https://t.me/abrohim786',
  githubUrl: 'https://github.com/abrohim0786',
  spokenLanguages: 'English · Hindi / Hinglish · Bengali / Benglish',
  heroImage: heroAndroidLab,
  typingLines: [
    'Neo RGB Android Keyboards · PixelBoard & bkey-keyboard',
    'Zero-PC Mobile-First GitHub Actions CI/CD Architect',
    'Android Internals · OrangeFox, TWRP, DumprX & GSI',
    'AI Media & Voice Labs · rea-video & mimvox',
  ],
  rawReadme,
};

export interface FocusItem {
  number: string;
  title: string;
  detail: string;
}

export const CORE_CAPABILITIES: FocusItem[] = [
  {
    number: '01.',
    title: 'Android Keyboard Modding',
    detail:
      'Hardware-accelerated Neo RGB LED themes, custom unicode fonts, swipe gestures, and Benglish (bn-IN) language support with automated APK builds.',
  },
  {
    number: '02.',
    title: 'Zero-PC Cloud CI/CD',
    detail:
      'Builds, compiles, and ships production Android APKs, custom recoveries, and firmware workflows directly from mobile and GitHub Actions without a desktop PC.',
  },
  {
    number: '03.',
    title: 'Android Internals & Recovery',
    detail:
      'Automated OrangeFox and TWRP cloud builders, DumprX OEM firmware dumping, GSIMaker pipelines, KernelSU, and device-tree engineering.',
  },
];

export const ACTIVE_DOMAINS: FocusItem[] = [
  {
    number: '01.',
    title: 'Android Internals',
    detail: 'System image extraction, DumprX workflows, aospdtgen, GSI creation, and custom kernels.',
  },
  {
    number: '02.',
    title: 'Custom Recovery',
    detail: 'OrangeFox and TWRP cloud compilation pipelines with maintained device trees.',
  },
  {
    number: '03.',
    title: 'AI Media & Voice Labs',
    detail: 'Shot-by-shot video reverse-engineering (rea-video) and local multilingual voice cloning (mimvox).',
  },
];

export interface DeviceItem {
  id: string;
  name: string;
  codename: string;
  platform: string;
  architecture: string;
  image?: string;
  focusAreas: string[];
  verifyCommand: string;
  note: string;
}

export const DEVICES: DeviceItem[] = [
  {
    id: 'poco-f3-gt',
    name: 'POCO F3 GT',
    codename: 'aresin',
    platform: 'MediaTek Dimensity 1200',
    architecture: 'MTK',
    image: devicePocoF3Gt,
    focusAreas: [
      'TWRP Device Tree Development',
      'Kernel Builds & Bring-up',
      'GitHub Actions CI Recovery Builds',
    ],
    verifyCommand: 'fastboot getvar product\n# expected: aresin',
    note: 'Legacy hardware target maintained for TWRP tree, kernel, and automated CI builds.',
  },
  {
    id: 'redmi-k40-gaming',
    name: 'Redmi K40 Gaming',
    codename: 'ares',
    platform: 'MediaTek Dimensity 1200',
    architecture: 'MTK',
    image: deviceRedmiK40,
    focusAreas: [
      'Device Tree Maintenance',
      'Custom Recovery Builds',
      'MTK Dimensity 1200 Testing',
    ],
    verifyCommand: 'fastboot getvar product\n# expected: ares',
    note: 'Sibling Dimensity 1200 target for device tree and custom recovery builds.',
  },
  {
    id: 'oneplus-15r-ace-6t',
    name: 'OnePlus 15R / Ace 6T',
    codename: 'macan',
    platform: 'OrangeFox Recovery',
    architecture: 'Device Tree',
    focusAreas: [
      'OrangeFox Recovery Device-Tree',
      'Cloud CI/CD Recovery Compilation',
    ],
    verifyCommand: 'fastboot getvar product\n# expected: macan',
    note: 'Dedicated OrangeFox Recovery device-tree target in the legacy hardware vault.',
  },
];

export interface ProjectItem {
  id: string;
  repoName: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  category: string;
  relatedTools: string[];
  featuredImage?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pixelboard',
    repoName: 'PixelBoard',
    title: 'PixelBoard',
    subtitle: 'Neo RGB Android Keyboard Mod',
    description:
      'Android Keyboard Mod featuring a hardware-accelerated Neo RGB LED Theme, Long-Press Full RGB Overdrive, 6 Swipe Gestures, 13 Offline Stylish Unicode Fonts, Auto Emoji, and automated GitHub Actions Full-APK CI builds.',
    url: 'https://github.com/abrohim0786/PixelBoard',
    category: 'Android Mod',
    relatedTools: ['Java', 'Kotlin', 'Android Studio', 'Gradle', 'GitHub Actions'],
    featuredImage: projectHardwareMacro,
  },
  {
    id: 'bkey-keyboard',
    repoName: 'bkey-keyboard',
    title: 'bkey-keyboard',
    subtitle: 'BlackBerry-Style Keyboard + Benglish',
    description:
      'Open-source BlackBerry-style Android keyboard fork upgraded with Benglish (bn-IN) language support, a custom 5-mode Neo RGB LED engine, and multi-flavor APK CI builds.',
    url: 'https://github.com/abrohim0786/bkey-keyboard',
    category: 'Android Mod',
    relatedTools: ['Java', 'Kotlin', 'Gradle', 'GitHub Actions'],
  },
  {
    id: 'orangefox-builder-2025',
    repoName: 'OrangeFox-Recovery-Builder-2025',
    title: 'OrangeFox-Recovery-Builder-2025',
    subtitle: 'Zero-PC Recovery Pipeline · 7+ forks',
    description:
      'Automated zero-PC GitHub Actions cloud pipeline for compiling OrangeFox Recovery images directly in the cloud.',
    url: 'https://github.com/abrohim0786/OrangeFox-Recovery-Builder-2025',
    category: 'Cloud CI/CD',
    relatedTools: ['OrangeFox', 'GitHub Actions', 'Bash', 'Clang', 'ccache'],
  },
  {
    id: 'twrp-builder-2025',
    repoName: 'TWRP-Recovery-Builder-2025',
    title: 'TWRP-Recovery-Builder-2025',
    subtitle: 'One-Click Cloud Builder · 7+ forks',
    description:
      'One-click GitHub Actions cloud builder for compiling custom TWRP recovery images without a desktop PC.',
    url: 'https://github.com/abrohim0786/TWRP-Recovery-Builder-2025',
    category: 'Cloud CI/CD',
    relatedTools: ['TWRP', 'GitHub Actions', 'Bash', 'Makefile'],
  },
  {
    id: 'action-firmware-dumper',
    repoName: 'Action-Firmware-Dumper',
    title: 'Action-Firmware-Dumper',
    subtitle: 'DumprX Cloud Workflow',
    description:
      'Automated Android OEM firmware dumping workflow powered by DumprX inside GitHub Actions.',
    url: 'https://github.com/abrohim0786/Action-Firmware-Dumper',
    category: 'Android Internals',
    relatedTools: ['DumprX', 'GitHub Actions', 'Bash', 'Linux'],
  },
  {
    id: 'gsimaker',
    repoName: 'GSIMaker',
    title: 'GSIMaker',
    subtitle: 'Automated GSI Builder',
    description:
      'Automated Generic System Image (GSI) creation workflow for Android builds.',
    url: 'https://github.com/abrohim0786/GSIMaker',
    category: 'Android Internals',
    relatedTools: ['GSI', 'AOSP', 'Bash', 'GitHub Actions'],
  },
  {
    id: 'rea-video',
    repoName: 'rea-video',
    title: 'rea-video',
    subtitle: 'AI Video Analysis Lab',
    description: 'AI shot-by-shot video reverse-engineering lab.',
    url: 'https://github.com/abrohim0786/rea-video',
    category: 'AI Media',
    relatedTools: ['Python', 'FFmpeg', 'OpenCV'],
  },
  {
    id: 'mimvox',
    repoName: 'mimvox',
    title: 'mimvox',
    subtitle: 'Multilingual Voice Cloning Lab',
    description: 'Local multilingual voice cloning lab.',
    url: 'https://github.com/abrohim0786/mimvox',
    category: 'AI Voice',
    relatedTools: ['Python', 'FFmpeg', 'Linux'],
  },
];

export type ToolboxCategory = 'All' | 'Languages' | 'Platforms & Tools' | 'Internals Vault';

export interface ToolboxItem {
  name: string;
  category: Exclude<ToolboxCategory, 'All'>;
  context: string;
}

export const TOOLBOX_CATEGORIES: ToolboxCategory[] = [
  'All',
  'Languages',
  'Platforms & Tools',
  'Internals Vault',
];

export const TOOLBOX_ITEMS: ToolboxItem[] = [
  { name: 'Java', category: 'Languages', context: 'Android keyboard & framework development' },
  { name: 'Kotlin', category: 'Languages', context: 'Modern Android app & mod engineering' },
  { name: 'Python', category: 'Languages', context: 'AI media pipelines & automation tooling' },
  { name: 'C', category: 'Languages', context: 'Kernel & low-level Android components' },
  { name: 'C++', category: 'Languages', context: 'Native recovery & platform tooling' },
  { name: 'Bash / Shell', category: 'Languages', context: 'Cloud CI/CD scripts & recovery builders' },
  { name: 'Makefile', category: 'Languages', context: 'Android device tree & build configs' },

  { name: 'Android Studio', category: 'Platforms & Tools', context: 'Android project engineering' },
  { name: 'Gradle', category: 'Platforms & Tools', context: 'Multi-flavor APK & CI builds' },
  { name: 'GitHub Actions', category: 'Platforms & Tools', context: 'Zero-PC cloud compilation pipelines' },
  { name: 'Git', category: 'Platforms & Tools', context: 'Source control & fork management' },
  { name: 'Linux', category: 'Platforms & Tools', context: 'CI runners & Android build environment' },
  { name: 'Termux', category: 'Platforms & Tools', context: 'Mobile-first development workflow' },
  { name: 'AOSP', category: 'Platforms & Tools', context: 'Android Open Source Project' },
  { name: 'GSI', category: 'Platforms & Tools', context: 'Generic System Image workflows' },
  { name: 'KernelSU', category: 'Platforms & Tools', context: 'Kernel-level Android tooling' },
  { name: 'TWRP', category: 'Platforms & Tools', context: 'Custom recovery images & trees' },
  { name: 'OrangeFox', category: 'Platforms & Tools', context: 'Custom recovery cloud builds' },
  { name: 'FFmpeg', category: 'Platforms & Tools', context: 'Video & audio processing lab' },
  { name: 'OpenCV', category: 'Platforms & Tools', context: 'Shot-by-shot video analysis' },

  { name: 'adb', category: 'Internals Vault', context: 'Android Debug Bridge' },
  { name: 'fastboot', category: 'Internals Vault', context: 'Bootloader & partition flashing' },
  { name: 'DumprX', category: 'Internals Vault', context: 'OEM firmware dumping' },
  { name: 'aospdtgen', category: 'Internals Vault', context: 'Device tree generation' },
  { name: 'GSIMaker', category: 'Internals Vault', context: 'Automated GSI image creation' },
  { name: 'Clang', category: 'Internals Vault', context: 'Android compiler toolchain' },
  { name: 'ccache', category: 'Internals Vault', context: 'Build cache acceleration' },
];
