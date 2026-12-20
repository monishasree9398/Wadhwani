import React from 'react';
import { ShieldCheck, Wrench, Compass } from 'lucide-react';

export function BranchBadge({ branch }) {
  const isMech = branch === 'Mechanical Engineering';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-medium ${
        isMech
          ? 'bg-[#F0F4F8] border-[#CBD3DF] text-[#142B4A]'
          : 'bg-[#FBF7E6] border-[#EAD68A] text-[#5B4506]'
      }`}
    >
      {isMech ? <Wrench className="h-3 w-3" /> : <Compass className="h-3 w-3" />}
      {isMech ? 'Mechanical' : 'Civil'}
    </span>
  );
}

export function VerifiedBadge({ label = 'Verified (Demo)' }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-[#C6DFD2] bg-[#EFF8F3] px-2 py-0.5 text-[11px] font-medium text-[#1A5A3A]">
      <ShieldCheck className="h-3 w-3" />
      {label}
    </span>
  );
}

export function ScorePill({ score, label = 'Tech. Correctness' }) {
  const isHigh = score >= 85;
  const isMid = score >= 75 && score < 85;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums ${
        isHigh
          ? 'bg-[#142B4A] border-[#142B4A] text-white'
          : isMid
          ? 'bg-[#F0F4F8] border-[#B9C4D4] text-[#142B4A]'
          : 'bg-[#F7F8FA] border-[#CBD3DF] text-[#536073]'
      }`}
      title={label}
    >
      {score}%
    </span>
  );
}

export function DifficultyBadge({ difficulty }) {
  const styles = {
    Foundational: 'bg-[#F7F8FA] text-[#536073] border-[#D8DFE8]',
    Intermediate: 'bg-[#EFF3F8] text-[#142B4A] border-[#CBD3DF]',
    Applied: 'bg-[#FDF6DC] text-[#6B5004] border-[#E8D07A]',
  };
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium ${
        styles[difficulty] || styles.Intermediate
      }`}
    >
      {difficulty}
    </span>
  );
}

export function MatchTierBadge({ tier }) {
  const styles = {
    'Strong Match': 'bg-[#EFF8F3] text-[#1A5A3A] border-[#B7DBC8]',
    'Good Match': 'bg-[#EFF3F8] text-[#142B4A] border-[#B9C4D4]',
    'Partial Match': 'bg-[#FDF6DC] text-[#6B5004] border-[#E8D07A]',
    'Different Branch': 'bg-[#F7F8FA] text-[#758195] border-[#DCE1E8]',
    General: 'bg-[#F7F8FA] text-[#536073] border-[#DCE1E8]',
  };
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold ${
        styles[tier] || styles.General
      }`}
    >
      {tier}
    </span>
  );
}
