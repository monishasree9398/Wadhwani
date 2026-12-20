import React from 'react';
import {
  Box,
  Factory,
  Layers,
  Flame,
  Cog,
  ShieldCheck,
  Wrench,
  CalendarClock,
  Ruler,
  Building2,
  PenTool,
  Calculator,
  HardHat,
  Mountain,
  FlaskConical,
  Compass,
  LayoutGrid,
  Route,
} from 'lucide-react';

const ICON_MAP = {
  Box,
  Factory,
  Layers,
  Flame,
  Cog,
  ShieldCheck,
  Wrench,
  CalendarClock,
  Ruler,
  Building2,
  PenTool,
  Calculator,
  HardHat,
  Mountain,
  FlaskConical,
  Compass,
  LayoutGrid,
  Route,
};

export default function SkillIcon({ name, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} />;
}
