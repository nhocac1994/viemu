// Site Configuration - Thay đổi thông tin tại đây mà không cần sửa mã nguồn
export const siteConfig = {
  // Thông tin game
  nameGame: "VIEMU.NET",
  gameTitle: "Mu Online Season 1",
  gameSubtitle: "VieMU — server Việt chuyên nghiệp",
  
  // Thông tin server
  serverName: "VIEMU.NET",
  serverVersion: "Season 1.0",
  serverIP: "127.0.0.1",
  serverPort: "55900",
  
  // Links mạng xã hội
  linkFacebook: "https://facebook.com/viemu.net",
  linkDiscord: "https://discord.gg/viemu",
  linkYoutube: "https://youtube.com/@viemu",
  linkZalo: "https://zalo.me/viemu",
  linkTikTok: "https://www.tiktok.com/@viemu",
  
  // Thông tin liên hệ
  email: "support@viemu.net",
  phone: "0123456789",
  address: "Việt Nam",
  
  // Thông tin website
  websiteUrl: "https://viemu.net",
  websiteName: "VIEMU.NET",
  
  // Thông tin game settings
  expRate: "100%",
  dropRate: "5%",
  serverStandard: "Không hạ cấp",
  resetLevel: 400,
  maxReset: 999,
  
  // Thông tin events
  eventStartDate: "2025-10-10",
  eventStartTime: "13:00",
  
  // SEO & Meta
  metaDescription:
    "VIEMU.NET — Mu Online Season 1 VieMU. Server Việt ổn định, EXP 100%, drop 5%. Đăng ký, tải client và bảng xếp hạng tại viemu.net.",
  metaKeywords: [
    "viemu",
    "viemu.net",
    "VIEMU.NET",
    "mu online",
    "mu season 1",
    "mu ss1",
    "mu việt nam",
    "mu viet nam",
    "mu hà nội",
    "chơi mu online",
    "tải mu online",
    "đăng ký mu",
    "mu miễn phí",
    "mu pvp",
    "mu reset",
    "game mu",
    "vie mu",
  ],
  
  // Images
  logoImage: "/favicon.svg",
  bannerImage: "/MUHANOI1.JPEG",
  favicon: "/favicon.ico",
  
  // Colors theme
  primaryColor: "#FFD700",
  secondaryColor: "#FFA500",
  accentColor: "#FF0000",
  
  // Features
  features: {
    pvp: true,
    guild: true,
    events: true,
    reset: true,
    chaosMix: true
  }
};

// Export type for TypeScript
export type SiteConfig = typeof siteConfig;
