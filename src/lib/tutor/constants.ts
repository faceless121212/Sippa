/**
 * Reference data for the `lookup_constant` tool. Constants: CODATA 2018
 * recommended values (exact where the SI defines them). Elements: IUPAC
 * abridged standard atomic weights and Pauling electronegativities.
 */

export type Constant = {
  name: string;
  symbol: string;
  value: string;
  unit: string;
  aliases: string[];
  note?: string;
};

export const CONSTANTS: Constant[] = [
  {
    name: "Speed of light in vacuum",
    symbol: "c",
    value: "299792458",
    unit: "m/s",
    aliases: ["speed of light", "light speed"],
    note: "exact",
  },
  {
    name: "Planck constant",
    symbol: "h",
    value: "6.62607015e-34",
    unit: "J·s",
    aliases: ["planck"],
    note: "exact",
  },
  {
    name: "Reduced Planck constant",
    symbol: "ħ",
    value: "1.054571817e-34",
    unit: "J·s",
    aliases: ["hbar", "h bar", "dirac constant", "reduced planck"],
  },
  {
    name: "Elementary charge",
    symbol: "e",
    value: "1.602176634e-19",
    unit: "C",
    aliases: ["electron charge", "charge of electron", "proton charge"],
    note: "exact",
  },
  {
    name: "Avogadro constant",
    symbol: "N_A",
    value: "6.02214076e23",
    unit: "mol⁻¹",
    aliases: ["avogadro", "avogadro number", "na"],
    note: "exact",
  },
  {
    name: "Boltzmann constant",
    symbol: "k_B",
    value: "1.380649e-23",
    unit: "J/K",
    aliases: ["boltzmann", "kb", "k"],
    note: "exact",
  },
  {
    name: "Molar gas constant",
    symbol: "R",
    value: "8.314462618",
    unit: "J/(mol·K)",
    aliases: ["gas constant", "ideal gas constant", "universal gas constant"],
    note: "= 0.082057 L·atm/(mol·K)",
  },
  {
    name: "Newtonian constant of gravitation",
    symbol: "G",
    value: "6.67430e-11",
    unit: "m³/(kg·s²)",
    aliases: ["gravitational constant", "big g", "newton constant"],
  },
  {
    name: "Standard acceleration of gravity",
    symbol: "g",
    value: "9.80665",
    unit: "m/s²",
    aliases: ["gravity", "standard gravity", "acceleration due to gravity", "g0", "little g"],
    note: "conventional value at Earth's surface",
  },
  {
    name: "Vacuum electric permittivity",
    symbol: "ε₀",
    value: "8.8541878128e-12",
    unit: "F/m",
    aliases: ["epsilon0", "epsilon 0", "permittivity of free space", "electric constant", "e0"],
  },
  {
    name: "Vacuum magnetic permeability",
    symbol: "μ₀",
    value: "1.25663706212e-6",
    unit: "N/A²",
    aliases: ["mu0", "mu 0", "permeability of free space", "magnetic constant"],
  },
  {
    name: "Coulomb constant",
    symbol: "k_e",
    value: "8.9875517923e9",
    unit: "N·m²/C²",
    aliases: ["coulomb", "ke", "electrostatic constant"],
  },
  {
    name: "Electron mass",
    symbol: "m_e",
    value: "9.1093837015e-31",
    unit: "kg",
    aliases: ["mass of electron", "me", "electron"],
  },
  {
    name: "Proton mass",
    symbol: "m_p",
    value: "1.67262192369e-27",
    unit: "kg",
    aliases: ["mass of proton", "mp", "proton"],
  },
  {
    name: "Neutron mass",
    symbol: "m_n",
    value: "1.67492749804e-27",
    unit: "kg",
    aliases: ["mass of neutron", "mn", "neutron"],
  },
  {
    name: "Atomic mass constant",
    symbol: "u",
    value: "1.66053906660e-27",
    unit: "kg",
    aliases: ["atomic mass unit", "amu", "dalton", "da"],
  },
  { name: "Faraday constant", symbol: "F", value: "96485.33212", unit: "C/mol", aliases: ["faraday"] },
  {
    name: "Stefan–Boltzmann constant",
    symbol: "σ",
    value: "5.670374419e-8",
    unit: "W/(m²·K⁴)",
    aliases: ["stefan boltzmann", "stefan-boltzmann", "sigma"],
  },
  {
    name: "Wien displacement constant",
    symbol: "b",
    value: "2.897771955e-3",
    unit: "m·K",
    aliases: ["wien", "wien constant"],
  },
  { name: "Bohr radius", symbol: "a₀", value: "5.29177210903e-11", unit: "m", aliases: ["bohr", "a0"] },
  {
    name: "Rydberg constant",
    symbol: "R∞",
    value: "10973731.568160",
    unit: "m⁻¹",
    aliases: ["rydberg", "rinf"],
  },
  {
    name: "Fine-structure constant",
    symbol: "α",
    value: "7.2973525693e-3",
    unit: "(dimensionless)",
    aliases: ["fine structure", "alpha"],
    note: "≈ 1/137.036",
  },
  {
    name: "Electronvolt",
    symbol: "eV",
    value: "1.602176634e-19",
    unit: "J",
    aliases: ["electron volt", "electronvolt"],
    note: "exact",
  },
  {
    name: "Standard atmosphere",
    symbol: "atm",
    value: "101325",
    unit: "Pa",
    aliases: ["atmosphere", "atmospheric pressure", "standard pressure"],
    note: "exact",
  },
  {
    name: "Molar volume of an ideal gas (273.15 K, 101.325 kPa)",
    symbol: "V_m",
    value: "22.41396954",
    unit: "L/mol",
    aliases: ["molar volume", "molar volume stp", "vm"],
    note: "at 273.15 K and 100 kPa it is 22.71095464 L/mol",
  },
  {
    name: "Absolute zero",
    symbol: "0 K",
    value: "-273.15",
    unit: "°C",
    aliases: ["absolute zero", "zero kelvin"],
    note: "exact",
  },
];

