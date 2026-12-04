import { Search } from "lucide-react";

export default function SkillSearchInput({ value, onChange }) {
  return (
    <div className="relative">
      <Search className="w-4 h-4 text-text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="ابحث عن مهارة..."
        aria-label="ابحث عن مهارة"
        className="w-full h-11 pr-11 pl-4 rounded-xl bg-surface/60 border border-border-subtle font-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue"
      />
    </div>
  );
}