import rider3D from "./Assets/Projects/Rider.webp";
import csm from "./Assets/Projects/csm.webp";
import kungFu from "./Assets/Projects/Kung FU.webp";
import pradoParking from "./Assets/Projects/prado.webp";
import mcr from "./Assets/Projects/MCR.webp";
import motoMax from "./Assets/Projects/motomax.webp";
import offroadJeep from "./Assets/Projects/offroadjeep.webp";
import gunGames from "./Assets/Projects/gungames.webp";
import bikeMaster from "./Assets/Projects/bikemaster.webp";
import crazyCar from "./Assets/Projects/crazycar.webp";
import carWash from "./Assets/Projects/carwash.webp";
import miniQuestIcon from "./Assets/Apps/miniquest-icon.webp";
import miniQuest1 from "./Assets/Apps/miniquest-1.webp";
import miniQuest2 from "./Assets/Apps/miniquest-2.webp";
import miniQuest3 from "./Assets/Apps/miniquest-3.webp";
import purrfectIcon from "./Assets/Apps/purrfect-logic-icon.webp";
import purrfect1 from "./Assets/Apps/purrfect-logic-1.webp";
import purrfect2 from "./Assets/Apps/purrfect-logic-2.webp";
import fileMasterIcon from "./Assets/Apps/filemaster-icon.webp";
import fileMaster1 from "./Assets/Apps/filemaster-1.webp";
import fileMaster2 from "./Assets/Apps/filemaster-2.webp";
import kidsIcon from "./Assets/Apps/kids-learning-world-icon.webp";
import kids1 from "./Assets/Apps/kids-learning-world-1.webp";
import kids2 from "./Assets/Apps/kids-learning-world-2.webp";
import expenseMateIcon from "./Assets/Apps/expensemate-icon.webp";
import expenseMate1 from "./Assets/Apps/expensemate-1.webp";
import expenseMate2 from "./Assets/Apps/expensemate-2.webp";
import smartScannerIcon from "./Assets/Apps/smart-scanner-icon.webp";
import smartCalcIcon from "./Assets/Apps/smartcalc-icon.webp";
import smartGalleryIcon from "./Assets/Apps/smart-gallery-icon.webp";
import screenRecorderIcon from "./Assets/Apps/screen-recorder-pro-icon.webp";
import herDaysIcon from "./Assets/Apps/her-days-icon.webp";

const playStore = (id) =>
  `https://play.google.com/store/apps/details?id=${id}&hl=en`;

export const profile = {
  name: "Shadman Khan",
  roles: ["Senior Unity Game Developer", "Mobile Application Developer"],
  tagline: "I make mobile games, and then I make them run well on cheap phones.",
  location: "Nowshera, Pakistan",
  timeZone: "Asia/Karachi",
  utcOffset: "UTC+5",
  status: "Available for remote and contract work",
  email: "shani.ktk77@gmail.com",
  phone: "+92 311 9029334",
  availability:
    "Available for remote roles and contract work. Based in Pakistan (UTC+5), with good overlap with UK, EU and Gulf teams.",
  github: "https://github.com/shaniktk77",
  linkedin: "https://www.linkedin.com/in/shadman-khan-khattak-b6b834163/",
};

export const about = {
  lede:
    "I've spent more than five years building mobile games in Unity and C#, mostly racing, parking and action titles. Together, the games I've worked on have passed 325 million downloads on Google Play.",
  areas: [
    {
      title: "Unity games",
      text: "Gameplay, UI, multiplayer and release work in Unity and C#. A lot of my time goes into profiling: fewer draw calls, less memory and fewer ANRs, so a game survives on a 2 GB phone.",
    },
    {
      title: "Android to iOS",
      text: "I've converted multiple Unity Android games into iOS apps in professional production, from project settings and code signing to IPA builds tested on real iPhones and iPads.",
    },
    {
      title: "My own apps",
      text: "Under my own brand, SK_Tech, I independently build and publish Android apps. Ten are live on Google Play, including Unity games and Flutter apps.",
    },
  ],
};

