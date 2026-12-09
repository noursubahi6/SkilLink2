import { useRef, useState, useEffect } from "react";
import { Edit3, Camera, ShieldCheck, User, Calendar, ArrowLeftRight, MapPin, Clock } from "lucide-react";
import Button from "../../../components/ui/Button";
import { resolveAvatarUrl } from "../../../api/user/userHelpers";
export default function ProfileHeaderCard({
  profile,
  completedSwaps = 0,
  isEditing,
  formData,
  onChangeField,
  onEnterEdit,
  onAvatarChange,
  isUploadingAvatar,
  avatarError,
}) {
  const fileInputRef = useRef(null);
  const [localPreview, setLocalPreview] = useState(null);
  const [imgLoadFailed, setImgLoadFailed] = useState(false);

  const displayName = (isEditing ? formData.name : profile?.name) || "ريم العلي";
  const initialLetter = displayName.trim().charAt(0) || "ر";

  const serverAvatarUrl = resolveAvatarUrl(profile?.avatarUrl);
  const displayedAvatar = localPreview || (!imgLoadFailed ? serverAvatarUrl : null);

  // إعادة ضبط حالة فشل التحميل عند تغير رابط الصورة من السيرفر
  useEffect(() => {
    setImgLoadFailed(false);
    if (serverAvatarUrl && localPreview && !isUploadingAvatar) {
      URL.revokeObjectURL(localPreview);
      setLocalPreview(null);
    }
  }, [serverAvatarUrl, isUploadingAvatar]);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // معاينة فورية للصورة المختارة قبل اكتمال الرفع
    const previewUrl = URL.createObjectURL(file);
    setLocalPreview(previewUrl);
    setImgLoadFailed(false);

    if (onAvatarChange) {
      onAvatarChange(file, () => {
        // في حال فشل الرفع نلغي المعاينة المؤقتة
        URL.revokeObjectURL(previewUrl);
        setLocalPreview(null);
      });
    }

    // السماح باختيار نفس الصورة مرة أخرى إذا لزم الأمر
    e.target.value = "";
  };

  const isPremium = Boolean(profile?.untilPremium && new Date(profile.untilPremium) > new Date());

  const formattedJoinDate = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("ar-EG", {
        month: "long",
        year: "numeric",
      })
    : "نوفمبر 2024";

  return (
    <section
      dir="rtl"
      className="bg-surface-elevated border border-border-subtle rounded-[16px] p-6 sm:p-8 shadow-[0_2px_10px_rgba(20,43,80,0.04)]"
    >
      {!isEditing ? (
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {displayedAvatar ? (
              <img
                src={displayedAvatar}
                alt={displayName}
                onError={() => setImgLoadFailed(true)}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary-blue/20 shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-primary-blue text-white font-heading text-2xl font-bold flex items-center justify-center shrink-0">
                {initialLetter}
              </div>
            )}

            <div className="flex flex-col gap-2">
              {isPremium ? (
                <span className="inline-flex items-center gap-1.5 bg-secondary-blue/20 text-primary-blue px-3 py-1 rounded-full text-xs font-bold w-fit">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>عضو موثوق</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 bg-surface border border-border-subtle text-text-muted px-3 py-1 rounded-full text-xs font-bold w-fit">
                  <User className="w-3.5 h-3.5" />
                  <span>عضو مجاني</span>
                </span>
              )}

              <h1 className="font-heading text-2xl font-bold text-primary-blue m-0">{displayName}</h1>

              <p className="font-sans text-sm text-text-secondary m-0 max-w-2xl leading-relaxed">
                {formData.bio || profile?.bio || "لا توجد نبذة تعريفية بعد."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-sans text-text-muted">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-primary-blue/70" />
                  انضم في {formattedJoinDate}
                </span>

                <span className="inline-flex items-center gap-1">
                  <ArrowLeftRight className="w-3.5 h-3.5 text-primary-blue/70" />
                  {completedSwaps} تبادلات مكتملة
                </span>

                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary-blue/70" />
                  {profile?.location || "غير محدد"}
                </span>

                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary-blue/70" />
                  {profile?.hoursAvailable != null ? `الرصيد المتاح: ${profile.hoursAvailable} ساعة` : "غير محدد"}
                </span>
              </div>
            </div>
          </div>

          <Button
            size="md"
            onClick={onEnterEdit}
            className="!rounded-xl border border-primary-blue/30 !bg-surface-elevated !text-primary-blue hover:!bg-primary-blue/5 shadow-2xs shrink-0 self-end md:self-center"
          >
            <Edit3 className="w-4 h-4" />
            <span>تعديل الملف الشخصي</span>
          </Button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row items-start gap-6">
          <div className="flex flex-col items-center gap-2 shrink-0 self-center lg:self-start">
            <div className="relative">
              {displayedAvatar ? (
                <img
                  src={displayedAvatar}
                  alt={displayName}
                  onError={() => setImgLoadFailed(true)}
                  className={`w-20 h-20 rounded-full object-cover border-2 border-primary-blue/20 ${
                    isUploadingAvatar ? "opacity-60" : ""
                  }`}
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-primary-blue text-white font-heading text-2xl font-bold flex items-center justify-center">
                  {initialLetter}
                </div>
              )}

              <button
                type="button"
                disabled={isUploadingAvatar}
                onClick={() => fileInputRef.current?.click()}
                aria-label="تغيير الصورة الشخصية"
                className="absolute -bottom-1 -left-1 w-7 h-7 rounded-full bg-primary-blue text-white border-2 border-white flex items-center justify-center shadow-xs hover:opacity-90 cursor-pointer disabled:opacity-50"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/jpg"
                className="hidden"
                onChange={handleFileSelect}
              />
            </div>

            <button
              type="button"
              disabled={isUploadingAvatar}
              onClick={() => fileInputRef.current?.click()}
              className="font-sans text-xs font-bold text-primary-blue hover:underline cursor-pointer disabled:opacity-50"
            >
              {isUploadingAvatar ? "جاري الرفع..." : "تغيير الصورة"}
            </button>

            {avatarError && (
              <span className="font-sans text-[11px] text-red-600 text-center max-w-[140px]">{avatarError}</span>
            )}
          </div>

          <div className="flex-1 w-full flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-sans text-xs font-bold text-primary-blue">الاسم الكامل</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => onChangeField("name", e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-secondary-blue bg-surface-elevated font-sans text-sm font-bold text-primary-blue focus:outline-none focus:border-primary-blue"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-sans text-xs font-bold text-primary-blue">نبذة تعريفية</label>
              <textarea
                rows={3}
                value={formData.bio}
                onChange={(e) => onChangeField("bio", e.target.value)}
                className="w-full p-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-sm text-text-secondary focus:outline-none focus:border-primary-blue resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-bold text-primary-blue">المدينة</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => onChangeField("location", e.target.value)}
                  placeholder="الرياض"
                  className="w-full h-10 px-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-bold text-primary-blue">الساعات المتاحة أسبوعياً</label>
                <input
                  type="text"
                  value={formData.weeklyHours || ""}
                  onChange={(e) => onChangeField("weeklyHours", e.target.value)}
                  placeholder="5 ساعات"
                  className="w-full h-10 px-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary focus:outline-none focus:border-primary-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-bold text-primary-blue">رقم الهاتف</label>
                <input
                  type="tel"
                  dir="ltr"
                  value={formData.phone}
                  onChange={(e) => onChangeField("phone", e.target.value)}
                  placeholder="+966 5X XXX XXXX"
                  className="w-full h-10 px-3.5 rounded-xl border border-border-subtle bg-surface-elevated font-sans text-xs sm:text-sm text-text-primary text-left focus:outline-none focus:border-primary-blue"
                />
                <span className="font-sans text-[10px] text-text-muted">
                  يظهر رقم الهاتف للطرف الآخر بعد قبول الاتفاقية فقط
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
