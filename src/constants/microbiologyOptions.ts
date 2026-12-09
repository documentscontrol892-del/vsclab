import type { MicrobiologyFormData } from '../types/submission';

export const MC_SECTION_ROW1 = ['คลัง (Store)', 'ผลิต', 'ผลิตโปรไบโอติก', 'R&D'] as const;
export const MC_SECTION_ROW2 = ['EMI', 'WTB', 'Bioproduct'] as const;

export const MC_APPEARANCE_OPTIONS = [
  { id: 'solid', label: 'ของแข็ง (Solid; g)' },
  { id: 'liquid', label: 'ของเหลว (Liquid; ml)' },
  { id: 'semisolid', label: 'กึ่งแข็งกึ่งเหลว (Semisolid; g)' },
  { id: 'absorbent', label: 'สารอุ้มน้ำ (Absorbent polymer; g)' },
  { id: 'other', label: 'อื่นๆ' },
] as const;

export const MC_CATEGORY_OPTIONS: { id: MicrobiologyFormData['sampleCategory']; label: string }[] = [
  { id: 'raw', label: 'วัตถุดิบ' },
  { id: 'in_process', label: 'อยู่ระหว่างผลิต' },
  { id: 'finished', label: 'ผลิตภัณฑ์' },
  { id: 'retest', label: 'ทดสอบซ้ำ (Retest)' },
  { id: 'recheck', label: 'งานแก้ไข (Recheck)' },
];

export interface McMethodItem {
  id: string;
  label: string;
  hasAmountInput?: 'iso' | 'rapid';
}

export interface McParameterRow {
  no: string;
  parameterLabel: string;
  subCheckboxes?: { id: string; label: string }[];
  methods: McMethodItem[];
  isOther?: boolean;
}

export const MC_PARAMETER_ROWS: McParameterRow[] = [
  {
    no: '1',
    parameterLabel: 'Aerobic Plate Count',
    methods: [
      { id: '1_iso4833', label: 'ISO 4833-1 (CFU/g or ml)' },
      { id: '1_iso21149', label: 'ISO 21149 (CFU/g or ml)' },
    ],
  },
  {
    no: '2',
    parameterLabel: 'Bacillus spp.',
    methods: [{ id: '2_en15784', label: 'EN 15784 (CFU/g or ml)' }],
  },
  {
    no: '3',
    parameterLabel: 'Bifidobacteria',
    methods: [{ id: '3_iso29981', label: 'ISO 29981 (CFU/g or ml)' }],
  },
  {
    no: '4',
    parameterLabel: 'Candida albicans',
    methods: [{ id: '4_iso18416', label: 'ISO 18416 (P/A ต่อ g or ml)' }],
  },
  {
    no: '5',
    parameterLabel: 'Canned food pH',
    subCheckboxes: [
      { id: '5_le46', label: '≤ 4.6,' },
      { id: '5_gt46', label: '>4.6' },
    ],
    methods: [{ id: '5_bam21a', label: 'FDA BAM (Chapter 21A)' }],
  },
  {
    no: '6',
    parameterLabel: 'Clostridium perfringens',
    methods: [{ id: '6_bam16', label: 'FDA BAM (Chapter 16) (P/A ต่อ 0.01 g or ml)' }],
  },
  {
    no: '7',
    parameterLabel: 'Clostridium spp.',
    methods: [{ id: '7_usp42', label: 'USP 42/NF 37 (P/A ต่อ 0.1 g or ml)' }],
  },
  {
    no: '8',
    parameterLabel: 'Coliform bacteria',
    methods: [
      { id: '8_iso4832', label: 'ISO 4832 (CFU/g or ml)' },
      { id: '8_bam4', label: 'FDA BAM (Chapter 4)(MPN/g or ml)' },
    ],
  },
  {
    no: '9',
    parameterLabel: 'Enterobacteriaceae',
    methods: [{ id: '9_iso21528', label: 'ISO 21528-2 (CFU/g or ml)' }],
  },
  {
    no: '10',
    parameterLabel: 'Enterococcus (faecium ) spp.',
    methods: [{ id: '10_en15788', label: 'EN 15788 (CFU/g or ml)' }],
  },
  {
    no: '11',
    parameterLabel: 'Escherichia coli',
    methods: [
      { id: '11_iso16649', label: 'ISO 16649-2 (CFU/g or ml)' },
      { id: '11_iso21150', label: 'ISO 21150 (P/A ต่อ g or ml)' },
      { id: '11_bam4', label: 'FDA BAM (Chapter 4) (MPN/g or ml)' },
    ],
  },
  {
    no: '12',
    parameterLabel: 'Lactobacillus spp.',
    methods: [{ id: '12_iso15214', label: 'ISO 15214 (CFU/g or ml)' }],
  },
  {
    no: '13',
    parameterLabel: 'Pseudomonas aeruginosa',
    methods: [{ id: '13_iso22717', label: 'ISO 22717 (P/A ต่อ g or ml)' }],
  },
  {
    no: '14',
    parameterLabel: 'Rhodopseudomonas spp.',
    methods: [{ id: '14_inhouse', label: 'In-house method based on ISO 4833-1 (CFU/ml)' }],
  },
  {
    no: '15',
    parameterLabel: 'Saccharomyces spp.',
    methods: [{ id: '15_en15789', label: 'EN 15789 (CFU/g or ml)' }],
  },
  {
    no: '16',
    parameterLabel: 'Salmonella spp.',
    methods: [
      { id: '16_iso6579', label: 'ISO 6579-1 (D/ND ต่อ 25,', hasAmountInput: 'iso' },
      { id: '16_rapid', label: 'Rapid test (D/ND ต่อ 25,', hasAmountInput: 'rapid' },
    ],
  },
  {
    no: '17',
    parameterLabel: 'Staphylococcus aureus',
    methods: [
      { id: '17_iso6888', label: 'ISO 6888-1 (CFU/g or ml)' },
      { id: '17_iso22718', label: 'ISO 22718 (P/A ต่อ g or ml)' },
      { id: '17_bam12', label: 'FDA BAM (Chapter 12) (P/A ต่อ 0.1 g or ml)' },
    ],
  },
  {
    no: '18',
    parameterLabel: '',
    subCheckboxes: [
      { id: '18_yeast', label: 'Yeast' },
      { id: '18_mold', label: 'Mold' },
      { id: '18_both', label: 'Yeast & Mold' },
    ],
    methods: [{ id: '18_iso21527', label: 'ISO 21527-1 (CFU/ml), ISO 21527-2 (CFU/g)' }],
  },
  {
    no: '19',
    parameterLabel: 'Yeast & Mold',
    methods: [
      { id: '19_iso16212', label: 'ISO 16212 (CFU/g or ml)' },
      { id: '19_bam18', label: 'FDA BAM (Chapter 18) (CFU/g or ml)' },
    ],
  },
  {
    no: '20',
    parameterLabel: 'อื่นๆ',
    methods: [],
    isOther: true,
  },
];

export const MC_ORGANISMS = [
  'Aspergillus niger',
  'Candida albicans',
  'Escherichia coli',
  'Pseudomonas aeruginosa',
  'Staphylococcus aureus',
  'Colletotrichum truncatum',
] as const;
