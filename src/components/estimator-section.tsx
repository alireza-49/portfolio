"use client";

import { useHomeReducedMotion } from "@/components/home-motion/motion-provider";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, m, useInView } from "motion/react";
import { ArrowDown } from "lucide-react";
import { cn } from "cn";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { setEstimate } from "@/components/estimate-store";
import {
  AnimatedPersianNumber,
  ScrollCard,
  ScrollHighlightInk,
  ScrollInvoiceGauge,
  ScrollPlate,
  ScrollPop,
  ScrollRule,
  ScrollSection,
  ScrollStamp,
  TapInkBurst,
} from "@/components/home-motion/scroll-primitives";
import { PressChapter } from "@/components/press-chapter";
import { PrintedHeading } from "@/components/printed-heading";
import {
  activeProjectTypes,
  buildEstimate,
  formatPrice,
  optionsForType,
  timingsForType,
  type EstimatorConfig,
} from "@/lib/estimator";

/**
 * The estimator is rendered from the config the console owns
 * (`estimator_settings`), never from a hardcoded catalogue: adding, removing or
 * repricing a type, a timing or an extra here changes the page, the invoice and
 * the `estimate` payload the contact form posts in the same pass. The price
 * itself comes from `buildEstimate` in `@/lib/estimator`, which is also what the
 * console previews call.
 */

/**
 * Base UI draws each control as a `<span role="checkbox|radio">` beside a
 * visually hidden native input, and a `<label>` around that pair forwards label
 * taps (plus the focus that tags along) to the clipped input — on mobile the
 * browser scrolls the page to it, which lands on the top of the estimator. So
 * the row handles its own tap: a tap on the control arrives with
 * `defaultPrevented` already set (Base UI toggled it), every other tap is
 * cancelled here and applied by hand. Click-anywhere and the label's accessible
 * name stay intact.
 */
const rowClick =
  (activate: () => void) => (event: MouseEvent<HTMLLabelElement>) => {
    if (event.defaultPrevented) return;
    event.preventDefault();
    activate();
  };

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Renders Latin digits as Persian ones, with the Persian decimal separator. */
function toPersianDigits(value: string | number) {
  return String(value)
    .replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])
    .replace(/\./g, "٫");
}

/**
 * The checked-state pop has three keyframes (1 → 1.02 → 1), and `motion` cannot
 * run that on a spring. It plays as a short tween; `whileTap` keeps the spring.
 */
const POP_TWEEN = {
  duration: 0.26,
  ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
};

