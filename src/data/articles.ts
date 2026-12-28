export interface ArticleStep {
  title: string;
  detail: string;
}

export interface ArticleTable {
  heading: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface Article {
  slug: string;
  section: 'guides' | 'devices' | 'compare';
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  updatedAt: string;
  readTime: string;
  quickAnswer: string;
  steps?: ArticleStep[];
  table?: ArticleTable;
  ctaTitle: string;
  ctaDescription: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
}

export const ARTICLES: Article[] = [
  // =========================================================================
  // GUIDES (7 Pain-Point Guides)
  // =========================================================================
  {
    slug: 'bulk-delete-screenshots-android',
    section: 'guides',
    badge: 'Storage Guide',
    title: 'How to Bulk Delete Screenshots on Android (Without Deleting Photos)',
    shortTitle: 'Bulk Delete Screenshots',
    description:
      'Step-by-step ways to select and bulk delete old screenshots on Android without touching camera photos, plus how to review them locally.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To bulk delete screenshots on Android without touching your camera roll, open your Gallery or Files app, navigate to Albums or Collections > Screenshots, long-press one screenshot, tap Select all (or drag across rows), and confirm deletion. Remember to empty the Trash/Recycle Bin afterward to reclaim storage immediately. You can also use a local on-device cleaner like NexaClean to isolate screenshots by size and date.',
    steps: [
      {
        title: 'Open your Screenshots folder directly',
        detail:
          'In Google Photos, tap Collections > On this device > Screenshots. On Samsung Gallery, tap Albums > Screenshots. Opening the dedicated folder ensures camera photos are never selected.',
      },
      {
        title: 'Select screenshots in batches',
        detail:
          'Long-press the first screenshot, then drag your finger across multiple thumbnails or tap Select all if you want to clear the entire folder.',
      },
      {
        title: 'Delete and empty the Trash',
        detail:
          'Tap Delete, then open Library/Menu > Trash (or Recycle Bin) and tap Empty. Android keeps deleted media in Trash for 30 days unless emptied manually.',
      },
      {
        title: 'Use a focused screenshot reviewer for large backlogs',
        detail:
          'If you have thousands of mixed receipts, boarding passes, and memes, open NexaClean > Screenshot Cleaner to review and remove them locally on-device without uploading anything.',
      },
    ],
    ctaTitle: 'Clear hundreds of forgotten screenshots in seconds',
    ctaDescription:
      'NexaClean groups screenshots separately from your camera photos so you can review and remove clutter locally on your Android phone.',
    sections: [
      {
        heading: 'Why screenshots quietly eat gigabytes of Android storage',
        paragraphs: [
          'Modern Android phones save screenshots at full display resolution (often 1080p or QHD+) as PNG or high-bitrate JPG files. A single screenshot can weigh 1 MB to 4 MB, so 1,000 forgotten order confirmations, chat captures, and social posts easily consume 2 GB to 4 GB.',
          'Because screenshots sit in a separate directory (/Pictures/Screenshots or /DCIM/Screenshots), many users forget about them when scrolling through their main camera feed.',
        ],
      },
      {
        heading: 'How to avoid deleting important receipts or tickets',
        paragraphs: [
          'Before hitting Select all, move screenshots you want to keep into a dedicated album (such as "Receipts" or "Documents") so the Screenshots folder stays strictly temporary.',
        ],
        bullets: [
          'Review screenshots once a month instead of waiting for a "Storage Full" alert.',
          'Turn off automatic cloud backup for the Screenshots folder if you do not want temporary captures filling Google Drive.',
          'Always review items manually rather than trusting any app that auto-deletes images without confirmation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will deleting screenshots also delete my camera photos?',
        a: 'No. As long as you delete from inside the dedicated Screenshots folder or use a tool that filters strictly by the Screenshots directory, your Camera/DCIM photos remain untouched.',
      },
      {
        q: 'Why did my Android storage not go down after deleting screenshots?',
        a: 'Most Android gallery apps move deleted files to a Trash or Recycle Bin for 30 days. Open Trash and choose Empty to reclaim the space right away.',
      },
      {
        q: 'Does NexaClean upload my screenshots to the cloud to scan them?',
        a: 'No. NexaClean scans screenshots 100% locally on your Android device and never uploads your images to external servers.',
      },
    ],
  },
  {
    slug: 'find-remove-large-videos-android',
    section: 'guides',
    badge: 'Storage Guide',
    title: 'How to Find and Remove Large Videos Taking Up Android Storage',
    shortTitle: 'Find & Remove Large Videos',
    description:
      'Locate oversized 4K clips, screen recordings, and messaging videos on Android and safely free up gigabytes of storage.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To find the largest videos on Android, open Settings > Storage > Videos (or Files by Google > Clean > Large files) and sort by size descending. Just 5 to 10 forgotten 4K videos or screen recordings often account for 10 GB or more. For a faster review across camera folders, Downloads, and messaging directories, use NexaClean’s local Video & Big File Cleaner.',
    steps: [
      {
        title: 'Sort videos by file size',
        detail:
          'Open your Files app, tap Videos, tap the sort icon, and choose Largest first. This surfaces multi-gigabyte 4K recordings and long screen captures immediately.',
      },
      {
        title: 'Check Downloads and messaging folders',
        detail:
          'Many oversized clips are not in your Camera folder—they live in Downloads, WhatsApp Video, or Telegram Video. Inspect those folders specifically.',
      },
      {
        title: 'Back up keepers before deleting',
        detail:
          'If a large family or travel video matters, copy it to a computer via USB or an external drive first, then remove the local copy.',
      },
      {
        title: 'Empty Trash and check remaining space',
        detail:
          'Clear the Gallery or Files Trash folder so the reclaimed gigabytes show up immediately in Settings > Storage.',
      },
    ],
    ctaTitle: 'Spot your biggest videos in one tap — 100% locally',
    ctaDescription:
      'NexaClean lists large videos and oversized files by size directly on your device so you can keep memories and delete the dead weight.',
    sections: [
      {
        heading: 'How much storage do Android videos actually use?',
        paragraphs: [
          'A single minute of 4K 60fps video on a modern Android flagship takes roughly 400 MB to 600 MB. Even a 5-minute concert clip or accidental pocket recording can exceed 2.5 GB.',
          'Screen recordings are another common culprit: a 10-minute gameplay or tutorial recording easily crosses 1 GB and is rarely needed after sharing.',
        ],
      },
      {
        heading: 'Smart habits to keep video storage under control',
        paragraphs: [
          'Small adjustments in camera settings prevent storage emergencies without sacrificing everyday quality.',
        ],
        bullets: [
          'Switch everyday recording from 4K 60fps to 1080p 30fps or enable HEVC (H.265) high-efficiency video in Camera settings.',
          'Delete duplicate edited exports after posting to social apps (video editors often save both the raw clip and the rendered export).',
          'Scan for large files over 100 MB once a month using NexaClean.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where are large screen recordings saved on Android?',
        a: 'Most Android phones save screen recordings inside /Movies/Screen recordings or /DCIM/Screen recordings, which may not appear at the top of your standard Camera album.',
      },
      {
        q: 'Can I free up space without deleting my favorite videos?',
        a: 'Yes. Transfer important videos to a laptop via USB-C or an external SSD before deleting the phone copy, or remove only accidental takes, screen recordings, and forwarded chat clips.',
      },
      {
        q: 'Is it safe to use NexaClean to review large videos?',
        a: 'Yes. NexaClean scans video sizes locally on your phone, never uploads your media, and only deletes files you explicitly select and confirm.',
      },
    ],
  },
  {
    slug: 'android-storage-full-no-photos',
    section: 'guides',
    badge: 'Troubleshooting',
    title: 'Android Storage Full But No Photos? 6 Hidden Culprits and Fixes',
    shortTitle: 'Storage Full But No Photos',
    description:
      'Deleted your photos and your Android phone still says storage is full? Discover the 6 hidden space hogs and how to clear them safely.',
    updatedAt: '2026-12-27',
    readTime: '5 min read',
    quickAnswer:
      'When Android storage stays full even with almost no photos, the space is usually occupied by six hidden sources: (1) unemptied Gallery/Files Trash bins, (2) bloated app caches from social and video apps, (3) messaging app media (WhatsApp/Telegram), (4) offline downloads (Spotify, YouTube, Netflix), (5) large APK/PDF files in Downloads, and (6) forgotten unused apps.',
    steps: [
      {
        title: 'Empty every Trash / Recycle Bin',
        detail:
          'Check Google Photos Trash, your phone’s built-in Gallery Recycle Bin, and the Files app Trash. Deleted items still occupy 100% of their storage for up to 30 days until emptied.',
      },
      {
        title: 'Clear cache on heavy social & streaming apps',
        detail:
          'Go to Settings > Apps, sort by size, and tap Storage > Clear cache (never Clear data unless you want to sign in again) on apps like TikTok, Instagram, YouTube, and Chrome.',
      },
      {
        title: 'Review Downloads and big files',
        detail:
          'Open Downloads and look for old ZIP archives, APK installers, PDFs, and offline videos you no longer need.',
      },
      {
        title: 'Inspect messaging app storage',
        detail:
          'Open WhatsApp > Settings > Storage and data > Manage storage (or Telegram > Data and Storage > Storage Usage) to clear cached forwarded media.',
      },
      {
        title: 'Uninstall rarely used apps and games',
        detail:
          'Modern mobile games and shopping apps can exceed 1 GB to 5 GB each. Review installed apps in one place with NexaClean’s App Manager.',
      },
      {
        title: 'Check offline streaming downloads',
        detail:
          'Remove watched offline episodes and old playlists inside Netflix, YouTube, and Spotify.',
      },
    ],
    ctaTitle: 'Find what is really filling your Android storage',
    ctaDescription:
      'NexaClean shows large files, screenshots, duplicate media, and installed apps on one calm dashboard — scanned 100% locally on your phone.',
    sections: [
      {
        heading: 'Why deleting photos rarely fixes a full phone by itself',
        paragraphs: [
          'Photos are only one slice of Android storage. Even if you delete 500 photos (~1.5 GB), a single social media app cache or a handful of offline video downloads can easily take 5 GB to 15 GB.',
          'Checking Settings > Storage gives you a category breakdown (Apps, Videos, Documents & other, System) so you can target the biggest bar first instead of deleting memories unnecessarily.',
        ],
      },
      {
        heading: 'Keep at least 10% free space for smooth performance',
        paragraphs: [
          'Android needs free flash storage for app updates, system caches, and camera buffers. Running below 5% free space causes stuttering, failed Play Store updates, and camera save errors.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does Android still say storage is full right after I delete files?',
        a: 'Usually because deleted files sit in the Gallery or Files Trash for 30 days. Empty the Trash bin and wait a minute for Android to recalculate available space.',
      },
      {
        q: 'Is it safe to clear app cache on Android?',
        a: 'Yes. Clearing cache removes temporary thumbnails and buffered files without deleting your account login or personal settings. Avoid tapping "Clear storage/data" unless you want to reset the app.',
      },
      {
        q: 'Can NexaClean help if I have very few photos?',
        a: 'Yes. Beyond photos and screenshots, NexaClean helps you inspect large files, videos, installed apps, notifications, RAM status, and overall device status locally.',
      },
    ],
  },
  {
    slug: 'remove-duplicate-photos-android',
    section: 'guides',
    badge: 'Storage Guide',
    title: 'How to Find and Delete Duplicate Photos on Android Safely',
    shortTitle: 'Delete Duplicate Photos',
    description:
      'Find exact duplicate photos, burst shots, and repeated messaging downloads on Android without uploading your gallery to the cloud.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To safely delete duplicate photos on Android, use a local on-device duplicate photo scanner (like NexaClean) or Files by Google’s Clean tab to group identical copies, verify which copy you want to keep before confirming, and empty the Trash afterward. Avoid cloud-based cleaner apps that upload your gallery to remote servers just to detect duplicates.',
    steps: [
      {
        title: 'Scan locally for exact duplicates',
        detail:
          'Open NexaClean > Duplicate Photo Cleaner to detect identical images across Camera, Downloads, and messaging folders entirely on your phone.',
      },
      {
        title: 'Review grouped copies before deleting',
        detail:
          'Check each group so you always keep the highest-resolution original (usually in DCIM/Camera) and remove compressed copies from WhatsApp or Downloads.',
      },
      {
        title: 'Confirm deletion and empty Trash',
        detail:
          'Delete only the selected duplicates, then clear your Gallery Trash if you want the storage back immediately.',
      },
    ],
    ctaTitle: 'Clean duplicate photos without uploading your gallery',
    ctaDescription:
      'NexaClean detects duplicate photos 100% locally on your Android device — your personal photos never leave your phone.',
    sections: [
      {
        heading: 'Where duplicate photos come from on Android',
        paragraphs: [
          'Even careful users accumulate duplicates automatically: messaging apps save both sent and received versions of the same image, photo editors export a new copy every time you crop or filter, and re-downloading attachments from email or browsers creates file(1).jpg copies.',
        ],
        bullets: [
          'Always prefer keeping the original DCIM/Camera file, which retains full resolution and EXIF date metadata.',
          'Turn off "Save to gallery" or duplicate auto-downloads in chat apps you use heavily for group sharing.',
          'Never grant cloud-upload permissions to a cleaner app just to find duplicates.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will deleting a duplicate photo remove the original too?',
        a: 'No, as long as you keep one copy checked/unselected in each duplicate group. NexaClean lets you review every selection before anything is deleted.',
      },
      {
        q: 'Do I need an internet connection to scan for duplicate photos?',
        a: 'No. NexaClean runs duplicate detection locally on your Android device without uploading photos to any server.',
      },
      {
        q: 'Why do I have multiple copies of photos sent on WhatsApp?',
        a: 'Messaging apps often save a compressed copy inside their own Sent or Media folder in addition to your original camera image.',
      },
    ],
  },
  {
    slug: 'clear-app-cache-android-safely',
    section: 'guides',
    badge: 'Storage Guide',
    title: 'How to Clear App Cache on Android Without Losing Login Data',
    shortTitle: 'Clear App Cache Safely',
    description:
      'Learn the exact difference between Clear Cache and Clear Storage on Android, which apps build the biggest caches, and how to clean safely.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To clear app cache on Android without losing logins or saved data, go to Settings > Apps > select a heavy app (such as Chrome, Instagram, TikTok, or YouTube) > Storage & cache > tap Clear cache. Do NOT tap Clear storage / Clear data, as that resets the app and signs you out.',
    steps: [
      {
        title: 'Open Android App Settings',
        detail:
          'Go to Settings > Apps > See all apps, then sort by Size if your phone supports it (or check your most-used social, browser, and streaming apps).',
      },
      {
        title: 'Tap Storage & cache',
        detail:
          'Look at the "Cache" line separately from "User data". Social video apps and browsers frequently accumulate 500 MB to 3 GB of cache.',
      },
      {
        title: 'Tap Clear cache only',
        detail:
          'Confirm Clear cache. Your account login, bookmarks, and saved drafts stay intact while temporary thumbnails and video buffers are removed.',
      },
    ],
    ctaTitle: 'See which apps deserve your attention',
    ctaDescription:
      'Use NexaClean’s App Manager alongside Storage Cleaner to inspect installed apps, large files, and device status from one clean screen.',
    sections: [
      {
        heading: 'Clear Cache vs. Clear Storage: what is the difference?',
        paragraphs: [
          'Android separates temporary files ("Cache") from permanent app databases and logins ("Storage" or "User data"). Knowing the difference prevents accidental data loss.',
        ],
        bullets: [
          'Clear Cache: Safe anytime. Removes temporary images, web assets, and preloaded media. Apps may load slightly slower for a few seconds on next launch while rebuilding thumbnails.',
          'Clear Storage / Clear Data: Resets the app to a fresh install. Logs you out and deletes local offline downloads or unsynced drafts.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does clearing cache delete my photos or messages?',
        a: 'No. Clearing cache only removes temporary files. Your photos, contacts, and synced messages remain safe.',
      },
      {
        q: 'How often should I clear app cache on Android?',
        a: 'You only need to clear cache when storage runs low or when a specific app misbehaves. Clearing cache daily is unnecessary because apps rebuild working cache automatically.',
      },
      {
        q: 'Why can’t Android apps clear every other app’s cache in one silent click anymore?',
        a: 'Modern Android versions isolate app storage for security. Any trustworthy utility respects Android’s permission model and guides you transparently rather than making fake "one-tap miracle" claims.',
      },
    ],
  },
  {
    slug: 'free-up-whatsapp-telegram-storage-android',
    section: 'guides',
    badge: 'Storage Guide',
    title: 'How to Clean WhatsApp & Messaging Media Clutter on Android',
    shortTitle: 'Clean Messaging Media',
    description:
      'Reclaim gigabytes from forwarded videos, voice notes, and group chat images in WhatsApp and Telegram without deleting chat history.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To free up WhatsApp storage on Android without deleting your messages, open WhatsApp > Settings > Storage and data > Manage storage, then review "Larger than 5 MB" and "Forwarded many times" to delete unwanted videos. In Telegram, go to Settings > Data and Storage > Storage Usage > Clear Cache. Then turn off automatic media download for group chats.',
    steps: [
      {
        title: 'Clean WhatsApp via Manage Storage',
        detail:
          'Open WhatsApp > three-dot menu > Settings > Storage and data > Manage storage. Start with the "Larger than 5 MB" section to remove heavy clips fast.',
      },
      {
        title: 'Set a cache limit in Telegram',
        detail:
          'Open Telegram > Settings > Data and Storage > Storage Usage. Tap Clear Cache and set "Maximum Cache Size" to 2 GB or 5 GB so it stops growing forever.',
      },
      {
        title: 'Disable auto-download on mobile data & Wi-Fi',
        detail:
          'Inside your messaging app’s Storage settings, turn off automatic video downloads so busy group chats stop saving videos you never even watch.',
      },
      {
        title: 'Scan leftover media folders locally',
        detail:
          'Use NexaClean to spot oversized videos and duplicate photos across your device storage in one local pass.',
      },
    ],
    ctaTitle: 'Spot oversized chat videos & duplicate photos locally',
    ctaDescription:
      'NexaClean helps you review large videos, screenshots, and duplicate images directly on your Android phone with zero cloud uploads.',
    sections: [
      {
        heading: 'Why group chats are the #1 hidden storage drain',
        paragraphs: [
          'Active family, work, or hobby group chats regularly receive dozens of videos and high-resolution images every week. By default, many messaging apps download every file straight into internal storage—even if you never tap play.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will clearing Telegram cache delete my chats?',
        a: 'No. Telegram stores cloud chats on its servers, so clearing local cache frees phone storage while letting you re-download media later if needed.',
      },
      {
        q: 'Does deleting WhatsApp media from Manage Storage delete the text messages?',
        a: 'No. Your text conversation history stays intact; only the selected media files are removed from your phone.',
      },
      {
        q: 'Can NexaClean scan my phone for large videos without uploading them?',
        a: 'Yes. All file and video scanning in NexaClean runs locally on your Android device.',
      },
    ],
  },
  {
    slug: 'android-other-storage-explained',
    section: 'guides',
    badge: 'Storage Guide',
    title: 'What Is "Other" Storage on Android and How to Reduce It',
    shortTitle: '"Other" Storage Explained',
    description:
      'Understand what sits inside the "Other" or "Documents & other" storage category on Android and how to safely reclaim gigabytes.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'On Android, "Other" (or "Documents & other") storage is a catch-all bucket for files that do not fit into standard Photos, Videos, Audio, or Apps categories—including ZIP archives, APK installers, PDFs, messaging databases, offline map data, cached app files, and unemptied Trash. Reduce it by emptying Trash, clearing Downloads, trimming heavy app caches, and reviewing big files locally.',
    steps: [
      {
        title: 'Inspect Downloads for ZIPs, APKs, and large PDFs',
        detail:
          'Open Files > Downloads and sort by size. Old installer APKs, compressed archives, and multi-hundred-megabyte documents sit directly inside "Other".',
      },
      {
        title: 'Clear Trash across Gallery and Files apps',
        detail:
          'Pending deletions are often counted under Other/System until permanently removed.',
      },
      {
        title: 'Trim heavy app caches and offline data',
        detail:
          'Clear cache on browsers, social apps, and streaming apps, and remove old offline maps or podcasts you no longer use.',
      },
      {
        title: 'Run a local Big File review',
        detail:
          'Open NexaClean > Video and Big File Cleaner to surface large miscellaneous files hidden across folders.',
      },
    ],
    ctaTitle: 'Uncover big miscellaneous files hiding on your phone',
    ctaDescription:
      'NexaClean surfaces large files, videos, screenshots, and duplicate photos locally so you know exactly where your gigabytes went.',
    sections: [
      {
        heading: 'Why "Other" storage can never be 0 GB',
        paragraphs: [
          'A portion of "Other" or "System" includes essential Android operating system files, app databases, and search indexes. Your goal is not to hit zero—it is to clear out the unnecessary downloads, caches, and oversized files inflating it.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is "Other" storage taking up 20 GB+ on my Android phone?',
        a: 'Usually due to large messaging app media caches, offline streaming downloads, unemptied Trash folders, or accumulated APK/ZIP files in Downloads.',
      },
      {
        q: 'Should I factory reset my phone to reduce "Other" storage?',
        a: 'Almost never as a first step. Emptying Trash, clearing browser/social caches, cleaning messaging media, and removing large Downloads typically recovers several gigabytes in minutes.',
      },
      {
        q: 'Does NexaClean touch Android system files?',
        a: 'No. NexaClean focuses on user-reviewable clutter—screenshots, duplicate photos, videos, large files, and installed apps—so you stay in full control.',
      },
    ],
  },

  // =========================================================================
  // DEVICES (5 Device-Specific Long-Tail Guides)
  // =========================================================================
  {
    slug: 'samsung-galaxy-storage-full',
    section: 'devices',
    badge: 'Samsung Galaxy',
    title: 'Samsung Galaxy Storage Full? Step-by-Step Cleanup Guide (One UI)',
    shortTitle: 'Samsung Galaxy Cleanup',
    description:
      'Free up storage on Samsung Galaxy S, A, and Z series phones running One UI: Recycle Bin, My Files, Device Care, and local big-file cleanup.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To free up storage on a Samsung Galaxy phone (One UI), first empty both the Samsung Gallery Recycle Bin and My Files Trash, then open Settings > Device care > Storage to remove large files and unused apps, and clear cache on heavy apps like TikTok, Instagram, and Chrome. Pair this with NexaClean to review screenshots, duplicate photos, and oversized videos locally.',
    steps: [
      {
        title: 'Empty the Samsung Gallery Recycle Bin',
        detail:
          'Open Samsung Gallery > tap the Menu icon (three lines) > Recycle bin > tap the three dots > Empty. Also check My Files > Trash.',
      },
      {
        title: 'Inspect Settings > Device care > Storage',
        detail:
          'One UI breaks down Images, Videos, Apps, and Trash. Tap Large files to quickly spot multi-gigabyte clips.',
      },
      {
        title: 'Check Samsung Screen Recordings & Motion Photos',
        detail:
          'Motion Photos embed short video clips inside every photo, doubling file sizes. Consider turning Motion Photo off for everyday shots in Camera settings.',
      },
      {
        title: 'Run a focused local review with NexaClean',
        detail:
          'Use NexaClean to clean screenshots, duplicate photos, large videos, and manage installed apps from one calm dashboard without uploading any media.',
      },
    ],
    ctaTitle: 'Built for everyday Samsung Galaxy storage care',
    ctaDescription:
      'Review screenshots, duplicate photos, large videos, apps, battery info, and network tools locally on your Galaxy phone.',
    sections: [
      {
        heading: 'One UI storage quirks to watch out for',
        paragraphs: [
          'Samsung Gallery keeps deleted photos in its Recycle Bin for 30 days by default—separate from Google Photos Trash. If you use both apps, emptying only one leaves gigabytes stuck on the phone.',
          'High-resolution 50MP/200MP camera modes and 4K/8K video on Galaxy S series devices also fill storage quickly; reserve those modes for shots you plan to crop or print.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is "System" or "Other files" so large on my Samsung Galaxy?',
        a: 'On One UI, "Other files" often includes app caches, messaging media, and unemptied Recycle Bin items. Granting usage access inside My Files > Analyze storage shows a more accurate breakdown.',
      },
      {
        q: 'Does emptying the Samsung Recycle Bin delete cloud backups?',
        a: 'Emptying the local Gallery Recycle Bin permanently deletes local copies. If you also sync to OneDrive or Google Photos, check those cloud trash folders separately.',
      },
      {
        q: 'Does NexaClean work on Samsung Galaxy S, A, and Z series phones?',
        a: 'Yes. NexaClean works across Android phones including Samsung Galaxy devices running One UI, with 100% local on-device file scanning.',
      },
    ],
  },
  {
    slug: 'xiaomi-redmi-poco-storage-cleanup',
    section: 'devices',
    badge: 'Xiaomi · Redmi · POCO',
    title: 'How to Free Up Storage on Xiaomi, Redmi & POCO (HyperOS / MIUI)',
    shortTitle: 'Xiaomi / Redmi / POCO',
    description:
      'Shrink "Other" storage, clear Gallery Trash, and clean large videos & screenshots on Xiaomi, Redmi, and POCO phones running HyperOS or MIUI.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To free up storage on Xiaomi, Redmi, or POCO phones (HyperOS / MIUI), open Gallery > Albums > Trash bin and tap Clear all, then check Settings > About phone > Storage to inspect Apps and Large files, and clear cached media in Telegram/WhatsApp and browsers. For ad-free, local screenshot, duplicate photo, and large video cleanup, use NexaClean.',
    steps: [
      {
        title: 'Empty the MIUI / HyperOS Gallery Trash Bin',
        detail:
          'Open Gallery > Albums > scroll down to Trash bin > tap Clear all. Deleted videos stay there for 30 days and often account for several gigabytes.',
      },
      {
        title: 'Check Settings > About phone > Storage',
        detail:
          'Review Apps and data first—social apps, games, and shopping apps frequently accumulate gigabytes of cached data.',
      },
      {
        title: 'Clean /Download and /MIUI folders',
        detail:
          'Open File Manager > Downloads and remove old APK installers, ZIP archives, and screen recordings you no longer need.',
      },
      {
        title: 'Review screenshots & duplicate photos locally',
        detail:
          'Open NexaClean to group screenshots, duplicate photos, and big videos locally on your Xiaomi/Redmi/POCO device without cloud uploads.',
      },
    ],
    ctaTitle: 'A calmer storage cleaner for Xiaomi, Redmi & POCO',
    ctaDescription:
      'Review screenshots, duplicate photos, big videos, installed apps, RAM, and battery info in one focused local Android app.',
    sections: [
      {
        heading: 'Why "Other" storage grows fast on MIUI and HyperOS',
        paragraphs: [
          'On Xiaomi, Redmi, and POCO phones, cached gallery thumbnails, messaging app media, and leftover app caches are frequently grouped under "Other". Cleaning messaging caches and emptying the Gallery Trash bin usually gives the fastest drop.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my Xiaomi phone say storage is almost full after deleting videos?',
        a: 'HyperOS and MIUI move deleted photos and videos to the Gallery Trash bin for 30 days. Open Gallery > Albums > Trash bin and clear it to free space immediately.',
      },
      {
        q: 'Is it safe to delete old APK files in the Downloads folder?',
        a: 'Yes. Once an app is installed, the original .apk installer file in Downloads is no longer needed.',
      },
      {
        q: 'Does NexaClean upload my files when scanning on Xiaomi phones?',
        a: 'No. NexaClean scans photos, videos, screenshots, and large files 100% locally on your device.',
      },
    ],
  },
  {
    slug: 'google-pixel-storage-full',
    section: 'devices',
    badge: 'Google Pixel',
    title: 'Google Pixel Storage Full? How to Reclaim Space Without Losing Photos',
    shortTitle: 'Google Pixel Cleanup',
    description:
      'Clear storage on Google Pixel phones safely: Google Photos Trash, Files app large media, app caches, and 100% local on-device cleanup.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To free up storage on a Google Pixel, open Settings > Storage to see which category is largest, empty Google Photos Trash (Collections > Trash > Empty), remove oversized 4K videos and Downloads via Files, and clear cache on heavy apps. If you prefer cleaning screenshots, duplicate photos, and large videos locally without uploading to Google Drive, use NexaClean.',
    steps: [
      {
        title: 'Empty Google Photos Trash',
        detail:
          'Open Google Photos > Collections > Trash > tap the three dots > Empty trash. Pixel stores deleted photos and videos for up to 60 days (if backed up) or 30 days (on-device).',
      },
      {
        title: 'Check Settings > Storage breakdown',
        detail:
          'Tap Apps, Videos, and Documents & other to see where the biggest gigabytes live.',
      },
      {
        title: 'Trim Top Shot / RAW photo duplicates',
        detail:
          'If you enabled RAW+JPEG in Pixel Camera settings, each shot saves a huge DNG file alongside the JPG. Remove unneeded RAW copies or switch back to standard JPEG for daily photos.',
      },
      {
        title: 'Scan locally with NexaClean',
        detail:
          'Use NexaClean to review screenshots, duplicate photos, large videos, and installed apps directly on your Pixel without cloud uploads.',
      },
    ],
    ctaTitle: 'Local-first storage cleanup for Google Pixel',
    ctaDescription:
      'Keep your photos private and offline while quickly finding screenshots, duplicate images, large videos, and unused apps.',
    sections: [
      {
        heading: 'Why Pixel users look for local cleanup options',
        paragraphs: [
          'Using "Free up space" in Google Photos works by uploading photos to your Google Account (which counts toward your 15 GB Google storage limit) before deleting local copies. If your Google cloud storage is already full—or you simply prefer keeping photos off the cloud—local cleanup lets you remove screenshots, duplicates, and oversized clips directly on your phone.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does Google Pixel storage fill up even when I use Google Photos?',
        a: 'Unbacked-up folders (like Screenshots, Downloads, and WhatsApp Video), large app caches, and offline downloads stay on local Pixel storage until you clean them.',
      },
      {
        q: 'Does deleting a photo in Google Photos delete my cloud backup too?',
        a: 'If backup is turned on, tapping Delete in Google Photos removes both the local and cloud copy. Use "Delete from device" or manage unbacked-up folders locally.',
      },
      {
        q: 'Does NexaClean require cloud storage to clean my Pixel?',
        a: 'No. NexaClean works 100% locally on your device and never uploads your photos or videos.',
      },
    ],
  },
  {
    slug: 'oppo-realme-oneplus-storage-cleanup',
    section: 'devices',
    badge: 'OPPO · realme · OnePlus',
    title: 'How to Clean Storage on OPPO, realme & OnePlus (ColorOS / OxygenOS)',
    shortTitle: 'OPPO / realme / OnePlus',
    description:
      'Free up space on OPPO, realme, and OnePlus phones running ColorOS or OxygenOS: Recently Deleted, Large Files, app caches, and local review.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To free up storage on OPPO, realme, or OnePlus phones (ColorOS / OxygenOS), open Photos > Albums > Recently Deleted and tap Delete All, then go to Settings > Storage to clear heavy app caches and inspect Videos and Other files. Use NexaClean to quickly review screenshots, duplicate photos, and big videos locally on-device.',
    steps: [
      {
        title: 'Clear Recently Deleted in Photos',
        detail:
          'Open Photos > Albums > Recently Deleted > Select > Delete All so deleted videos release storage immediately.',
      },
      {
        title: 'Review Settings > Storage categories',
        detail:
          'Check Apps, Videos, and Other. Tap into Apps to sort by size and clear cache on social and video streaming apps.',
      },
      {
        title: 'Clean Downloads and Screen Recordings',
        detail:
          'Open My Files > Downloads and Videos to remove old APK files, PDFs, and long screen recordings.',
      },
      {
        title: 'Review clutter locally with NexaClean',
        detail:
          'Use NexaClean to inspect screenshots, duplicate photos, large videos, installed apps, and network/battery status in one focused place.',
      },
    ],
    ctaTitle: 'Clean ColorOS & OxygenOS clutter without cloud uploads',
    ctaDescription:
      'NexaClean scans screenshots, duplicates, and large videos locally on OPPO, realme, and OnePlus phones.',
    sections: [
      {
        heading: 'Fast wins on ColorOS and OxygenOS',
        paragraphs: [
          'ColorOS and OxygenOS share a similar gallery and storage architecture: Recently Deleted holds items for 30 days, and high-bitrate 4K/HDR clips from flagship OnePlus and OPPO cameras can quickly pass 1 GB per video.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is the Trash folder on OnePlus, OPPO, and realme phones?',
        a: 'Open the default Photos app, tap the Albums tab, scroll to the bottom, and open "Recently Deleted".',
      },
      {
        q: 'Will clearing app cache on OxygenOS/ColorOS log me out?',
        a: 'No. Tapping "Clear cache" only removes temporary files. Avoid "Clear data" unless you want to reset the app.',
      },
      {
        q: 'Does NexaClean work on both ColorOS and OxygenOS?',
        a: 'Yes. NexaClean is built for Android devices including OPPO, realme, and OnePlus, with all file scanning performed locally.',
      },
    ],
  },
  {
    slug: 'motorola-android-storage-full',
    section: 'devices',
    badge: 'Motorola',
    title: 'How to Free Up Storage Space on Motorola Android Phones',
    shortTitle: 'Motorola Cleanup',
    description:
      'Reclaim storage on Moto G, Moto Edge, and Razr phones: clear Google Photos & Files Trash, trim app caches, and review big videos locally.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'To free up storage on a Motorola phone (Moto G, Edge, or Razr), open Settings > Storage to spot the biggest categories, empty Trash inside both Google Photos and the Files app, clear cache on heavy apps like Chrome and Facebook, and remove old screenshots and large videos locally using NexaClean.',
    steps: [
      {
        title: 'Empty Trash in Files and Google Photos',
        detail:
          'Open Files > Menu > Trash > Empty, and Google Photos > Collections > Trash > Empty to reclaim space from previously deleted items.',
      },
      {
        title: 'Clear cache on top apps',
        detail:
          'Open Settings > Storage > Apps, tap your largest social/browser apps, and select Clear cache.',
      },
      {
        title: 'Move media to microSD (if your Moto supports it)',
        detail:
          'Many Moto G models still include a microSD card slot. Move archived videos and downloads to the SD card while keeping internal storage free for apps.',
      },
      {
        title: 'Clean screenshots, duplicates, and big videos locally',
        detail:
          'Run NexaClean on-device to spot forgotten screenshots, duplicate photos, and oversized videos without uploading anything.',
      },
    ],
    ctaTitle: 'Keep your Motorola phone light and easy to manage',
    ctaDescription:
      'NexaClean helps you review screenshots, duplicate photos, large videos, apps, RAM, and battery info 100% locally.',
    sections: [
      {
        heading: 'Why 64 GB and 128 GB Moto phones fill up faster than expected',
        paragraphs: [
          'Android OS updates and modern apps take more space every year. On 64 GB or 128 GB Motorola phones, keeping screenshots, chat videos, and unused apps trimmed once a month prevents slowdowns and failed system updates.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I move apps to an SD card on Motorola phones?',
        a: 'Most modern Android versions restrict moving full apps to SD cards, so the best approach is storing large videos/music on the SD card and keeping internal storage clean for apps.',
      },
      {
        q: 'Why does my Moto G still say low storage after deleting photos?',
        a: 'Check Trash in Google Photos and the Files app, then check Settings > Storage > Apps for large app caches or messaging media.',
      },
      {
        q: 'Is NexaClean free to use on Motorola phones?',
        a: 'Yes. NexaClean is free to download on Google Play and scans all media locally on your device.',
      },
    ],
  },

  // =========================================================================
  // COMPARE (3 Trust & Scenario Comparison Pages)
  // =========================================================================
  {
    slug: 'offline-local-android-cleaner-vs-cloud',
    section: 'compare',
    badge: 'Privacy Comparison',
    title: 'Local On-Device Android Cleaners vs. Cloud Upload Apps: Privacy & Speed Compared',
    shortTitle: 'Local vs. Cloud Cleaners',
    description:
      'Compare 100% local on-device Android storage cleaners (like NexaClean) against cloud-upload photo/storage tools across privacy, speed, and control.',
    updatedAt: '2026-12-27',
    readTime: '5 min read',
    quickAnswer:
      'A local on-device Android cleaner scans screenshots, duplicate photos, and large videos directly on your phone without uploading personal files to remote servers—making it faster, usable offline, and significantly more private. Cloud-upload cleaners move files to remote servers, which consumes mobile data, adds subscription storage limits, and increases privacy exposure.',
    table: {
      heading: 'Local On-Device Cleaner (NexaClean) vs. Cloud Upload Tools',
      headers: ['Criteria', 'Local On-Device (NexaClean)', 'Cloud Upload / Sync Tools'],
      rows: [
        ['Where photos & files are scanned', '100% locally on your Android phone', 'Uploaded to external cloud servers'],
        ['Internet / mobile data needed', 'Not required for scanning files', 'Requires Wi-Fi or mobile data for uploads'],
        ['Cloud storage quota limits', 'None — cleans local clutter directly', 'Often hits 15 GB free cap and pushes paid plans'],
        ['Control over deletions', 'User reviews and confirms every item', 'Risk of confusing synced vs. local deletions'],
        ['Best use case', 'Removing screenshots, duplicates, & big clutter', 'Long-term off-device backup of irreplaceable memories'],
      ],
    },
    ctaTitle: 'Keep your photos on your phone — clean clutter locally',
    ctaDescription:
      'NexaClean reviews screenshots, duplicate photos, large videos, and big files 100% locally on your Android device.',
    sections: [
      {
        heading: 'When to use local cleanup vs. cloud backup',
        paragraphs: [
          'Local cleanup and cloud backup solve two different problems. Cloud backup is for preserving irreplaceable memories in case you lose your phone. Local cleanup is for deleting junk you never wanted to keep in the first place—old screenshots, accidental duplicates, and forwarded chat videos.',
          'Uploading 5 GB of screenshots and duplicate photos to the cloud just to free phone space wastes your cloud quota and exposes personal receipts or IDs unnecessarily. Clean locally first, then back up only what matters.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does NexaClean ever upload my photos, screenshots, or videos?',
        a: 'No. NexaClean performs all media and file scanning locally on your Android phone and never uploads your personal files to external servers.',
      },
      {
        q: 'Can I still use Google Photos backup alongside a local cleaner?',
        a: 'Yes. Using a local cleaner to remove screenshots, duplicates, and junk videos actually saves your Google Photos cloud quota for real memories.',
      },
      {
        q: 'Is local scanning faster than cloud-based duplicate detection?',
        a: 'Yes. Because files never have to be uploaded over Wi-Fi or mobile data, local scanning finishes much faster and works anywhere.',
      },
    ],
  },
  {
    slug: 'nexaclean-vs-manual-android-cleanup',
    section: 'compare',
    badge: 'Workflow Comparison',
    title: 'NexaClean vs. Manual Android Storage Cleanup: Which Fits Your Routine?',
    shortTitle: 'NexaClean vs. Manual',
    description:
      'Honest comparison between cleaning Android storage manually through Settings/Files vs. using NexaClean’s unified local dashboard.',
    updatedAt: '2026-12-27',
    readTime: '4 min read',
    quickAnswer:
      'Manual Android cleanup using Settings and the Files app works well if you only need to empty Trash or clear one app’s cache occasionally. NexaClean is faster when you want screenshots, duplicate photos, large videos, big files, installed apps, notifications, RAM, battery, and network tools gathered in one focused local dashboard.',
    table: {
      heading: 'Manual Cleanup vs. NexaClean Side-by-Side',
      headers: ['Task', 'Manual Android Settings / Files', 'NexaClean (Android)'],
      rows: [
        ['Find screenshots separately from camera photos', 'Open Gallery > Albums > Screenshots manually', 'Dedicated Screenshot Cleaner in one tap'],
        ['Detect exact duplicate photos', 'Mostly manual scrolling across folders', 'Automatic local duplicate grouping'],
        ['Spot large videos & big files', 'Check Videos, Downloads, & chat folders separately', 'Unified Video & Big File review'],
        ['Check installed apps, RAM, battery & network', 'Jump across 4–5 different Settings menus', 'Single calm dashboard'],
        ['Local privacy (no media uploads)', 'Local', '100% local on-device scanning'],
      ],
    },
    ctaTitle: 'One calm dashboard instead of five Settings menus',
    ctaDescription:
      'Try NexaClean free on Google Play to review storage, media, apps, notifications, battery, and network status in one place.',
    sections: [
      {
        heading: 'You do not have to choose only one',
        paragraphs: [
          'Android’s built-in Settings remain the right place for system-level controls like emptying Gallery Trash or clearing a single app’s cache. NexaClean complements Android by putting everyday clutter review—screenshots, duplicates, big videos, and installed apps—into a single, calm workflow without touching system files.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does NexaClean automatically delete my files in the background?',
        a: 'No. NexaClean lets you review screenshots, duplicates, and large files clearly and only removes what you explicitly choose to delete.',
      },
      {
        q: 'Is NexaClean free?',
        a: 'Yes. NexaClean is free to download on Google Play.',
      },
      {
        q: 'Does NexaClean work on all Android brands?',
        a: 'Yes. It works on Samsung Galaxy, Xiaomi/Redmi/POCO, Google Pixel, OPPO, realme, OnePlus, Motorola, and other Android phones.',
      },
    ],
  },
  {
    slug: 'safe-android-storage-cleaner-checklist',
    section: 'compare',
    badge: 'Safety Checklist',
    title: 'How to Choose a Safe Android Storage Cleaner in 2026 (7-Point Privacy Checklist)',
    shortTitle: 'Safe Cleaner Checklist',
    description:
      '7 clear signs of a trustworthy Android storage cleaner vs. red flags to avoid: local processing, honest claims, transparent privacy policy, and user control.',
    updatedAt: '2026-12-27',
    readTime: '5 min read',
    quickAnswer:
      'A safe Android storage cleaner should: (1) scan photos and files 100% locally without cloud uploads, (2) require manual confirmation before deleting anything, (3) avoid fake scare warnings or exaggerated "10x speed boost" claims, (4) publish a clear, accessible privacy policy, (5) request only permissions tied to visible features, (6) let you review files by category, and (7) distribute through Google Play with Play Protect verification.',
    table: {
      heading: 'Green Flags vs. Red Flags in Android Cleaner Apps',
      headers: ['Check', 'Trustworthy Cleaner (Green Flag)', 'Avoid (Red Flag)'],
      rows: [
        ['File scanning', '100% local on-device scanning; no media uploads', 'Uploads gallery or documents to remote servers'],
        ['Deletion control', 'Shows exact files so you confirm before deleting', 'Auto-deletes with a vague "Clean All" button'],
        ['Claims & alerts', 'Calm, factual storage and device status', 'Fake virus alarms, flashing red battery warnings'],
        ['Privacy policy', 'Plain-language public policy matching real behavior', 'Missing policy or vague broad data collection'],
        ['Permissions', 'Explains why each permission is needed', 'Demands contacts, SMS, or call logs to clean photos'],
      ],
    },
    ctaTitle: 'Built around calm, transparent, local-first device care',
    ctaDescription:
      'NexaClean gives you clear tools for screenshots, duplicates, large videos, apps, and device status — with 100% local scanning and no scare tactics.',
    sections: [
      {
        heading: 'Why calm design matters in utility apps',
        paragraphs: [
          'For years, Android cleaner apps earned a bad reputation by showing fake overheating warnings, claiming to "double RAM", or deleting files without showing what was removed. A good modern utility does the opposite: it shows you real storage facts, lets you inspect files locally, and puts you in charge of every deletion.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can any Android cleaner app legally bypass Android’s security sandbox?',
        a: 'No, and you would not want it to. Legitimate Play Store utilities work within Android’s permission model and let you review user-accessible clutter safely.',
      },
      {
        q: 'What permissions does a storage cleaner actually need?',
        a: 'Media/storage access to scan screenshots, photos, and large files locally, plus optional permissions only if you use specific tools like notification management or app review.',
      },
      {
        q: 'How does NexaClean handle my personal photos and videos?',
        a: 'NexaClean scans all photos, videos, screenshots, and large files locally on your Android device and never uploads them to external servers.',
      },
    ],
  },
];

export function getArticlesBySection(section: Article['section']): Article[] {
  return ARTICLES.filter((a) => a.section === section);
}

export function getRelatedArticles(currentSlug: string, count = 3): Article[] {
  const current = ARTICLES.find((a) => a.slug === currentSlug);
  const others = ARTICLES.filter((a) => a.slug !== currentSlug);
  if (!current) return others.slice(0, count);
  const sameSection = others.filter((a) => a.section === current.section);
  const diffSection = others.filter((a) => a.section !== current.section);
  return [...sameSection, ...diffSection].slice(0, count);
}
