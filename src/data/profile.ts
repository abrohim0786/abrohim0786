import heroAndroidLab from '../assets/images/hero_android_lab_1797791289873.jpg';
import devicePocoF3Gt from '../assets/images/device_poco_f3_gt_1797791289919.jpg';
import deviceRedmiK40 from '../assets/images/device_redmi_k40_1797791291393.jpg';
import projectHardwareMacro from '../assets/images/project_hardware_macro_1797791289334.jpg';
import rawReadme from '../../README.md?raw';

export const PROFILE = {
  displayName: 'ABROHIM',
  wordmark: 'abrohim',
  username: 'abrohim0786',
  role: 'Android Keyboard Engineer · Neo RGB UI Architect',
  location: 'Zero-PC Mobile-First Cloud CI',
  quote: "Don't flash what's ready — build what didn't exist.",
  telegramHandle: '@abrohim786',
  telegramUrl: 'https://t.me/abrohim786',
  githubUrl: 'https://github.com/abrohim0786',
  spokenLanguages: 'English · Hindi / Hinglish · Bengali / Benglish',
  heroImage: heroAndroidLab,
  typingLines: [
    'Neo RGB LED Android Keyboards · PixelBoard',
    'Benglish (bn-IN) IME Engineering · bkey-keyboard',
    'Zero-PC GitHub Actions Full-APK CI/CD Pipelines',
    'Mobile-First Android DevOps · Phone to Production',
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
    title: 'Android IME & UI Mods',
    detail:
      'Hardware-accelerated Neo RGB LED engines, live voice bars, swipe gestures, offline Unicode fonts, and Benglish (bn-IN) language support.',
  },
  {
    number: '02.',
    title: 'Zero-PC GitHub Actions CI',
    detail:
      'Designs, mods, compiles, and ships production Android APKs directly from an Android phone and GitHub Actions cloud pipelines without a desktop PC.',
  },
  {
    number: '03.',
    title: 'Android Internals & Termux',
    detail:
      'Mobile-first workflow combining Termux, shell automation, AOSP knowledge, KernelSU, and Clang toolchains.',
  },
];

export const ACTIVE_DOMAINS: FocusItem[] = [
  {
    number: '01.',
    title: 'Handle & Community',
    detail: '@abrohim0786 on GitHub · @abrohim786 on Telegram.',
  },
  {
    number: '02.',
    title: 'Flagship Focus',
    detail: 'PixelBoard and bkey-keyboard — Android IME, Neo RGB UI, custom fonts, and gesture engines.',
  },
  {
    number: '03.',
    title: 'Languages Spoken',
    detail: 'English · Hindi / Hinglish · Bengali / Benglish.',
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
    platform: 'Dimensity 1200',
    architecture: 'MTK',
    image: devicePocoF3Gt,
    focusAreas: ['Android Hardware Vault', 'Dimensity 1200 Target'],
    verifyCommand: 'fastboot getvar product\n# expected: aresin',
    note: 'Archived hardware platform in the legacy Android vault.',
  },
  {
    id: 'redmi-k40-gaming',
    name: 'Redmi K40 Gaming',
    codename: 'ares',
    platform: 'Dimensity 1200',
    architecture: 'MTK',
    image: deviceRedmiK40,
    focusAreas: ['Android Hardware Vault', 'Dimensity 1200 Target'],
    verifyCommand: 'fastboot getvar product\n# expected: ares',
    note: 'Sibling Dimensity 1200 device in the legacy Android vault.',
  },
  {
    id: 'oneplus-15r-ace-6t',
    name: 'OnePlus 15R / Ace 6T',
    codename: 'macan',
    platform: 'Legacy Vault',
    architecture: 'Android',
    focusAreas: ['Android Hardware Vault'],
    verifyCommand: 'fastboot getvar product\n# expected: macan',
    note: 'Included in the collapsible legacy Android hardware vault.',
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
  highlights: string[];
  featuredImage?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pixelboard',
    repoName: 'PixelBoard',
    title: 'PixelBoard',
    subtitle: 'Hardware-Accelerated RGB & Offline Fonts',
    description:
      'Next-Gen Android Keyboard Mod with Hardware-Accelerated RGB & Offline Fonts.',
    url: 'https://github.com/abrohim0786/PixelBoard',
    category: 'Flagship Build',
    relatedTools: ['Java', 'Kotlin', 'Android Studio', 'Gradle', 'GitHub Actions'],
    highlights: [
      'Neo RGB LED Theme (waves, tap ripples, swipe trails)',
      'Long-Press Full RGB LED Overdrive',
      '6 Power Swipe Gestures & Auto Emoji Suggestions',
      '13 Offline Stylish Unicode Fonts & Automated Full-APK CI',
    ],
    featuredImage: projectHardwareMacro,
  },
  {
    id: 'bkey-keyboard',
    repoName: 'bkey-keyboard',
    title: 'bkey-keyboard',
    subtitle: 'Benglish (bn-IN) & Custom RGB Engine',
    description:
      'BlackBerry-Style Gesture Keyboard Upgraded with Benglish (bn-IN) & Custom RGB Engine.',
    url: 'https://github.com/abrohim0786/bkey-keyboard',
    category: 'Flagship Build',
    relatedTools: ['Java', 'Kotlin', 'Gradle', 'GitHub Actions'],
    highlights: [
      'Native Benglish (bn-IN) with ₹ currency & bn-IN voice',
      '5-Mode Neo RGB LED: Neo Wave, Tap Wave, Breathing, Diagonal, Static',
      '4 Neon Palettes & Live RGB Voice Bars',
      'Multi-Flavor APK CI Builds on GitHub Actions',
    ],
  },
];

export type ToolboxCategory = 'All' | 'Core Stack' | 'Internals Vault';

export interface ToolboxItem {
  name: string;
  category: Exclude<ToolboxCategory, 'All'>;
  context: string;
}

export const TOOLBOX_CATEGORIES: ToolboxCategory[] = [
  'All',
  'Core Stack',
  'Internals Vault',
];

export const TOOLBOX_ITEMS: ToolboxItem[] = [
  { name: 'Java', category: 'Core Stack', context: 'Android keyboard & IME development' },
  { name: 'Kotlin', category: 'Core Stack', context: 'Modern Android UI & mod architecture' },
  { name: 'Android Studio', category: 'Core Stack', context: 'Android project structure & tooling' },
  { name: 'Gradle', category: 'Core Stack', context: 'Multi-flavor APK & CI builds' },
  { name: 'GitHub Actions', category: 'Core Stack', context: 'Zero-PC cloud APK CI/CD pipelines' },
  { name: 'Git', category: 'Core Stack', context: 'Source control & release management' },
  { name: 'Linux', category: 'Core Stack', context: 'CI runners & build environments' },
  { name: 'Termux', category: 'Core Stack', context: 'Mobile-first development on Android' },
  { name: 'Bash', category: 'Core Stack', context: 'Shell scripting & CI automation' },
  { name: 'Python', category: 'Core Stack', context: 'Automation & utility scripts' },
  { name: 'C/C++', category: 'Core Stack', context: 'Native Android tooling & internals' },

  { name: 'adb', category: 'Internals Vault', context: 'Android Debug Bridge' },
  { name: 'fastboot', category: 'Internals Vault', context: 'Bootloader & flashing CLI' },
  { name: 'AOSP', category: 'Internals Vault', context: 'Android Open Source Project' },
  { name: 'KernelSU', category: 'Internals Vault', context: 'Kernel-level Android tooling' },
  { name: 'Clang', category: 'Internals Vault', context: 'Android compiler toolchain' },
];
