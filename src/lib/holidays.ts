/**
 * Special Holidays campaigns.
 *
 * Everything a seasonal campaign needs lives in its config object below.
 * To launch a new holiday (e.g. Christmas), add another entry to `holidayCampaigns`
 * with `status: "active"` and set the previous one to `"archived"` — no component
 * changes are required.
 *
 * The release state (countdown → "It's here!") is computed automatically from
 * `releaseDate`; nobody has to edit the page when the countdown finishes.
 */

export type HolidayDecoration =
  | "pumpkin"
  | "ghost"
  | "bat"
  | "star"
  | "moon"
  | "candy"
  | "sparkle"
  | "note"
  | "tree"
  | "snowflake"
  | "gift"
  | "bell";

export type HolidayTheme = {
  /** Shown in the nav tab and headings, e.g. "🎃". */
  emoji: string;
  /** Soft hero sky gradient (top → bottom). Keep it light and child-friendly. */
  skyFrom: string;
  skyTo: string;
  /** Page background below the hero. */
  surface: string;
  /** Heading / body ink. Must stay readable on `surface` and white cards. */
  ink: string;
  /** Decorative accent (illustrations, borders, soft fills). */
  accent: string;
  accentSoft: string;
  /** Buttons and accent text. Must have ≥ 4.5:1 contrast with white. */
  accentStrong: string;
  /** Secondary accent used for labels and countdown details. */
  secondary: string;
  secondarySoft: string;
  /** Floating illustrations used around the page. */
  decorations: HolidayDecoration[];
};

export type HolidayCampaign = {
  slug: string;
  holidayName: string;
  year: number;
  /** "active" campaigns are featured on /special-holidays. Release state is automatic. */
  status: "active" | "archived";
  title: string;
  /** Optional hero headline once the video is out; defaults to "Watch Our {videoTitle}". */
  releasedTitle?: string;
  /** Optional hero badge once the video is out; defaults to "It's here!". */
  releasedBadge?: string;
  description: string;
  /** Optional hero subtitle once the video is out; defaults to a generic "video is ready" line. */
  releasedDescription?: string;
  /**
   * ISO 8601 date-time WITH a UTC offset, so every visitor counts down to the same moment.
   * Example: "2026-10-31T18:00:00+03:00" is 6:00 PM East Africa Time.
   * Midnight at the END of a day is 00:00 on the next date: midnight on Oct 8 is
   * "2026-10-09T00:00:00+03:00" (shown on the page as "Thursday, October 8 · Midnight").
   * Update this for each new video release.
   */
  releaseDate: string;
  /** IANA time zone used to display the release date, plus a short human label. */
  releaseTimeZone: string;
  releaseTimeZoneLabel: string;
  /** Full YouTube URL (watch, youtu.be, shorts or embed). Leave "" until the video exists. */
  videoUrl: string;
  /**
   * Optional page and label for the hero "Watch" button (e.g. "Watch on Vevo"); defaults to the
   * YouTube video and "WATCH NOW". For a video hosted outside YouTube, leave `videoUrl` "" and set
   * `embedUrl` to the host's official embed for the on-page player.
   * Embed hosts must also be allowed in `frame-src` in `src/start.ts`.
   */
  watchUrl?: string;
  watchLabel?: string;
  embedUrl?: string;
  /** Optional heading of the video section once the video is out; defaults to "Watch Our {videoTitle}". */
  releasedVideoHeading?: string;
  /** Optional small link under the video to another place it can be watched. */
  alsoAvailableUrl?: string;
  alsoAvailableLabel?: string;
  videoTitle: string;
  /** Optional custom thumbnail (imported asset or /public path). Falls back to an illustration / the YouTube thumbnail. */
  thumbnail?: string;
  /** Optional "What to expect" paragraph under the video, giving search engines and parents more detail. */
  about?: string;
  /** Optional "What to expect" text once the video is out; defaults to `about`. */
  releasedAbout?: string;
  message: {
    heading: string;
    body: string;
  };
  /** Optional card promoting the free ABCs game, shown after the shop section. */
  gameCard?: {
    heading: string;
    /** Short line under the store buttons, e.g. "Perfect for the holiday break · ages 2–10". */
    note: string;
  };
  /** Optional row of videos that are already out, shown under the main video. */
  moreVideos?: {
    heading: string;
    body: string;
    videos: Array<{ videoId: string; title: string }>;
    /** Optional link under the row, e.g. to a Learning Hub article about the songs. */
    link?: { label: string; href: string };
  };
  /** Optional shop section between the video and the message, e.g. a Shopify collection. */
  shop?: {
    url: string;
    heading: string;
    body: string;
    buttonLabel: string;
    /**
     * Optional product picks shown as photo cards above the button, in groups
     * (e.g. "For Kids"). Prices are copied from the shop by hand: update them
     * if they change. Use a photo of a colour the product is actually sold in.
     */
    giftGroups?: Array<{
      heading: string;
      products: Array<{
        title: string;
        /** As shown, e.g. "$34.99". */
        price: string;
        url: string;
        /** Shopify CDN image URL (without a width; the page adds one). */
        image: string;
        imageAlt: string;
      }>;
    }>;
  };
  seo: {
    title: string;
    description: string;
    /** Path under /public or a full https URL (e.g. Cloudinary), used for Open Graph / Twitter previews. Use 1200x630. */
    image: string;
    imageAlt: string;
    /**
     * Optional versions used once the video is out (release time passed AND a video link is set),
     * so share previews and search snippets stop saying "coming soon". Each defaults to the field above.
     */
    releasedDescription?: string;
    releasedImage?: string;
    releasedImageAlt?: string;
    keywords: string[];
  };
  theme: HolidayTheme;
};