// `before`/`after` are the same numbers as in the label, used to draw the comparison bars
export const stats = [
  { value: "325M+", label: "Combined downloads on games I've worked on" },
  { value: "0.24%", label: "ANR rate, down from 0.45%", name: "ANR rate", before: 0.45, after: 0.24, unit: "%" },
  { value: "~5x", label: "Fewer draw calls (450 → 90)", name: "Draw calls", before: 450, after: 90, unit: "", note: "Best case. Most titles went from ~450 to ~200." },
  { value: "5+", label: "Years of professional game development", name: "Experience" },
  { value: "<1%", label: "Crash rate, held across releases", name: "Crashes" },
];

// Company games, ordered by Google Play downloads. A game without a `playStore` URL is shown
// as no longer listed.
export const games = [
  {
    title: "Prado Car Parking",
    genre: "Simulation",
    badge: "100M+ downloads",
    image: pradoParking,
    description:
      "Listed on Google Play as Car Games - Car Parking Games. I tuned its performance, cut ANR from 0.45% to 0.24% and polished the core gameplay.",
    platforms: ["Android", "iOS"],
    playStore: playStore("com.ghive.jeep.parking.car.free.game.master.apps"),
  },
  {
    title: "Kung Fu Karate",
    genre: "Fighting",
    badge: "100M+ downloads",
    image: kungFu,
    platforms: ["Android", "iOS"],
    playStore: playStore("com.gzl.superhero.karatefighting.game"),
  },
  {
    title: "Gun Games 3D",
    genre: "Shooter",
    badge: "50M+ downloads",
    image: gunGames,
    platforms: ["Android"],
    playStore: playStore("com.lf.frontline.elite.war.free.apps"),
  },
  {
    title: "Crazy Car Racing",
    genre: "Racing",
    badge: "50M+ downloads",
    image: crazyCar,
    platforms: ["Android"],
    playStore: playStore("com.fungames.highway.traffic.race"),
  },
  {
    title: "MRM Bike Racing",
    genre: "Racing",
    badge: "10M+ downloads",
    image: motoMax,
    description: "Formerly Moto Max.",
    platforms: ["Android", "iOS"],
    playStore: playStore(
      "com.offline.racing.motorcyclegame.motomax.bikerace.bike.games"
    ),
  },
  {
    title: "Offroad Car Parking",
    genre: "Simulation",
    badge: "10M+ downloads",
    image: offroadJeep,
    platforms: ["Android"],
    playStore: playStore("com.doit.fun.games.offroad.rally.truck.apps"),
  },
  {
    title: "Rider 3D",
    genre: "Racing",
    badge: "5M+ downloads",
    image: rider3D,
    description:
      "I built the UI, the upgrade system and the offline economy, and kept crashes under 1% on every release.",
    platforms: ["Android", "iOS"],
    playStore: playStore(
      "com.ffgames.motoercycle.traffic.racer.bikegames.rider.motobikeracing3d"
    ),
  },
  {
    title: "Mini Car Runner",
    genre: "Endless runner",
    badge: "1M+ downloads",
    image: mcr,
    description: "Formerly Mini Car Rush.",
    platforms: ["Android", "iOS"],
  },
  {
    title: "Bike Racing Master",
    genre: "Racing",
    badge: "500K+ downloads",
    image: bikeMaster,
    platforms: ["Android"],
    playStore: playStore("com.tf.ride.master.bike.race.game"),
  },
  {
    title: "Car Wash: Makeover ASMR",
    genre: "Simulation",
    badge: "100K+ downloads",
    image: carWash,
    platforms: ["Android"],
    playStore: playStore("com.car.wash.asmr.makeover.game"),
  },
];

// A game I built alone. Not on Google Play any more, so it has no link.
export const soloProject = {
  title: "Commando Shooting Stars",
  genre: "FPS",
  image: csm,
  description:
    "An original FPS I built solo from the ground up. I made the shooting, weapon upgrades and loot, plus the Firebase backend behind player data and live config.",
  platforms: ["Android", "iOS"],
};

const appPage = (id) => `https://play.google.com/store/apps/details?id=${id}`;

