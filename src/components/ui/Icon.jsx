import {
  Wrench, FileCheck2, Droplets, BellRing, Wind, Flame, Cctv, ShieldCheck, FireExtinguisher, Siren,
  DoorOpen, Lightbulb, Camera, Gauge, HardHat, ClipboardCheck, Zap, Award, Cpu, Hospital, Landmark,
  GraduationCap, Hotel, Factory, Building2, DraftingCompass,
} from 'lucide-react';

// Explicit registry keeps the bundle small (tree-shaken) while letting admins pick icons by name.
const REGISTRY = {
  Wrench, FileCheck2, Droplets, BellRing, Wind, Flame, Cctv, ShieldCheck, FireExtinguisher, Siren,
  DoorOpen, Lightbulb, Camera, Gauge, HardHat, ClipboardCheck, Zap, Award, Cpu, Hospital, Landmark,
  GraduationCap, Hotel, Factory, Building2, DraftingCompass,
};

export default function Icon({ name, className = 'h-6 w-6', ...rest }) {
  const Cmp = REGISTRY[name] || ShieldCheck;
  return <Cmp className={className} aria-hidden="true" {...rest} />;
}

export const ICON_CHOICES = [
  'Wrench', 'FileCheck2', 'Droplets', 'BellRing', 'Wind', 'Flame', 'Cctv', 'ShieldCheck',
  'FireExtinguisher', 'Siren', 'DoorOpen', 'Lightbulb', 'Camera', 'Gauge', 'HardHat', 'ClipboardCheck', 'DraftingCompass',
];
