import { Search, Clock, Check, ChevronLeft } from "lucide-react";
import Button from "../../../components/ui/Button";
import { useMyHours, formatHoursDisplay } from "../../../hooks/hoursBank/useHours";

export default function StepOneOfferedSkills({
  categories,
  searchQuery,
  setSearchQuery,
  offeredSkills,
  onToggleSkill,
  primarySkill,
  onSelectPrimary,
  primaryDescription,
  setPrimaryDescription,
  onNextStep,
}) {
  const { data: hoursData } = useMyHours();
  const formattedHours = formatHoursDisplay(hoursData?.available ?? 2);

  const isSelected = (skillName) =>
    offeredSkills.some((s) => s.skillName === skillName);

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter((skill) =>
        skill.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ),
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <div className="flex flex-col gap-8">
      {/* ترويسة الخطوة الأولى بالألوان الصحيحة: ما الذي (كحلي) + تتقنه (أصفر) + وتحب أن تشاركه؟ (كحلي) */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
        <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary-blue leading-tight m-0">
          ما الذي{" "}
          <span className="text-golden-yellow">تتقنه</span>{" "}
          وتحب أن تشاركه؟
        </h1>
        <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed m-0">
          اختر المهارات التي تقدمها للآخرين. تحتاج إلى مهارة أساسية واحدة على الأقل، وتستطيع تعديل الباقي لاحقاً.
        </p>
      </div>

      {/* الشبكة الرئيسية */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
         {/* العمود الأيسر: بطاقة الهدية الترحيبية + ملخص اختياراتك */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* 1. بطاقة الهدية الترحيبية بالساعات القادمة من الباك إند */}
          <div className="bg-primary-blue text-white rounded-2xl p-6 shadow-sm flex flex-col gap-3 text-right">
            <div className="flex items-center justify-between">
              <span className="bg-white/15 text-golden-yellow font-sans text-[11px] font-bold px-3 py-1 rounded-full">
                هدية ترحيبية
              </span>
              <div className="w-9 h-9 rounded-full bg-golden-yellow text-primary-blue flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
            </div>

            <div className="flex items-baseline gap-1.5 pt-1">
              <span
                dir="ltr"
                className="font-heading text-3xl sm:text-4xl font-extrabold text-golden-yellow leading-none"
              >
                {formattedHours}
              </span>
              <span className="font-sans text-sm font-bold text-white">ساعة</span>
            </div>

            <p className="font-sans text-xs text-white/80 leading-relaxed m-0">
              تُضاف إلى رصيدك فور إكمال ملفك، وتكفي لتبدأ أول تبادل لك.
            </p>
          </div>

          {/* 2. بطاقة ملخص اختياراتك */}
          <div className="bg-surface/70 border border-border-subtle rounded-2xl p-5 flex flex-col gap-4 text-right">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <h4 className="font-sans text-sm font-bold text-primary-blue m-0">
                ملخص اختياراتك
              </h4>
              <span className="font-sans text-xs text-text-muted">
                {offeredSkills.length} مهارات
              </span>
            </div>

            {offeredSkills.length === 0 ? (
              <p className="font-sans text-xs text-text-muted py-3 text-center m-0">
                اختر مهارة واحدة على الأقل من القائمة لتحديدها كمهارة أساسية.
              </p>
            ) : (
              <ul className="flex flex-col gap-2.5 m-0 p-0 list-none">
                {offeredSkills.map((item) => {
                  const isMain = primarySkill === item.skillName;
                  return (
                    <li
                      key={item.skillName}
                      className="flex items-center justify-between gap-2 text-xs font-sans"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-blue shrink-0" />
                        <span className="font-semibold text-text-primary">
                          {item.skillName}
                        </span>
                      </div>

                      {isMain ? (
                        <span className="bg-golden-yellow text-primary-blue text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                          أساسية
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectPrimary(item.skillName)}
                          className="text-[11px] text-primary-blue underline hover:opacity-80 cursor-pointer"
                        >
                          تعيين كأساسية
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="flex flex-col gap-1.5 pt-2 border-t border-border-subtle">
              <label className="font-sans text-xs font-bold text-primary-blue">
                وصف قصير للمهارة الأساسية
              </label>
              <textarea
                rows={3}
                value={primaryDescription}
                onChange={(e) => setPrimaryDescription(e.target.value)}
                placeholder="مثال: أعلم المحادثة والقواعد للمبتدئين..."
                className="w-full p-3 rounded-xl bg-surface-elevated border border-border-subtle font-sans text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue resize-none"
              />
            </div>
          </div>
        </div>
        {/* العمود الأيمن: البحث + التصنيفات */}
        <div className="lg:col-span-8 bg-surface-elevated border border-border-subtle rounded-2xl p-5 sm:p-7 shadow-2xs flex flex-col gap-6">
          <div className="relative">
            <Search className="w-4 h-4 text-text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن مهارة..."
              className="w-full h-11 pr-11 pl-4 rounded-xl bg-surface/60 border border-border-subtle font-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary-blue"
            />
          </div>

          <div className="flex flex-col divide-y divide-border-subtle">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="py-5 first:pt-0 last:pb-0 flex flex-col gap-3 text-right"
              >
                <h3 className="font-sans text-sm font-bold text-primary-blue m-0">
                  {category.name}
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skillName) => {
                    const active = isSelected(skillName);
                    const isMain = primarySkill === skillName;

                    return (
                      <button
                        key={skillName}
                        type="button"
                        onClick={() =>
                          onToggleSkill({
                            categoryId: category.id,
                            categoryName: category.name,
                            skillName,
                          })
                        }
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-semibold transition-all cursor-pointer border ${
                          active
                            ? "bg-primary-blue text-white border-primary-blue shadow-xs"
                            : "bg-surface-elevated text-text-secondary border-border-subtle hover:border-primary-blue/40 hover:text-primary-blue"
                        }`}
                      >
                        {isMain && (
                          <span className="bg-golden-yellow text-primary-blue text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                            أساسية
                          </span>
                        )}
                        <span>{skillName}</span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>


      </div>

      {/* الشريط السفلي للتنقل */}
      <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            disabled={offeredSkills.length === 0}
            onClick={onNextStep}
            size="md"
            className="!bg-surface-elevated !text-primary-blue border-2 border-primary-blue rounded-xl px-5 font-sans text-xs sm:text-sm font-bold hover:!bg-primary-blue hover:!text-white disabled:opacity-40 gap-2"
          >
            <span>التالي: مهارات أريد تعلمها</span>
            <ChevronLeft className="w-4 h-4 shrink-0" />
          </Button>

          <span className="px-4 py-2 rounded-xl bg-surface text-text-muted font-sans text-xs font-semibold">
            رجوع
          </span>
        </div>

        <span className="font-sans text-xs text-text-muted">الخطوة 1 من 2</span>
      </div>
    </div>
  );
}