// My own apps, published as SK_Tech. `tint` is the color behind the screenshots, taken from
// the app's own artwork. Artwork comes from each app's Google Play listing.
export const featuredApps = [
  {
    title: "MiniQuest – Mini Games",
    category: "Puzzle",
    tech: ["Unity"],
    icon: miniQuestIcon,
    shots: [miniQuest1, miniQuest2, miniQuest3],
    tint: "#8051f3",
    description:
      "An offline mini-game collection featuring eight games, including 2048, Sudoku and Word Search. Includes shared XP and coins, daily missions and 25 achievements.",
    playStore: appPage("com.sktech.miniquest"),
  },
  {
    title: "Purrfect Logic: Brain Puzzles",
    category: "Puzzle",
    tech: ["Unity"],
    icon: purrfectIcon,
    shots: [purrfect1, purrfect2],
    tint: "#f2c48d",
    description:
      "A logic puzzle game where players place one cat per row, column and color region. Features 100 levels, hints and undo.",
    playStore: appPage("com.SK_Tech.Purrfect_Logic"),
  },
  {
    title: "FileMaster",
    category: "Tools",
    tech: ["Flutter", "Kotlin"],
    icon: fileMasterIcon,
    shots: [fileMaster1, fileMaster2],
    tint: "#222b34",
    description:
      "An offline file manager with storage cleanup, ZIP, PDF and image tools, a private vault and nearby sharing.",
    playStore: appPage("com.sk_tech.filemaster"),
  },
  {
    title: "Kids Learning World: ABC & 123",
    category: "Education",
    tech: ["Flutter"],
    icon: kidsIcon,
    shots: [kids1, kids2],
    tint: "#6a48f0",
    description:
      "An educational app for children aged 3–8. Includes letters, numbers, shapes, animals, 10 mini-games, English and Urdu, and parental controls.",
    playStore: appPage("com.kidslearningworld.kids_learning_world"),
  },
  {
    title: "ExpenseMate: Expense Tracker",
    category: "Finance",
    tech: ["Flutter"],
    icon: expenseMateIcon,
    shots: [expenseMate1, expenseMate2],
    tint: "#123c32",
    description:
      "An offline expense manager with budgets, wallets, savings goals, and PDF and CSV reports.",
    playStore: appPage("com.sktech.expensemate"),
  },
];

// Categories are the ones on Google Play.
export const moreApps = [
  {
    title: "Smart Scanner: Scan to PDF",
    category: "Productivity",
    tech: ["Flutter"],
    icon: smartScannerIcon,
    description: "Document scanner with OCR and PDF merge, split and compression.",
    playStore: appPage("com.sk_tech.smart_scanner"),
  },
  {
    title: "SmartCalc",
    category: "Tools",
    tech: ["Flutter"],
    icon: smartCalcIcon,
    description: "41 offline calculators and converters.",
    playStore: appPage("com.sktech.smartcalc"),
  },
  {
    title: "Smart Gallery",
    category: "Photography",
    tech: ["Flutter"],
    icon: smartGalleryIcon,
    description: "Photo and video gallery with albums and favorites.",
    playStore: appPage("com.sktech.gallery.app"),
  },
  {
    title: "Screen Recorder Pro",
    category: "Tools",
    tech: ["Flutter"],
    icon: screenRecorderIcon,
    description: "One-tap screen recording with audio options and a built-in player.",
    playStore: appPage("com.sktech.recorderpro"),
  },
  {
    title: "HER DAYS",
    category: "Health & Fitness",
    tech: ["Flutter"],
    icon: herDaysIcon,
    description: "Private period tracker with predictions, symptom logs and reminders.",
    playStore: appPage("com.sk_tech.herdays"),
  },
];

