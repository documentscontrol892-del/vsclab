export const CM_APPEARANCE_OPTIONS = [
  'ผง',
  'ของเหลว',
  'แผ่น',
  'กึ่งแข็งกึ่งเหลว',
  'เม็ด',
  'แท่ง',
  'อื่นๆ',
] as const;

export const CM_SAMPLE_TYPE_OPTIONS = [
  'ปลาป่น',
  'แป้งสาลี',
  'โปรตีนจากถั่วเหลือง',
  'เบต้ากลูแคน',
  'Feed',
  'Food',
  'อาหารกุ้ง',
  'อาหารโค',
  'Pet',
  'Fertilizer',
  'อื่นๆ',
] as const;

export const CM_DIVISION_OPTIONS = ['WH', 'PT', 'R&D', 'อื่นๆ'] as const;

export const CM_SECTION_OPTIONS = ['VSC', 'WTB', 'EMI', 'PPV', 'IAC', 'อื่นๆ'] as const;

export const CM_PROXIMATE_LINES: string[][] = [
  ['Moisture (MC),(Method :I),AOAC 930.15', 'Moisture (MC),(Method :II),ISO 6496'],
  ['Crude Protein (CP),(Nx6.25)', 'Crude Protein (CP),(Nx6.38)', 'Crude Protein (CP),(Nx5.70)'],
  ['Total nitrogen (N) in Feed', 'Total nitrogen (TN) in Fertilizer', 'Ash Insoluble in hydrochloric acid'],
  ['Crude fat (Ether extract, EE)', 'Total fat (Acid hydrolysis,TF)', 'Crude fiber (CF)', 'Ash'],
  ['pH-value, AOAC 943.02(10% in DI water), Method :I', 'pH-value, of Fertilizer (1:2), Method :III'],
  ['pH-value, AOAC981.12 of Acidified Foods, Method :II', 'pH-value, AOAC 973.41 of Water, Method :IV'],
  ['ความกร่อน', 'การแตกตัวแบบปกติ (Method :I)', 'การแตกตัวแบบเกลือพิเศษ (Method :II)'],
  ['Density', 'Viscosity'],
];

export const CM_TOTAL_ACIDITY_OPTIONS = [
  'Citric acid (Anhydrous, F=64)',
  'Citric acid (Monohydrate, F=70)',
  'Lactic acid',
  'Formic acid',
] as const;

export const CM_MINERAL_LINES: string[][] = [
  ['Iron (Fe)', 'Zinc (Zn)', 'Manganese (Mn)', 'Copper (Cu)'],
  ['Chromium (Cr)', 'Magnesium (Mg)', 'Calcium (Ca)', 'Sodium (Na)', 'Cobalt (Co)'],
  ['Selenium (Se)', 'Boron (B)', 'Molybdenum (Mo)', 'Aluminium (Al)', 'Nickel (Ni)'],
  ['Potassium (K)', 'Potassium (K2O)', 'Phosphorus (P)', 'Phosphorus (P2O5)'],
  ['Lead (Pb)', 'Cadmium (Cd)', 'Arsenic (As)', 'Mercury (Hg)'],
];
