export type SocialPlatform =
  | "youtube"
  | "x"
  | "instagram"
  | "facebook"
  | "linkedin";

export type SocialFeedItem = {
  id: string;
  platform: SocialPlatform;
  platformLabel: string;
  handle: string;
  title: string;
  date: string;
  url: string;
  thumbnail?: string;
  videoId?: string;
};

export const SOCIAL_CHANNELS: Record<
  SocialPlatform,
  { label: string; handle: string; url: string }
> = {
  youtube: {
    label: "YouTube",
    handle: "@coebrwanda9492",
    url: "https://youtube.com/@coebrwanda9492?si=rQxX1FvWhTAsKJu1",
  },
  x: {
    label: "Twitter (X)",
    handle: "@CoEBrwanda",
    url: "https://x.com/CoEBrwanda",
  },
  instagram: {
    label: "Instagram",
    handle: "@coebrwanda",
    url: "https://www.instagram.com/coebrwanda/",
  },
  facebook: {
    label: "Facebook",
    handle: "CoEB Rwanda",
    url: "https://www.facebook.com/profile.php?id=100010450780302",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "coeb-rwanda",
    url: "https://www.linkedin.com/company/coeb-rwanda/",
  },
};
