import { useState } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function OfferedSkillsSection({
  skills,
  isEditing,
  onAddSkill,
  onDeleteSkill,
  onEditSkill,
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const handleSaveNew = () => {
    if (!newTitle.trim()) return;
    if (editingIndex !== null) {
      onEditSkill(editingIndex, {
        ...skills[editingIndex],
        title: newTitle.trim(),
        description: newDesc.trim(),
      });
      setEditingIndex(null);
    } else {
      onAddSkill({
        id: Date.now(),
        title: newTitle.trim(),
        description: newDesc.trim() || "جلسات تطبيقية وتبادل معرفي مباشر",
        isPrimary: skills.length === 0,
      });
    }
    setNewTitle("");
    setNewDesc("");
    setShowAddForm(false);
  };

  return (
    <section
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[16px] p-6 flex flex-col gap-4"
    >
      <div>
        <h2 className="font-heading text-lg font-bold text-primary-blue m-0">
          المهارات التي أقدمها
        </h2>
        {isEditing && (
          <p className="font-sans text-xs text-text-muted m-0 mt-1">
            أضف المهارات أو احذفها، تحتاج مهارة أساسية واحدة على الأقل.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {skills.map((skill, idx) => (
          <div
            key={skill.id || idx}
            className="border border-border-subtle/90 rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 bg-surface-elevated"
          >
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-primary-blue mt-2 shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-sans text-sm font-bold text-primary-blue">
                    {skill.title}
                  </span>
                  {skill.isPrimary && (
                    <span className="px-2 py-0.5 rounded-full bg-golden-yellow text-primary-blue font-sans text-[10px] font-bold">
                      أساسية
                    </span>
                  )}
                </div>
                {skill.description && (
                  <p className="font-sans text-xs text-text-muted m-0 mt-0.5">
                    {skill.description}
                  </p>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingIndex(idx);
                    setNewTitle(skill.title);
                    setNewDesc(skill.description || "");
                    setShowAddForm(true);
                  }}
                  aria-label="تعديل المهارة"
                  className="p-1.5 rounded-lg text-text-muted hover:text-primary-blue hover:bg-surface cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                {skills.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onDeleteSkill(idx)}
                    aria-label="حذف المهارة"
                    className="p-1.5 rounded-lg text-text-muted hover:text-error hover:bg-error/10 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {isEditing && showAddForm && (
        <div className="p-4 rounded-xl bg-surface border border-border-subtle flex flex-col gap-3">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="اسم المهارة (مثال: تصميم واجهات)"
            className="h-10 px-3 rounded-lg border border-border-subtle bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue"
          />
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="وصف مختصر لما تقدمه في هذه المهارة"
            className="h-10 px-3 rounded-lg border border-border-subtle bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue"
          />
      <div className="flex items-center gap-2 justify-end">
  <Button
    size="sm"
    onClick={() => {
      setShowAddForm(false);
      setEditingIndex(null);
    }}
    className="!rounded-xl border border-border-strong !bg-surface-elevated !text-primary-blue hover:!bg-surface"
  >
    إلغاء
  </Button>
  <Button
    size="sm"
    onClick={handleSaveNew}
    className="!rounded-xl !bg-primary-blue !text-white hover:opacity-90"
  >
    حفظ المهارة
  </Button>
</div>
        </div>
      )}

      {/* استدعاء كومبوننت Button لزر إضافة مهارة تقدمها */}
      {isEditing && !showAddForm && (
       <Button
  size="md"
  onClick={() => {
    setEditingIndex(null);
    setNewTitle("");
    setNewDesc("");
    setShowAddForm(true);
  }}
  className="w-full !rounded-xl border border-dashed border-secondary-blue !bg-transparent !text-primary-blue hover:!bg-secondary-blue/10"
>
  <Plus className="w-4 h-4" />
  <span>إضافة مهارة تقدمها</span>
</Button>
      )}
    </section>
  );
}