export interface LetterParagraph {
  text: string;
  emphasis?: 'bold' | 'date';
}

export interface SiteConfig {
  /** Your name or affectionate sign-off */
  senderName: string;
  /** Your girlfriend's name or nickname */
  recipientName: string;
  /** Relationship start timestamp in ISO 8601 with +08:00 Philippine Time offset */
  relationshipStartDate: string;
  /** Target 6th monthsary unlock timestamp in ISO 8601 with +08:00 Philippine Time offset */
  monthsaryDate: string;
  /** Set to false before sharing so the site stays locked behind the countdown until December 13, 2026 12:00 AM PHT */
  developerPreviewMode: false;

  countdown: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    targetLabel: string;
  };

  openingEnvelope: {
    toLine: string;
    dateLine: string;
    teaseLine: string;
    buttonLabel: string;
    waxMonogram: string;
  };

  hero: {
    title: string;
    subtitle: string;
    dateRange: string;
    signature: string;
    scrollPrompt: string;
  };

  counter: {
    sectionTitle: string;
    caption: string;
    sinceLabel: string;
  };

  secretLetter: {
    triggerHint: string;
    eyebrow: string;
    message: string;
    signature: string;
  };

  monthsaryLetter: {
    eyebrow: string;
    heading: string;
    paragraphs: LetterParagraph[];
    postscriptMark: string;
  };

  finalSurprise: {
    sequenceLines: string[];
    highlightLine: string;
    dateLine: string;
    buttonLabel: string;
    revealedMessage: string;
    revealedSignature: string;
  };
}

export const siteConfig: SiteConfig = {
  senderName: 'Your Babiii',
  recipientName: 'Babiii',
  relationshipStartDate: '2026-06-13T00:00:00+08:00',
  monthsaryDate: '2026-12-13T00:00:00+08:00',
  // Set to false before sending the link so the countdown stays locked until Dec 13, 2026 12:00 AM PHT
  developerPreviewMode: false,

  countdown: {
    eyebrow: 'December 13, 2026 · Philippine Time',
    headline: 'Something special is coming.',
    subtitle:
      'A little keepsake sealed until midnight — counting down the moments to our sixth monthsary.',
    targetLabel: 'Unlocks at 12:00 AM (Asia/Manila)',
  },

  openingEnvelope: {
    toLine: 'To my favorite person.',
    dateLine: 'December 13, 2026',
    teaseLine: 'Something special is waiting for you.',
    buttonLabel: 'Open My Letter',
    waxMonogram: 'VI',
  },

  hero: {
    title: 'Six Months of Us',
    subtitle: 'Six months of memories, laughter, little adventures, and choosing each other.',
    dateRange: 'June 13, 2026 — December 13, 2026',
    signature: 'Made with love, especially for you.',
    scrollPrompt: 'Scroll gently',
  },

  counter: {
    sectionTitle: 'Our Time Together',
    caption: 'And every little moment with you is something worth remembering.',
    sinceLabel: 'Counting since June 13, 2026 · Asia/Manila',
  },

  secretLetter: {
    triggerHint: 'A quiet little note',
    eyebrow: 'You found a hidden note',
    message:
      "If you found this, here's your little reminder that you are loved, appreciated, and deserve all the good things life has to offer.",
    signature: 'Always cheering for you',
  },

  monthsaryLetter: {
    eyebrow: 'A Letter for Our 6th Monthsary',
    heading: 'For My Babiii',
    paragraphs: [
      { text: 'Hi, babiiii!' },
      {
        text: "6 months na us!!! Sobrang saya ko dahil ikaw pa rin ang babii koooo. Sobrang grateful ako kasi nakilala kita, and thank you kasi palagi kang nandiyan para pakalmahin ako sa mga panahong ang bigat-bigat na ng lahat. Thank you sa mga ngiti mong ang gandaaa-gandaaaaa, sa pagiging open mo sa akin, at sa pagpaparamdam sa akin na deserve ko ang lahat ng magagandang bagay. Sobrang naa-appreciate ko lahat ng ginagawa mo, babiii. Sorry talaga babi if minsan too much ako haaa, I will continue to be better for myself and for us, kasi deserve mo rin lahat ng magagandang bagay. Deserve mong mahalin, alagaan at intindihin nang sobra-sobra. And siyempre, deserve mo 'ko, hehehehehe kaya sana kahit ganun mag stay ka parin sakin babii ko kahit minsan ganto me.",
      },
      {
        text: 'Thank you for making these past six months so special. Sana mas marami pa tayong memories na mabuo babiii ko and also mga lugar na mapuntahan nang magkasama (magkamotor lang talga ako HAHHAHAHA) and syempre ma abot natin pangarap natin together.',
      },
      {
        text: 'Ayunn, hindi ko na hahabaan, babiii koooo. I just want you to know na sobrang grateful ako na naging part ka ng buhay ko at mahal na mahal kitaaaaaa!',
      },
      { text: 'Happy 6th monthsary ulit, babii kooooo!' },
      { text: 'I love youuuuu sooooo much!!!!' },
      { text: 'Happy half a year to us!', emphasis: 'bold' },
      { text: 'December 13, 2026', emphasis: 'date' },
    ],
    postscriptMark: 'With all my heart',
  },

  finalSurprise: {
    sequenceLines: [
      '6 months.',
      'Countless little memories.',
      'So many reasons to be grateful.',
      'And so many chapters still waiting to be written.',
    ],
    highlightLine: 'Happy 6th Monthsary, babiii!',
    dateLine: 'December 13, 2026',
    buttonLabel: 'One Last Surprise',
    revealedMessage:
      'Kahit saan pa tayo dalhin ng buhay or gaano man yan ka busy, ikaw at ikaw pa rin ang pipiliin ko, babiii. Through ups and downs I will always choose you babii koooo :)))',
    revealedSignature: 'Forever yours, always.',
  },
};
