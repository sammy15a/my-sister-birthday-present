export type PhotoCategory = 'all' | 'together' | 'childhood' | 'milestones';
export type GiftStage = 'prompt' | 'rejected' | 'choose' | 'gift1' | 'gift2' | 'gift3';
export type PenguinId = 'cake' | 'letter' | 'collage';

export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  shortLabel: string;
  era: string;
  category: Exclude<PhotoCategory, 'all'>;
  focalPosition?: string;
}

export interface PenguinChoice {
  id: PenguinId;
  stage: Extract<GiftStage, 'gift1' | 'gift2' | 'gift3'>;
  name: string;
  hint: string;
  bowColor: string;
  boxColor: string;
}

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'grad-hug',
    src: '/assets/aistudio/photo_2026-12-04_12-02-29_bdeb2519.jpg',
    title: 'My Matriculation Day',
    shortLabel: 'Matric Day',
    caption: 'My matriculation day — my big sister wearing the cap and celebrating right beside me with the proudest smile.',
    era: 'Matriculation Day',
    category: 'together',
    focalPosition: 'object-[50%_22%]',
  },
  {
    id: 'studio-white',
    src: '/assets/aistudio/photo_2026-12-04_12-01-47_c494f33a.jpg',
    title: 'Grace in White & Gold',
    shortLabel: 'My CEO',
    caption: 'Poised, radiant, and stepping boldly into a brand-new year of wins.',
    era: 'Birthday Portrait',
    category: 'milestones',
    focalPosition: 'object-[50%_18%]',
  },
  {
    id: 'cultural-together',
    src: '/assets/aistudio/photo_2026-12-04_12-02-11_fa558e34.jpg',
    title: 'Rooted in Heritage',
    shortLabel: 'Always Us',
    caption: 'Standing side by side in traditional woven attire — my first friend, always.',
    era: 'Cultural Day',
    category: 'together',
    focalPosition: 'object-[50%_20%]',
  },
  {
    id: 'nysc-cert',
    src: '/assets/aistudio/photo_2026-12-04_12-01-42_3a43bf37.jpg',
    title: 'NYSC & Next Chapter',
    shortLabel: 'My Graduate',
    caption: 'Certificate in hand, peace sign up — my graduate making every milestone look effortless.',
    era: 'NYSC Celebration',
    category: 'milestones',
    focalPosition: 'object-[50%_20%]',
  },
  {
    id: 'gala-lanterns',
    src: '/assets/aistudio/photo_2026-12-04_12-02-14_36dd498a.jpg',
    title: 'Starlight Gala',
    shortLabel: 'Oh My Girl',
    caption: 'Black and gold beneath warm fairy lights — bringing warmth into every room.',
    era: 'Awards & Gala Night',
    category: 'milestones',
    focalPosition: 'object-[50%_16%]',
  },
  {
    id: 'class-2025-smile',
    src: '/assets/aistudio/photo_2026-12-04_12-02-01_28015ae5.jpg',
    title: 'Business Admin Class of 2025',
    shortLabel: 'Class of 2025',
    caption: 'Sash draped, sunglasses lifted, and a smile that lights up the whole campus.',
    era: 'Sign-Out Day',
    category: 'milestones',
    focalPosition: 'object-[50%_15%]',
  },
  {
    id: 'growing-up-steps',
    src: '/assets/aistudio/photo_2026-12-04_12-02-27_cb059a4b.jpg',
    title: 'Growing Up Together',
    shortLabel: 'Best Friend',
    caption: 'Somewhere along the way, the sister I argued with became the one who gets me best.',
    era: 'Teen Years',
    category: 'together',
    focalPosition: 'object-[50%_18%]',
  },
  {
    id: 'blue-matching',
    src: '/assets/aistudio/photo_2026-12-04_12-02-24_94d5f78f.jpg',
    title: 'Matching Royal Blue',
    shortLabel: 'Partner in Crime',
    caption: 'Barefoot in the living room in identical blue satin — partners in crime from day one.',
    era: 'Childhood Memories',
    category: 'childhood',
    focalPosition: 'object-[50%_4%]',
  },
  {
    id: 'purple-gele',
    src: '/assets/aistudio/photo_2026-12-04_12-01-51_1b9771e8.jpg',
    title: 'Crown in Violet Gele',
    shortLabel: 'My Nail Tech',
    caption: 'Framed by palms and sunlight, looking every bit like the royalty she is.',
    era: 'Celebration Look',
    category: 'milestones',
    focalPosition: 'object-[50%_68%]',
  },
  {
    id: 'white-cream-childhood',
    src: '/assets/aistudio/photo_2026-12-04_12-02-21_b727fd5a.jpg',
    title: 'Sunday Best Outside',
    shortLabel: 'Early Days',
    caption: 'You in bright coral and me in ivory tulle — already looking up to you.',
    era: 'Childhood Memories',
    category: 'childhood',
    focalPosition: 'object-[50%_15%]',
  },
  {
    id: 'pink-blue-childhood',
    src: '/assets/aistudio/photo_2026-12-04_12-02-19_135047b6.jpg',
    title: 'Hand on Your Shoulder',
    shortLabel: 'Little Us',
    caption: 'Small hands, big attitude, and a bond that outlasted every childhood grudge.',
    era: 'Childhood Memories',
    category: 'childhood',
    focalPosition: 'object-[50%_18%]',
  },
  {
    id: 'cultural-mono',
    src: '/assets/aistudio/photo_2026-12-04_12-02-08_fe1e0bb6.jpg',
    title: 'Timeless Monochrome',
    shortLabel: 'My Babyyy',
    caption: 'Quiet grace in aso-oke and gele, captured like a classic heirloom portrait.',
    era: 'Cultural Portrait',
    category: 'milestones',
    focalPosition: 'object-[50%_22%]',
  },
  {
    id: 'gala-campus',
    src: '/assets/aistudio/photo_2026-12-04_12-02-17_2cb11333.jpg',
    title: 'Black & Gold On Campus',
    shortLabel: 'Gala Glow',
    caption: 'Before the lights came on inside, stealing a quiet portrait on the avenue.',
    era: 'Gala Evening',
    category: 'milestones',
    focalPosition: 'object-[50%_25%]',
  },
  {
    id: 'survived-tee',
    src: '/assets/aistudio/photo_2026-12-04_12-02-04_b59c894a.jpg',
    title: 'Long Story Short, I Survived!',
    shortLabel: 'I Survived',
    caption: 'Signed shirt, markers in hand, and Business Administration conquered with style.',
    era: 'Sign-Out Day',
    category: 'milestones',
    focalPosition: 'object-[50%_22%]',
  },
];