export const holidayCampaigns: HolidayCampaign[] = [
  {
    slug: "christmas-2026",
    holidayName: "Christmas",
    year: 2026,
    status: "active",
    title: "Christmas Is Coming to Amare's Big Planet!",
    releasedTitle: "Merry Christmas!",
    description:
      "Get ready for a merry, musical Christmas adventure with Amare and the Gear Crew!",
    releaseDate: "2026-12-24T18:00:00+03:00",
    releaseTimeZone: "Africa/Nairobi",
    releaseTimeZoneLabel: "EAT",
    // Paste the YouTube link here once the video is out; the page switches to "Watch now" at the release time.
    videoUrl: "",
    videoTitle: "Christmas Adventure",
    thumbnail: undefined,
    about:
      "Our Christmas Adventure is a free, family-friendly music video for children aged 1–10. Sing along with Amare and the Gear Crew as they celebrate the season with festive songs, kindness and plenty of holiday cheer. Watch it together on Christmas Eve, then explore more learning songs on our YouTube channel.",
    releasedAbout:
      "Our Christmas Adventure is a free, family-friendly music video for children aged 1–10. Sing along with Amare and the Gear Crew as they celebrate the season with festive songs, kindness and plenty of holiday cheer. Press play above to watch together, then explore more learning songs on our YouTube channel.",
    message: {
      heading: "Merry Christmas from Amare & the Gear Crew!",
      body: "Amare's Big Planet is getting ready for a cosy, sparkly Christmas adventure! Join us for a special holiday video made for curious young learners and families.",
    },
    moreVideos: {
      heading: "Watch While You Wait",
      body: "Our Christmas songs are already out! Sing, dance and freeze along with Amare and the Gear Crew.",
      videos: [
        { videoId: "gFS2Tkq6ib4", title: "Candy Wonderland" },
        { videoId: "kqL-3ggPg9Y", title: "Busy Little Elves" },
        { videoId: "xsvg3BZwkWM", title: "Ho Ho Hey!" },
      ],
      link: {
        label: "Christmas song tips for parents and teachers",
        href: "/articles/christmas-songs-for-kids",
      },
    },
    shop: {
      url: "https://amares-big-planet.myshopify.com/collections/christmas-collection",
      heading: "Christmas Gifts from Amare's Big Planet",
      body: "Cosy holiday hoodies and sweatshirts for the whole family, celebrating kindness, inclusion and being yourself.",
      buttonLabel: "Shop the Christmas Collection",
      giftGroups: [
        {
          heading: "For Kids",
          products: [
            {
              title: "Ho Ho Ho Kids Hoodie",
              price: "$34.99",
              url: "https://amares-big-planet.myshopify.com/products/ho-ho-ho-kids-christmas-hoodie-youth-holiday-sweatshirt-for-boys-girls",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/f45b895f-a8e1-4ea8-ba5d-90904f9060c7.webp?v=1792584386",
              imageAlt: "Black kids' hoodie with Ho Ho Ho in festive red and green letters",
            },
            {
              title: "Be Merry Be You Kids Hoodie",
              price: "$34.99",
              url: "https://amares-big-planet.myshopify.com/products/be-merry-be-you-kids-christmas-hoodie-autism-acceptance-youth-holiday-sweatshirt",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/7216338c-2cd6-461e-88c1-67aa5291d4e2.webp?v=1792584109",
              imageAlt: "Black kids' hoodie with Be Merry Be You in colourful letter blocks",
            },
            {
              title: "Different Orbit, Same Magic Kids Hoodie",
              price: "$34.99",
              url: "https://amares-big-planet.myshopify.com/products/different-orbit-same-magic-kids-christmas-hoodie-astronaut-youth-holiday-sweatshirt",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/153851cf-2229-4bb9-bc6d-55594bfd1609.webp?v=1792583904",
              imageAlt: "Black kids' hoodie with an astronaut in a Santa hat and the words Different Orbit, Same Magic",
            },
          ],
        },
        {
          heading: "Christmas T-Shirts",
          products: [
            {
              title: "Ho Ho Ho Kids T-Shirt",
              price: "$22.99",
              url: "https://amares-big-planet.myshopify.com/products/ho-ho-ho-kids-christmas-t-shirt-festive-holiday-tee-for-boys-girls",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/7954f1a8-9e60-4c58-969e-bca575b9f83a.webp?v=1792583657",
              imageAlt: "Red kids' T-shirt with Ho Ho Ho in festive red and green letters",
            },
            {
              title: "It's Okay to Be Different Kids T-Shirt",
              price: "$22.99",
              url: "https://amares-big-planet.myshopify.com/products/its-okay-to-be-different-kids-christmas-t-shirt-inclusion-kindness-holiday-tee",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/b51b2044-1060-4c1c-a7e7-a190379b2405.webp?v=1792581706",
              imageAlt: "Pink kids' T-shirt with a Christmas tree, gingerbread man, snowman and gifts and the words It's Okay to Be Different",
            },
            {
              title: "Merry & Bright My Way Kids T-Shirt",
              price: "$22.99",
              url: "https://amares-big-planet.myshopify.com/products/merry-bright-my-way-kids-christmas-t-shirt-neurodiversity-infinity-lights-tee",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/7b992492-a239-4620-b975-10e061bcace2.webp?v=1792583521",
              imageAlt: "Green kids' T-shirt with a rainbow infinity symbol and the words Merry & Bright My Way",
            },
          ],
        },
        {
          heading: "Matching Family",
          products: [
            {
              title: "Merry & Bright MAMA Tank Top",
              price: "$27.99",
              url: "https://amares-big-planet.myshopify.com/products/christmas-mama-tank-top-merry-bright",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/6911e323-2bf0-4be0-9f0c-bdc041191295.webp?v=1793356385",
              imageAlt: "White tank top with Merry & Bright MAMA in gingerbread-style letters",
            },
            {
              title: "Merry & Bright MINI Tank Top",
              price: "$27.99",
              url: "https://amares-big-planet.myshopify.com/products/christmas-mini-tank-top-merry-bright",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/f4eee21a-4f19-4494-afad-d96f6d5a2d4e.webp?v=1793358103",
              imageAlt: "Black tank top with Merry & Bright MINI in gingerbread-style letters",
            },
            {
              title: "Merry & Bright DAD Long Sleeve Tee",
              price: "$27.99",
              url: "https://amares-big-planet.myshopify.com/products/merry-bright-dad-christmas-long-sleeve-t-shirt",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/c6dc6f26-f93a-4462-98ba-abe654de0645.webp?v=1793955526",
              imageAlt: "White long sleeve T-shirt with Merry & Bright DAD in gingerbread-style letters",
            },
          ],
        },
        {
          heading: "For Teachers",
          products: [
            {
              title: "Santa's Favorite SPED Teacher Hoodie",
              price: "$44.99",
              url: "https://amares-big-planet.myshopify.com/products/santas-favorite-sped-teacher-hoodie-special-education-teacher-christmas-gift",
              image: "https://cdn.shopify.com/s/files/1/0768/1494/2380/files/8e1f5131-bda5-43f4-bf34-aa6592ac24ce.webp?v=1794906945",
              imageAlt: "White hoodie with a smiling apple in a Santa hat and the words Santa's Favorite SPED Teacher",
            },
          ],
        },
      ],
    },
    gameCard: {
      heading: "A Free Gift for the Holidays",
      note: "Perfect for the holiday break · ages 2–10",
    },
    seo: {
      title: "Christmas 2026 for Kids | Amare's Big Planet",
      description:
        "Get ready for a merry Christmas music adventure for kids from Amare's Big Planet. Join the countdown!",
      image:
        "https://res.cloudinary.com/dee2vqvzl/image/upload/c_fill,w_560,h_560/b_auto,c_pad,g_west,w_1200,h_630/l_text:Arial_62_bold:Christmas,co_white,g_west,x_620,y_-115/l_text:Arial_62_bold:Adventure,co_white,g_west,x_620,y_-40/l_text:Arial_38_bold:Premieres%20Dec%2024,co_rgb:fde68a,g_west,x_620,y_45/l_text:Arial_38_bold:6%20PM%20EAT,co_rgb:fde68a,g_west,x_620,y_100/q_auto/v1794480046/WhatsApp_Image_2026-11-11_at_18.51.03_vkzfa0.jpg",
      imageAlt: "Amare's Big Planet badge with the text Christmas Adventure, premieres Dec 24, 6 PM EAT",
      releasedDescription:
        "Watch Amare's Big Planet Christmas Adventure, a free music video for kids. Merry Christmas from Amare and the Gear Crew!",
      releasedImage:
        "https://res.cloudinary.com/dee2vqvzl/image/upload/c_fill,w_560,h_560/b_auto,c_pad,g_west,w_1200,h_630/l_text:Arial_62_bold:Christmas,co_white,g_west,x_620,y_-115/l_text:Arial_62_bold:Adventure,co_white,g_west,x_620,y_-40/l_text:Arial_44_bold:Out%20now!,co_rgb:fde68a,g_west,x_620,y_45/l_text:Arial_34_bold:Watch%20free%20now,co_rgb:fde68a,g_west,x_620,y_105/q_auto/v1794480046/WhatsApp_Image_2026-11-11_at_18.51.03_vkzfa0.jpg",
      releasedImageAlt: "Amare's Big Planet badge with the text Christmas Adventure, out now, watch free now",
      keywords: [
        "Christmas for kids",
        "Christmas video for kids",
        "kids Christmas song",
        "Amare's Big Planet Christmas",
        "Christmas music videos for kids",
      ],
    },
    theme: {
      emoji: "🎄",
      skyFrom: "#e0f2fe",
      skyTo: "#fff7ed",
      surface: "#fffbf5",
      ink: "#2a2a6e",
      accent: "#f87171",
      accentSoft: "#fee2e2",
      accentStrong: "#b91c1c",
      secondary: "#15803d",
      secondarySoft: "#dcfce7",
      decorations: ["tree", "snowflake", "star", "gift", "sparkle", "bell", "snowflake"],
    },
  },
  {
    slug: "midnight-rhythm-exe-2026",
    holidayName: "Midnight Rhythm Exe",
    year: 2026,
    // Archived while Christmas is featured; set back to "active" (and archive the other) to restore.
    status: "archived",
    title: "Midnight Rhythm Exe Is Coming!",
    releasedTitle: "The Time of Excitement Is Here!",
    releasedBadge: "Midnight Rhythm Exe · Out now",
    description:
      "Get ready for Midnight Rhythm Exe, a brand-new music adventure from Amare's Big Planet!",
    releasedDescription:
      "Midnight Rhythm Exe, a brand-new music adventure from Amare's Big Planet, is out now! Watch it today.",
    releaseDate: "2026-10-08T17:00:00+03:00",
    releaseTimeZone: "Africa/Nairobi",
    releaseTimeZoneLabel: "EAT",
    videoUrl: "https://youtu.be/-rAQLX7mVUI",
    watchUrl: "https://youtu.be/YaX20lOh0Xw",
    watchLabel: "Watch on Vevo",
    releasedVideoHeading: "Watch Midnight Rhythm Exe – Version 5",
    alsoAvailableUrl: "https://tidal.com/video/561473985",
    alsoAvailableLabel: "Also available on TIDAL",
    videoTitle: "Midnight Rhythm Exe",
    thumbnail: undefined,
    message: {
      heading: "Midnight Rhythm Exe Is Out Now!",
      body: "When the stars come out, the music turns on! Join Amare and the Gear Crew for a brand-new night of songs, dancing and fun made for curious young learners and families.",
    },
    seo: {
      title: "Midnight Rhythm Exe for Kids | Amare's Big Planet",
      description:
        "Midnight Rhythm Exe, a brand-new music adventure from Amare's Big Planet, is out now! Watch it today.",
      image: "/favicon-512.png",
      imageAlt: "Amare's Big Planet Midnight Rhythm Exe",
      keywords: [
        "Midnight Rhythm Exe",
        "Amare's Big Planet Midnight Rhythm",
        "new kids music video",
        "kids dance songs",
        "music videos for kids",
      ],
    },
    theme: {
      emoji: "🌙",
      skyFrom: "#e0e7ff",
      skyTo: "#f3e8ff",
      surface: "#f7f5ff",
      ink: "#2a2a6e",
      accent: "#a78bfa",
      accentSoft: "#ede9fe",
      accentStrong: "#6d28d9",
      secondary: "#db2777",
      secondarySoft: "#fce7f3",
      decorations: ["moon", "note", "star", "note", "sparkle", "star", "note"],
    },
  },
  {
    slug: "halloween-2026",
    holidayName: "Halloween",
    year: 2026,
    // Archived while Midnight Rhythm Exe is featured; set back to "active" (and archive the other) to restore.
    status: "archived",
    title: "Something Spooky Is Coming!",
    description: "Get ready for a special Halloween adventure from Amare's Big Planet!",
    releaseDate: "2026-10-31T18:00:00+03:00",
    releaseTimeZone: "Africa/Nairobi",
    releaseTimeZoneLabel: "EAT",
    videoUrl: "",
    videoTitle: "Halloween Adventure",
    thumbnail: undefined,
    message: {
      heading: "Get Ready for Halloween!",
      body: "Amare's Big Planet is getting ready for a fun-filled Halloween adventure! Join us for a special video made for curious young learners and families.",
    },
    seo: {
      title: "Halloween 2026 for Kids | Amare's Big Planet",
      description:
        "Get ready for a fun Halloween adventure for kids with Amare's Big Planet. Discover our special Halloween video and join the countdown!",
      image: "/og/halloween-2026.png",
      imageAlt: "Friendly smiling pumpkin, ghost and stars for Amare's Big Planet Halloween 2026",
      keywords: [
        "Halloween for kids",
        "Halloween video for kids",
        "kids Halloween song",
        "Amare's Big Planet Halloween",
        "not scary Halloween for kids",
      ],
    },
    theme: {
      emoji: "🎃",
      skyFrom: "#efe6ff",
      skyTo: "#ffe8d1",
      surface: "#fffaf3",
      ink: "#2a2a6e",
      accent: "#f97316",
      accentSoft: "#ffedd5",
      accentStrong: "#c2410c",
      secondary: "#6d28d9",
      secondarySoft: "#ede9fe",
      decorations: ["pumpkin", "ghost", "star", "bat", "moon", "candy", "sparkle"],
    },
  },
];

