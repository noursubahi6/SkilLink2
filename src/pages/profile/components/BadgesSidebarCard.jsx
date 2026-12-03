import { ShieldCheck, Star } from "lucide-react";

export default function BadgesSidebarCard({ profile }) {
  const completedSwaps = profile?.progress?.completedAsProvider ?? 3;
  const hoursProvided = profile?.progress?.hoursEarned ?? 14;
  const ratingAverage = profile?.ratingAverage ?? 4.8;

  const progressCurrent = Math.min(hoursProvided, 20);
  const progressPercent = Math.round((progressCurrent / 20) * 100);

  return (
    <aside
      dir="rtl"
      className="bg-[#FAF7EC] border border-[#EDE6D3] rounded-[16px] p-6 flex flex-col gap-6"
    >
      <h2 className="font-heading text-lg font-bold text-primary-blue m-0">
        الشارات والإنجازات
      </h2>

      {/* الإحصائيات الثلاث */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <span className="block font-sans text-xl font-extrabold text-primary-blue">
            {completedSwaps}
          </span>
          <span className="block font-sans text-[11px] text-text-muted mt-0.5">
            تبادلات
          </span>
        </div>

        <div>
          <span className="block font-sans text-xl font-extrabold text-primary-blue">
            {hoursProvided}
          </span>
          <span className="block font-sans text-[11px] text-text-muted mt-0.5">
            ساعة تقديم
          </span>
        </div>

        <div>
          <span className="block font-sans text-xl font-extrabold text-primary-blue">
            {ratingAverage}
          </span>
          <span className="block font-sans text-[11px] text-text-muted mt-0.5">
            التقييم
          </span>
        </div>
      </div>

      {/* بطاقات الشارات */}
      <div className="flex flex-col gap-3">
        {/* شارة 1: عضو موثوق */}
        <div className="bg-surface-elevated border border-border-subtle/80 rounded-xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-golden-yellow/20 text-golden-yellow flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-sans text-xs font-bold text-primary-blue m-0">
              عضو موثوق
            </h3>
            <p className="font-sans text-[11px] text-text-muted m-0 mt-0.5">
              5 اتفاقيات مكتملة بمتوسط 4 أو أكثر
            </p>
          </div>
        </div>

        {/* شارة 2: خبير في المجتمع (مع شريط التقدم) */}
        <div className="bg-surface-elevated border border-border-subtle/80 rounded-xl p-3.5 flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-secondary-blue/20 text-primary-blue flex items-center justify-center shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-xs font-bold text-primary-blue m-0">
                  خبير في المجتمع
                </h3>
                <p className="font-sans text-[11px] text-text-muted m-0 mt-0.5">
                  20 ساعة تقديم بمتوسط 4.5 أو أكثر
                </p>
              </div>
            </div>

            <span className="px-2 py-0.5 rounded-full bg-golden-yellow/20 text-primary-blue font-sans text-[10px] font-bold shrink-0">
              قيد الإنجاز
            </span>
          </div>

          {/* شريط التقدم */}
          <div className="flex items-center gap-2.5">
            <div className="flex-1 h-1.5 rounded-full bg-border-subtle overflow-hidden">
              <div
                className="h-full rounded-full bg-secondary-blue transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-sans text-[10px] font-bold text-text-muted shrink-0">
              {progressCurrent}/20
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}