import type { ExternalCitation } from "@/lib/blogTypes";

export const CITE = {
  rfc8216: {
    label: "IETF RFC 8216: HTTP Live Streaming (HLS) Specification",
    url: "https://www.rfc-editor.org/info/rfc8216/",
    publisher: "RFC Editor / IETF",
  },
  googleTvHelp: {
    label: "Google TV Official Setup & Streaming Help Center",
    url: "https://support.google.com/googletv/",
    publisher: "Google Support",
  },
  jellyfinLiveTv: {
    label: "Jellyfin Server Documentation: Live TV & M3U Tuners",
    url: "https://jellyfin.org/docs/general/server/live-tv/",
    publisher: "Jellyfin Project",
  },
  plexLiveTv: {
    label: "Plex Support: Live TV & DVR Configuration Guide",
    url: "https://support.plex.tv/articles/225877347-live-tv-dvr/",
    publisher: "Plex Support",
  },
  wikiIptv: {
    label: "Internet Protocol Television (IPTV) Technical Overview",
    url: "https://en.wikipedia.org/wiki/Internet_Protocol_television",
    publisher: "Wikipedia",
  },
  wikiM3u: {
    label: "M3U & M3U8 Multimedia Playlist Format Documentation",
    url: "https://en.wikipedia.org/wiki/M3U",
    publisher: "Wikipedia",
  },
  pewTv2025: {
    label: "When Americans Say They Get News From TV: Streaming vs. Cable Survey",
    url: "https://www.pewresearch.org/short-reads/2025/11/20/when-americans-say-they-get-news-from-tv-what-do-they-mean/",
    publisher: "Pew Research Center",
  },
  pewTvTopic: {
    label: "Pew Research Center: U.S. Television & Streaming Media Trends",
    url: "https://www.pewresearch.org/topic/news-habits-media/news-media-trends/news-platforms-sources/television/",
    publisher: "Pew Research Center",
  },
  tivimate: {
    label: "TiviMate IPTV Player Official Features & Companion Overview",
    url: "https://tivimate.com/",
    publisher: "TiviMate",
  },
  smarters: {
    label: "IPTV Smarters Official Player Platform",
    url: "https://www.iptvsmarters.com/",
    publisher: "IPTV Smarters",
  },
  kodi: {
    label: "Kodi Open-Source Home Theater & Add-on Platform",
    url: "https://kodi.tv/",
    publisher: "XBMC Foundation / Kodi",
  },
  kodiPvr: {
    label: "Kodi Wiki: Live TV, PVR Clients & EPG Setup",
    url: "https://kodi.wiki/view/PVR",
    publisher: "Kodi Wiki",
  },
  plexHome: {
    label: "Plex Official Streaming & Personal Media Platform",
    url: "https://www.plex.tv/",
    publisher: "Plex",
  },
  appleHls: {
    label: "Apple Developer: HTTP Live Streaming (HLS) Delivery Architecture",
    url: "https://developer.apple.com/streaming/",
    publisher: "Apple Developer",
  },
  appleTvSupport: {
    label: "Apple Support: Download Apps on Apple TV 4K and Apple TV HD",
    url: "https://support.apple.com/en-us/102348",
    publisher: "Apple Support",
  },
  samsungTvApps: {
    label: "Samsung US: Smart TV Apps & Tizen Ecosystem",
    url: "https://www.samsung.com/us/tvs/smart-tv/samsung-tv-apps/",
    publisher: "Samsung Electronics",
  },
  usptoPlsa: {
    label: "USPTO: Protecting Lawful Streaming Act of 2020 Overview",
    url: "https://www.uspto.gov/ip-policy/enforcement-policy/protecting-lawful-streaming-act-2020",
    publisher: "U.S. Patent and Trademark Office",
  },
  copyrightGov: {
    label: "U.S. Copyright Office: Federal Copyright Law & Digital Streaming",
    url: "https://www.copyright.gov/",
    publisher: "U.S. Copyright Office",
  },
  nielsenGauge: {
    label: "Nielsen The Gauge: Monthly U.S. Streaming vs. Cable TV Share",
    url: "https://www.nielsen.com/data-center/the-gauge/",
    publisher: "Nielsen",
  },
  uhfPlayer: {
    label: "UHF Official IPTV Player for Apple TV, iPhone & iPad",
    url: "https://getuhf.com/",
    publisher: "UHF App",
  },
  iptvxApp: {
    label: "IPTVX Player Official Fire TV & Apple Ecosystem Documentation",
    url: "https://iptvx.app/fire-tv/",
    publisher: "IPTVX",
  },
  amazonFireHelp: {
    label: "Amazon Customer Service: Fire TV Device Setup & Troubleshooting",
    url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=T4nGqCC2P5PuK2Rclu",
    publisher: "Amazon Support",
  },
  cpucBroadband: {
    label: "California Public Utilities Commission: Broadband Implementation for California",
    url: "https://www.cpuc.ca.gov/industries-and-topics/internet-and-phone/broadband-implementation-for-california",
    publisher: "California Public Utilities Commission (CPUC)",
  },
  caOagCcpa: {
    label: "California Office of the Attorney General: California Consumer Privacy Act (CCPA)",
    url: "https://oag.ca.gov/privacy/ccpa",
    publisher: "State of California Department of Justice",
  },
} satisfies Record<string, ExternalCitation>;
