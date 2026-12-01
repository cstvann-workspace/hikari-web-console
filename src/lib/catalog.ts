import type { Locale } from "./locale";

export type CategoryId =
  | "singles"
  | "blends"
  | "massage"
  | "roll-ons"
  | "bath"
  | "sets"
  | "carriers";

export type ScentId =
  | "citrus"
  | "herbal"
  | "floral"
  | "minty"
  | "spicy"
  | "woody"
  | "light";

export type BenefitId =
  | "calm"
  | "relief"
  | "energy"
  | "skin"
  | "sleep"
  | "breath";

export const categoryIds: CategoryId[] = [
  "singles",
  "blends",
  "massage",
  "roll-ons",
  "bath",
  "sets",
  "carriers",
];

export const scentIds: ScentId[] = [
  "citrus",
  "herbal",
  "floral",
  "minty",
  "spicy",
  "woody",
  "light",
];

export const benefitIds: BenefitId[] = [
  "calm",
  "relief",
  "energy",
  "skin",
  "sleep",
  "breath",
];

export const sizeIds = ["10", "30", "100", "150", "500", "set"] as const;

export type Copy = {
  name: string;
  summary: string;
  description: string;
  ingredients: string[];
  howTo: string[];
  safety: string;
};

export type Product = {
  slug: string;
  category: CategoryId;
  scent: ScentId;
  benefits: BenefitId[];
  organic: boolean;
  badge?: "best" | "new" | "set";
  rating: number;
  reviews: number;
  featured: number;
  label: string;
  poster: boolean;
  pair: boolean;
  sizes: { id: string; label: string; price: number; compareAt?: number }[];
  copy: Record<Locale, Copy>;
};

const skinSafety: Record<Locale, string> = {
  en: "Do not ingest. Keep away from eyes and broken skin. If you are pregnant, nursing, or using oils with children, check with a qualified practitioner first.",
  km: "កុំផឹក។ ចៀសវាងភ្នែក និងស្បែកបែក។ បើមានផ្ទៃពោះ បំបៅដោះ ឬប្រើជាមួយកុមារ សូមសាកសួរអ្នកជំនាញជាមុន។",
};

const diluteHow: Record<Locale, string[]> = {
  en: [
    "Add 2–3 drops to a diffuser with water.",
    "For skin, dilute 1 drop in a teaspoon of carrier oil first.",
  ],
  km: [
    "ដាក់ ២–៣ តំណក់ក្នុងឧបករណ៍បាចក្លិន ជាមួយទឹក។",
    "សម្រាប់ស្បែក លាយ ១ តំណក់ក្នុងប្រេងគោល មួយស្លាបព្រាកាហ្វេជាមុន។",
  ],
};

const massageHow: Record<Locale, string[]> = {
  en: [
    "Warm a few drops between the palms.",
    "Massage into tired muscles or joints. Wash hands after use.",
  ],
  km: [
    "កំដៅប្រេងបន្តិចក្នុងបាតដៃ។",
    "ម៉ាស្សាលើសាច់ដុំ ឬសន្លាក់ដែលនឿយហត់។ លាងដៃក្រោយប្រើ។",
  ],
};

