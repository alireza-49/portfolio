import {
  Clock,
  FileSearch,
  MousePointerClick,
  Palette,
  Radio,
  Wallet,
  Zap,
  BadgeCheck,
} from "lucide-react";
import { cn } from "cn";
import { Card } from "@/components/ui/card";
import {
  ScrollCard,
  ScrollDrift,
  ScrollPlate,
  ScrollPop,
  ScrollRule,
  ScrollSection,
  ScrollStamp,
  TapInkBurst,
} from "@/components/home-motion/scroll-primitives";
import { PressChapter } from "@/components/press-chapter";
import { PrintedHeading } from "@/components/printed-heading";

const REASONS = [
  {
    icon: Zap,
    iconBox: "bg-coral text-white shadow-craft-inset",
    blob: "bg-coral/10",
    title: "تحویل فوق‌سریع در چند روز",
    body: "دیگر ماه‌ها منتظر جلسات اداری و رفت‌وبرگشت‌های فرسایشی نشوید. پروژه شما طی ۳ تا ۷ روز آماده بهره‌برداری و جذب مشتری می‌شود.",
    footer: "⚡ میانگین تحویل: ۳ تا ۵ روز",
    footerTone: "text-coral",
    footerIcon: Clock,
  },
  {
    icon: Wallet,
    iconBox: "bg-mustard text-indigo-ink shadow-craft-inset",
    blob: "bg-mustard/20",
    title: "تعرفه منصفانه و اقتصادی",
    body: "بودجه شما صرف کیفیت کد و زیبایی بصری می‌شود؛ نه اجاره دفترهای لوکس آژانس‌ها یا حقوق مدیران واسطه و کارشناسان فروش.",
    footer: "💰 تا ۹۰٪ صرفه‌جویی بودجه",
    footerTone: "text-indigo-ink",
    footerIcon: BadgeCheck,
  },
  {
    icon: Palette,
    iconBox: "bg-teal-craft text-white shadow-craft-inset",
    blob: "bg-teal-craft/15",
    title: "رنگ استایل و فونت مطابق سلیقه شما ",
    body: "در استودیو کدولوژی پالت، فونت، گوشه‌ها و سبک را زنده عوض می‌کنید و همان انتخاب روی سایت شما پیاده می‌شود. چیزی که می‌بینید، همان چیزی است که تحویل می‌گیرید.",
    footer: "🖌️ پیش‌نمایش زنده، بدون حدس",
    footerTone: "text-teal-craft",
    footerIcon: MousePointerClick,
  },
  {
    icon: FileSearch,
    iconBox: "bg-indigo-ink text-paper shadow-craft-coral",
    blob: "bg-indigo-ink/10",
    title: "شفاف، از پیش‌پرداخت تا تحویل",
    body: "هر پروژه یک کد رهگیری دارد که درصد پیشرفت، فازهای اجرایی و لاگ مهندسی را نشان می‌دهد. دیگر لازم نیست بپرسید «کارم کجاست؟» — خودتان می‌بینید.",
    footer: "🔍 کد رهگیری و پیشرفت زنده",
    footerTone: "text-indigo-ink",
    footerIcon: Radio,
  },
] as const;

export function WhyMeSection() {
  return (
    <ScrollSection
      id='why-me-section'
      className='w-full scroll-mt-16 border-b-[2.5px] border-indigo-ink bg-paper-dim px-4 py-12 sm:px-8 lg:px-12'
    >
      <PressChapter word='چرا' />
      <ScrollPlate className='end-4 top-4 h-24 w-24 rounded-full border-2 border-dashed border-coral/35 bg-coral/5 sm:end-8 sm:top-6 sm:h-28 sm:w-28' />
      <div className='mx-auto flex max-w-7xl flex-col gap-10'>
        <div className='press-reg-host flex flex-col justify-between gap-5 border-b-[2px] border-indigo-ink pb-6 md:flex-row md:items-end'>
          <h2 className='text-[1.625rem] leading-[1.45] font-black text-indigo-ink sm:text-[2.125rem]'>
            <PrintedHeading text='چرا کار با یک سازنده مستقل بهتر و کم هزینه تر است؟' />
          </h2>
          <ScrollStamp className='self-start md:self-auto'>
            <div className='riso-stamp-mustard rounded-4xl p-1 text-xs font-bold'>
              بدون بوروکراسی شرکتی، مستقیم با خود سازنده
            </div>
          </ScrollStamp>
          <ScrollRule variant='reg' />
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
          {REASONS.map((reason, index) => (
            <ScrollCard
              key={reason.title}
              variant={index % 2 === 0 ? "tilt-odd" : "tilt-even"}
              interactive
              delay={index}
              className='h-full'
            >
              <TapInkBurst className='h-full'>
                <Card className='craft-card relative flex h-full flex-col justify-between gap-0 overflow-hidden rounded-sm bg-paper-light p-6'>
                  <ScrollDrift
                    y={[-16, 20]}
                    scale={[0.85, 1.18]}
                    className='pointer-events-none absolute -top-6 -left-6'
                  >
                    <div
                      aria-hidden
                      className={cn("h-16 w-16 rounded-full", reason.blob)}
                    />
                  </ScrollDrift>
                  <div>
                    <ScrollStamp rotate={index % 2 === 0 ? -4 : 4}>
                      <div
                        className={cn(
                          "mb-4 flex h-12 w-12 items-center justify-center rounded-sm border-[2px] border-indigo-ink",
                          reason.iconBox,
                        )}
                      >
                        <reason.icon className='size-[1.625rem]' />
                      </div>
                    </ScrollStamp>
                    <h3 className='pb-2 text-[1.1875rem] font-extrabold text-indigo-ink'>
                      {reason.title}
                    </h3>
                    <p className='text-sm leading-relaxed text-indigo-light'>
                      {reason.body}
                    </p>
                  </div>
                  <ScrollPop
                    delay={index + 1}
                    className={cn(
                      "mt-5 flex items-center justify-between border-t-2 border-dashed border-indigo-ink/20 pt-3 text-xs font-bold",
                      reason.footerTone,
                    )}
                  >
                    <span>{reason.footer}</span>
                    <reason.footerIcon className='size-4' />
                  </ScrollPop>
                </Card>
              </TapInkBurst>
            </ScrollCard>
          ))}
        </div>
      </div>
    </ScrollSection>
  );
}