export const SPECIAL_HOLIDAYS_PATH = "/special-holidays";

export function getActiveHoliday(): HolidayCampaign | undefined {
  return holidayCampaigns.find((campaign) => campaign.status === "active");
}

/** Emoji for the nav tab: follows the active campaign so the tab updates with the season. */
export function getHolidayNavEmoji(): string {
  return getActiveHoliday()?.theme.emoji ?? "🎉";
}

/** Returns the release timestamp, or null when the configured date is missing or invalid. */
export function parseReleaseDate(value: string): number | null {
  if (!value) return null;
  const time = Date.parse(value);
  return Number.isNaN(time) ? null : time;
}

/** Extracts an 11-character YouTube video id from common URL shapes; null if not a valid YouTube video URL. */
export function getYouTubeVideoId(url: string): string | null {
  if (!url?.trim()) return null;
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^(www|m)\./, "");
    let id: string | null = null;
    if (host === "youtu.be") {
      id = parsed.pathname.slice(1).split("/")[0];
    } else if (["youtube.com", "music.youtube.com", "youtube-nocookie.com"].includes(host)) {
      if (parsed.pathname === "/watch") {
        id = parsed.searchParams.get("v");
      } else {
        id = parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/)?.[1] ?? null;
      }
    }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/**
 * Formats the release date in the campaign's time zone, e.g. "Saturday, October 31, 2026 · 6:00 PM EAT".
 * A 00:00 release is shown as midnight of the evening before, e.g. "Thursday, October 8, 2026 · Midnight EAT",
 * because that is how people say it.
 */
export function formatReleaseDate(campaign: HolidayCampaign): string | null {
  const time = parseReleaseDate(campaign.releaseDate);
  if (time === null) return null;
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: campaign.releaseTimeZone,
    });
    const partsAt = (ms: number) => {
      const parts = formatter.formatToParts(new Date(ms));
      return (type: Intl.DateTimeFormatPartTypes) =>
        parts.find((part) => part.type === type)?.value ?? "";
    };
    const get = partsAt(time);
    const label = campaign.releaseTimeZoneLabel;
    // Built from parts so server and browser render identical text.
    if (get("hour") === "12" && get("minute") === "00" && get("dayPeriod").toUpperCase() === "AM") {
      const evening = partsAt(time - 60_000);
      return `${evening("weekday")}, ${evening("month")} ${evening("day")}, ${evening("year")} · Midnight ${label}`.trim();
    }
    return `${get("weekday")}, ${get("month")} ${get("day")}, ${get("year")} · ${get("hour")}:${get("minute")} ${get("dayPeriod").toUpperCase()} ${label}`.trim();
  } catch {
    return null;
  }
}