type ElementRow = [z: number, symbol: string, name: string, mass: string, electronegativity?: number];

// prettier-ignore
const ROWS: ElementRow[] = [
  [1, "H", "Hydrogen", "1.008", 2.2], [2, "He", "Helium", "4.0026"], [3, "Li", "Lithium", "6.94", 0.98],
  [4, "Be", "Beryllium", "9.0122", 1.57], [5, "B", "Boron", "10.81", 2.04], [6, "C", "Carbon", "12.011", 2.55],
  [7, "N", "Nitrogen", "14.007", 3.04], [8, "O", "Oxygen", "15.999", 3.44], [9, "F", "Fluorine", "18.998", 3.98],
  [10, "Ne", "Neon", "20.180"], [11, "Na", "Sodium", "22.990", 0.93], [12, "Mg", "Magnesium", "24.305", 1.31],
  [13, "Al", "Aluminium", "26.982", 1.61], [14, "Si", "Silicon", "28.085", 1.9], [15, "P", "Phosphorus", "30.974", 2.19],
  [16, "S", "Sulfur", "32.06", 2.58], [17, "Cl", "Chlorine", "35.45", 3.16], [18, "Ar", "Argon", "39.95"],
  [19, "K", "Potassium", "39.098", 0.82], [20, "Ca", "Calcium", "40.078", 1.0], [21, "Sc", "Scandium", "44.956", 1.36],
  [22, "Ti", "Titanium", "47.867", 1.54], [23, "V", "Vanadium", "50.942", 1.63], [24, "Cr", "Chromium", "51.996", 1.66],
  [25, "Mn", "Manganese", "54.938", 1.55], [26, "Fe", "Iron", "55.845", 1.83], [27, "Co", "Cobalt", "58.933", 1.88],
  [28, "Ni", "Nickel", "58.693", 1.91], [29, "Cu", "Copper", "63.546", 1.9], [30, "Zn", "Zinc", "65.38", 1.65],
  [31, "Ga", "Gallium", "69.723", 1.81], [32, "Ge", "Germanium", "72.630", 2.01], [33, "As", "Arsenic", "74.922", 2.18],
  [34, "Se", "Selenium", "78.971", 2.55], [35, "Br", "Bromine", "79.904", 2.96], [36, "Kr", "Krypton", "83.798", 3.0],
  [37, "Rb", "Rubidium", "85.468", 0.82], [38, "Sr", "Strontium", "87.62", 0.95], [39, "Y", "Yttrium", "88.906", 1.22],
  [40, "Zr", "Zirconium", "91.224", 1.33], [41, "Nb", "Niobium", "92.906", 1.6], [42, "Mo", "Molybdenum", "95.95", 2.16],
  [43, "Tc", "Technetium", "[98]", 1.9], [44, "Ru", "Ruthenium", "101.07", 2.2], [45, "Rh", "Rhodium", "102.91", 2.28],
  [46, "Pd", "Palladium", "106.42", 2.2], [47, "Ag", "Silver", "107.87", 1.93], [48, "Cd", "Cadmium", "112.41", 1.69],
  [49, "In", "Indium", "114.82", 1.78], [50, "Sn", "Tin", "118.71", 1.96], [51, "Sb", "Antimony", "121.76", 2.05],
  [52, "Te", "Tellurium", "127.60", 2.1], [53, "I", "Iodine", "126.90", 2.66], [54, "Xe", "Xenon", "131.29", 2.6],
  [55, "Cs", "Caesium", "132.91", 0.79], [56, "Ba", "Barium", "137.33", 0.89], [78, "Pt", "Platinum", "195.08", 2.28],
  [79, "Au", "Gold", "196.97", 2.54], [80, "Hg", "Mercury", "200.59", 2.0], [82, "Pb", "Lead", "207.2", 2.33],
  [86, "Rn", "Radon", "[222]", 2.2], [88, "Ra", "Radium", "[226]", 0.9], [92, "U", "Uranium", "238.03", 1.38],
];

