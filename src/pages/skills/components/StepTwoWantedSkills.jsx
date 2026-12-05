import { useState } from "react";
import { Search, Clock, Check, ChevronRight } from "lucide-react";
import SectionHeader from "../../../components/ui/SectionHeader";
import Button from "../../../components/ui/Button";

export default function   StepTwoWantedSkills({
  categories,
  wantedSkills,
  onToggleWantedSkill,
  onPrevStep,
  onFinish,
  isSaving,
}) {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id || 1);
  const [searchQuery, setSearchQuery] = useState("");

  const isSelected = (skillName) => wantedSkills.some((s) => s.skillName === skillName);

  const currentCategory = categories.find((c) => c.id === activeCategoryId) || categories[0];

  // تصفية المهارات حسب البحث أو التصنيف النشط
  const displayedSkills = searchQuery.trim()
    ? categories.flatMap((cat) =>
        cat.skills
          .filter((s) => s.toLowerCase().includes(searchQuery.trim().toLowerCase()))
          .map((s) => ({
            categoryId: cat.id,
            categoryName: cat.name,
            skillName: s,
          })),
      )
    : (currentCategory?.skills || []).map((s) => ({
        categoryId: currentCategory.id,
        categoryName: currentCategory.name,
        skillName: s,
      }));

  return (
    <div className="flex flex-col gap-7">
      {/* الصف العلوي: الترويسة على اليمين + شارة هدية الساعتين على اليسار */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <SectionHeader
          align="right"
          size="lg"
          title=" المهارات التي   "
          highlightText="أريد تعلمها"
          highlightColor="var(--golden-yellow)"
          titleColor="var(--primary-blue)"
          description="اختر المهارات التي تحب أن تكتسبها أو تطورها. يمكنك تحديد أكثر من مهارة، وسنقترح عليك أعضاء يقدمونها."
        />

        {/* كبسولة الهدية في انتظارك */}
        <div className="bg-primary-blue text-white rounded-2xl px-5 py-3 flex items-center gap-3 shadow-xs shrink-0 self-start md:self-center">
          <div className="text-right">
            <span className="block font-sans text-[10px] text-white/75">هديتك بانتظارك</span>
            <span className="font-heading text-lg font-extrabold text-golden-yellow">02:00 ساعة</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-golden-yellow/20 text-golden-yellow flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* شريط البحث الكامل */}
      <div className="relative">
        <Search className="w-4 h-4 text-text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث عن مهارة تريد تعلمها..."
          className="w-full h-12 pr-11 pl-4 rounded-2xl bg-surface-elevated border border-border-subtle font-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue shadow-2xs"
        />
      </div>

      {/* شبكة المحتوى: قائمة التصنيفات الجانبية على اليمين (3 أعمدة) + بطاقات المهارات (9 أعمدة) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* شبكة بطاقات المهارات */}
        <div className="lg:col-span-9 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-bold text-primary-blue m-0">
              {searchQuery.trim() ? `نتائج البحث (${displayedSkills.length})` : currentCategory?.name}
            </h3>
            <span className="font-sans text-xs text-text-muted">{displayedSkills.length} مهارات - اختر ما يناسبك</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {displayedSkills.map((item) => {
              const active = isSelected(item.skillName);

              return (
                <button
                  key={`${item.categoryId}-${item.skillName}`}
                  type="button"
                  onClick={() => onToggleWantedSkill(item)}
                  className={`h-14 px-4 rounded-xl border flex items-center justify-between gap-3 font-sans text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-primary-blue text-white border-primary-blue shadow-xs"
                      : "bg-surface-elevated text-text-primary border-border-subtle hover:border-primary-blue/40"
                  }`}
                >
                  <span>{item.skillName}</span>

                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      active ? "bg-golden-yellow text-primary-blue" : "border border-border-subtle"
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        {/* الشريط الجانبي للتصنيفات */}
        <aside className="lg:col-span-3 bg-surface-elevated border border-border-subtle rounded-2xl p-4 shadow-2xs flex flex-col gap-1.5 text-right">
          <span className="font-sans text-xs font-bold text-text-muted px-3 pb-2">التصنيفات</span>

          {categories.map((cat) => {
            const countInCat = wantedSkills.filter((w) => w.categoryId === cat.id).length;
            const isActive = cat.id === activeCategoryId && !searchQuery.trim();

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategoryId(cat.id);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isActive ? "bg-secondary-blue/25 text-primary-blue" : "text-text-secondary hover:bg-surface"
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                    countInCat > 0 ? "bg-golden-yellow text-primary-blue" : "text-text-muted"
                  }`}
                >
                  {countInCat}
                </span>
              </button>
            );
          })}
        </aside>


      </div>

      {/* شريط مهاراتي المختارة بالأسفل */}
      <div className="bg-surface/80 border border-border-subtle rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-right shrink-0">
          <h4 className="font-sans text-sm font-bold text-primary-blue m-0">مهاراتي المختارة</h4>
          <span className="font-sans text-[11px] text-text-muted">{wantedSkills.length} مهارات - اضغط لإزالة</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {wantedSkills.length === 0 ? (
            <span className="font-sans text-xs text-text-muted">لم تختر أي مهارة للتعلم بعد</span>
          ) : (
            wantedSkills.map((item) => (
              <button
                key={item.skillName}
                type="button"
                onClick={() => onToggleWantedSkill(item)}
                className="inline-flex items-center gap-1.5 bg-primary-blue text-white font-sans text-xs font-semibold px-3.5 py-1.5 rounded-full hover:opacity-90 cursor-pointer"
              >
                <span>{item.skillName}</span>
                <span className="text-white/80">×</span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* الشريط السفلي للتنقل والإنهاء */}
      <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
        <Button
          type="button"
          disabled={isSaving || wantedSkills.length === 0}
          onClick={onFinish}
          size="md"
          className="!bg-primary-blue !text-white rounded-xl px-6 font-sans text-xs sm:text-sm font-bold hover:opacity-90 disabled:opacity-40 gap-2"
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>{isSaving ? "جاري الحفظ..." : "إنهاء وبدء التبادل"}</span>
        </Button>

        <div className="flex items-center gap-4">
          <span className="font-sans text-xs text-text-muted">الخطوة 2 من 2 - ستصلك الهدية فور الإنهاء</span>

          <Button
            type="button"
            onClick={onPrevStep}
            size="sm"
            className="!bg-surface-elevated !text-text-primary border border-border-subtle rounded-xl px-4 font-sans text-xs font-bold hover:bg-surface gap-1"
          >
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span>رجوع</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