export const products: Product[] = [
  {
    slug: "relief-set",
    category: "sets",
    scent: "herbal",
    benefits: ["relief", "calm"],
    organic: false,
    badge: "set",
    rating: 4.9,
    reviews: 186,
    featured: 1,
    label: "#1f7a3a",
    poster: true,
    pair: true,
    sizes: [{ id: "set", label: "2 × 150 mL", price: 38, compareAt: 44 }],
    copy: {
      en: {
        name: "Relief Set",
        summary: "Natural Pain Relief and Cosmos Power, 150 mL each.",
        description:
          "The house set pairs two ready-to-use massage oils. One is for the end of a long day. The other is a warmer formula for after movement. Sold together for $38.",
        ingredients: [
          "Natural Pain Relief massage oil 150 mL",
          "Cosmos Power massage oil 150 mL",
          "Plai, ginger, turmeric, lemongrass, eucalyptus",
          "Massage-oil base",
        ],
        howTo: massageHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ឈុតបំបាត់ការឈឺ",
        summary: "ប្រេង Natural Pain Relief និង Cosmos Power ដប ១៥០មល។",
        description:
          "ឈុតនេះផ្គូផ្គងប្រេងម៉ាស្សារួចប្រើពីរដប។ មួយសម្រាប់ចុងថ្ងៃវែង។ មួយទៀតកក់ក្តៅជាង សម្រាប់ក្រោយធ្វើចលនា។ លក់ជាមួយគ្នា តម្លៃ $38។",
        ingredients: [
          "ប្រេងម៉ាស្សា Natural Pain Relief ១៥០មល",
          "ប្រេងម៉ាស្សា Cosmos Power ១៥០មល",
          "ប្លាយ ខ្ញី រមៀត ស្លឹកគ្រៃ អឺកាលីបតឹស",
          "ប្រេងគោលសម្រាប់ម៉ាស្សា",
        ],
        howTo: massageHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "cosmos-power",
    category: "massage",
    scent: "spicy",
    benefits: ["relief", "energy"],
    organic: false,
    badge: "best",
    rating: 4.9,
    reviews: 142,
    featured: 2,
    label: "#1f7a3a",
    poster: false,
    pair: false,
    sizes: [
      { id: "150", label: "150 mL", price: 22 },
      { id: "500", label: "500 mL", price: 48 },
    ],
    copy: {
      en: {
        name: "Cosmos Power",
        summary: "A warming massage oil for muscles after work or training.",
        description:
          "Cosmos Power is HIKARI’s green-label massage oil. Five botanicals sit in a ready-to-use base, with ginger and plai carrying most of the warmth.",
        ingredients: ["Plai", "Ginger", "Turmeric", "Lemongrass", "Eucalyptus", "Massage-oil base"],
        howTo: massageHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "Cosmos Power",
        summary: "ប្រេងម៉ាស្សាកក់ក្តៅ សម្រាប់សាច់ដុំក្រោយធ្វើការ ឬហាត់ប្រាណ។",
        description:
          "Cosmos Power ជាប្រេងម៉ាស្សាស្លាកបៃតងរបស់ហ៊ីការី។ រុក្ខជាតិប្រាំមុខក្នុងប្រេងរួចប្រើ ដោយខ្ញី និងប្លាយផ្តល់ភាពកក់ក្តៅ។",
        ingredients: ["ប្លាយ", "ខ្ញី", "រមៀត", "ស្លឹកគ្រៃ", "អឺកាលីបតឹស", "ប្រេងគោលសម្រាប់ម៉ាស្សា"],
        howTo: massageHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "natural-pain-relief",
    category: "massage",
    scent: "herbal",
    benefits: ["relief", "calm"],
    organic: false,
    badge: "best",
    rating: 4.8,
    reviews: 167,
    featured: 3,
    label: "#1a5c78",
    poster: false,
    pair: false,
    sizes: [
      { id: "150", label: "150 mL", price: 22 },
      { id: "500", label: "500 mL", price: 48 },
    ],
    copy: {
      en: {
        name: "Natural Pain Relief",
        summary: "A cooler massage oil for joints and tired muscles.",
        description:
          "The blue-label oil is the quieter partner to Cosmos Power. Use it in the evening, when knees, shoulders, or a stiff neck need a slow massage.",
        ingredients: ["Plai", "Eucalyptus", "Peppermint", "Lemongrass", "Turmeric", "Massage-oil base"],
        howTo: massageHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "Natural Pain Relief",
        summary: "ប្រេងម៉ាស្សាត្រជាក់ជាង សម្រាប់សន្លាក់ និងសាច់ដុំនឿយហត់។",
        description:
          "ប្រេងស្លាកខៀវនេះ ជាគូស្ងាត់ជាង Cosmos Power។ ប្រើល្ងាច នៅពេលជង្គង់ ស្មា ឬកគឹក ត្រូវការម៉ាស្សាយឺតៗ។",
        ingredients: ["ប្លាយ", "អឺកាលីបតឹស", "ជីអង្កាម", "ស្លឹកគ្រៃ", "រមៀត", "ប្រេងគោលសម្រាប់ម៉ាស្សា"],
        howTo: massageHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "plai",
    category: "singles",
    scent: "herbal",
    benefits: ["relief"],
    organic: false,
    badge: "best",
    rating: 4.9,
    reviews: 96,
    featured: 5,
    label: "#3d6b4f",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 13 },
      { id: "30", label: "30 mL", price: 24 },
    ],
    copy: {
      en: {
        name: "Plai",
        summary: "A peppery Thai-Cambodian rhizome oil used in massage blends.",
        description:
          "Plai is the backbone of the HIKARI muscle oils. On its own it is a single to dilute, with a green, slightly peppery scent.",
        ingredients: ["Plai (Zingiber cassumunar)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ប្លាយ",
        summary: "ប្រេងឫសក្លិនហឹរស្រាល ប្រើក្នុងប្រេងម៉ាស្សា។",
        description:
          "ប្លាយជាមូលដ្ឋាននៃប្រេងសាច់ដុំហ៊ីការី។ ក្នុងដបឯក ត្រូវលាយមុនប៉ះស្បែក។ ក្លិនបៃតង ហឹរបន្តិច។",
        ingredients: ["ប្លាយ (Zingiber cassumunar)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "lemongrass",
    category: "singles",
    scent: "citrus",
    benefits: ["energy", "skin"],
    organic: true,
    badge: undefined,
    rating: 4.8,
    reviews: 210,
    featured: 8,
    label: "#d6a21e",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 8.5 },
      { id: "30", label: "30 mL", price: 14 },
      { id: "100", label: "100 mL", price: 26 },
    ],
    copy: {
      en: {
        name: "Lemongrass",
        summary: "A bright kitchen citrus for diffusers and diluted skin oils.",
        description:
          "Steam-distilled lemongrass from the herb used every day in Cambodian cooking. Sharp, clean, and useful when a room needs air.",
        ingredients: ["Organic lemongrass (Cymbopogon citratus)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ស្លឹកគ្រៃ",
        summary: "ក្លិនក្រូចភ្លឺ សម្រាប់បាចក្នុងបន្ទប់ និងលាយលាបស្បែក។",
        description:
          "ប្រេងស្លឹកគ្រៃចម្រាញ់ដោយចំហាយ ពីរុក្ខជាតិដែលប្រើរាល់ថ្ងៃក្នុងម្ហូបខ្មែរ។ ក្លិនស្អាត ស្រួលពេលបន្ទប់ត្រូវការខ្យល់។",
        ingredients: ["ស្លឹកគ្រៃសរីរាង្គ (Cymbopogon citratus)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "kaffir-lime",
    category: "singles",
    scent: "citrus",
    benefits: ["energy", "breath"],
    organic: false,
    badge: "new",
    rating: 4.7,
    reviews: 54,
    featured: 9,
    label: "#7d9a3a",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 11 },
      { id: "30", label: "30 mL", price: 19 },
    ],
    copy: {
      en: {
        name: "Kaffir Lime",
        summary: "Leaf oil with a sparkling citrus-green scent.",
        description:
          "Pressed from the leaves that scent soups and salads. Diffuse it in the afternoon, or dilute a drop into a carrier for a fresh chest rub.",
        ingredients: ["Kaffir lime leaf (Citrus hystrix)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ស្លឹកក្រូចឆ្មារ",
        summary: "ប្រេងស្លឹក ក្លិនក្រូចបៃតងស្រស់។",
        description:
          "ចម្រាញ់ពីស្លឹកដែលដាក់ក្នុងសម្ល និងសាឡាដ។ បាចក្លិនពេលរសៀល ឬលាយមួយតំណក់ក្នុងប្រេងគោល។",
        ingredients: ["ស្លឹកក្រូចឆ្មារ (Citrus hystrix)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "lavender",
    category: "singles",
    scent: "floral",
    benefits: ["calm", "sleep"],
    organic: false,
    badge: "best",
    rating: 5,
    reviews: 320,
    featured: 4,
    label: "#6d5b8a",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 9 },
      { id: "30", label: "30 mL", price: 16 },
      { id: "100", label: "100 mL", price: 32 },
    ],
    copy: {
      en: {
        name: "Lavender",
        summary: "A soft floral for evenings, pillows, and diluted skin oils.",
        description:
          "The familiar single. Keep it by the bed, diffuse it after dinner, or blend one drop into a carrier for a calm massage.",
        ingredients: ["Lavender (Lavandula angustifolia)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ផ្កាឡាវេនឌ័រ",
        summary: "ក្លិនផ្កាស្រទន សម្រាប់ល្ងាច ខ្នើយ និងប្រេងលាប។",
        description:
          "ប្រេងឯកដែលគេស្គាល់។ ទុកក្បែលគ្រែ បាចក្លិនក្រោយអាហារពេលល្ងាច ឬលាយមួយតំណក់ក្នុងប្រេងគោលសម្រាប់ម៉ាស្សា។",
        ingredients: ["ឡាវេនឌ័រ (Lavandula angustifolia)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "peppermint",
    category: "singles",
    scent: "minty",
    benefits: ["breath", "energy"],
    organic: false,
    badge: undefined,
    rating: 4.9,
    reviews: 240,
    featured: 10,
    label: "#1f8a78",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 8 },
      { id: "30", label: "30 mL", price: 14 },
      { id: "100", label: "100 mL", price: 26 },
    ],
    copy: {
      en: {
        name: "Peppermint",
        summary: "A cool, clearing single for daytime diffusing.",
        description:
          "Sharp mint for stuffy rooms and tired afternoons. It is strong on skin, so keep the dilution low.",
        ingredients: ["Peppermint (Mentha piperita)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ជីអង្កាម",
        summary: "ប្រេងឯកត្រជាក់ ស្រួលបាចពេលថ្ងៃ។",
        description:
          "ក្លិនជីស្រួច សម្រាប់បន្ទប់ស្អុះ និងរសៀលនឿយហត់។ វាខ្លាំងលើស្បែក ដូច្នេះលាយឲ្យស្តើង។",
        ingredients: ["ជីអង្កាម (Mentha piperita)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "ginger",
    category: "singles",
    scent: "spicy",
    benefits: ["relief", "energy"],
    organic: false,
    badge: undefined,
    rating: 4.8,
    reviews: 88,
    featured: 11,
    label: "#c4552a",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 10 },
      { id: "30", label: "30 mL", price: 18 },
    ],
    copy: {
      en: {
        name: "Ginger",
        summary: "A warm root oil used in muscle blends.",
        description:
          "Distilled ginger, dry and spicy rather than sweet. Dilute it before massage, or diffuse a drop with orange oils.",
        ingredients: ["Ginger root (Zingiber officinale)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ខ្ញី",
        summary: "ប្រេងឫសកក់ក្តៅ ប្រើក្នុងប្រេងសាច់ដុំ។",
        description:
          "ខ្ញីចម្រាញ់ ក្លិនហឹរស្ងួត។ លាយមុនម៉ាស្សា ឬបាចមួយតំណក់ជាមួយប្រេងក្រូច។",
        ingredients: ["ឫសខ្ញី (Zingiber officinale)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "turmeric",
    category: "singles",
    scent: "spicy",
    benefits: ["skin", "relief"],
    organic: true,
    badge: undefined,
    rating: 4.6,
    reviews: 41,
    featured: 16,
    label: "#d0892b",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 12 },
      { id: "30", label: "30 mL", price: 22 },
    ],
    copy: {
      en: {
        name: "Turmeric",
        summary: "A golden root oil with a dry, earthy spice.",
        description:
          "A single for people who already cook with turmeric and want that scent in a diffuser or a heavily diluted body oil.",
        ingredients: ["Organic turmeric root (Curcuma longa)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "រមៀត",
        summary: "ប្រេងឫសពណ៌មាស ក្លិនហឹរស្ងួត។",
        description:
          "ប្រេងឯកសម្រាប់អ្នកដែលចម្អិនរមៀតរួច ហើយចង់បានក្លិននោះក្នុងបន្ទប់ ឬក្នុងប្រេងលាបដែលលាយស្តើង។",
        ingredients: ["ឫសរមៀតសរីរាង្គ (Curcuma longa)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "holy-basil",
    category: "singles",
    scent: "herbal",
    benefits: ["calm", "breath"],
    organic: true,
    badge: undefined,
    rating: 4.7,
    reviews: 63,
    featured: 14,
    label: "#3f6b3a",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 11 },
      { id: "30", label: "30 mL", price: 19 },
    ],
    copy: {
      en: {
        name: "Holy Basil",
        summary: "A clove-like herb for quiet evenings.",
        description:
          "Holy basil sits between spice and green leaf. Diffuse it when the day has been loud.",
        ingredients: ["Organic holy basil (Ocimum tenuiflorum)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ម្រះព្រៅ",
        summary: "ឱសថក្លិនផ្អែមបន្តិច សម្រាប់ល្ងាចស្ងប់។",
        description:
          "ម្រះព្រៅនៅចន្លោះក្លិនហឹរ និងស្លឹកបៃតង។ បាចក្លិនពេលថ្ងៃនោះអ៊ូអរ។",
        ingredients: ["ម្រះព្រៅសរីរាង្គ (Ocimum tenuiflorum)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "tea-tree",
    category: "singles",
    scent: "herbal",
    benefits: ["skin"],
    organic: false,
    badge: undefined,
    rating: 4.8,
    reviews: 190,
    featured: 15,
    label: "#2f6b4a",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 10 },
      { id: "30", label: "30 mL", price: 17 },
    ],
    copy: {
      en: {
        name: "Tea Tree",
        summary: "A clean, medicinal leaf oil kept for skin oils and diffusers.",
        description:
          "Camphoraceous and fresh. Dilute before it touches a blemish, and do not use it neat.",
        ingredients: ["Tea tree (Melaleuca alternifolia)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "តែធីរី",
        summary: "ប្រេងស្លឹកក្លិនស្អាត សម្រាប់ប្រេងស្បែក និងបាចក្លិន។",
        description:
          "ក្លិនស្រស់បែបឱសថ។ លាយមុនប៉ះស្បែក កុំប្រើដោយមិនលាយ។",
        ingredients: ["តែធីរី (Melaleuca alternifolia)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "ylang-ylang",
    category: "singles",
    scent: "floral",
    benefits: ["calm", "skin"],
    organic: true,
    badge: undefined,
    rating: 4.7,
    reviews: 77,
    featured: 17,
    label: "#b85c78",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 14 },
      { id: "30", label: "30 mL", price: 26 },
    ],
    copy: {
      en: {
        name: "Ylang Ylang",
        summary: "A rich tropical floral. A little goes a long way.",
        description:
          "Sweet and heavy, best as one drop in a blend or diffused with a citrus single so it does not take over the room.",
        ingredients: ["Organic ylang ylang (Cananga odorata)"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "អ៊ីឡាងអ៊ីឡាង",
        summary: "ក្លិនផ្កាត្រូពិចក្រាស់។ បន្តិចក៏គ្រប់។",
        description:
          "ផ្អែម និងធ្ងន់។ ល្អបំផុតមួយតំណក់ក្នុងប្រេងលាយ ឬបាចជាមួយប្រេងក្រូច ដើម្បីកុំឲ្យគ្របបន្ទប់។",
        ingredients: ["អ៊ីឡាងអ៊ីឡាងសរីរាង្គ (Cananga odorata)"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "eucalyptus",
    category: "singles",
    scent: "woody",
    benefits: ["breath"],
    organic: false,
    badge: undefined,
    rating: 4.8,
    reviews: 154,
    featured: 12,
    label: "#3e7d78",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 8 },
      { id: "30", label: "30 mL", price: 14 },
    ],
    copy: {
      en: {
        name: "Eucalyptus",
        summary: "A cool, woody leaf oil for steam and diffusers.",
        description:
          "The clearing single in the relief oils. Diffuse it, or add one diluted drop to a bowl of steam.",
        ingredients: ["Eucalyptus globulus"],
        howTo: [
          "Diffuse 2–3 drops in water.",
          "For steam, add 1 diluted drop to a bowl of hot water and keep your eyes closed.",
        ],
        safety: skinSafety.en,
      },
      km: {
        name: "អឺកាលីបតឹស",
        summary: "ប្រេងស្លឹកត្រជាក់ ក្លិនឈើ សម្រាប់ចំហាយ និងបាចក្លិន។",
        description:
          "ប្រេងឯកដែលធ្វើឲ្យស្រួលដង្ហើម ក្នុងប្រេងបំបាត់ការឈឺ។ បាចក្លិន ឬដាក់មួយតំណក់ដែលបានលាយក្នុងចានទឹកក្តៅ។",
        ingredients: ["អឺកាលីបតឹស globulus"],
        howTo: [
          "បាច ២–៣ តំណក់ក្នុងទឹក។",
          "សម្រាប់ចំហាយ ដាក់ ១ តំណក់ដែលបានលាយក្នុងចានទឹកក្តៅ ហើយបិទភ្នែក។",
        ],
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "forest-breath",
    category: "blends",
    scent: "woody",
    benefits: ["breath", "energy"],
    organic: false,
    badge: undefined,
    rating: 4.8,
    reviews: 73,
    featured: 7,
    label: "#245c52",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 13 },
      { id: "30", label: "30 mL", price: 22 },
    ],
    copy: {
      en: {
        name: "Forest Breath",
        summary: "Eucalyptus, kaffir lime, and holy basil.",
        description:
          "A short blend for rooms that feel closed. It is a diffuser oil first. Dilute it if it will touch skin.",
        ingredients: ["Eucalyptus", "Kaffir lime leaf", "Holy basil"],
        howTo: diluteHow.en,
        safety: skinSafety.en,
      },
      km: {
        name: "ដង្ហើមព្រៃ",
        summary: "អឺកាលីបតឹស ស្លឹកក្រូចឆ្មារ និងម្រះព្រៅ។",
        description:
          "ប្រេងលាយខ្លី សម្រាប់បន្ទប់ហប់។ សម្រាប់បាចក្លិនជាចម្បង។ លាយបើត្រូវប៉ះស្បែក។",
        ingredients: ["អឺកាលីបតឹស", "ស្លឹកក្រូចឆ្មារ", "ម្រះព្រៅ"],
        howTo: diluteHow.km,
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "muscle-warmth",
    category: "blends",
    scent: "spicy",
    benefits: ["relief"],
    organic: false,
    badge: "new",
    rating: 4.7,
    reviews: 38,
    featured: 13,
    label: "#a33b24",
    poster: false,
    pair: false,
    sizes: [
      { id: "10", label: "10 mL", price: 14 },
      { id: "30", label: "30 mL", price: 24 },
    ],
    copy: {
      en: {
        name: "Muscle Warmth",
        summary: "Plai, ginger, and turmeric meant to be diluted.",
        description:
          "The concentrated version of the scent inside Cosmos Power. This bottle is not a ready-to-use massage oil — mix it into a carrier or into the 150 mL massage oils.",
        ingredients: ["Plai", "Ginger", "Turmeric"],
        howTo: [
          "Add 1 drop to a teaspoon of carrier oil.",
          "Or add 2 drops to a palmful of Cosmos Power.",
        ],
        safety: skinSafety.en,
      },
      km: {
        name: "កំដៅសាច់ដុំ",
        summary: "ប្លាយ ខ្ញី និងរមៀត សម្រាប់លាយ។",
        description:
          "ក្លិនខ្លាំងនៃ Cosmos Power។ ដបនេះមិនមែនប្រេងម៉ាស្សារួចប្រើទេ។ លាយក្នុងប្រេងគោល ឬក្នុងប្រេងម៉ាស្សា ១៥០មល។",
        ingredients: ["ប្លាយ", "ខ្ញី", "រមៀត"],
        howTo: [
          "ដាក់ ១ តំណក់ក្នុងប្រេងគោល មួយស្លាបព្រាកាហ្វេ។",
          "ឬដាក់ ២ តំណក់ក្នុងបាតដៃដែលមាន Cosmos Power។",
        ],
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "evening-lotus",
    category: "roll-ons",
    scent: "floral",
    benefits: ["sleep", "calm"],
    organic: false,
    badge: undefined,
    rating: 4.9,
    reviews: 121,
    featured: 6,
    label: "#7a4e86",
    poster: false,
    pair: false,
    sizes: [{ id: "10", label: "10 mL", price: 12 }],
    copy: {
      en: {
        name: "Evening Lotus Roll-On",
        summary: "Lavender and ylang ylang, already diluted.",
        description:
          "A pocket roller for wrists and the back of the neck. The essential oils are already in fractionated coconut oil.",
        ingredients: ["Lavender", "Ylang ylang", "Fractionated coconut oil"],
        howTo: [
          "Roll once on each wrist.",
          "Do not roll near the eyes.",
        ],
        safety: skinSafety.en,
      },
      km: {
        name: "ប្រេងរំកិលផ្កាឈូកល្ងាច",
        summary: "ឡាវេនឌ័រ និងអ៊ីឡាងអ៊ីឡាង លាយរួច។",
        description:
          "ដបរំកិលតូចសម្រាប់កដៃ និងក។ ប្រេងក្រអូបលាយក្នុងប្រេងដូងរួចហើយ។",
        ingredients: ["ឡាវេនឌ័រ", "អ៊ីឡាងអ៊ីឡាង", "ប្រេងដូង"],
        howTo: ["រំកិលម្តងលើកដៃម្ខាងៗ។", "កុំរំកិលក្បែរភ្នែក។"],
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "sunrise-citrus",
    category: "roll-ons",
    scent: "citrus",
    benefits: ["energy"],
    organic: false,
    badge: "new",
    rating: 4.6,
    reviews: 29,
    featured: 18,
    label: "#e0a11b",
    poster: false,
    pair: false,
    sizes: [{ id: "10", label: "10 mL", price: 11 }],
    copy: {
      en: {
        name: "Sunrise Citrus Roll-On",
        summary: "Lemongrass and kaffir lime in coconut oil.",
        description:
          "A bright pre-diluted roller for commutes and desks. Citrus oils can irritate skin in the sun, so keep it under sleeves.",
        ingredients: ["Lemongrass", "Kaffir lime leaf", "Fractionated coconut oil"],
        howTo: [
          "Roll on the wrists.",
          "Avoid strong sun on the skin where you applied it.",
        ],
        safety: skinSafety.en,
      },
      km: {
        name: "ប្រេងរំកិលក្រូចព្រឹក",
        summary: "ស្លឹកគ្រៃ និងស្លឹកក្រូចឆ្មារ ក្នុងប្រេងដូង។",
        description:
          "ដបរំកិលក្លិនស្រស់ សម្រាប់ធ្វើដំណើរ និងតុធ្វើការ។ ប្រេងក្រូចអាចធ្វើឲ្យស្បែកងាយប្រតិកម្មពេលថ្ងៃ ដូច្នេះលាបក្រោមដៃអាវ។",
        ingredients: ["ស្លឹកគ្រៃ", "ស្លឹកក្រូចឆ្មារ", "ប្រេងដូង"],
        howTo: ["រំកិលលើកដៃ។", "ចៀសវាងថ្ងៃខ្លាំងលើស្បែកដែលបានលាប។"],
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "rice-bath",
    category: "bath",
    scent: "floral",
    benefits: ["skin", "calm"],
    organic: false,
    badge: undefined,
    rating: 4.7,
    reviews: 58,
    featured: 19,
    label: "#d7c4a8",
    poster: false,
    pair: false,
    sizes: [{ id: "150", label: "150 mL", price: 18 }],
    copy: {
      en: {
        name: "Rice Flower Bath Oil",
        summary: "A rinse-off oil that smells like warm rice and jasmine.",
        description:
          "Shake, pour a spoon into the bath or onto damp skin at the end of a shower, then rinse lightly. It is not an essential-oil single.",
        ingredients: ["Rice bran oil", "Jasmine distillate", "Vitamin E"],
        howTo: [
          "Add one teaspoon to bath water.",
          "The tub will be slippery. Step out carefully.",
        ],
        safety: skinSafety.en,
      },
      km: {
        name: "ប្រេងងូតទឹកផ្កាអង្ករ",
        summary: "ប្រេងលាងចេញ ក្លិនអង្ករក្តៅ និងម្លិះ។",
        description:
          "អ្រងួន ចាក់មួយស្លាបព្រាក្នុងទឹកងូត ឬលើស្បែកសើមចុងផ្កាឈូក រួចលាងស្តើងៗ។ វាមិនមែនប្រេងក្រអូបឯកទេ។",
        ingredients: ["ប្រេងអង្កាម", "ទឹកម្លិះ", "វីតាមីន E"],
        howTo: [
          "ដាក់មួយស្លាបព្រាកាហ្វេក្នុងទឹកងូត។",
          "អាងងូតនឹងរអិល។ ឡើងដោយប្រុងប្រយ័ត្ន។",
        ],
        safety: skinSafety.km,
      },
    },
  },
  {
    slug: "coconut-carrier",
    category: "carriers",
    scent: "light",
    benefits: ["skin"],
    organic: true,
    badge: undefined,
    rating: 4.9,
    reviews: 133,
    featured: 20,
    label: "#8d6846",
    poster: false,
    pair: false,
    sizes: [
      { id: "150", label: "150 mL", price: 12 },
      { id: "500", label: "500 mL", price: 28 },
    ],
    copy: {
      en: {
        name: "Fractionated Coconut",
        summary: "A light carrier for diluting every single and blend.",
        description:
          "No coconut scent, liquid at room temperature. This is the oil the roll-ons are built on, sold plain so you can dilute dropper bottles at home.",
        ingredients: ["Organic fractionated coconut oil"],
        howTo: [
          "Mix 1 drop of essential oil into 1 teaspoon of this carrier.",
          "Store the cap closed, away from heat.",
        ],
        safety: "For external use. Patch-test a new blend on the inner arm.",
      },
      km: {
        name: "ប្រេងដូងសម្រាប់លាយ",
        summary: "ប្រេងគោលស្រាល សម្រាប់លាយប្រេងឯក និងប្រេងលាយ។",
        description:
          "គ្មានក្លិនដូង រាវនៅសីតុណ្ហភាពបន្ទប់។ ជាប្រេងដែលប្រើក្នុងដបរំកិល លក់ធម្មតា ដើម្បីលាយប្រេងក្រអូបនៅផ្ទះ។",
        ingredients: ["ប្រេងដូងសរីរាង្គ"],
        howTo: [
          "លាយប្រេងក្រអូប ១ តំណក់ ក្នុងប្រេងនេះ មួយស្លាបព្រាកាហ្វេ។",
          "បិទគម្រប ទុកឲ្យឆ្ងាយពីកំដៅ។",
        ],
        safety: "សម្រាប់ប្រើក្រៅ។ សាកលើដៃក្នុង មុនប្រើប្រេងលាយថ្មី។",
      },
    },
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function fromPrice(product: Product) {
  return Math.min(...product.sizes.map((size) => size.price));
}

export function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function getRelated(slug: string) {
  const current = getProduct(slug);
  if (!current) return [];
  return products
    .filter((product) => product.slug !== slug)
    .map((product) => ({
      product,
      score:
        (product.category === current.category ? 2 : 0) +
        product.benefits.filter((benefit) => current.benefits.includes(benefit)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score || a.product.featured - b.product.featured,
    )
    .slice(0, 4)
    .map((item) => item.product);
}