export const PENGUIN_CHOICES: PenguinChoice[] = [
  {
    id: 'cake',
    stage: 'gift1',
    name: 'Birthday Cake',
    hint: 'Make a wish & blow the candle',
    bowColor: '#E97288',
    boxColor: '#F7C6CF',
  },
  {
    id: 'letter',
    stage: 'gift2',
    name: 'Birthday Letter',
    hint: 'My notebook note for you',
    bowColor: '#E65336',
    boxColor: '#FAD4DB',
  },
  {
    id: 'collage',
    stage: 'gift3',
    name: 'Memory Surprise',
    hint: 'Our heart collage & finale',
    bowColor: '#D95F86',
    boxColor: '#F9C9D6',
  },
];

export const FULL_BIRTHDAY_LETTER: string[] = [
  'Today the world celebrates the day you arrived, and I’m one of the luckiest people in it, because I have you as my big sister.',
  'You were my first friend, my first rival, and my first partner in crime. We fought a lot as kids. We almost never agreed on anything, and I’m fairly sure we held a few grudges over things neither of us can even remember now. But somewhere along the way, something shifted. We grew up, and we started to actually understand each other. The girl I couldn’t agree with turned out to be the one who gets me best.',
  'You’ve seen me at my best and my worst, and you’ve loved me through both. Nobody else knows the stories, the inside jokes, and the look across the room that says everything without a word. You may not say "I love you" as often as I’d like, but I never doubt it. I see it in the little things you do, in the way you show up, and in the way you know exactly how to make me laugh when I’m having a rough day.',
  'As you add another year, I hope you know how much you matter. You bring warmth into every room. You make hard days lighter and good days brighter. Truly, life is better with you in it, and I’m so grateful that the sister I once fought with is now the friend I can’t imagine being without.',
  'I wish you laughter that leaves you breathless, rest when you need it, and the courage to chase the things that make your heart race. May this year hold more joy than you have room for, and may you always feel as cherished as you are.',
  'Wherever life takes us, I’ll be right behind you, cheering the loudest, and ready to embarrass you at every opportunity.',
  'More wins my CEO! 😍 My graduate, my nail tech, my babyyy, oh my girl 😍❤️ Happy Birthday, my sugar 😍😍 I love you more than words can say, though I just tried anyway 😂',
];

export const GIFT3_COLLAGE_IDS = [
  'studio-white',
  'nysc-cert',
  'purple-gele',
  'grad-hug',
  'class-2025-smile',
];

export const GIFT3_SISTERS_IDS = [
  'grad-hug',
  'blue-matching',
  'cultural-together',
  'growing-up-steps',
];
