export enum Transparency {
  Opaque = 'Opaque',
  SemiOpaque = 'Semi-Opaque',
  SemiTransparent = 'Semi-Transparent',
  Transparent = 'Transparent'
}

export enum Staining {
  NonStaining = 'Non-Staining',
  LowStaining = 'Low-Staining',
  MediumStaining = 'Medium-Staining',
  HighStaining = 'High-Staining'
}

export enum Granulation {
  None = 'None',
  Low = 'Low',
  Medium = 'Medium',
  High = 'High'
}

export interface Pigment {
  code: string;
  name: string;
  family: string; // e.g., "Blue", "Red"
  description?: string;
  toxicity?: string;
  isDiscontinued?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  comment?: string;
  website: string;
  country?: string;
  status?: "Professional" | "Student";
  binder?: string;
}

export interface Paint {
  id: string;
  brandId: string;
  name: string;
  pigmentCodes: string[];
  pigmentMix?: "Single" | "Multi";
  isFeatured?: boolean;
  hue?: string;
  colorWarmth?: "Warmest" | "Warm" | "Cool" | "Coolest";
  hex: string;
  transparency: Transparency;
  staining: Staining;
  granulation: Granulation;
  lightfastness: string; // e.g., "I", "II"
  isVegan: boolean;
  isDiscontinued?: boolean;
  series?: string;
  
  // New fields for expanded table
  paintNumber?: string;
  yearFirstReleased?: string;
  swatchImage?: string; // URL to professional swatch image
  stainingVsLifting?: string; // Descriptive text e.g. "Easy to lift"
  flow?: string; // e.g. "High", "Medium"
  tintingStrength?: string; // e.g. "High", "Medium"
  performance?: string; // e.g. "Professional", "Student"
  toxicity?: string; // e.g. "A", "C", "Prop 65"
  collection?: string; // e.g. "PrimaTek", "Professional Water Colour"
  recommendedSurface?: string;
  type?: string;
  binder?: string;
  recommendedBrushType?: string;
  form?: string;
  recommendedFor?: string;
  onlineExclusive?: boolean;
}

export interface ComparisonContextType {
  selectedPaintIds: string[];
  togglePaint: (id: string) => void;
  clearSelection: () => void;
  removePaint: (id: string) => void;
  setSelection: (ids: string[]) => void;
}
