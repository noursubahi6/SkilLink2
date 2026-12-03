import { useState } from "react";
import { X, Plus } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function WantedSkillsSection({
  wantedSkills,
  isEditing,
  onAddWanted,
  onRemoveWanted,
}) {
  const [adding, setAdding] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleConfirmAdd = () => {
    if (!inputValue.trim()) return;
    onAddWanted(inputValue.trim());
    setInputValue("");
    setAdding(false);
  };

  return (
    <section
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[16px] p-6 flex flex-col gap-4"
    >
      <h2 className="font-heading text-lg font-bold text-primary-blue m-0">
        مهارات أريد تعلمها
      </h2>

      <div className="flex flex-wrap items-center gap-2.5">
        {wantedSkills.map((skill, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-blue/15 text-primary-blue font-sans text-xs font-bold"
          >
            <span>{skill}</span>
            {isEditing && (
              <button
                type="button"
                onClick={() => onRemoveWanted(idx)}
                aria-label={`حذف ${skill}`}
                className="text-primary-blue/70 hover:text-error cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </span>
        ))}

        {isEditing && !adding && (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-dashed border-secondary-blue text-primary-blue font-sans text-xs font-bold hover:bg-secondary-blue/10 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>إضافة</span>
          </button>
        )}

        {isEditing && adding && (
          <div className="inline-flex items-center gap-1.5">
            <input
              type="text"
              autoFocus
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleConfirmAdd()}
              placeholder="اسم المهارة..."
              className="h-8 px-3 rounded-full border border-primary-blue bg-surface-elevated font-sans text-xs text-text-primary focus:outline-none"
            />
            <Button
              size="sm"
              onClick={handleConfirmAdd}
              className="!h-8 !px-3 !rounded-full bg-primary-blue text-white hover:opacity-90"
            >
              إضافة
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}