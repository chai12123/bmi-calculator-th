"use client";

import { useMemo, useState } from "react";

type Category = "underweight" | "normal" | "overweight" | "obese";

const CATEGORY_META: Record<
  Category,
  { label: string; description: string; range: string }
> = {
  underweight: {
    label: "ผอม",
    range: "ต่ำกว่า 18.5",
    description:
      "น้ำหนักน้อยกว่าเกณฑ์ ลองเพิ่มสารอาหารและออกกำลังกายเพื่อเสริมสร้างกล้ามเนื้อ",
  },
  normal: {
    label: "ปกติ",
    range: "18.5 – 22.9",
    description:
      "ยินดีด้วย น้ำหนักของคุณอยู่ในเกณฑ์ที่ดีต่อสุขภาพ รักษาสมดุลนี้ไว้",
  },
  overweight: {
    label: "น้ำหนักเกิน",
    range: "23.0 – 24.9",
    description:
      "น้ำหนักเกินเล็กน้อย ลองปรับอาหารและเพิ่มการเคลื่อนไหวในชีวิตประจำวัน",
  },
  obese: {
    label: "อ้วน",
    range: "ตั้งแต่ 25.0 ขึ้นไป",
    description:
      "ควรปรึกษาแพทย์หรือผู้เชี่ยวชาญด้านโภชนาการ เพื่อวางแผนสุขภาพที่เหมาะกับคุณ",
  },
};

function classify(bmi: number): Category {
  if (bmi < 18.5) return "underweight";
  if (bmi < 23) return "normal";
  if (bmi < 25) return "overweight";
  return "obese";
}

export default function Page() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0 || h > 300 || w > 500) return null;
    const bmi = w / (h / 100) ** 2;
    if (!Number.isFinite(bmi)) return null;
    return { bmi, category: classify(bmi) };
  }, [weight, height]);

  const hasInput = weight !== "" || height !== "";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-10 sm:max-w-lg sm:py-16">
      <header className="mb-10 text-center">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-widest text-gold-600">
          Body · Mass · Index
        </p>
        <h1 className="font-serif text-4xl font-medium leading-[1.15] text-navy sm:text-5xl">
          คำนวณดัชนี
          <br />
          มวลกาย
        </h1>
        <div className="mx-auto mt-6 h-px w-10 bg-gold-500" />
        <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed text-navy/60">
          กรอกน้ำหนักและส่วนสูง
          <br className="sm:hidden" />
          เพื่อตรวจสุขภาพของคุณ
        </p>
      </header>

      <section className="rounded-3xl border border-navy/10 bg-cream-100 p-6 shadow-[0_1px_2px_rgba(26,37,64,0.04),0_8px_24px_-12px_rgba(26,37,64,0.12)] sm:p-8">
        <div className="space-y-5">
          <Field
            label="น้ำหนัก"
            unit="กิโลกรัม"
            value={weight}
            onChange={setWeight}
            placeholder="55"
          />
          <Field
            label="ส่วนสูง"
            unit="เซนติเมตร"
            value={height}
            onChange={setHeight}
            placeholder="165"
          />
        </div>

        <div className="mt-8 border-t border-navy/10 pt-8">
          {result ? (
            <ResultPanel bmi={result.bmi} category={result.category} />
          ) : (
            <EmptyPanel hasInput={hasInput} />
          )}
        </div>

        {hasInput && (
          <button
            type="button"
            onClick={() => {
              setWeight("");
              setHeight("");
            }}
            className="mt-7 min-h-[44px] w-full rounded-full border border-navy/15 bg-transparent text-sm font-medium tracking-wide text-navy/70 transition hover:border-gold-500 hover:text-navy active:bg-navy/5"
          >
            เริ่มใหม่
          </button>
        )}
      </section>

      <footer className="mt-auto pt-10 text-center text-[11px] leading-relaxed text-navy/40">
        เกณฑ์อ้างอิงสำหรับคนเอเชีย (Asia-Pacific)
        <br />
        ผลลัพธ์เป็นเพียงแนวทางเบื้องต้น ไม่ทดแทนการวินิจฉัยทางการแพทย์
      </footer>
    </main>
  );
}

function Field({
  label,
  unit,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between">
        <span className="text-sm font-medium text-navy">{label}</span>
        <span className="text-[11px] uppercase tracking-wider text-navy/45">
          {unit}
        </span>
      </span>
      <input
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        min="0"
        step="0.1"
        className="block w-full rounded-2xl border border-navy/15 bg-white px-5 py-4 font-serif text-2xl font-medium text-navy outline-none transition placeholder:font-serif placeholder:text-navy/25 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/25 sm:text-3xl"
      />
    </label>
  );
}

function ResultPanel({ bmi, category }: { bmi: number; category: Category }) {
  const meta = CATEGORY_META[category];
  return (
    <div className="text-center">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-navy/45">
        BMI ของคุณ
      </p>
      <p className="font-serif text-6xl font-medium leading-none text-navy sm:text-7xl">
        {bmi.toFixed(1)}
      </p>

      <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-4 py-1.5">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold-500" />
        <span className="text-sm font-semibold tracking-wide text-gold-700">
          {meta.label}
        </span>
        <span className="text-[11px] tracking-wide text-gold-600/70">
          · BMI {meta.range}
        </span>
      </div>

      <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-navy/70">
        {meta.description}
      </p>

      <BmiScale bmi={bmi} />
    </div>
  );
}

function EmptyPanel({ hasInput }: { hasInput: boolean }) {
  return (
    <div className="text-center">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-navy/40">
        BMI ของคุณ
      </p>
      <p className="font-serif text-6xl font-medium leading-none text-navy/15 sm:text-7xl">
        —
      </p>
      <p className="mt-5 text-sm text-navy/45">
        {hasInput ? "กรอกข้อมูลให้ครบ" : "รอข้อมูลของคุณ"}
      </p>
    </div>
  );
}

function BmiScale({ bmi }: { bmi: number }) {
  const min = 15;
  const max = 35;
  const span = max - min;
  const clamped = Math.max(min, Math.min(max, bmi));
  const percent = ((clamped - min) / span) * 100;

  const segments: Array<{ to: number; className: string }> = [
    { to: 18.5, className: "bg-sky-200/70" },
    { to: 23, className: "bg-emerald-300/70" },
    { to: 25, className: "bg-amber-300/70" },
    { to: max, className: "bg-rose-300/70" },
  ];

  let cursor = min;
  return (
    <div className="mx-auto mt-8 max-w-xs">
      <div className="relative h-2 overflow-hidden rounded-full bg-navy/5">
        <div className="absolute inset-0 flex">
          {segments.map((seg, i) => {
            const width = ((seg.to - cursor) / span) * 100;
            cursor = seg.to;
            return (
              <div
                key={i}
                className={seg.className}
                style={{ width: `${width}%` }}
              />
            );
          })}
        </div>
        <div
          className="absolute top-1/2 h-4 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy shadow-[0_0_0_2px_#F5EFE6]"
          style={{ left: `${percent}%` }}
          aria-hidden
        />
      </div>
      <div className="mt-2 flex justify-between text-[10px] tracking-wide text-navy/40">
        <span>15</span>
        <span>18.5</span>
        <span>23</span>
        <span>25</span>
        <span>35+</span>
      </div>
    </div>
  );
}