export function EstimatorSection({ config }: { config: EstimatorConfig }) {
  const reduce = useHomeReducedMotion();
  const configRef = useRef<HTMLDivElement | null>(null);
  const invoiceRef = useRef<HTMLDivElement | null>(null);
  const configInView = useInView(configRef, { amount: 0.15 });
  const invoiceInView = useInView(invoiceRef, { amount: 0.15 });

  const types = useMemo(() => activeProjectTypes(config), [config]);
  const [typeId, setTypeId] = useState(() => types[0]?.id ?? "");
  const [timingId, setTimingId] = useState(
    () => timingsForType(config, types[0]?.id ?? "")[0]?.id ?? "",
  );
  const [optionIds, setOptionIds] = useState<string[]>([]);

  const timings = useMemo(() => timingsForType(config, typeId), [config, typeId]);
  const options = useMemo(() => optionsForType(config, typeId), [config, typeId]);

  const estimate = useMemo(
    () => buildEstimate(config, { typeId, timingId, optionIds }),
    [config, typeId, timingId, optionIds],
  );

  // The contact form reads this store: it carries the exact type, timing and
  // extras that were chosen, so the inbox sees what the visitor saw.
  useEffect(() => {
    setEstimate(estimate);
  }, [estimate]);

  /** Switching the project type drops choices that type cannot take. */
  const selectProjectType = (next: string) => {
    setTypeId(next);
    const nextTimings = timingsForType(config, next);
    setTimingId((current) =>
      nextTimings.some((timing) => timing.id === current)
        ? current
        : (nextTimings[0]?.id ?? ""),
    );
    const allowed = new Set(optionsForType(config, next).map((option) => option.id));
    setOptionIds((current) => current.filter((id) => allowed.has(id)));
  };

  const toggleOption = (optionId: string) => {
    if (!options.some((option) => option.id === optionId)) return;
    setOptionIds((current) =>
      current.includes(optionId)
        ? current.filter((item) => item !== optionId)
        : [...current, optionId],
    );
  };

  // Nothing active on the console side = the section is not part of the page.
  if (!estimate) return null;

  const showMobilePill = configInView && !invoiceInView;

  const scrollToInvoice = () => {
    document
      .getElementById("estimator-invoice")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <ScrollSection
      id='estimator-section'
      className='w-full scroll-mt-16 border-b-[2.5px] border-indigo-ink bg-paper-dim px-4 py-12 sm:px-8 lg:px-12'
    >
      <PressChapter word='برآورد' />
      <ScrollPlate className='start-4 bottom-8 h-20 w-44 rotate-1 border-2 border-dashed border-coral/35 bg-coral/5 sm:start-6 sm:bottom-10 sm:h-24 sm:w-56' />
      <div className='mx-auto flex max-w-7xl flex-col gap-10'>
        <div className='press-reg-host border-b-[2px] border-indigo-ink pb-6 text-right'>
          <h2 className='text-[1.625rem] font-black text-indigo-ink sm:text-[2.125rem]'>
            <PrintedHeading text='برآورد رایگان زمان و هزینه پروژه شما' />
          </h2>
          <ScrollRule variant='reg' />
        </div>

        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
          <ScrollCard variant='tilt-odd' className='lg:col-span-7'>
            <div ref={configRef}>
              <Card className='craft-card flex flex-col gap-6 rounded-sm bg-paper-light p-6 sm:p-8'>
                <div>
                  <span className='mb-3 flex items-center gap-2 text-[1rem] font-black text-indigo-ink'>
                    <ScrollStamp rotate={-4}>
                      <span className='flex h-6 w-6 items-center justify-center rounded-full bg-coral font-mono text-xs text-white'>
                        ۱
                      </span>
                    </ScrollStamp>
                    <span>نوع وب‌سایت یا پروژه مورد نیاز:</span>
                  </span>
                  <RadioGroup
                    value={typeId}
                    onValueChange={(value) => selectProjectType(value)}
                    className='grid grid-cols-1 gap-3 sm:grid-cols-2'
                  >
                    {types.map((type) => {
                      const checked = typeId === type.id;
                      return (
                        <m.label
                          key={type.id}
                          onClick={rowClick(() => selectProjectType(type.id))}
                          whileTap={reduce ? undefined : { scale: 0.96 }}
                          animate={
                            checked && !reduce
                              ? { scale: [1, 1.02, 1], transition: POP_TWEEN }
                              : undefined
                          }
                          transition={{
                            type: "spring",
                            stiffness: 480,
                            damping: 26,
                          }}
                          className={cn(
                            "flex cursor-pointer items-center justify-between gap-2 rounded-sm border-[2px] p-3.5 transition-colors",
                            checked
                              ? "border-coral bg-coral/10 shadow-craft-sm"
                              : "border-indigo-ink bg-paper hover:bg-mustard/20",
                          )}
                        >
                          <div className='flex items-start gap-2.5'>
                            <RadioGroupItem
                              value={type.id}
                              className='mt-1 shrink-0'
                            />
                            <span className='text-sm font-bold text-indigo-ink'>
                              {type.label}
                            </span>
                          </div>
                          <span className='shrink-0 whitespace-nowrap font-mono text-[0.75rem] font-bold text-coral'>
                            پایه {toPersianDigits(formatPrice(type.min))} م.ت
                          </span>
                        </m.label>
                      );
                    })}
                  </RadioGroup>
                </div>

                <div>
                  <span className='mb-3 flex items-center gap-2 text-[1rem] font-black text-indigo-ink'>
                    <ScrollStamp rotate={4}>
                      <span className='flex h-6 w-6 items-center justify-center rounded-full bg-coral font-mono text-xs text-white'>
                        ۲
                      </span>
                    </ScrollStamp>
                    <span>اولویت زمان‌بندی و تحویل کار:</span>
                  </span>
                  {timings.length === 0 ? (
                    <p className='rounded-sm border-[1.5px] border-dashed border-indigo-ink/30 bg-paper-dim p-3 text-xs font-bold text-indigo-light'>
                      برای این نوع پروژه زمان‌بندی جداگانه‌ای تعریف نشده است؛ بازهٔ
                      تحویل در گفتگو مشخص می‌شود.
                    </p>
                  ) : (
                    <RadioGroup
                      value={timingId}
                      onValueChange={(value) => setTimingId(value)}
                      className='grid grid-cols-1 gap-3 sm:grid-cols-3'
                    >
                      {timings.map((timing) => {
                        const checked = timingId === timing.id;
                        return (
                          <m.label
                            key={timing.id}
                            onClick={rowClick(() => setTimingId(timing.id))}
                            whileTap={reduce ? undefined : { scale: 0.96 }}
                            animate={
                              checked && !reduce
                                ? { scale: [1, 1.02, 1], transition: POP_TWEEN }
                                : undefined
                            }
                            transition={{
                              type: "spring",
                              stiffness: 480,
                              damping: 26,
                            }}
                            className={cn(
                              "flex cursor-pointer flex-col items-center justify-center gap-1 rounded-sm border-[2px] p-3 text-center transition-colors",
                              checked
                                ? "border-coral bg-coral/10 shadow-craft-sm"
                                : "border-indigo-ink bg-paper hover:bg-mustard/20",
                            )}
                          >
                            <RadioGroupItem
                              value={timing.id}
                              className='sr-only'
                            />
                            <div className='text-sm font-bold text-indigo-ink'>
                              {timing.label}
                            </div>
                            {timing.surchargePercent > 0 ? (
                              <div className='mt-0.5 flex items-center gap-1 font-mono text-[0.6875rem]'>
                                <span
                                  className={cn(
                                    "text-indigo-light",
                                    timing.waived && "line-through",
                                  )}
                                >
                                  +{toPersianDigits(timing.surchargePercent)}٪
                                </span>
                                {timing.waived ? (
                                  <span className='font-black text-coral'>۰٪</span>
                                ) : null}
                              </div>
                            ) : timing.note ? (
                              <div className='mt-0.5 font-mono text-[0.6875rem] text-indigo-light'>
                                {timing.note}
                              </div>
                            ) : null}
                          </m.label>
                        );
                      })}
                    </RadioGroup>
                  )}
                </div>

                <div>
                  <span className='mb-3 flex items-center gap-2 text-[1rem] font-black text-indigo-ink'>
                    <ScrollStamp rotate={-3}>
                      <span className='flex h-6 w-6 items-center justify-center rounded-full bg-coral font-mono text-xs text-white'>
                        ۳
                      </span>
                    </ScrollStamp>
                    <span>امکانات اضافه:</span>
                  </span>
                  {options.length === 0 ? (
                    <p className='rounded-sm border-[1.5px] border-dashed border-indigo-ink/30 bg-paper-dim p-3 text-xs font-bold text-indigo-light'>
                      برای این نوع پروژه امکان اضافه‌ای تعریف نشده است.
                    </p>
                  ) : (
                    <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                      {options.map((option) => {
                        const checked = optionIds.includes(option.id);
                        return (
                          <m.label
                            key={option.id}
                            onClick={rowClick(() => toggleOption(option.id))}
                            whileTap={reduce ? undefined : { scale: 0.96 }}
                            animate={
                              checked && !reduce
                                ? { scale: [1, 1.02, 1], transition: POP_TWEEN }
                                : undefined
                            }
                            transition={{
                              type: "spring",
                              stiffness: 480,
                              damping: 26,
                            }}
                            className={cn(
                              "flex cursor-pointer items-center gap-2.5 rounded-sm border-[1.5px] p-3 transition-colors",
                              checked
                                ? "border-coral bg-coral/10 shadow-craft-sm"
                                : "border-indigo-ink/40 bg-paper hover:border-indigo-ink",
                            )}
                          >
                            <Checkbox
                              checked={checked}
                              onCheckedChange={() => toggleOption(option.id)}
                            />
                            <span className='flex items-baseline gap-1.5'>
                              <span className='text-xs font-medium text-indigo-ink sm:text-sm'>
                                {option.label}
                              </span>
                              <span className='shrink-0 whitespace-nowrap font-mono text-[0.6875rem] font-bold text-coral'>
                                {option.struckPrice > 0 ? (
                                  <s className='me-1 text-indigo-light'>
                                    {toPersianDigits(formatPrice(option.struckPrice))} م.ت
                                  </s>
                                ) : null}
                                {option.price > 0
                                  ? `+${toPersianDigits(formatPrice(option.price))} م.ت`
                                  : "رایگان"}
                              </span>
                            </span>
                          </m.label>
                        );
                      })}
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </ScrollCard>

          <ScrollCard variant='sheet' delay={1} className='lg:col-span-5'>
            <div ref={invoiceRef} id='estimator-invoice' className='h-full scroll-mt-20'>
              <Card className='craft-card relative flex h-full flex-col justify-between gap-6 rounded-sm bg-paper-light p-6 sm:p-8'>
                {/* The invoice's press gauge: fills down the leading edge as the
                    card is pulled through. */}
                <ScrollInvoiceGauge />

                <div className='flex flex-col gap-5'>
                  <div className='border-b-[2px] border-indigo-ink pb-3'>
                    <h3 className='text-base font-black text-indigo-ink'>
                      پیش‌فاکتور
                    </h3>
                  </div>

                  <div className='space-y-3 text-sm text-indigo-light'>
                    <ScrollPop
                      delay={0}
                      className='flex items-center justify-between border-b border-indigo-ink/15 py-1.5'
                    >
                      <span>پروژه انتخابی:</span>
                      <AnimatePresence mode='popLayout'>
                        <m.span
                          key={estimate.typeTitle}
                          initial={reduce ? false : { y: 8, opacity: 0.4 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={reduce ? undefined : { y: -6, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className='font-extrabold text-indigo-ink'
                        >
                          {estimate.typeTitle}
                        </m.span>
                      </AnimatePresence>
                    </ScrollPop>
                    <ScrollPop
                      delay={1}
                      className='flex items-center justify-between border-b border-indigo-ink/15 py-1.5'
                    >
                      <span>زمان‌بندی تحویل:</span>
                      <AnimatePresence mode='popLayout'>
                        <m.span
                          key={estimate.timeline || "none"}
                          initial={reduce ? false : { y: 8, opacity: 0.4 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={reduce ? undefined : { y: -6, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className='font-extrabold text-teal-craft'
                        >
                          {estimate.timeline || "در گفتگو مشخص می‌شود"}
                        </m.span>
                      </AnimatePresence>
                    </ScrollPop>
                    <ScrollPop
                      delay={2}
                      className='flex items-start justify-between gap-3 border-b border-indigo-ink/15 py-1.5'
                    >
                      <span className='shrink-0'>امکانات جانبی:</span>
                      <AnimatePresence mode='popLayout'>
                        <m.span
                          key={estimate.options.map((o) => o.id).join(",") || "empty"}
                          initial={reduce ? false : { y: 8, opacity: 0.4 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={reduce ? undefined : { y: -6, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className='text-left font-extrabold text-coral'
                        >
                          {estimate.options.length > 0
                            ? estimate.options.map((option) => option.label).join("، ")
                            : "بدون امکان اضافه"}
                        </m.span>
                      </AnimatePresence>
                    </ScrollPop>
                    <ScrollPop
                      delay={3}
                      className='flex items-center justify-between gap-3 border-b border-indigo-ink/15 py-1.5'
                    >
                      <span className='shrink-0'>دامنه:</span>
                      <span className='text-left font-extrabold text-teal-craft'>
                        <span dir='ltr' className='font-mono'>
                          .ir
                        </span>{" "}
                        رایگان — <span dir='ltr' className='font-mono'>.com</span>{" "}
                        و بقیه به عهدهٔ خودتان
                      </span>
                    </ScrollPop>
                    <ScrollPop
                      delay={4}
                      className='flex items-center justify-between gap-3 border-b border-indigo-ink/15 py-1.5'
                    >
                      <span className='shrink-0'>هاست:</span>
                      <span className='text-left font-extrabold text-teal-craft'>
                        ماه اول رایگان، بعدش هزینهٔ پلن انتخابی شما
                      </span>
                    </ScrollPop>
                  </div>

                  <div className='my-2 flex flex-col items-center gap-2'>
                    <ScrollStamp rotate={-1.5}>
                      <span className='inline-flex items-center rounded-full border-[2px] border-indigo-ink bg-coral px-3 py-1 text-[0.6875rem] font-black text-white shadow-craft-sm'>
                        ۲۰٪ تخفیف — فقط برای مدت محدود
                      </span>
                    </ScrollStamp>
                    <Card className='flex w-full flex-col gap-1 rounded-sm border-[2px] border-indigo-ink bg-mustard/20 p-4 text-center shadow-craft-inset'>
                      <span className='text-xs font-bold text-indigo-ink'>
                        محدوده سرمایه‌گذاری تقریبی
                      </span>
                      <div className='press-total flex items-baseline justify-center gap-1.5'>
                        <ScrollHighlightInk
                          pulseKey={`${estimate.min}-${estimate.max}`}
                        />
                        <AnimatedPersianNumber
                          value={estimate.min}
                          className='font-display text-[2.125rem] font-black text-coral'
                        />
                        <span className='text-lg font-black text-indigo-ink'>
                          تا
                        </span>
                        <AnimatedPersianNumber
                          value={estimate.max}
                          className='font-display text-[2.125rem] font-black text-coral'
                        />
                        <span className='text-sm font-bold text-indigo-ink'>
                          میلیون تومان
                        </span>
                      </div>
                      <span className='text-[0.6875rem] text-indigo-light'>
                        شامل صفر تا صد کدنویسی، رسپانسیو و تحویل نهایی
                      </span>
                    </Card>
                  </div>
                </div>

                <div className='pt-4'>
                  <TapInkBurst>
                    <a
                      href='#contact-section'
                      className='craft-btn flex w-full items-center justify-center gap-2 rounded-sm border-[2.5px] border-indigo-ink bg-coral px-4 py-3.5 text-base font-black text-white shadow-craft-sm transition-colors hover:bg-coral-dark'
                    >
                      ثبت در فرم تماس و ارسال پیام ←
                    </a>
                  </TapInkBurst>
                </div>
              </Card>
            </div>
          </ScrollCard>
        </div>
      </div>

      {/* Mobile sticky mini-estimate pill while configuring options above the invoice */}
      <AnimatePresence>
        {showMobilePill ? (
          <m.div
            initial={reduce ? false : { y: 80, scale: 0.94 }}
            animate={{ y: 0, scale: 1 }}
            exit={reduce ? undefined : { y: 80, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className='fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 lg:hidden'
          >
            <div className='flex items-center justify-between gap-3 rounded-sm border-[2.5px] border-indigo-ink bg-paper-light px-3.5 py-2.5 shadow-craft-lg'>
              <div className='flex min-w-0 flex-col'>
                <span className='text-[0.625rem] font-bold text-indigo-light'>
                  برآورد فعلی ({estimate.typeTitle})
                </span>
                <span className='flex items-baseline gap-1 text-sm font-black text-coral'>
                  <AnimatedPersianNumber value={estimate.min} />
                  <span className='text-xs text-indigo-ink'>تا</span>
                  <AnimatedPersianNumber value={estimate.max} />
                  <span className='text-[0.6875rem] font-bold text-indigo-ink'>
                    میلیون تومان
                  </span>
                </span>
              </div>
              <button
                type='button'
                onClick={scrollToInvoice}
                className='craft-btn inline-flex min-h-10 shrink-0 items-center gap-1 rounded-sm border-[2px] border-indigo-ink bg-mustard px-3 py-1.5 text-xs font-black text-indigo-ink'
              >
                <span>پیش‌فاکتور</span>
                <ArrowDown className='size-3.5 text-coral' />
              </button>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </ScrollSection>
  );
}