export const experience = [
  {
    role: "Senior Game Developer",
    company: "Terafort · Remote",
    period: "Oct 2022 – Present",
    summary:
      "I take games from prototype to release on every platform they ship to, then make sure they run smoothly everywhere, right down to low-end devices. Worked on titles with 325M+ combined downloads.",
    highlights: [
      {
        title: "Making games run fast",
        text: "Profiled on-device and cut draw calls from ~450 to ~200, down to ~90 on some titles, by combining meshes, atlasing textures and tuning the far clip plane.",
      },
      {
        title: "Fitting on low-end phones",
        text: "Compressed assets and textures so games run on 2–3 GB Android devices without out-of-memory crashes.",
      },
      {
        title: "Keeping games stable",
        text: "Moved ad and scene loading off the main thread and pooled objects, taking ANR from 0.45% to 0.24% with crashes under 1%.",
      },
      {
        title: "Porting across platforms",
        text: "Ported several Android titles to iOS end to end, from platform bugs and code signing to App Store release, and build for tvOS and Android TV too.",
      },
      {
        title: "Multiplayer",
        text: "Built matchmaking, rooms and real-time state sync with Photon PUN so players stay in step across devices.",
      },
      {
        title: "AI in the editor",
        text: "Connected our Unity project to AI agents through Unity MCP, automating asset work, scene edits and other repetitive tasks.",
      },
    ],
  },
  {
    role: "Unity Developer",
    company: "Spartans Global Pvt Ltd. · Islamabad",
    period: "Jul 2021 – Oct 2022",
    track: ["Intern", "Trainee", "Junior Unity Developer", "Unity Developer"],
    summary:
      "Where I went from intern to Unity Developer, building and shipping mobile games in Unity and C#.",
  },
  {
    role: "System Engineer",
    company: "ZMectr",
    period: "2020 – 2021",
    summary:
      "Before games, I designed and ran IoT systems. I kept them up 99% of the time and cut production incidents by 25% by catching problems early and fixing their root causes.",
  },
];

// Converting Unity Android games to iOS, in the order the work happens
export const iosConversion = {
  title: "Android to iOS conversion",
  text: "I've converted multiple Unity Android games into iOS apps as part of my professional work, and handled each of these stages myself.",
  steps: [
    { title: "Unity configuration", text: "Setting the Unity project up to build for iOS." },
    { title: "Xcode project", text: "Setting up the exported project in Xcode." },
    { title: "Certificates and profiles", text: "Creating certificates and provisioning profiles." },
    { title: "Code signing", text: "Signing the app for devices and distribution." },
    { title: "IPA generation", text: "Archiving and exporting the installable build." },
    { title: "Device testing", text: "Testing on physical iPhones and iPads." },
  ],
  throughout: ["SDK and plugin compatibility", "Build troubleshooting"],
  note: "These were company releases, and the iOS versions are no longer listed on the App Store.",
};

// One-line summary shown under the Experience heading
export const experienceIntro = "Five years in games, after a year running IoT systems.";

export const education = {
  degree: "B.Sc. Computer Science",
  school: "Northern University Nowshera",
  period: "2017 – 2021",
};

export const skills = [
  {
    group: "Unity and C#",
    items: [
      "Unity",
      "C#",
      "Mobile game development",
      "Multiplayer (Photon, PlayFab)",
      "Playable ads (Unity Playworks)",
    ],
  },
  {
    group: "Android",
    items: ["Android app development", "Google Play release", "Android TV"],
  },
  {
    group: "iOS and Xcode",
    items: [
      "Android-to-iOS conversion",
      "Xcode",
      "Certificates and provisioning",
      "Code signing",
      "IPA generation",
      "App Store release",
      "tvOS",
    ],
  },
  { group: "Flutter", items: ["Flutter development", "Dart"] },
  { group: "Kotlin", items: ["Kotlin integration in Flutter apps"] },
  {
    group: "Performance",
    items: [
      "Draw-call reduction",
      "Memory optimization",
      "ANR reduction",
      "Unity Profiler",
      "Graphy",
    ],
  },
  {
    group: "Backend and monetization",
    items: ["Firebase", "AdMob", "Unity Ads", "AppLovin"],
  },
  {
    group: "Also in my toolkit",
    items: ["Unreal Engine", "C++", "JavaScript", "Python", "Git", "Bitbucket", "Agile"],
  },
  {
    group: "AI in my workflow",
    items: ["Unity MCP + AI agents", "Cursor", "Claude", "ChatGPT"],
  },
];