/** Group (null for lanthanides/actinides) and period from the atomic number. */
export function groupPeriod(z: number): { group: number | null; period: number } {
  if (z <= 2) return { period: 1, group: z === 1 ? 1 : 18 };
  if (z <= 18) {
    const period = z <= 10 ? 2 : 3;
    const i = z - (period === 2 ? 2 : 10); // 1..8
    return { period, group: i <= 2 ? i : i + 10 };
  }
  if (z <= 54) {
    const period = z <= 36 ? 4 : 5;
    return { period, group: z - (period === 4 ? 18 : 36) };
  }
  if (z <= 86) {
    if (z <= 56) return { period: 6, group: z - 54 };
    if (z <= 71) return { period: 6, group: null };
    return { period: 6, group: z - 68 };
  }
  if (z <= 88) return { period: 7, group: z - 86 };
  if (z <= 103) return { period: 7, group: null };
  return { period: 7, group: z - 100 };
}

export type Element = {
  z: number;
  symbol: string;
  name: string;
  mass: string;
  electronegativity?: number;
  group: number | null;
  period: number;
};

export const ELEMENTS: Element[] = ROWS.map(([z, symbol, name, mass, electronegativity]) => ({
  z,
  symbol,
  name,
  mass,
  electronegativity,
  ...groupPeriod(z),
}));

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]s\b/g, "")
    .replace(/\bconstant\b|\bthe\b|\bvalue of\b/g, "")
    .replace(/[^a-z0-9ħεμσα∞₀ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function findConstant(query: string): Constant | undefined {
  const raw = query.trim();
  // Symbols are case-sensitive (G vs g, R vs r is fine either way).
  const bySymbol = CONSTANTS.find((c) => c.symbol === raw);
  if (bySymbol) return bySymbol;
  const q = norm(raw);
  if (!q) return undefined;
  return CONSTANTS.find((c) => norm(c.name) === q || c.aliases.some((a) => norm(a) === q));
}

export function findElement(query: string): Element | undefined {
  const raw = query.trim();
  const bySymbol =
    ELEMENTS.find((e) => e.symbol === raw) ??
    ELEMENTS.find((e) => e.symbol.toLowerCase() === raw.toLowerCase());
  if (bySymbol) return bySymbol;
  const q = raw.toLowerCase().replace(/[^a-z]/g, "");
  const alias: Record<string, string> = { aluminum: "aluminium", cesium: "caesium", sulphur: "sulfur" };
  const name = alias[q] ?? q;
  return ELEMENTS.find((e) => e.name.toLowerCase() === name);
}
