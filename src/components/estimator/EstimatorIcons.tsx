import type { ComponentType } from 'react';
import {
  Archive,
  Armchair,
  BedDouble,
  BedSingle,
  BookOpen,
  Building2,
  CookingPot,
  Flame,
  Flower2,
  Gem,
  House,
  KeyRound,
  LampCeiling,
  Layers,
  Lightbulb,
  PanelsTopLeft,
  Shirt,
  Sofa,
  Sparkles,
  Tv,
  UtensilsCrossed,
  Baby,
  Home,
  type LucideProps,
} from 'lucide-react';
import type { FeatureId, FinishId, PropertyTypeId, SpaceId } from '../../config/pricing';

type IconType = ComponentType<LucideProps>;

/** Villa: a wide two-level home with a garden tree, drawn to match the Lucide line style. */
function VillaIcon(props: LucideProps) {
  const { strokeWidth = 2, size: _size, absoluteStrokeWidth: _abs, ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <path d="M2 21h20" />
      <path d="M4 21V11l6-4 6 4v10" />
      <path d="M10 21v-4h2v4" />
      <path d="M7 13h1.5M11.5 13H13" />
      <path d="M16 15h4v6" />
      <circle cx="20" cy="9" r="2.5" />
      <path d="M20 11.5V15" />
    </svg>
  );
}

export const PROPERTY_ICONS: Record<PropertyTypeId, IconType> = {
  apartment: Building2,
  independent: House,
  villa: VillaIcon,
};

export const FINISH_ICONS: Record<FinishId, IconType> = {
  essential: Layers,
  premium: Sparkles,
  luxury: Gem,
};

export const SPACE_ICONS: Record<SpaceId, IconType> = {
  completeHome: Home,
  kitchen: CookingPot,
  living: Sofa,
  masterBedroom: BedDouble,
  kidsBedroom: Baby,
  additionalBedroom: BedSingle,
  wardrobes: Shirt,
  tvUnit: Tv,
  falseCeiling: LampCeiling,
  poojaUnit: Flame,
  studyArea: BookOpen,
  dining: UtensilsCrossed,
};

export const FEATURE_ICONS: Record<FeatureId, IconType> = {
  customFurniture: Armchair,
  premiumLighting: Lightbulb,
  additionalStorage: Archive,
  wallPanelling: PanelsTopLeft,
  decorativeElements: Flower2,
  turnkeyExecution: KeyRound,
};

export type { IconType };
