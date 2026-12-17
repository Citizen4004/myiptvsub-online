import type { FaqItem } from "@/lib/schema";

export interface SetupGuideSpec {
  slug: string;
  keyword: string;
  title: string; // 50-60 chars
  description: string; // 140-160 chars
  h1: string;
  eyebrow: string;
  takeaway: string;
  audience: string;
  shortName: string;
  summary: string;
  recommendedApps: { name: string; format: string; notes: string }[];
  requirements: string[];
  steps: { title: string; detail: string }[];
  troubleshooting: { question: string; answer: string }[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export const SETUP_GUIDES: SetupGuideSpec[] = [
  {
    slug: "iptv-firestick",
    keyword: "iptv app for firestick",
    title: "IPTV App for Firestick & 4K Setup Guide | My IPTV Sub", // 53 chars
    description:
      "Install an IPTV app for Firestick and Fire TV in under 10 minutes. Step-by-step Downloader, TiviMate, and IPTV Smarters setup for United States viewers.",
    h1: "How to Set Up an IPTV App for Firestick and Fire TV",
    eyebrow: "Fire OS & Fire TV 4K Setup",
    takeaway:
      "You can install an IPTV app for Firestick in under 10 minutes using Amazon's Downloader tool and your Xtream Codes login from WhatsApp. Once signed in, live US channels, EPG guides, and 4K VOD load immediately.",
    audience:
      "This guide is written for Amazon Fire TV Stick 4K, 4K Max, and Fire TV Cube owners across the United States.",
    shortName: "Firestick & Fire TV",
    summary: "Configure Downloader, TiviMate, or IPTV Smarters on Fire OS in 4 steps.",
    recommendedApps: [
      {
        name: "TiviMate IPTV Player",
        format: "Xtream Codes API / M3U",
        notes: "Cable-style D-pad grid, multi-screen view, and fast EPG refresh on Firestick 4K.",
      },
      {
        name: "IPTV Smarters Pro",
        format: "Xtream Codes API",
        notes: "Separate tabs for Live TV, Movies, Series, and Catch-Up with simple remote layout.",
      },
      {
        name: "XCIPTV Player",
        format: "Xtream Codes API",
        notes: "Lightweight Fire OS interface with built-in ExoPlayer and VLC decoders.",
      },
    ],
    requirements: [
      "Amazon Fire TV Stick (HD, 4K, 4K Max, or Cube) connected to 15+ Mbps Wi-Fi or Ethernet",
      "Your active Standard or Premium Xtream Codes login or 24-hour free trial from WhatsApp",
      "Roughly 120 MB of free storage space on your Fire TV device",
    ],
    steps: [
      {
        title: "Install Downloader from the Amazon Appstore",
        detail:
          "Open the Search icon on your Firestick home screen, type Downloader, and install the official orange Downloader app by AFTVnews.",
      },
      {
        title: "Enable Install Unknown Apps for Downloader",
        detail:
          "Open Settings > My Fire TV > Developer Options. (If Developer Options is hidden, click About > Fire TV Stick seven times until developer mode unlocks.) Turn Install Unknown Apps ON for Downloader.",
      },
      {
        title: "Download Your Preferred IPTV Player",
        detail:
          "Launch Downloader, enter the official player download URL or store code provided in your WhatsApp onboarding message, and tap Install.",
      },
      {
        title: "Sign In with Xtream Codes API",
        detail:
          "Open the IPTV app, choose Login with Xtream Codes API, and paste the Server URL, Username, and Password sent to your WhatsApp.",
      },
    ],
    troubleshooting: [
      {
        question: "Why is Developer Options missing on my Firestick?",
        answer:
          "Amazon hides Developer Options on newer Fire OS builds. Go to Settings > My Fire TV > About, highlight your Fire TV device name, and press the center Select button seven times rapidly to reveal it.",
      },
      {
        question: "Which video decoder works best on Firestick 4K?",
        answer:
          "Hardware (HW) decoding inside TiviMate or IPTV Smarters handles 4K HEVC and 60fps sports streams with minimal heat and battery or CPU load.",
      },
    ],
    faqs: [
      {
        question: "What is the best IPTV app for Firestick beginners?",
        answer:
          "IPTV Smarters Pro is the easiest starting choice because it organizes Live TV, Movies, and Series automatically after entering your Xtream Codes login, while TiviMate offers the closest experience to a traditional cable box guide.",
      },
      {
        question: "Do I need a VPN to run an IPTV app on Firestick?",
        answer:
          "A VPN is optional for normal viewing, though some United States broadband customers use one during peak evening sports if their ISP shapes video traffic.",
      },
    ],
    relatedSlugs: ["iptv-android", "iptv-smart-tv"],
  },
  {
    slug: "iptv-smart-tv",
    keyword: "iptv player for samsung tv",
    title: "IPTV Player for Samsung & LG Smart TV | My IPTV Sub", // 53 chars
    description:
      "Set up an IPTV player for Samsung TV (Tizen) and LG webOS without extra boxes. Compare IBO Player, SmartOne, EPG sync, and playlist loading steps.",
    h1: "How to Configure an IPTV Player for Samsung TV and LG Smart TV",
    eyebrow: "Samsung Tizen & LG webOS Guide",
    takeaway:
      "You can run an IPTV player for Samsung TV or LG Smart TV directly from the built-in App Store using an M3U or Xtream playlist. No external streaming stick is required on 2019+ models.",
    audience:
      "This setup guide is written for Samsung Tizen and LG webOS Smart TV owners in the United States who want direct TV-app streaming.",
    shortName: "Samsung & LG Smart TV",
    summary: "Install IBO Player or SmartOne directly from the Samsung or LG app store.",
    recommendedApps: [
      {
        name: "IBO Player Pro",
        format: "M3U URL & Xtream Codes",
        notes: "Fast channel zapping on Tizen and webOS with cloud playlist management via MAC/key.",
      },
      {
        name: "SmartOne IPTV",
        format: "M3U Playlist URL",
        notes: "Clean EPG grid built specifically for Samsung and LG remote controls.",
      },
      {
        name: "IPTV Smarters Pro (LG/Samsung)",
        format: "Xtream Codes API",
        notes: "Available in supported regions inside the LG Content Store and Samsung Apps.",
      },
    ],
    requirements: [
      "Samsung Smart TV (Tizen OS) or LG Smart TV (webOS 4.0+) connected via Ethernet or 5 GHz Wi-Fi",
      "Your M3U playlist link or Xtream Codes credentials from My IPTV Sub on WhatsApp",
      "A phone or laptop browser to paste the playlist into the player portal",
    ],
    steps: [
      {
        title: "Open the Samsung Apps or LG Content Store",
        detail:
          "Press the Home button on your TV remote, open Apps (Samsung) or LG Content Store, and search for IBO Player Pro or SmartOne IPTV.",
      },
      {
        title: "Note Your TV MAC Address and Device Key",
        detail:
          "Launch the installed player app on your TV. The welcome screen displays a unique Device ID / MAC address and activation key.",
      },
      {
        title: "Upload Your M3U or Xtream Playlist",
        detail:
          "Open the player's web management portal on your phone or computer, enter the TV MAC/key, and paste the M3U URL or Xtream credentials sent to your WhatsApp.",
      },
      {
        title: "Restart the TV App to Sync Channels",
        detail:
          "Close and reopen the Smart TV app. Your live channels, EPG TV guide, and VOD movie library will populate automatically.",
      },
    ],
    troubleshooting: [
      {
        question: "Why do channels buffer on Smart TV Wi-Fi when my phone is fast?",
        answer:
          "Many Smart TVs ship with 100 Mbps Ethernet ports or single-band Wi-Fi antennas behind the panel. Switching to 5 GHz Wi-Fi or a USB-to-Ethernet adapter stabilizes 4K playback.",
      },
      {
        question: "What if the IPTV app is missing from my older Samsung TV?",
        answer:
          "TVs older than 2018 may lose store app support. Adding a Firestick 4K or Google TV Streamer via HDMI unlocks modern apps like TiviMate.",
      },
    ],
    faqs: [
      {
        question: "Which IPTV player for Samsung TV loads large playlists fastest?",
        answer:
          "IBO Player Pro handles large +17K to +33K channel lists more smoothly on Tizen TVs because it indexes groups server-side before displaying them on your screen.",
      },
      {
        question: "Can I use the same Samsung TV login on a bedroom Firestick?",
        answer:
          "Yes, if you select a 2-Device or multi-device plan (up to 5 screens), both TVs can stream at the exact same time.",
      },
    ],
    relatedSlugs: ["iptv-firestick", "iptv-apple-tv"],
  },
  {
    slug: "iptv-apple-tv",
    keyword: "best iptv player for apple tv",
    title: "Best IPTV Player for Apple TV 4K Setup | My IPTV Sub", // 54 chars
    description:
      "Compare the best IPTV player for Apple TV 4K (tvOS)—UHF, IPTVX, and Chillio—with step-by-step Xtream Codes setup, EPG tips, and iCloud sync.",
    h1: "How to Choose and Set Up the Best IPTV Player for Apple TV",
    eyebrow: "Apple TV 4K & tvOS Guide",
    takeaway:
      "UHF and IPTVX lead as the best IPTV player for Apple TV 4K thanks to native tvOS Metal rendering, Picture-in-Picture, and instant iCloud sync across iPhone and Mac. Enter your Xtream Codes once to stream live TV in 4K.",
    audience:
      "This guide is written for Apple TV HD and Apple TV 4K households across the United States who want a native tvOS App Store setup.",
    shortName: "Apple TV",
    summary: "Install UHF, IPTVX, or Chillio directly from the tvOS App Store.",
    recommendedApps: [
      {
        name: "UHF",
        format: "Xtream Codes API & M3U",
        notes: "Modern tvOS interface, multi-view sports, iCloud sync, and crisp EPG timelines.",
      },
      {
        name: "IPTVX",
        format: "Xtream Codes API & M3U",
        notes: "Netflix-style VOD hub, Dolby/4K playback, and iPhone companion QR pairing.",
      },
      {
        name: "Chillio",
        format: "Xtream Codes API",
        notes: "Fast tvOS search and lightweight EPG browsing for Apple ecosystem homes.",
      },
    ],
    requirements: [
      "Apple TV HD or Apple TV 4K running tvOS 16 or newer",
      "An active Standard or Premium subscription or 24-hour free trial via WhatsApp",
      "Optional iPhone on the same Apple ID for quick keyboard or QR paste",
    ],
    steps: [
      {
        title: "Open the App Store on Apple TV",
        detail:
          "Navigate to the App Store on your Apple TV home screen and search for UHF, IPTVX, or Chillio.",
      },
      {
        title: "Add a New Playlist via Xtream Codes",
        detail:
          "Open the app and select Add Playlist > Xtream Codes API. Use your iPhone remote keyboard prompt so you do not have to type URLs with the Siri Remote.",
      },
      {
        title: "Paste Your Server URL, Username, and Password",
        detail:
          "Copy the three credential fields from your WhatsApp onboarding message and save the playlist profile.",
      },
      {
        title: "Enable EPG Refresh and Hardware Decoding",
        detail:
          "Set EPG refresh to every 24 hours and keep AVPlayer / Metal hardware acceleration enabled for smooth 60fps sports.",
      },
    ],
    troubleshooting: [
      {
        question: "Why does typing long M3U URLs on Apple TV feel slow?",
        answer:
          "Use Xtream Codes API instead of long M3U URLs, and accept the iPhone Apple TV Keyboard notification so you can paste directly from WhatsApp.",
      },
      {
        question: "Can I sync my Apple TV favorites to my iPhone and iPad?",
        answer:
          "Yes—both UHF and IPTVX sync playlists, watch history, and favorite channels over iCloud across tvOS, iOS, and iPadOS.",
      },
    ],
    faqs: [
      {
        question: "What is the best IPTV player for Apple TV 4K sports?",
        answer:
          "UHF and IPTVX perform best on Apple TV 4K because they support hardware HEVC decoding at 60fps and let you watch multi-view streams side by side.",
      },
      {
        question: "Are Apple TV IPTV players available without sideloading?",
        answer:
          "Yes, every recommended tvOS IPTV player downloads directly from the official Apple TV App Store.",
      },
    ],
    relatedSlugs: ["iptv-iphone-ipad", "iptv-smart-tv"],
  },
  {
    slug: "iptv-android",
    keyword: "iptv player for android",
    title: "IPTV Player for Android TV & Mobile Guide | My IPTV Sub", // 55 chars
    description:
      "Install an IPTV player for Android phones, tablets, Google TV, and NVIDIA Shield. Compare TiviMate, IPTV Smarters, and Televizo in 4 easy steps.",
    h1: "How to Set Up an IPTV Player for Android TV, Google TV, and Phones",
    eyebrow: "Android TV, Google TV & Mobile",
    takeaway:
      "An IPTV player for Android—such as TiviMate on Google TV or Televizo on Android phones—installs straight from the Google Play Store and connects with your Xtream Codes login in two minutes.",
    audience:
      "This guide is written for Google TV Streamer, NVIDIA Shield, Sony Bravia Android TV, and Android smartphone users.",
    shortName: "Android TV & phones",
    summary: "Use TiviMate on Android TV/Google TV or Televizo on Android phones.",
    recommendedApps: [
      {
        name: "TiviMate",
        format: "Xtream Codes API / M3U",
        notes: "Top choice for Android TV boxes, NVIDIA Shield, and Google TV remotes.",
      },
      {
        name: "Televizo",
        format: "Xtream Codes API / M3U",
        notes: "Clean touch-friendly Android phone and tablet player with Chromecast support.",
      },
      {
        name: "IPTV Smarters Pro",
        format: "Xtream Codes API",
        notes: "Cross-device Android interface for Live TV, VOD, Series, and Catch-Up.",
      },
    ],
    requirements: [
      "Android smartphone/tablet (Android 9+) or Android TV / Google TV streaming box",
      "Google Play Store access and a stable 15+ Mbps connection",
      "Your My IPTV Sub WhatsApp credentials (Server URL, Username, Password)",
    ],
    steps: [
      {
        title: "Open Google Play Store on Your Device",
        detail:
          "Search for TiviMate (on TVs/boxes) or Televizo / IPTV Smarters (on phones and tablets) and tap Install.",
      },
      {
        title: "Select Add Playlist > Xtream Codes",
        detail:
          "Launch the app, tap Add Playlist, and select Xtream Codes API login.",
      },
      {
        title: "Enter Your My IPTV Sub Login Details",
        detail:
          "Paste the Server URL, Username, and Password received from our WhatsApp team, then tap Next.",
      },
      {
        title: "Load Channel Groups and EPG Guide",
        detail:
          "Wait 15–30 seconds for live channels, VOD movies, and the EPG program guide to finish syncing.",
      },
    ],
    troubleshooting: [
      {
        question: "Why does TiviMate say 'Playlist failed to load' on Android?",
        answer:
          "Double-check that there are no trailing spaces after the Server URL or password, and verify your device date and time are set to automatic.",
      },
      {
        question: "Can I cast IPTV from an Android phone to my TV?",
        answer:
          "Yes, Televizo and VLC for Android support Chromecast output, though installing a native Google TV app gives sharper 4K bitrate control.",
      },
    ],
    faqs: [
      {
        question: "What is the best free IPTV player for Android phones?",
        answer:
          "Televizo offers a fast, responsive free tier for Android smartphones and tablets with clean EPG support and quick search.",
      },
      {
        question: "Does My IPTV Sub work on Google TV Streamer and NVIDIA Shield?",
        answer:
          "Yes, both devices run Android TV / Google TV and deliver full 4K 60fps playback with TiviMate or IPTV Smarters.",
      },
    ],
    relatedSlugs: ["iptv-firestick", "iptv-mag-box"],
  },
  {
    slug: "iptv-iphone-ipad",
    keyword: "iptv for iphone",
    title: "IPTV for iPhone & iPad iOS Setup Guide | My IPTV Sub", // 52 chars
    description:
      "Stream IPTV for iPhone and iPad on iOS 17/18+ in minutes. Compare UHF, Smarters Player Lite, and IPTVX with AirPlay and Picture-in-Picture tips.",
    h1: "How to Watch IPTV for iPhone and iPad on iOS",
    eyebrow: "iOS & iPadOS Streaming Guide",
    takeaway:
      "IPTV for iPhone and iPad installs directly from the Apple App Store using apps like UHF or Smarters Player Lite. Paste your Xtream Codes login from WhatsApp to stream live TV on Wi-Fi, 5G, or AirPlay.",
    audience:
      "This guide is written for iPhone and iPad users across the United States who want mobile live TV and AirPlay casting.",
    shortName: "iPhone & iPad",
    summary: "Stream on iOS with UHF, IPTVX, or Smarters Player Lite from the App Store.",
    recommendedApps: [
      {
        name: "UHF",
        format: "Xtream Codes API & M3U",
        notes: "Supports Picture-in-Picture, AirPlay, and automatic iCloud sync with Apple TV.",
      },
      {
        name: "Smarters Player Lite",
        format: "Xtream Codes API",
        notes: "Free iOS App Store player with Live TV, Movies, Series, and multi-screen layout.",
      },
      {
        name: "IPTVX",
        format: "Xtream Codes API & M3U",
        notes: "Polished iPad and iPhone interface with offline-friendly metadata caching.",
      },
    ],
    requirements: [
      "iPhone or iPad running iOS 15 / iPadOS 15 or later",
      "Active Wi-Fi or 5G cellular data connection",
      "Your Standard or Premium credentials from My IPTV Sub on WhatsApp",
    ],
    steps: [
      {
        title: "Download an iOS IPTV Player from the App Store",
        detail:
          "Open the App Store on your iPhone or iPad and install UHF, Smarters Player Lite, or IPTVX.",
      },
      {
        title: "Copy Credentials from WhatsApp",
        detail:
          "Open your My IPTV Sub WhatsApp chat and copy your Server URL, Username, and Password.",
      },
      {
        title: "Add Xtream Codes Profile in the App",
        detail:
          "Open your chosen iOS player, select Xtream Codes API, paste the three fields, and save.",
      },
      {
        title: "Use Picture-in-Picture or AirPlay",
        detail:
          "Start any live channel, tap the PiP icon to multitask, or tap AirPlay to cast to an Apple TV or AirPlay 2 smart TV.",
      },
    ],
    troubleshooting: [
      {
        question: "Why does my stream pause when I switch apps on iPhone?",
        answer:
          "Enable Background Playback and Picture-in-Picture inside the player settings so audio and mini-video continue while you browse.",
      },
      {
        question: "How much mobile data does IPTV use on 5G?",
        answer:
          "720p/1080p streams typically consume 1.5 to 3 GB per hour, while 4K feeds can use 7+ GB per hour—adjust stream quality in settings when traveling.",
      },
    ],
    faqs: [
      {
        question: "Can I watch IPTV on my iPhone while my family watches on the living room TV?",
        answer:
          "Yes, choose a 2-Device to 5-Device plan in our pricing switcher so your iPhone and home TVs can run simultaneously without kicking each other off.",
      },
      {
        question: "Is Smarters Player Lite free on the iOS App Store?",
        answer:
          "Yes, Smarters Player Lite is free to download on iPhone and iPad and connects directly with Xtream Codes credentials.",
      },
    ],
    relatedSlugs: ["iptv-apple-tv", "iptv-windows-mac"],
  },
  {
    slug: "iptv-windows-mac",
    keyword: "iptv player for pc",
    title: "IPTV Player for PC, Windows & Mac Guide | My IPTV Sub", // 53 chars
    description:
      "Compare the best IPTV player for PC, Windows 11, and macOS—VLC, Televizo, and IPTV Smarters—with keyboard shortcuts, hardware decode, and M3U setup.",
    h1: "How to Set Up an IPTV Player for PC on Windows and Mac",
    eyebrow: "Windows 10/11 & macOS Desktop",
    takeaway:
      "You can run an IPTV player for PC on Windows or macOS using VLC Media Player for direct M3U streams or IPTV Smarters / Televizo for full EPG TV guides and VOD libraries.",
    audience:
      "This guide is written for Windows desktop, laptop, and MacBook / iMac users who stream live TV or sports at a desk.",
    shortName: "Windows & Mac",
    summary: "Run VLC, Televizo, or IPTV Smarters on Windows 11 and macOS.",
    recommendedApps: [
      {
        name: "IPTV Smarters Desktop",
        format: "Xtream Codes API",
        notes: "Dedicated Windows and macOS installer with EPG grid and VOD posters.",
      },
      {
        name: "VLC Media Player",
        format: "M3U / M3U8 Network Stream",
        notes: "Free, open-source cross-platform player ideal for quick M3U channel playback.",
      },
      {
        name: "UHF / IPTVX (Apple Silicon Mac)",
        format: "Xtream Codes API",
        notes: "Apple Silicon (M1–M4) Macs can run native iPad/macOS builds smoothly.",
      },
    ],
    requirements: [
      "Windows 10/11 PC or macOS 12+ computer with 15+ Mbps internet",
      "Your M3U link or Xtream Codes credentials from My IPTV Sub on WhatsApp",
      "Updated graphics drivers for hardware-accelerated H.264/HEVC decoding",
    ],
    steps: [
      {
        title: "Choose a Desktop IPTV Player",
        detail:
          "Install IPTV Smarters Desktop for a full TV interface, or download VLC Media Player from videolan.org for lightweight M3U playback.",
      },
      {
        title: "Enter Xtream Codes or Open M3U Playlist",
        detail:
          "In IPTV Smarters, paste your Server URL, Username, and Password. In VLC, press Ctrl+N (Cmd+N on Mac), paste your M3U URL, and press Play.",
      },
      {
        title: "Open the Channel Playlist Sidebar (VLC)",
        detail:
          "In VLC, press Ctrl+L (Cmd+Shift+P on Mac) to display and search all live channels in the playlist drawer.",
      },
      {
        title: "Enable Hardware Acceleration",
        detail:
          "Turn on hardware decoding in Preferences > Input/Codecs so 4K and 60fps sports streams play smoothly without fan noise.",
      },
    ],
    troubleshooting: [
      {
        question: "Why does VLC skip channels rapidly when I click Play?",
        answer:
          "VLC skips if a second stream is active on a 1-device plan. Close other active devices or upgrade to a 2–5 device plan on WhatsApp.",
      },
      {
        question: "Does Windows Defender block legitimate IPTV desktop apps?",
        answer:
          "Always download desktop players from official developer pages or the Microsoft Store to avoid unsigned installer warnings.",
      },
    ],
    faqs: [
      {
        question: "What is the easiest IPTV player for PC with a TV guide?",
        answer:
          "IPTV Smarters Desktop and Televizo (via Windows store/emulator or native builds) give you a searchable EPG grid, whereas VLC shows a simple list.",
      },
      {
        question: "Can MacBook Air stream 4K IPTV smoothly?",
        answer:
          "Yes, Apple Silicon MacBooks decode 4K HEVC streams effortlessly in hardware with very low battery draw.",
      },
    ],
    relatedSlugs: ["iptv-iphone-ipad", "iptv-android"],
  },
  {
    slug: "iptv-mag-box",
    keyword: "best iptv box",
    title: "Best IPTV Box & MAG Portal Setup Guide | My IPTV Sub", // 54 chars
    description:
      "Learn how to set up the best IPTV box—Formuler, MAG, NVIDIA Shield, and Google TV Streamer—with Stalker MAC portal, Xtream API, or M3U credentials.",
    h1: "How to Choose and Configure the Best IPTV Box and MAG Device",
    eyebrow: "Dedicated Set-Top & MAG Boxes",
    takeaway:
      "The best IPTV box depends on your preference: Android TV boxes like Formuler and NVIDIA Shield offer TiviMate and MYTVOnline apps, while Linux MAG boxes boot straight into a fast Stalker portal.",
    audience:
      "This guide is written for United States viewers using Infomir MAG boxes, Formuler Z-series boxes, NVIDIA Shield, or dedicated Android TV boxes.",
    shortName: "MAG & IPTV box",
    summary: "Compare Formuler, MAG, and Shield boxes and register your portal URL.",
    recommendedApps: [
      {
        name: "MYTVOnline (Formuler Boxes)",
        format: "Xtream Codes & Stalker Portal",
        notes: "Purpose-built TV launcher with instant channel zapping and USB/network DVR.",
      },
      {
        name: "Infomir Stalker Portal (MAG)",
        format: "MAC Address + Portal URL",
        notes: "Boots directly into TV mode—ideal for users who prefer a classic cable remote feel.",
      },
      {
        name: "TiviMate (NVIDIA Shield / Onn 4K Pro)",
        format: "Xtream Codes API",
        notes: "Top-rated Android TV box experience with Gigabit Ethernet stability.",
      },
    ],
    requirements: [
      "MAG (254/322/420/524), Formuler, NVIDIA Shield, or certified Google TV box",
      "Ethernet cable (recommended) or strong 5 GHz Wi-Fi connection",
      "Your device MAC address (for MAG Stalker portal) or Xtream login from WhatsApp",
    ],
    steps: [
      {
        title: "Locate Your Box MAC Address (MAG / Formuler Portal)",
        detail:
          "Check the sticker underneath your MAG box or open Settings > System Info on screen to find the 12-character MAC address starting with 00:1A:79.",
      },
      {
        title: "Send Your MAC or Request Xtream Login on WhatsApp",
        detail:
          "Message My IPTV Sub on WhatsApp with your plan selection and share your MAG MAC address if using Stalker portal mode.",
      },
      {
        title: "Enter the Portal URL in System Settings",
        detail:
          "On MAG devices, go to Settings > System Settings > Servers > Portals, type My IPTV Sub as Portal 1 Name, and enter our Portal 1 URL.",
      },
      {
        title: "Save and Reboot the Portal",
        detail:
          "Save settings, press Exit, and select Reload Portal. Channels and the EPG guide load on reboot.",
      },
    ],
    troubleshooting: [
      {
        question: "Why does my MAG box show 'Your STB is blocked' or fail to load?",
        answer:
          "That message appears when the MAC address has a typo or has not yet been bound to your subscription. Verify the 00:1A:79 MAC digits with our WhatsApp support team.",
      },
      {
        question: "Should I buy a MAG box or an Android TV box in 2026?",
        answer:
          "Android TV / Google TV boxes (like NVIDIA Shield, Formuler, or Onn 4K Pro) are more versatile because they run TiviMate plus Netflix, Prime Video, and YouTube.",
      },
    ],
    faqs: [
      {
        question: "What is the best IPTV box for 4K sports with zero lag?",
        answer:
          "The NVIDIA Shield TV Pro and Formuler Z11 Pro Max are top performers thanks to Gigabit Ethernet ports, fast processors, and hardware HEVC decoding.",
      },
      {
        question: "Can I switch from a MAG box to a Firestick later?",
        answer:
          "Yes, just message our 24/7 WhatsApp support team to convert your active subscription to Xtream Codes credentials for Firestick or Smart TV.",
      },
    ],
    relatedSlugs: ["iptv-android", "iptv-firestick"],
  },
];

export function getSetupGuide(slug: string): SetupGuideSpec | undefined {
  return SETUP_GUIDES.find((g) => g.slug === slug);
}
