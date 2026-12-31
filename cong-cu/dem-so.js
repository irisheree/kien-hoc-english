/* Học đếm số và game phản xạ, lấy từ kien-hoc-english/dem-so và nạp thẳng vào trang kế hoạch */
/* =========================================================
   Kiến Học Tập — Modular Numbers Engine (English & Chinese)
   Supports:
   - Integers (0 -> 99,999,999,999) with Chinese 一 tone sandhi & 两
   - Math & Measurement: Negative, Degrees/Temp, Decimals, Fractions, Percentages, Ordinals
   - Daily Life & Traps: Prices, Phone Numbers (幺 yāo), Years, Time, Confusing Traps
   ========================================================= */

window.NumberEngine = (function () {
  const MAX_SUPPORTED = 99999999999;

  const EN_ONES = [
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen"
  ];
  const EN_TENS = [
    "", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"
  ];
  const EN_ORDINALS_SPECIAL = {
    1: "first", 2: "second", 3: "third", 5: "fifth", 8: "eighth",
    9: "ninth", 12: "twelfth"
  };

  function enUnder1000(n) {
    if (n < 20) return EN_ONES[n];
    if (n < 100) {
      const t = Math.floor(n / 10);
      const o = n % 10;
      return o === 0 ? EN_TENS[t] : `${EN_TENS[t]}-${EN_ONES[o]}`;
    }
    const h = Math.floor(n / 100);
    const rem = n % 100;
    return rem === 0 ? `${EN_ONES[h]} hundred` : `${EN_ONES[h]} hundred ${enUnder1000(rem)}`;
  }

  function numberToEnglish(n) {
    if (n < 0) return `minus ${numberToEnglish(Math.abs(n))}`;
    n = Math.floor(Math.max(0, Math.min(MAX_SUPPORTED, Number(n) || 0)));
    if (n === 0) return "zero";

    const units = [
      { val: 1e9, name: "billion" },
      { val: 1e6, name: "million" },
      { val: 1e3, name: "thousand" }
    ];
    const parts = [];
    let rem = n;
    for (const u of units) {
      if (rem >= u.val) {
        const q = Math.floor(rem / u.val);
        parts.push(`${enUnder1000(q)} ${u.name}`);
        rem = rem % u.val;
      }
    }
    if (rem > 0) parts.push(enUnder1000(rem));
    return parts.join(" ");
  }

  function numberToEnglishOrdinal(n) {
    n = Math.floor(Math.max(1, Number(n) || 1));
    if (EN_ORDINALS_SPECIAL[n]) return EN_ORDINALS_SPECIAL[n];
    if (n < 20) return `${EN_ONES[n]}th`;
    if (n === 100) return "one hundredth";
    if (n < 100) {
      const t = Math.floor(n / 10);
      const o = n % 10;
      if (o === 0) return EN_TENS[t].replace(/y$/, "ieth");
      return `${EN_TENS[t]}-${numberToEnglishOrdinal(o)}`;
    }
    return `${numberToEnglish(n)}th`;
  }

  function ordinalSuffix(n) {
    const mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
    const mod10 = n % 10;
    if (mod10 === 1) return `${n}st`;
    if (mod10 === 2) return `${n}nd`;
    if (mod10 === 3) return `${n}rd`;
    return `${n}th`;
  }

  /* ---------- Chinese Engine with Tone Sandhi for 一 & natural 两 ---------- */
  const ZH_DIGITS = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  const ZH_PINYIN = ["líng", "yī", "èr", "sān", "sì", "wǔ", "liù", "qī", "bā", "jiǔ"];

  // Tone sandhi for 一 before a unit:
  // Before 1st/2nd/3rd tone (千 qiān [1], 百 bǎi [3], 十 shí [2]) -> yì
  // Before 4th tone (万 wàn [4], 亿 yì [4]) -> yí
  function zhOnePinyin(nextTone) {
    if (nextTone === 4) return "yí";
    if (nextTone === 1 || nextTone === 2 || nextTone === 3) return "yì";
    return "yī";
  }

  function zhSection(n, isLeading, allowLiang) {
    const h = [];
    const p = [];
    const qian = Math.floor(n / 1000);
    const bai = Math.floor((n % 1000) / 100);
    const shi = Math.floor((n % 100) / 10);
    const ge = n % 10;

    let hasHigher = false;
    let pendingZero = false;

    if (qian > 0) {
      if (qian === 2 && allowLiang && isLeading) {
        h.push("两千");
        p.push("liǎngqiān");
      } else if (qian === 1) {
        h.push("一千");
        p.push(`${zhOnePinyin(1)}qiān`);
      } else {
        h.push(ZH_DIGITS[qian] + "千");
        p.push(ZH_PINYIN[qian] + "qiān");
      }
      hasHigher = true;
    }

    if (bai > 0) {
      if (bai === 1) {
        h.push("一百");
        p.push(`${zhOnePinyin(3)}bǎi`);
      } else {
        h.push(ZH_DIGITS[bai] + "百");
        p.push(ZH_PINYIN[bai] + "bǎi");
      }
      hasHigher = true;
    } else if (hasHigher && (shi > 0 || ge > 0)) {
      pendingZero = true;
    }

    if (shi > 0) {
      if (pendingZero) {
        h.push("零");
        p.push("líng");
        pendingZero = false;
      }
      if (shi === 1 && !hasHigher && isLeading) {
        h.push("十");
        p.push("shí");
      } else if (shi === 1) {
        h.push("一十");
        p.push("yīshí");
      } else {
        h.push(ZH_DIGITS[shi] + "十");
        p.push(ZH_PINYIN[shi] + "shí");
      }
      hasHigher = true;
    } else if (hasHigher && ge > 0) {
      pendingZero = true;
    }

    if (ge > 0) {
      if (pendingZero) {
        h.push("零");
        p.push("líng");
      }
      h.push(ZH_DIGITS[ge]);
      p.push(ZH_PINYIN[ge]);
    }

    return { hanzi: h.join(""), pinyin: p.join(" ") };
  }

  function numberToChinese(n, allowLiang = true) {
    if (n < 0) {
      const pos = numberToChinese(Math.abs(n), allowLiang);
      return { hanzi: "负" + pos.hanzi, pinyin: "fù " + pos.pinyin };
    }
    n = Math.floor(Math.max(0, Math.min(MAX_SUPPORTED, Number(n) || 0)));
    if (n === 0) return { hanzi: "零", pinyin: "líng" };

    const yi = Math.floor(n / 1e8);
    const wan = Math.floor((n % 1e8) / 1e4);
    const ge = n % 1e4;

    const hParts = [];
    const pParts = [];

    if (yi > 0) {
      if (yi === 1) {
        hParts.push("一亿");
        pParts.push(`${zhOnePinyin(4)} yì`);
      } else if (yi === 2 && allowLiang) {
        hParts.push("两亿");
        pParts.push("liǎng yì");
      } else {
        const s = zhSection(yi, true, false);
        hParts.push(s.hanzi + "亿");
        pParts.push(s.pinyin + " yì");
      }
    }

    if (wan > 0) {
      if (yi > 0 && wan < 1000) {
        hParts.push("零");
        pParts.push("líng");
      }
      if (wan === 1 && yi === 0) {
        hParts.push("一万");
        pParts.push(`${zhOnePinyin(4)} wàn`);
      } else if (wan === 2 && yi === 0 && allowLiang) {
        hParts.push("两万");
        pParts.push("liǎng wàn");
      } else {
        const s = zhSection(wan, yi === 0, false);
        hParts.push(s.hanzi + "万");
        pParts.push(s.pinyin + " wàn");
      }
    } else if (yi > 0 && ge > 0) {
      hParts.push("零");
      pParts.push("líng");
    }

    if (ge > 0) {
      if (wan > 0 && ge < 1000) {
        hParts.push("零");
        pParts.push("líng");
      }
      const s = zhSection(ge, yi === 0 && wan === 0, allowLiang && yi === 0 && wan === 0);
      hParts.push(s.hanzi);
      pParts.push(s.pinyin);
    }

    return { hanzi: hParts.join(""), pinyin: pParts.join(" ") };
  }

  /* ---------- Specialized Converters ---------- */
  function formatNum(n) {
    return Number(n).toLocaleString("vi-VN");
  }

  function decimalToWords(numStr) {
    const clean = String(numStr).replace(",", ".");
    const isNeg = clean.startsWith("-");
    const absStr = isNeg ? clean.slice(1) : clean;
    const [intPart, decPart = ""] = absStr.split(".");
    const intVal = Number(intPart) || 0;

    const enInt = numberToEnglish(intVal);
    const enDec = decPart.split("").map((d) => EN_ONES[Number(d)]).join(" ");
    const en = `${isNeg ? "minus " : ""}${enInt} point ${enDec}`;

    const zhInt = numberToChinese(intVal, false);
    const zhDecH = decPart.split("").map((d) => ZH_DIGITS[Number(d)]).join("");
    const zhDecP = decPart.split("").map((d) => ZH_PINYIN[Number(d)]).join(" ");
    const zhHanzi = `${isNeg ? "负" : ""}${zhInt.hanzi}点${zhDecH}`;
    const zhPinyin = `${isNeg ? "fù " : ""}${zhInt.pinyin} diǎn ${zhDecP}`;

    return { en, zhHanzi, zhPinyin };
  }

  function fractionToWords(num, den) {
    // English
    let enDen = "";
    if (den === 2) enDen = num === 1 ? "half" : "halves";
    else if (den === 4) enDen = num === 1 ? "quarter" : "quarters";
    else {
      const ord = numberToEnglishOrdinal(den);
      enDen = num === 1 ? ord : `${ord}s`;
    }
    const en = `${numberToEnglish(num)} ${enDen}`;

    // Chinese: Denominator + 分之 + Numerator
    const zhD = numberToChinese(den, false);
    const zhN = numberToChinese(num, false);
    const zhHanzi = `${zhD.hanzi}分之${zhN.hanzi}`;
    const zhPinyin = `${zhD.pinyin} fēn zhī ${zhN.pinyin}`;

    return { en, zhHanzi, zhPinyin };
  }

  function percentToWords(valStr) {
    const clean = String(valStr).replace(",", ".");
    if (clean.includes(".")) {
      const d = decimalToWords(clean);
      return {
        en: `${d.en} percent`,
        zhHanzi: `百分之${d.zhHanzi}`,
        zhPinyin: `bǎi fēn zhī ${d.zhPinyin}`
      };
    }
    const n = Number(clean);
    const zh = numberToChinese(n, false);
    return {
      en: `${numberToEnglish(n)} percent`,
      zhHanzi: `百分之${zh.hanzi}`,
      zhPinyin: `bǎi fēn zhī ${zh.pinyin}`
    };
  }

  function degreeToWords(val, isTemp) {
    const isNeg = val < 0;
    const absVal = Math.abs(val);
    const isDec = String(absVal).includes(".");
    const unitEn = isTemp ? (absVal === 1 ? "degree Celsius" : "degrees Celsius") : (absVal === 1 ? "degree" : "degrees");

    let en = "";
    let zhHanzi = "";
    let zhPinyin = "";

    if (isDec) {
      const d = decimalToWords(String(absVal));
      en = `${isNeg ? "minus " : ""}${d.en} ${unitEn}`;
      zhHanzi = `${isNeg ? (isTemp ? "零下" : "负") : ""}${d.zhHanzi}度`;
      zhPinyin = `${isNeg ? (isTemp ? "língxià " : "fù ") : ""}${d.zhPinyin} dù`;
    } else {
      en = `${isNeg ? "minus " : ""}${numberToEnglish(absVal)} ${unitEn}`;
      const zh = numberToChinese(absVal, false);
      zhHanzi = `${isNeg ? (isTemp ? "零下" : "负") : ""}${zh.hanzi}度`;
      zhPinyin = `${isNeg ? (isTemp ? "língxià " : "fù ") : ""}${zh.pinyin} dù`;
    }
    return { en, zhHanzi, zhPinyin };
  }

  function yearToWords(year) {
    // English: 1999 -> nineteen ninety-nine, 2005 -> two thousand five, 2026 -> twenty twenty-six
    let en = "";
    if (year >= 2000 && year <= 2009) {
      en = numberToEnglish(year);
    } else {
      const first = Math.floor(year / 100);
      const second = year % 100;
      if (second === 0) en = `${numberToEnglish(first)} hundred`;
      else if (second < 10) en = `${numberToEnglish(first)} oh ${numberToEnglish(second)}`;
      else en = `${numberToEnglish(first)} ${numberToEnglish(second)}`;
    }
    // Chinese: digit by digit + 年
    const digits = String(year).split("").map(Number);
    const zhHanzi = digits.map((d) => ZH_DIGITS[d]).join("") + "年";
    const zhPinyin = digits.map((d) => ZH_PINYIN[d]).join(" ") + " nián";
    return { en, zhHanzi, zhPinyin };
  }

  function timeToWords(h, m) {
    // English
    let en = "";
    const nextH = (h % 12) + 1;
    const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
    if (m === 0) en = `${numberToEnglish(h12)} o'clock`;
    else if (m === 15) en = `quarter past ${numberToEnglish(h12)}`;
    else if (m === 30) en = `half past ${numberToEnglish(h12)}`;
    else if (m === 45) en = `quarter to ${numberToEnglish(nextH)}`;
    else if (m < 10) en = `${numberToEnglish(h12)} oh ${numberToEnglish(m)}`;
    else en = `${numberToEnglish(h12)} ${numberToEnglish(m)}`;

    // Chinese
    const zhH = h === 2 ? { hanzi: "两", pinyin: "liǎng" } : numberToChinese(h, false);
    let zhHanzi = "";
    let zhPinyin = "";
    if (m === 0) {
      zhHanzi = `${zhH.hanzi}点`;
      zhPinyin = `${zhH.pinyin} diǎn`;
    } else if (m === 15) {
      zhHanzi = `${zhH.hanzi}点一刻`;
      zhPinyin = `${zhH.pinyin} diǎn yí kè`;
    } else if (m === 30) {
      zhHanzi = `${zhH.hanzi}点半`;
      zhPinyin = `${zhH.pinyin} diǎn bàn`;
    } else if (m < 10) {
      const zm = numberToChinese(m, false);
      zhHanzi = `${zhH.hanzi}点零${zm.hanzi}分`;
      zhPinyin = `${zhH.pinyin} diǎn líng ${zm.pinyin} fēn`;
    } else {
      const zm = numberToChinese(m, false);
      zhHanzi = `${zhH.hanzi}点${zm.hanzi}分`;
      zhPinyin = `${zhH.pinyin} diǎn ${zm.pinyin} fēn`;
    }
    return { en, zhHanzi, zhPinyin };
  }

  function priceToWords(dollars, cents) {
    // English: $3.50 -> three fifty; $12.00 -> twelve dollars
    let en = "";
    if (cents === 0) {
      en = `${numberToEnglish(dollars)} ${dollars === 1 ? "dollar" : "dollars"}`;
    } else {
      const cWord = cents < 10 ? `oh ${numberToEnglish(cents)}` : numberToEnglish(cents);
      en = `${numberToEnglish(dollars)} ${cWord}`;
    }

    // Chinese: ¥3.50 -> 三块五; ¥25.00 -> 二十五块; ¥2.50 -> 两块五
    const zhD = dollars === 2 ? { hanzi: "两", pinyin: "liǎng" } : numberToChinese(dollars, false);
    let zhHanzi = "";
    let zhPinyin = "";
    if (cents === 0) {
      zhHanzi = `${zhD.hanzi}块`;
      zhPinyin = `${zhD.pinyin} kuài`;
    } else if (cents % 10 === 0) {
      const jiao = cents / 10;
      zhHanzi = `${zhD.hanzi}块${ZH_DIGITS[jiao]}`;
      zhPinyin = `${zhD.pinyin} kuài ${ZH_PINYIN[jiao]}`;
    } else {
      const jiao = Math.floor(cents / 10);
      const fen = cents % 10;
      zhHanzi = `${zhD.hanzi}块${ZH_DIGITS[jiao]}毛${ZH_DIGITS[fen]}`;
      zhPinyin = `${zhD.pinyin} kuài ${ZH_PINYIN[jiao]} máo ${ZH_PINYIN[fen]}`;
    }
    return { en, zhHanzi, zhPinyin };
  }

  const EN_MONTHS = [
    "", "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function dateToWords(day, month, year) {
    const enMonth = EN_MONTHS[month] || "";
    const enDay = numberToEnglishOrdinal(day);
    const en = year
      ? `${enMonth} ${enDay}, ${yearToWords(year).en}`
      : `${enMonth} ${enDay}`;

    const zhM = numberToChinese(month, false);
    const zhD = numberToChinese(day, false);
    let zhHanzi = `${zhM.hanzi}月${zhD.hanzi}号`;
    let zhPinyin = `${zhM.pinyin} yuè ${zhD.pinyin} hào`;
    if (year) {
      const y = yearToWords(year);
      zhHanzi = `${y.zhHanzi}${zhHanzi}`;
      zhPinyin = `${y.zhPinyin} ${zhPinyin}`;
    }
    return { en, zhHanzi, zhPinyin };
  }

  function powerToWords(base, exp) {
    const enBase = numberToEnglish(base);
    let en = "";
    if (exp === 2) en = `${enBase} squared`;
    else if (exp === 3) en = `${enBase} cubed`;
    else en = `${enBase} to the ${numberToEnglishOrdinal(exp)} power`;

    const zhB = numberToChinese(base, false);
    const zhE = numberToChinese(exp, false);
    let zhHanzi = "";
    let zhPinyin = "";
    if (exp === 2) {
      zhHanzi = `${zhB.hanzi}的平方`;
      zhPinyin = `${zhB.pinyin} de píngfāng`;
    } else if (exp === 3) {
      zhHanzi = `${zhB.hanzi}的立方`;
      zhPinyin = `${zhB.pinyin} de lìfāng`;
    } else {
      zhHanzi = `${zhB.hanzi}的${zhE.hanzi}次方`;
      zhPinyin = `${zhB.pinyin} de ${zhE.pinyin} cìfāng`;
    }
    return { en, zhHanzi, zhPinyin };
  }

  function phoneToWords(digitsStr) {
    const clean = digitsStr.replace(/\D/g, "");
    const digits = clean.split("").map(Number);
    const en = digits.map((d) => (d === 0 ? "oh" : EN_ONES[d])).join(" ");
    const zhHanzi = digits.map((d) => (d === 1 ? "幺" : ZH_DIGITS[d])).join("");
    const zhPinyin = digits.map((d) => (d === 1 ? "yāo" : ZH_PINYIN[d])).join(" ");
    return { en, zhHanzi, zhPinyin };
  }

  /* ---------- Universal Quick Parser (for Quick Try Bar) ---------- */
  function parseAnyInput(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;

    // Ratio e.g. 3:1 (not time like 14:30 if user types small ratio, keep quick parser smart: e.g. 3:1 or 2:0)
    // Power e.g. 5^2 or 2^3
    const powM = s.match(/^(\d{1,2})\s*\^\s*(\d{1,2})$/);
    if (powM) {
      const base = Number(powM[1]);
      const exp = Number(powM[2]);
      const w = powerToWords(base, exp);
      return { display: `${base}^${exp}`, ...w, note: "Lũy thừa" };
    }

    // Ordinal e.g. 1st, 2nd, 21st, 100th
    const ordM = s.match(/^(\d{1,3})(st|nd|rd|th)$/i);
    if (ordM) {
      const val = Math.max(1, Math.min(100, Number(ordM[1])));
      const zh = numberToChinese(val, false);
      return {
        display: ordinalSuffix(val),
        en: numberToEnglishOrdinal(val),
        zhHanzi: `第${zh.hanzi}`,
        zhPinyin: `dì ${zh.pinyin}`,
        note: "Số thứ tự"
      };
    }

    // Full date e.g. 15/08/2026 or 15-08-2026
    const dateFullM = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (dateFullM) {
      const d = Number(dateFullM[1]);
      const m = Number(dateFullM[2]);
      const y = Number(dateFullM[3]);
      if (d >= 1 && d <= 31 && m >= 1 && m <= 12 && y >= 1000 && y <= 2999) {
        const w = dateToWords(d, m, y);
        const disp = `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
        return { display: disp, ...w, note: "Ngày tháng năm" };
      }
    }

    // Fraction e.g. 3/4
    const fracM = s.match(/^(\d{1,3})\s*\/\s*(\d{1,3})$/);
    if (fracM) {
      const num = Number(fracM[1]);
      const den = Number(fracM[2]);
      if (den > 0) {
        const w = fractionToWords(num, den);
        return { display: `${num}/${den}`, ...w, note: "Phân số" };
      }
    }

    // Temperature e.g. -5C or 37.5°C
    const tempM = s.match(/^(-?\d+(?:[.,]\d+)?)\s*°?\s*[cC]$/);
    if (tempM) {
      const val = Number(tempM[1].replace(",", "."));
      const w = degreeToWords(val, true);
      return { display: `${tempM[1].replace(",", ".")}°C`, ...w, note: "Nhiệt độ (°C)" };
    }

    // Percentage e.g. 25% or 12.5%
    const pctM = s.match(/^(\d+(?:[.,]\d+)?)\s*%$/);
    if (pctM) {
      const w = percentToWords(pctM[1]);
      return { display: `${pctM[1].replace(",", ".")}%`, ...w, note: "Phần trăm" };
    }

    // Decimal e.g. -3.14 or 3,14
    const decM = s.match(/^(-?\d+)[.,](\d{1,4})$/);
    if (decM) {
      const norm = `${decM[1]}.${decM[2]}`;
      const w = decimalToWords(norm);
      return { display: norm, ...w, note: "Số thập phân" };
    }

    // Negative integer e.g. -15
    const negM = s.match(/^-(\d{1,11})$/);
    if (negM) {
      const val = -Number(negM[1]);
      const zh = numberToChinese(val);
      return { display: `-${formatNum(Number(negM[1]))}`, en: numberToEnglish(val), zhHanzi: zh.hanzi, zhPinyin: zh.pinyin, note: "Số âm" };
    }

    // Plain integer
    const intClean = s.replace(/[\s.,_]/g, "");
    if (/^\d+$/.test(intClean)) {
      const val = Math.min(MAX_SUPPORTED, Number(intClean));
      const zh = numberToChinese(val);
      return { display: formatNum(val), en: numberToEnglish(val), zhHanzi: zh.hanzi, zhPinyin: zh.pinyin, note: "Số nguyên" };
    }

    return null;
  }

  /* ---------- Random Helpers & Smart Distractors ---------- */
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickRandomInRange(min, max) {
    const span = max - min;
    if (span <= 1000) return randInt(min, max);
    if (Math.random() < 0.78) {
      const safeMin = Math.max(1, min);
      const logVal = Math.log10(safeMin) + Math.random() * (Math.log10(max) - Math.log10(safeMin));
      const raw = Math.pow(10, logVal);
      const mag = Math.pow(10, Math.max(0, Math.floor(Math.log10(raw)) - randInt(1, 2)));
      const rounded = Math.round(raw / mag) * mag;
      if (rounded >= min && rounded <= max) return rounded;
    }
    return randInt(min, max);
  }

  function makeIntDistractors(answer, min, max, count) {
    const set = new Set([answer]);
    const candidates = [];
    const addCand = (val) => {
      const v = Math.floor(val);
      if (Number.isFinite(v) && v >= min && v <= max && v !== answer) candidates.push(v);
    };

    const str = String(Math.abs(answer));
    const len = str.length;

    if (answer >= 13 && answer <= 19) {
      addCand((answer - 10) * 10);
      addCand(answer - 10);
    }
    if (answer >= 20 && answer <= 90 && answer % 10 === 0) {
      addCand(10 + answer / 10);
    }

    addCand(answer * 10);
    if (Math.abs(answer) >= 10) addCand(Math.trunc(answer / 10));
    addCand(answer * 100);
    if (Math.abs(answer) >= 100) addCand(Math.trunc(answer / 100));

    if (len >= 2) {
      for (let i = 0; i < len - 1; i++) {
        if (str[i] !== str[i + 1]) {
          const arr = str.split("");
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          if (arr[0] !== "0") addCand((answer < 0 ? -1 : 1) * Number(arr.join("")));
        }
      }
      const lead = Number(str[0]);
      const mag = Math.pow(10, len - 1);
      for (let p = 0; p < len - 1; p++) {
        const place = Math.pow(10, p);
        const digitAtP = Math.floor(Math.abs(answer) / place) % 10;
        addCand(answer + place);
        addCand(answer - place);
        if (digitAtP === 0) addCand(answer + (answer < 0 ? -1 : 1) * lead * place);
        else addCand(answer - (answer < 0 ? -1 : 1) * digitAtP * place);
      }
      for (const d of [-2, -1, 1, 2]) {
        const newLead = lead + d;
        if (newLead >= 1 && newLead <= 9) addCand(answer + (answer < 0 ? -1 : 1) * d * mag);
      }
    } else {
      for (const d of [-2, -1, 1, 2, 3, -3]) addCand(answer + d);
    }

    for (const c of shuffleArr(candidates)) {
      if (set.size >= count) break;
      set.add(c);
    }
    let attempts = 0;
    while (set.size < count && attempts < 100) {
      attempts++;
      const step = Math.max(1, Math.pow(10, Math.max(0, len - 2)));
      const cand = answer + randInt(-9, 9) * step;
      if (cand >= min && cand <= max) set.add(cand);
    }
    let fallback = min;
    while (set.size < count && fallback <= max) set.add(fallback++);
    return shuffleArr([...set]);
  }

  function makeItemFromInteger(n) {
    const zh = numberToChinese(n);
    const disp = n < 0 ? `-${formatNum(Math.abs(n))}` : formatNum(n);
    return {
      key: String(n),
      display: disp,
      numericValue: n,
      enText: numberToEnglish(n),
      zhHanzi: zh.hanzi,
      zhPinyin: zh.pinyin,
      inputHint: n < 0 ? "Gõ số âm kèm dấu trừ (VD: -15)" : "Gõ con số bạn nghe được (VD: 12500)",
      matchInput: (raw) => {
        const cleaned = raw.trim().replace(/[\s.,_]/g, "");
        return /^-?\d+$/.test(cleaned) && Number(cleaned) === n;
      }
    };
  }

  /* ---------- Unified Round Generator for ALL Topics ---------- */
  function generateQuestion(topic, opts = {}) {
    const count = opts.optionCount || 4;
    const min = opts.min ?? 1;
    const max = opts.max ?? 100;

    if (topic === "math_mix") {
      const pool = ["negative", "degree", "decimal", "fraction", "percent", "ordinal", "measure", "math_ops", "power", "roman"];
      return generateQuestion(pool[randInt(0, pool.length - 1)], opts);
    }

    if (topic === "life_mix") {
      const pool = ["price", "phone", "date", "year", "time", "ratio", "times", "discount", "approx", "room_floor", "traps"];
      return generateQuestion(pool[randInt(0, pool.length - 1)], opts);
    }

    // 1. Standard Integers (1 -> 99 Billion)
    if (topic === "integer") {
      const ans = pickRandomInRange(min, max);
      const nums = makeIntDistractors(ans, min, max, count);
      return {
        answer: makeItemFromInteger(ans),
        options: nums.map(makeItemFromInteger)
      };
    }

    // 2. Confusing Traps (4/10/14/40, 13/30, 15/50...)
    if (topic === "traps") {
      const trapSets = [
        [4, 10, 14, 40, 44, 41],
        [13, 30, 31, 33, 3, 14],
        [15, 50, 51, 55, 5, 14],
        [16, 60, 61, 66, 17, 70],
        [17, 70, 71, 77, 16, 60],
        [18, 80, 81, 88, 19, 90],
        [19, 90, 91, 99, 18, 80],
        [200, 2000, 20000, 200000, 2200, 2020]
      ];
      const chosenSet = trapSets[randInt(0, trapSets.length - 1)];
      const ans = chosenSet[randInt(0, Math.min(3, chosenSet.length - 1))];
      const optsNums = shuffleArr([ans, ...shuffleArr(chosenSet.filter((x) => x !== ans)).slice(0, count - 1)]);
      return {
        answer: makeItemFromInteger(ans),
        options: optsNums.map(makeItemFromInteger)
      };
    }

    // 3. Negative Numbers (-1 -> -999)
    if (topic === "negative") {
      const absAns = Math.random() < 0.65 ? randInt(1, 99) : randInt(100, 999);
      const ans = -absAns;
      const cands = new Set([ans, absAns]); // Always include positive trap!
      const near = makeIntDistractors(absAns, 1, 999, count + 2);
      for (const n of near) {
        if (cands.size >= count) break;
        cands.add(-n);
      }
      const list = shuffleArr([...cands].slice(0, count));
      return {
        answer: makeItemFromInteger(ans),
        options: list.map(makeItemFromInteger)
      };
    }

    // 4. Degrees & Temperatures (°C and °)
    if (topic === "degree") {
      const isTemp = Math.random() < 0.72;
      let val;
      if (isTemp) {
        const pool = [-25, -18, -15, -12, -8, -5, -3, -1, 0, 5, 12, 18, 24, 30, 36.5, 37.5, 38.5, 40];
        val = pool[randInt(0, pool.length - 1)];
      } else {
        const pool = [15, 30, 45, 60, 90, 120, 135, 180, 270, 360];
        val = pool[randInt(0, pool.length - 1)];
      }
      const makeDeg = (v) => {
        const w = degreeToWords(v, isTemp);
        const unit = isTemp ? "°C" : "°";
        return {
          key: `${v}${unit}`,
          display: `${v}${unit}`,
          numericValue: v,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: isTemp ? "Gõ số độ (VD: -5 hoặc 37.5)" : "Gõ số góc độ (VD: 90)",
          matchInput: (raw) => {
            const c = raw.trim().toLowerCase().replace(/[°c\s]/g, "").replace(",", ".");
            return c !== "" && !Number.isNaN(Number(c)) && Number(c) === v;
          }
        };
      };
      const cands = new Set([val]);
      if (val !== 0) cands.add(-val); // Sign trap!
      const deltas = isTemp ? [-10, -5, -1, 1, 5, 10] : [-30, -15, 15, 30, 45, 90];
      for (const d of shuffleArr(deltas)) {
        if (cands.size >= count) break;
        const cand = Number((val + d).toFixed(1));
        if (!isTemp && cand <= 0) continue;
        cands.add(cand);
      }
      while (cands.size < count) cands.add(isTemp ? randInt(-20, 42) : randInt(1, 12) * 30);
      return {
        answer: makeDeg(val),
        options: shuffleArr([...cands].slice(0, count)).map(makeDeg)
      };
    }

    // 5. Decimals
    if (topic === "decimal") {
      const intP = Math.random() < 0.4 ? 0 : randInt(1, 50);
      const decLen = Math.random() < 0.5 ? 1 : 2;
      const decStr = decLen === 1 ? String(randInt(1, 9)) : `${randInt(0, 9)}${randInt(1, 9)}`;
      const valStr = `${intP}.${decStr}`;
      const makeDec = (s) => {
        const w = decimalToWords(s);
        return {
          key: s,
          display: s,
          numericValue: Number(s),
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ số thập phân dùng dấu . hoặc , (VD: 3.14)",
          matchInput: (raw) => {
            const c = raw.trim().replace(",", ".").replace(/\s/g, "");
            return c !== "" && !Number.isNaN(Number(c)) && Number(c) === Number(s);
          }
        };
      };
      const cands = new Set([valStr]);
      // Swapped decimals / shifted dot traps
      if (decStr.length === 2 && decStr[0] !== decStr[1]) {
        cands.add(`${intP}.${decStr[1]}${decStr[0]}`);
      }
      cands.add(`${intP + 1}.${decStr}`);
      cands.add(`${Math.max(0, intP - 1)}.${decStr}`);
      cands.add(`${intP}.0${decStr[0]}`);
      cands.add(`${intP}.${randInt(1, 9)}${randInt(1, 9)}`);
      cands.add(`${intP}.${randInt(1, 9)}`);
      return {
        answer: makeDec(valStr),
        options: shuffleArr([...cands].slice(0, count)).map(makeDec)
      };
    }

    // 6. Fractions
    if (topic === "fraction") {
      const pairs = [
        [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5],
        [1, 6], [5, 6], [1, 8], [3, 8], [5, 8], [7, 8], [3, 10], [7, 10]
      ];
      const [num, den] = pairs[randInt(0, pairs.length - 1)];
      const makeFrac = (a, b) => {
        const w = fractionToWords(a, b);
        return {
          key: `${a}/${b}`,
          display: `${a}/${b}`,
          numericValue: a / b,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ dạng phân số dùng dấu / (VD: 3/4)",
          matchInput: (raw) => raw.trim().replace(/\s/g, "") === `${a}/${b}`
        };
      };
      const cands = new Map([[`${num}/${den}`, [num, den]]]);
      // Inverted trap! (e.g. 3/4 -> 4/3) — killer trap for Chinese!
      if (num !== den) cands.set(`${den}/${num}`, [den, num]);
      for (const [a, b] of shuffleArr(pairs)) {
        if (cands.size >= count) break;
        if (a === num || b === den) cands.set(`${a}/${b}`, [a, b]);
      }
      for (const [a, b] of shuffleArr(pairs)) {
        if (cands.size >= count) break;
        cands.set(`${a}/${b}`, [a, b]);
      }
      return {
        answer: makeFrac(num, den),
        options: shuffleArr([...cands.values()].slice(0, count)).map(([a, b]) => makeFrac(a, b))
      };
    }

    // 7. Percentages
    if (topic === "percent") {
      const pool = [5, 10, 12.5, 14, 15, 20, 25, 30, 33, 40, 50, 60, 75, 80, 90, 99, 100];
      const val = pool[randInt(0, pool.length - 1)];
      const makePct = (v) => {
        const w = percentToWords(String(v));
        return {
          key: `${v}%`,
          display: `${v}%`,
          numericValue: v,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ số phần trăm (VD: 25 hoặc 25%)",
          matchInput: (raw) => {
            const c = raw.trim().replace(/[%\s]/g, "").replace(",", ".");
            return c !== "" && !Number.isNaN(Number(c)) && Number(c) === v;
          }
        };
      };
      const cands = new Set([val]);
      if (val === 14) cands.add(40);
      if (val === 40) cands.add(14);
      if (val === 15) cands.add(50);
      if (val === 50) cands.add(15);
      for (const p of shuffleArr(pool)) {
        if (cands.size >= count) break;
        cands.add(p);
      }
      return {
        answer: makePct(val),
        options: shuffleArr([...cands].slice(0, count)).map(makePct)
      };
    }

    // 8. Ordinals (1st -> 100th)
    if (topic === "ordinal") {
      const pool = [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 20, 21, 22, 23, 30, 31, 40, 50, 60, 75, 90, 99, 100];
      const val = Math.random() < 0.7 ? pool[randInt(0, pool.length - 1)] : randInt(1, 100);
      const makeOrd = (n) => {
        const zh = numberToChinese(n, false);
        return {
          key: `${n}ord`,
          display: ordinalSuffix(n),
          numericValue: n,
          enText: numberToEnglishOrdinal(n),
          zhHanzi: `第${zh.hanzi}`,
          zhPinyin: `dì ${zh.pinyin}`,
          inputHint: "Gõ số thứ tự (VD: 3 hoặc 3rd, 21st)",
          matchInput: (raw) => {
            const c = raw.trim().toLowerCase().replace(/(st|nd|rd|th|\s)/g, "");
            return /^\d+$/.test(c) && Number(c) === n;
          }
        };
      };
      const nums = makeIntDistractors(val, 1, 100, count);
      return {
        answer: makeOrd(val),
        options: nums.map(makeOrd)
      };
    }

    // 9. Prices ($3.50 / ¥3.50)
    if (topic === "price") {
      const d = randInt(1, 95);
      const cPool = [0, 10, 20, 30, 50, 60, 80, 90, 25, 75];
      const c = cPool[randInt(0, cPool.length - 1)];
      const makePrice = (dl, ct) => {
        const w = priceToWords(dl, ct);
        const disp = `${dl}.${String(ct).padStart(2, "0")}`;
        const val = Number(disp);
        return {
          key: disp,
          display: disp,
          numericValue: val,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ giá tiền (VD: 25.80 hoặc 25.8)",
          matchInput: (raw) => {
            const cl = raw.trim().replace(/[$¥￥\s]/g, "").replace(",", ".");
            return cl !== "" && !Number.isNaN(Number(cl)) && Math.abs(Number(cl) - val) < 0.001;
          }
        };
      };
      const map = new Map([[`${d}.${c}`, [d, c]]]);
      map.set(`${d}.${(c + 30) % 100}`, [d, (c + 30) % 100]);
      map.set(`${d + 10}.${c}`, [d + 10, c]);
      map.set(`${Math.max(1, d - 1)}.${c}`, [Math.max(1, d - 1), c]);
      map.set(`${d}.${c === 50 ? 80 : 50}`, [d, c === 50 ? 80 : 50]);
      map.set(`${d + 1}.${c}`, [d + 1, c]);
      return {
        answer: makePrice(d, c),
        options: shuffleArr([...map.values()].slice(0, count)).map(([dl, ct]) => makePrice(dl, ct))
      };
    }

    // 10. Phone Numbers (6-digit chunks with 1 -> 幺 yāo!)
    if (topic === "phone") {
      const makePhoneStr = () => {
        // Ensure '1' and '0' appear frequently so learners practice yāo & oh!
        const prefixes = ["138", "186", "091", "150", "171", "012"];
        const p1 = prefixes[randInt(0, prefixes.length - 1)];
        const p2 = `${randInt(0, 9)}${randInt(0, 9)}${randInt(0, 9)}`;
        return `${p1} ${p2}`;
      };
      const ansStr = makePhoneStr();
      const makePhone = (s) => {
        const clean = s.replace(/\s/g, "");
        const w = phoneToWords(clean);
        return {
          key: clean,
          display: s,
          numericValue: Number(clean),
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ liền 6 chữ số bạn nghe được (VD: 138019)",
          matchInput: (raw) => raw.replace(/\D/g, "") === clean
        };
      };
      const set = new Set([ansStr]);
      const baseClean = ansStr.replace(/\s/g, "");
      // Mutate 1 digit (especially 1 <-> 7 trap!)
      while (set.size < count) {
        const arr = baseClean.split("");
        const pos = randInt(0, arr.length - 1);
        if (arr[pos] === "1") arr[pos] = "7";
        else if (arr[pos] === "7") arr[pos] = "1";
        else arr[pos] = String((Number(arr[pos]) + randInt(1, 3)) % 10);
        set.add(`${arr.slice(0, 3).join("")} ${arr.slice(3).join("")}`);
      }
      return {
        answer: makePhone(ansStr),
        options: shuffleArr([...set]).map(makePhone)
      };
    }

    // 11. Years (1945 -> 2035)
    if (topic === "year") {
      const ans = randInt(1945, 2035);
      const makeYear = (y) => {
        const w = yearToWords(y);
        return {
          key: String(y),
          display: String(y),
          numericValue: y,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ năm gồm 4 chữ số (VD: 1999)",
          matchInput: (raw) => raw.replace(/\D/g, "") === String(y)
        };
      };
      const nums = makeIntDistractors(ans, 1900, 2099, count);
      return {
        answer: makeYear(ans),
        options: nums.map(makeYear)
      };
    }

    // 12. Time (HH:MM)
    if (topic === "time") {
      const h = randInt(1, 12);
      const mPool = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
      const m = mPool[randInt(0, mPool.length - 1)];
      const makeTime = (hr, mn) => {
        const w = timeToWords(hr, mn);
        const disp = `${hr}:${String(mn).padStart(2, "0")}`;
        return {
          key: disp,
          display: disp,
          numericValue: hr * 60 + mn,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ giờ dạng HH:MM (VD: 3:15 hoặc 03:15)",
          matchInput: (raw) => {
            const mt = raw.trim().match(/^0?(\d{1,2})\s*[:hH.]\s*(\d{1,2})$/);
            if (!mt) return false;
            return Number(mt[1]) === hr && Number(mt[2]) === mn;
          }
        };
      };
      const map = new Map([[`${h}:${m}`, [h, m]]]);
      map.set(`${h}:${(m + 15) % 60}`, [h, (m + 15) % 60]);
      map.set(`${h}:${(m + 30) % 60}`, [h, (m + 30) % 60]);
      map.set(`${(h % 12) + 1}:${m}`, [(h % 12) + 1, m]);
      map.set(`${h === 1 ? 12 : h - 1}:${m}`, [h === 1 ? 12 : h - 1, m]);
      map.set(`${h}:${(m + 45) % 60}`, [h, (m + 45) % 60]);
      return {
        answer: makeTime(h, m),
        options: shuffleArr([...map.values()].slice(0, count)).map(([hr, mn]) => makeTime(hr, mn))
      };
    }

    // 13. Full Dates (DD/MM/YYYY)
    if (topic === "date") {
      const y = randInt(1985, 2030);
      const m = randInt(1, 12);
      const maxDay = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
      const d = randInt(1, maxDay);
      const makeDate = (dy, mo, yr) => {
        const w = dateToWords(dy, mo, yr);
        const disp = `${String(dy).padStart(2, "0")}/${String(mo).padStart(2, "0")}/${yr}`;
        return {
          key: disp,
          display: disp,
          numericValue: yr * 10000 + mo * 100 + dy,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: "Gõ dạng DD/MM/YYYY (VD: 15/08/2026)",
          matchInput: (raw) => {
            const mt = raw.trim().match(/^0?(\d{1,2})[\/\-.\s]0?(\d{1,2})[\/\-.\s](\d{4})$/);
            if (!mt) return false;
            return Number(mt[1]) === dy && Number(mt[2]) === mo && Number(mt[3]) === yr;
          }
        };
      };
      const map = new Map([[`${d}/${m}/${y}`, [d, m, y]]]);
      // Swap day & month trap if valid!
      if (d <= 12 && d !== m) map.set(`${m}/${d}/${y}`, [m, d, y]);
      map.set(`${Math.min(28, d + 1)}/${m}/${y}`, [Math.min(28, d + 1), m, y]);
      map.set(`${d}/${(m % 12) + 1}/${y}`, [d, (m % 12) + 1, y]);
      map.set(`${d}/${m}/${y + 1}`, [d, m, y + 1]);
      map.set(`${Math.max(1, d - 1)}/${m}/${y}`, [Math.max(1, d - 1), m, y]);
      map.set(`${d}/${m === 1 ? 12 : m - 1}/${y}`, [d, m === 1 ? 12 : m - 1, y]);
      return {
        answer: makeDate(d, m, y),
        options: shuffleArr([...map.values()].slice(0, count)).map(([dy, mo, yr]) => makeDate(dy, mo, yr))
      };
    }

    // 14. Measurements (km, m, cm, kg, L)
    if (topic === "measure") {
      const units = [
        { sym: "km", enSg: "kilometer", enPl: "kilometers", zh: "公里", py: "gōnglǐ", pool: [2, 5, 10, 15, 25, 42, 100, 1.5, 3.5] },
        { sym: "kg", enSg: "kilogram", enPl: "kilograms", zh: "公斤", py: "gōngjīn", pool: [2, 5, 12, 20, 50, 65, 75, 1.5, 2.5] },
        { sym: "cm", enSg: "centimeter", enPl: "centimeters", zh: "厘米", py: "límǐ", pool: [10, 15, 30, 50, 120, 165, 175, 180] },
        { sym: "m", enSg: "meter", enPl: "meters", zh: "米", py: "mǐ", pool: [2, 5, 10, 50, 100, 400, 1.8, 2.5] },
        { sym: "L", enSg: "liter", enPl: "liters", zh: "升", py: "shēng", pool: [1, 2, 3, 5, 10, 1.5, 2.5] }
      ];
      const u = units[randInt(0, units.length - 1)];
      const val = u.pool[randInt(0, u.pool.length - 1)];
      const makeMeas = (v, unitObj) => {
        const isDec = String(v).includes(".");
        let enNum, zhNum;
        if (isDec) {
          const d = decimalToWords(String(v));
          enNum = d.en;
          zhNum = { hanzi: d.zhHanzi, pinyin: d.zhPinyin };
        } else {
          enNum = numberToEnglish(v);
          zhNum = v === 2 ? { hanzi: "两", pinyin: "liǎng" } : numberToChinese(v, false);
        }
        const enUnit = v === 1 ? unitObj.enSg : unitObj.enPl;
        return {
          key: `${v}${unitObj.sym}`,
          display: `${v} ${unitObj.sym}`,
          numericValue: v,
          enText: `${enNum} ${enUnit}`,
          zhHanzi: `${zhNum.hanzi}${unitObj.zh}`,
          zhPinyin: `${zhNum.pinyin} ${unitObj.py}`,
          inputHint: `Gõ số kèm đơn vị hoặc chỉ số (VD: ${v} ${unitObj.sym})`,
          matchInput: (raw) => {
            const cl = raw.trim().toLowerCase().replace(/\s+/g, "").replace(",", ".");
            const numOnly = cl.replace(/[a-z]+$/i, "");
            return numOnly !== "" && !Number.isNaN(Number(numOnly)) && Number(numOnly) === v;
          }
        };
      };
      const cands = new Set([val]);
      for (const p of shuffleArr(u.pool)) {
        if (cands.size >= count) break;
        cands.add(p);
      }
      return {
        answer: makeMeas(val, u),
        options: shuffleArr([...cands].slice(0, count)).map((v) => makeMeas(v, u))
      };
    }

    // 15. Basic Math Operations (+, -, x, /) — compute the result!
    if (topic === "math_ops") {
      const opType = randInt(0, 3);
      let a, b, res, sym, enOp, zhOp, pyOp;
      if (opType === 0) {
        a = randInt(3, 45);
        b = randInt(2, 35);
        res = a + b;
        sym = "+"; enOp = "plus"; zhOp = "加"; pyOp = "jiā";
      } else if (opType === 1) {
        a = randInt(12, 60);
        b = randInt(2, a - 1);
        res = a - b;
        sym = "−"; enOp = "minus"; zhOp = "减"; pyOp = "jiǎn";
      } else if (opType === 2) {
        a = randInt(2, 12);
        b = randInt(2, 9);
        res = a * b;
        sym = "×"; enOp = "times"; zhOp = "乘"; pyOp = "chéng";
      } else {
        b = randInt(2, 9);
        res = randInt(2, 12);
        a = b * res;
        sym = "÷"; enOp = "divided by"; zhOp = "除以"; pyOp = "chúyǐ";
      }
      const zhA = numberToChinese(a, false);
      const zhB = numberToChinese(b, false);
      const ansItem = {
        key: String(res),
        display: String(res),
        numericValue: res,
        enText: `${numberToEnglish(a)} ${enOp} ${numberToEnglish(b)}`,
        zhHanzi: `${zhA.hanzi}${zhOp}${zhB.hanzi}`,
        zhPinyin: `${zhA.pinyin} ${pyOp} ${zhB.pinyin}`,
        inputHint: `Gõ kết quả của phép tính (VD: ${res})`,
        matchInput: (raw) => {
          const cl = raw.trim().replace(/[\s.,_]/g, "");
          return /^\d+$/.test(cl) && Number(cl) === res;
        }
      };
      const distNums = makeIntDistractors(res, 1, Math.max(100, res + 30), count);
      return {
        answer: ansItem,
        options: distNums.map((n) => (n === res ? ansItem : makeItemFromInteger(n)))
      };
    }

    // 16. Ratios & Sports Scores (e.g. 3:1, 2:0, 5:4)
    if (topic === "ratio") {
      const a = randInt(0, 12);
      const b = randInt(0, 12);
      const makeRatio = (x, y) => {
        const zhX = numberToChinese(x, false);
        const zhY = numberToChinese(y, false);
        return {
          key: `${x}:${y}`,
          display: `${x}:${y}`,
          numericValue: x * 100 + y,
          enText: `${numberToEnglish(x)} to ${numberToEnglish(y)}`,
          zhHanzi: `${zhX.hanzi}比${zhY.hanzi}`,
          zhPinyin: `${zhX.pinyin} bǐ ${zhY.pinyin}`,
          inputHint: "Gõ tỉ số dạng A:B (VD: 3:1)",
          matchInput: (raw) => {
            const mt = raw.trim().match(/^(\d{1,2})\s*[:\-]\s*(\d{1,2})$/);
            return Boolean(mt) && Number(mt[1]) === x && Number(mt[2]) === y;
          }
        };
      };
      const map = new Map([[`${a}:${b}`, [a, b]]]);
      if (a !== b) map.set(`${b}:${a}`, [b, a]); // Reversed score trap!
      map.set(`${a + 1}:${b}`, [a + 1, b]);
      map.set(`${a}:${b + 1}`, [a, b + 1]);
      map.set(`${Math.max(0, a - 1)}:${b}`, [Math.max(0, a - 1), b]);
      map.set(`${a}:${Math.max(0, b - 1)}`, [a, Math.max(0, b - 1)]);
      return {
        answer: makeRatio(a, b),
        options: shuffleArr([...map.values()].slice(0, count)).map(([x, y]) => makeRatio(x, y))
      };
    }

    // 17. Powers & Square Roots (e.g. 5², 2³, 10⁴, √9)
    if (topic === "power") {
      const items = [
        { k: "2^2", disp: "2²", val: 4, base: 2, exp: 2 },
        { k: "3^2", disp: "3²", val: 9, base: 3, exp: 2 },
        { k: "5^2", disp: "5²", val: 25, base: 5, exp: 2 },
        { k: "10^2", disp: "10²", val: 100, base: 10, exp: 2 },
        { k: "2^3", disp: "2³", val: 8, base: 2, exp: 3 },
        { k: "3^3", disp: "3³", val: 27, base: 3, exp: 3 },
        { k: "10^3", disp: "10³", val: 1000, base: 10, exp: 3 },
        { k: "2^4", disp: "2⁴", val: 16, base: 2, exp: 4 },
        { k: "10^4", disp: "10⁴", val: 10000, base: 10, exp: 4 },
        { k: "sqrt4", disp: "√4", val: 2, sqrt: 4 },
        { k: "sqrt9", disp: "√9", val: 3, sqrt: 9 },
        { k: "sqrt16", disp: "√16", val: 4, sqrt: 16 },
        { k: "sqrt25", disp: "√25", val: 5, sqrt: 25 },
        { k: "sqrt100", disp: "√100", val: 10, sqrt: 100 }
      ];
      const makePow = (it) => {
        if (it.sqrt) {
          const zh = numberToChinese(it.sqrt, false);
          return {
            key: it.k,
            display: it.disp,
            numericValue: it.val,
            enText: `square root of ${numberToEnglish(it.sqrt)}`,
            zhHanzi: `根号${zh.hanzi}`,
            zhPinyin: `gēnhào ${zh.pinyin}`,
            inputHint: `Gõ dạng sqrt${it.sqrt} hoặc √${it.sqrt}`,
            matchInput: (raw) => {
              const cl = raw.trim().toLowerCase().replace(/\s+/g, "");
              return cl === `√${it.sqrt}` || cl === `sqrt${it.sqrt}` || cl === String(it.sqrt);
            }
          };
        }
        const w = powerToWords(it.base, it.exp);
        return {
          key: it.k,
          display: it.disp,
          numericValue: it.val,
          enText: w.en,
          zhHanzi: w.zhHanzi,
          zhPinyin: w.zhPinyin,
          inputHint: `Gõ dạng mũ như ${it.base}^${it.exp}`,
          matchInput: (raw) => {
            const cl = raw.trim().replace(/\s+/g, "");
            return cl === `${it.base}^${it.exp}` || cl === it.disp;
          }
        };
      };
      const picked = shuffleArr(items).slice(0, count);
      return {
        answer: makePow(picked[0]),
        options: shuffleArr(picked).map(makePow)
      };
    }

    // 18. Multipliers / Frequency (1× once, 2× twice, 3× three times...)
    if (topic === "times") {
      const pool = [1, 2, 3, 4, 5, 6, 8, 10, 12, 20, 50, 100];
      const ans = pool[randInt(0, pool.length - 1)];
      const makeTimes = (n) => {
        let en = `${numberToEnglish(n)} times`;
        if (n === 1) en = "once";
        else if (n === 2) en = "twice";
        const zh = n === 2 ? { hanzi: "两", pinyin: "liǎng" } : numberToChinese(n, false);
        return {
          key: `${n}x`,
          display: `${n} lần`,
          numericValue: n,
          enText: en,
          zhHanzi: `${zh.hanzi}次`,
          zhPinyin: `${zh.pinyin} cì`,
          inputHint: "Gõ số lần (VD: 2 hoặc 2x)",
          matchInput: (raw) => {
            const cl = raw.trim().toLowerCase().replace(/[x×lần\s]/g, "");
            return /^\d+$/.test(cl) && Number(cl) === n;
          }
        };
      };
      const cands = new Set([ans]);
      for (const p of shuffleArr(pool)) {
        if (cands.size >= count) break;
        cands.add(p);
      }
      return {
        answer: makeTimes(ans),
        options: shuffleArr([...cands].slice(0, count)).map(makeTimes)
      };
    }

    // 19. Roman Numerals (I -> C)
    if (topic === "roman") {
      const romans = [
        [1, "I"], [2, "II"], [3, "III"], [4, "IV"], [5, "V"], [6, "VI"],
        [7, "VII"], [8, "VIII"], [9, "IX"], [10, "X"], [12, "XII"], [14, "XIV"],
        [15, "XV"], [19, "XIX"], [20, "XX"], [21, "XXI"], [40, "XL"], [50, "L"], [90, "XC"], [100, "C"]
      ];
      const picked = shuffleArr(romans).slice(0, count);
      const makeRom = ([n, sym]) => {
        const zh = numberToChinese(n, false);
        return {
          key: sym,
          display: sym,
          numericValue: n,
          enText: numberToEnglish(n),
          zhHanzi: zh.hanzi,
          zhPinyin: zh.pinyin,
          inputHint: "Gõ số La Mã (VD: IV, IX) hoặc số thường (4, 9)",
          matchInput: (raw) => {
            const cl = raw.trim().toUpperCase();
            return cl === sym || cl === String(n);
          }
        };
      };
      return {
        answer: makeRom(picked[0]),
        options: shuffleArr(picked).map(makeRom)
      };
    }

    // 20. Discounts (20% off vs 打八折 dǎ bā zhé — famous Chinese trap!)
    if (topic === "discount") {
      const pool = [
        { off: 10, zh: "打九折", py: "dǎ jiǔ zhé" },
        { off: 15, zh: "打八五折", py: "dǎ bā wǔ zhé" },
        { off: 20, zh: "打八折", py: "dǎ bā zhé" },
        { off: 25, zh: "打七五折", py: "dǎ qī wǔ zhé" },
        { off: 30, zh: "打七折", py: "dǎ qī zhé" },
        { off: 40, zh: "打六折", py: "dǎ liù zhé" },
        { off: 50, zh: "打五折", py: "dǎ wǔ zhé" },
        { off: 60, zh: "打四折", py: "dǎ sì zhé" },
        { off: 70, zh: "打三折", py: "dǎ sān zhé" },
        { off: 80, zh: "打二折", py: "dǎ èr zhé" }
      ];
      const ans = pool[randInt(0, pool.length - 1)];
      const makeDisc = (it) => ({
        key: `-${it.off}%`,
        display: `Giảm ${it.off}%`,
        numericValue: it.off,
        enText: `${numberToEnglish(it.off)} percent off`,
        zhHanzi: it.zh,
        zhPinyin: it.py,
        inputHint: "Gõ mức % được giảm (VD: 20 hoặc 20%)",
        matchInput: (raw) => {
          const cl = raw.trim().replace(/[-%\s]/g, "");
          return /^\d+$/.test(cl) && Number(cl) === it.off;
        }
      });
      const picked = [ans];
      // Add the killer complement trap (e.g. 20% off <-> 80% off)!
      const comp = pool.find((p) => p.off === 100 - ans.off && p.off !== ans.off);
      if (comp) picked.push(comp);
      for (const p of shuffleArr(pool)) {
        if (picked.length >= count) break;
        if (!picked.some((x) => x.off === p.off)) picked.push(p);
      }
      return {
        answer: makeDisc(ans),
        options: shuffleArr(picked).map(makeDisc)
      };
    }

    // 21. Ranges & Approximations (10–15, ~20, 100+)
    if (topic === "approx") {
      const pool = [
        { k: "10-15", disp: "10–15", val: 12.5, en: "ten to fifteen", zh: "十到十五", py: "shí dào shíwǔ", hint: "10-15" },
        { k: "20-30", disp: "20–30", val: 25, en: "twenty to thirty", zh: "二十到三十", py: "èrshí dào sānshí", hint: "20-30" },
        { k: "5-10", disp: "5–10", val: 7.5, en: "five to ten", zh: "五到十", py: "wǔ dào shí", hint: "5-10" },
        { k: "~20", disp: "≈ 20", val: 20, en: "about twenty", zh: "二十左右", py: "èrshí zuǒyòu", hint: "20" },
        { k: "~50", disp: "≈ 50", val: 50, en: "about fifty", zh: "五十左右", py: "wǔshí zuǒyòu", hint: "50" },
        { k: "~100", disp: "≈ 100", val: 100, en: "about one hundred", zh: "一百左右", py: "yìbǎi zuǒyòu", hint: "100" },
        { k: "10+", disp: "10+", val: 11, en: "over ten", zh: "十多", py: "shí duō", hint: "10+" },
        { k: "30+", disp: "30+", val: 31, en: "over thirty", zh: "三十多", py: "sānshí duō", hint: "30+" },
        { k: "100+", disp: "100+", val: 101, en: "over one hundred", zh: "一百多", py: "yìbǎi duō", hint: "100+" },
        { k: "<10", disp: "< 10", val: 9, en: "under ten", zh: "不到十", py: "búdào shí", hint: "<10" }
      ];
      const picked = shuffleArr(pool).slice(0, count);
      const makeApp = (it) => ({
        key: it.k,
        display: it.disp,
        numericValue: it.val,
        enText: it.en,
        zhHanzi: it.zh,
        zhPinyin: it.py,
        inputHint: `Gõ khoảng/ước lượng (VD: ${it.hint})`,
        matchInput: (raw) => {
          const cl = raw.trim().replace(/\s+/g, "").replace(/[–—]/g, "-");
          return cl === it.k || cl === it.hint || cl.replace(/[~≈]/g, "") === it.k.replace(/[~≈]/g, "");
        }
      });
      return {
        answer: makeApp(picked[0]),
        options: shuffleArr(picked).map(makeApp)
      };
    }

    // 22. Floors, Room Numbers & Bus Lines
    if (topic === "room_floor") {
      const pool = [
        { k: "F2", disp: "Tầng 2", val: 2, en: "second floor", zh: "二楼", py: "èr lóu", hint: "2" },
        { k: "F3", disp: "Tầng 3", val: 3, en: "third floor", zh: "三楼", py: "sān lóu", hint: "3" },
        { k: "F5", disp: "Tầng 5", val: 5, en: "fifth floor", zh: "五楼", py: "wǔ lóu", hint: "5" },
        { k: "F12", disp: "Tầng 12", val: 12, en: "twelfth floor", zh: "十二楼", py: "shí'èr lóu", hint: "12" },
        { k: "R201", disp: "Phòng 201", val: 201, en: "room two oh one", zh: "二零幺室", py: "èr líng yāo shì", hint: "201" },
        { k: "R402", disp: "Phòng 402", val: 402, en: "room four oh two", zh: "四零二室", py: "sì líng èr shì", hint: "402" },
        { k: "R518", disp: "Phòng 518", val: 518, en: "room five one eight", zh: "五幺八室", py: "wǔ yāo bā shì", hint: "518" },
        { k: "B108", disp: "Xe buýt 108", val: 108, en: "bus one oh eight", zh: "幺零八路", py: "yāo líng bā lù", hint: "108" },
        { k: "B305", disp: "Xe buýt 305", val: 305, en: "bus three oh five", zh: "三零五路", py: "sān líng wǔ lù", hint: "305" }
      ];
      const picked = shuffleArr(pool).slice(0, count);
      const makeRF = (it) => ({
        key: it.k,
        display: it.disp,
        numericValue: it.val,
        enText: it.en,
        zhHanzi: it.zh,
        zhPinyin: it.py,
        inputHint: `Gõ số tầng / phòng / tuyến (VD: ${it.hint})`,
        matchInput: (raw) => raw.replace(/\D/g, "") === it.hint
      });
      return {
        answer: makeRF(picked[0]),
        options: shuffleArr(picked).map(makeRF)
      };
    }

    // Fallback
    return generateQuestion("integer", opts);
  }

  return {
    MAX_SUPPORTED,
    formatNum,
    numberToEnglish,
    numberToEnglishOrdinal,
    numberToChinese,
    decimalToWords,
    fractionToWords,
    percentToWords,
    degreeToWords,
    yearToWords,
    dateToWords,
    powerToWords,
    timeToWords,
    priceToWords,
    phoneToWords,
    parseAnyInput,
    generateQuestion,
    randInt,
    shuffleArr
  };
})();

window.KH_SO=function(root,top,KH){
root.innerHTML="<style>:host { display: block; scroll-margin-top: 66px; }\n[hidden] { display: none !important; }\n.wrap {\n  /* Kiến Học Tập Brand Palette */\n  --kien-red: #e84a27;\n  --kien-red-dark: #c93818;\n  --kien-red-soft: #fff0eb;\n\n  --kien-blue: #1668a3;\n  --kien-blue-dark: #0f4e7d;\n  --kien-blue-soft: #e8f4fc;\n\n  --kien-gold: #f6b73c;\n  --kien-gold-soft: #fff8e1;\n\n  --kien-brown: #3a1e14;\n  --bg: #fffdf6;\n  --surface: #ffffff;\n  --surface-soft: #faf6eb;\n  --ink: #241914;\n  --ink-muted: #665850;\n  --border: #ede3cf;\n\n  --green: #16a34a;\n  --green-soft: #dcfce7;\n  --danger: #dc2626;\n  --danger-soft: #fee2e2;\n\n  --radius-lg: 24px;\n  --radius-md: 16px;\n  --shadow: 0 10px 28px rgba(58, 30, 20, 0.07);\n  --shadow-pop: 0 14px 34px rgba(232, 74, 39, 0.16);\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n.wrap { font-family: \"Be Vietnam Pro\", sans-serif; background: var(--bg); color: var(--ink); color-scheme: light; line-height: 1.5; padding: 14px 0 24px; }\n\n/* Soft decorative blobs */\n.bg-decor {\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  z-index: -1;\n  overflow: hidden;\n}\n\n.blob {\n  position: absolute;\n  border-radius: 50%;\n  filter: blur(75px);\n  opacity: 0.36;\n}\n\n.blob-1 {\n  width: 360px;\n  height: 360px;\n  background: #ffd3c2;\n  top: -120px;\n  left: -80px;\n}\n\n.blob-2 {\n  width: 340px;\n  height: 340px;\n  background: #c5e6ff;\n  top: 100px;\n  right: -100px;\n}\n\n.blob-3 {\n  width: 320px;\n  height: 320px;\n  background: #ffebb5;\n  bottom: -100px;\n  left: 40%;\n}\n\n.container {\n  width: 100%;\n  max-width: 1080px;\n  margin: 0 auto;\n  padding: 0 20px;\n}\n\n/* TOPBAR */\n.topbar {\n  position: sticky;\n  top: 0;\n  z-index: 30;\n  background: rgba(255, 253, 246, 0.92);\n  backdrop-filter: blur(12px);\n  border-bottom: 2px solid var(--border);\n}\n\n.topbar-inner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding-top: 10px;\n  padding-bottom: 10px;\n  flex-wrap: wrap;\n}\n\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.logo-frame {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  overflow: hidden;\n  background: #fff;\n  border: 2px solid var(--kien-gold);\n  box-shadow: 0 4px 12px rgba(58, 30, 20, 0.1);\n  flex-shrink: 0;\n}\n\n.brand-logo-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.brand-title {\n  margin: 0;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.35rem;\n  line-height: 1.05;\n  letter-spacing: 0.01em;\n}\n\n.brand-kien {\n  color: var(--kien-red);\n}\n\n.brand-hoc {\n  color: var(--kien-blue);\n}\n\n.brand-sub {\n  margin: 2px 0 0;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--ink-muted);\n}\n\n.topbar-right {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.lang-switch {\n  display: inline-flex;\n  background: var(--surface-soft);\n  padding: 4px;\n  border-radius: 999px;\n  border: 2px solid var(--border);\n  gap: 4px;\n}\n\n.lang-btn {\n  border: none;\n  background: transparent;\n  color: var(--ink-muted);\n  font-family: inherit;\n  font-size: 0.88rem;\n  font-weight: 700;\n  padding: 7px 15px;\n  border-radius: 999px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  transition: all 0.2s ease;\n}\n\n.lang-btn.active[data-lang=\"en\"] {\n  background: var(--kien-blue);\n  color: #fff;\n  box-shadow: 0 4px 12px rgba(22, 104, 163, 0.28);\n}\n\n.lang-btn.active[data-lang=\"zh\"] {\n  background: var(--kien-red);\n  color: #fff;\n  box-shadow: 0 4px 12px rgba(232, 74, 39, 0.28);\n}\n\n.icon-pill {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  border: 2px solid var(--border);\n  background: var(--surface);\n  font-size: 1.05rem;\n  cursor: pointer;\n  display: grid;\n  place-items: center;\n  transition: transform 0.15s ease;\n}\n\n.icon-pill:hover {\n  transform: scale(1.06);\n}\n\n.trophy-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: var(--kien-gold-soft);\n  border: 2px solid var(--kien-gold);\n  color: var(--kien-brown);\n  padding: 6px 14px;\n  border-radius: 999px;\n  font-size: 0.9rem;\n  font-weight: 800;\n}\n\n/* MAIN NAV */\n.main-content {\n  flex: 1;\n  padding-top: 22px;\n  padding-bottom: 48px;\n}\n\n.main-nav {\n  display: flex;\n  justify-content: center;\n  gap: 12px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n\n.nav-pill {\n  border: 2px solid var(--border);\n  background: var(--surface);\n  color: var(--ink-muted);\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.06rem;\n  font-weight: 600;\n  padding: 12px 24px;\n  border-radius: 18px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  transition: all 0.2s ease;\n  box-shadow: 0 4px 10px rgba(58, 30, 20, 0.04);\n}\n\n.nav-pill:hover {\n  transform: translateY(-2px);\n  color: var(--ink);\n}\n\n.nav-pill.active {\n  background: var(--kien-blue);\n  border-color: var(--kien-blue);\n  color: #fff;\n  box-shadow: 0 8px 20px rgba(22, 104, 163, 0.25);\n}\n\n.nav-pill-game.active {\n  background: var(--kien-red);\n  border-color: var(--kien-red);\n  color: #fff;\n  box-shadow: 0 8px 22px rgba(232, 74, 39, 0.3);\n}\n\n.view-panel {\n  display: none;\n  animation: fadeUp 0.25s ease;\n}\n\n.view-panel.active {\n  display: block;\n}\n\n@keyframes fadeUp {\n  from { opacity: 0; transform: translateY(8px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n/* COMMON */\n.muted {\n  color: var(--ink-muted);\n  font-size: 0.9rem;\n  margin: 4px 0 0;\n}\n\n.badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.8rem;\n  font-weight: 800;\n  padding: 5px 12px;\n  border-radius: 999px;\n}\n\n.badge-en {\n  background: var(--kien-blue-soft);\n  color: var(--kien-blue-dark);\n}\n\n.badge-zh {\n  background: var(--kien-red-soft);\n  color: var(--kien-red-dark);\n}\n\n.outline-btn {\n  border: 2px solid var(--kien-blue);\n  background: #fff;\n  color: var(--kien-blue);\n  font-family: inherit;\n  font-size: 0.86rem;\n  font-weight: 700;\n  padding: 9px 15px;\n  border-radius: 12px;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  white-space: nowrap;\n}\n\n.outline-btn:hover {\n  background: var(--kien-blue);\n  color: #fff;\n}\n\n.ghost-btn {\n  border: 2px solid var(--border);\n  background: transparent;\n  color: var(--ink);\n  font-family: inherit;\n  font-size: 0.88rem;\n  font-weight: 700;\n  padding: 9px 16px;\n  border-radius: 12px;\n  cursor: pointer;\n}\n\n.ghost-btn:hover {\n  background: var(--surface-soft);\n}\n\n/* =========================================\n   VIEW 1: CORE NUMBERS LANDING\n   ========================================= */\n.hero-banner {\n  background: linear-gradient(135deg, #fffaf0, #ffffff);\n  border: 2px solid var(--kien-gold);\n  border-radius: var(--radius-lg);\n  padding: 22px 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  flex-wrap: wrap;\n  box-shadow: var(--shadow);\n  margin-bottom: 24px;\n}\n\n.hero-banner-left {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  flex: 1;\n  min-width: 260px;\n}\n\n.hero-mascot {\n  width: 84px;\n  height: 84px;\n  border-radius: 20px;\n  object-fit: cover;\n  border: 2px solid var(--border);\n  background: #fff;\n  flex-shrink: 0;\n}\n\n.hero-heading {\n  margin: 8px 0 6px;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.42rem;\n  line-height: 1.25;\n}\n\n.hero-desc {\n  margin: 0;\n  font-size: 0.92rem;\n  color: var(--ink-muted);\n  line-height: 1.5;\n}\n\n.cta-game-btn {\n  border: none;\n  background: linear-gradient(135deg, var(--kien-red), #ff7043);\n  color: #fff;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.08rem;\n  font-weight: 600;\n  padding: 14px 26px;\n  border-radius: 16px;\n  cursor: pointer;\n  box-shadow: 0 8px 20px rgba(232, 74, 39, 0.34);\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n  white-space: nowrap;\n}\n\n.cta-game-btn:hover {\n  transform: translateY(-2px) scale(1.02);\n  box-shadow: 0 12px 26px rgba(232, 74, 39, 0.4);\n}\n\n.section-block {\n  background: var(--surface);\n  border: 2px solid var(--border);\n  border-radius: var(--radius-lg);\n  padding: 22px;\n  margin-bottom: 20px;\n  box-shadow: var(--shadow);\n}\n\n.section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 16px;\n}\n\n.section-head h3 {\n  margin: 0;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.2rem;\n}\n\n.core-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(148px, 1fr));\n  gap: 12px;\n}\n\n.core-grid-compact {\n  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));\n}\n\n.core-grid-big {\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\n}\n\n.core-card {\n  background: var(--surface-soft);\n  border: 2px solid var(--border);\n  border-radius: 16px;\n  padding: 14px 12px;\n  cursor: pointer;\n  text-align: center;\n  transition: all 0.16s ease;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  position: relative;\n}\n\n.core-card:hover {\n  transform: translateY(-3px);\n  background: #fff;\n  border-color: var(--kien-red);\n  box-shadow: var(--shadow-pop);\n}\n\n.core-card.speaking {\n  border-color: var(--kien-gold);\n  background: var(--kien-gold-soft);\n  transform: scale(1.04);\n}\n\n.core-digit {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.85rem;\n  font-weight: 700;\n  color: var(--kien-red);\n  line-height: 1.1;\n  word-break: break-word;\n}\n\n.core-digit.digit-sm {\n  font-size: 1.35rem;\n}\n\n.core-word {\n  font-size: 1.08rem;\n  font-weight: 800;\n  color: var(--ink);\n  line-height: 1.25;\n}\n\n.core-word.zh-font {\n  font-family: \"Noto Sans SC\", sans-serif;\n  font-size: 1.55rem;\n  color: var(--kien-brown);\n}\n\n.core-pinyin {\n  font-size: 0.9rem;\n  font-weight: 700;\n  color: var(--kien-blue);\n}\n\n.core-vi {\n  font-size: 0.78rem;\n  color: var(--ink-muted);\n  font-weight: 600;\n}\n\n.core-dots {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 3px;\n  margin-top: 4px;\n  max-width: 110px;\n}\n\n.core-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--kien-gold);\n}\n\n.core-sound-icon {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  font-size: 0.85rem;\n  opacity: 0.65;\n}\n\n/* Group 4: Compound Examples */\n.example-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));\n  gap: 12px;\n  margin-bottom: 18px;\n}\n\n.example-card {\n  background: linear-gradient(135deg, #fffdf8, #f4f9ff);\n  border: 2px solid var(--border);\n  border-radius: 16px;\n  padding: 14px 16px;\n  text-align: left;\n  cursor: pointer;\n  transition: all 0.16s ease;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.example-card:hover {\n  border-color: var(--kien-blue);\n  transform: translateY(-2px);\n  box-shadow: var(--shadow);\n}\n\n.example-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.example-num {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.45rem;\n  font-weight: 700;\n  color: var(--kien-red);\n}\n\n.example-tag {\n  font-size: 0.74rem;\n  font-weight: 700;\n  background: var(--kien-gold-soft);\n  color: var(--kien-brown);\n  padding: 3px 9px;\n  border-radius: 999px;\n}\n\n.example-word {\n  font-size: 1.05rem;\n  font-weight: 800;\n  color: var(--ink);\n  line-height: 1.3;\n}\n\n.example-word.zh-font {\n  font-family: \"Noto Sans SC\", sans-serif;\n  font-size: 1.35rem;\n}\n\n.example-breakdown {\n  font-size: 0.82rem;\n  color: var(--ink-muted);\n  background: rgba(255, 255, 255, 0.8);\n  padding: 6px 10px;\n  border-radius: 10px;\n  border: 1px dashed var(--border);\n}\n\n/* Quick Try Bar */\n.quick-try-bar {\n  background: var(--surface-soft);\n  border: 2px dashed var(--kien-blue);\n  border-radius: 16px;\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.quick-try-input-group {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.quick-try-input-group label {\n  font-size: 0.88rem;\n  font-weight: 800;\n  color: var(--kien-blue-dark);\n}\n\n.quick-try-input-group input {\n  width: 260px;\n  padding: 8px 12px;\n  border-radius: 10px;\n  border: 2px solid var(--border);\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.05rem;\n  font-weight: 600;\n  color: var(--ink);\n  outline: none;\n}\n\n.quick-try-input-group code {\n  background: #fff;\n  padding: 1px 5px;\n  border-radius: 5px;\n  color: var(--kien-red);\n  font-weight: 700;\n}\n\n/* Section 5: Extended Learn Tabs */\n.ext-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 14px;\n}\n\n.ext-tab {\n  border: 2px solid var(--border);\n  background: var(--surface-soft);\n  color: var(--ink-muted);\n  font-family: inherit;\n  font-size: 0.85rem;\n  font-weight: 700;\n  padding: 8px 14px;\n  border-radius: 999px;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n\n.ext-tab:hover {\n  border-color: var(--kien-blue);\n  color: var(--ink);\n}\n\n.ext-tab.active {\n  background: var(--kien-blue);\n  border-color: var(--kien-blue);\n  color: #fff;\n  box-shadow: 0 4px 12px rgba(22, 104, 163, 0.24);\n}\n\n.ext-rule-banner {\n  background: var(--kien-gold-soft);\n  border: 2px solid var(--kien-gold);\n  border-radius: 14px;\n  padding: 12px 16px;\n  margin-bottom: 14px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: var(--kien-brown);\n  line-height: 1.5;\n}\n\n/* Topic Group Tabs in Lobby */\n.topic-group-tabs {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n  margin-bottom: 14px;\n  background: var(--surface-soft);\n  padding: 5px;\n  border-radius: 16px;\n  border: 2px solid var(--border);\n}\n\n.tg-tab {\n  border: none;\n  background: transparent;\n  color: var(--ink-muted);\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 0.94rem;\n  font-weight: 700;\n  padding: 9px 10px;\n  border-radius: 12px;\n  cursor: pointer;\n  transition: all 0.16s ease;\n}\n\n.tg-tab:hover {\n  color: var(--ink);\n}\n\n.tg-tab.active {\n  background: #fff;\n  color: var(--kien-blue-dark);\n  box-shadow: 0 3px 10px rgba(58, 30, 20, 0.08);\n}\n\n.topic-group-panel {\n  display: none;\n}\n\n.topic-group-panel.active {\n  display: block;\n  animation: fadeUp 0.2s ease;\n}\n\n.quick-try-input-group input:focus {\n  border-color: var(--kien-blue);\n}\n\n.quick-try-output {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  background: #fff;\n  padding: 10px 14px;\n  border-radius: 12px;\n  border: 1px solid var(--border);\n}\n\n.bottom-cta {\n  text-align: center;\n  padding: 20px;\n  background: var(--kien-blue-soft);\n  border: 2px dashed var(--kien-blue);\n  border-radius: var(--radius-lg);\n}\n\n.bottom-cta p {\n  margin: 0 0 12px;\n  font-weight: 700;\n  color: var(--kien-blue-dark);\n}\n\n/* =========================================\n   VIEW 2: GAME LOBBY\n   ========================================= */\n.lobby-card {\n  max-width: 860px;\n  margin: 0 auto;\n  background: var(--surface);\n  border: 2px solid var(--border);\n  border-radius: var(--radius-lg);\n  padding: 28px;\n  box-shadow: var(--shadow);\n}\n\n.lobby-header {\n  text-align: center;\n  margin-bottom: 24px;\n}\n\n.lobby-header h2 {\n  margin: 10px 0 6px;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.75rem;\n}\n\n.lobby-section {\n  margin-bottom: 22px;\n}\n\n.lobby-label {\n  display: block;\n  font-size: 0.92rem;\n  font-weight: 800;\n  margin-bottom: 10px;\n  color: var(--ink);\n}\n\n.level-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  margin-bottom: 14px;\n}\n\n.level-btn {\n  border: 2px solid var(--border);\n  background: var(--surface-soft);\n  border-radius: 16px;\n  padding: 13px 10px;\n  cursor: pointer;\n  font-family: inherit;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  transition: all 0.16s ease;\n}\n\n.level-btn .lvl-icon {\n  font-size: 1.35rem;\n}\n\n.level-btn strong {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.02rem;\n  color: var(--ink);\n}\n\n.level-btn small {\n  font-size: 0.74rem;\n  color: var(--ink-muted);\n  font-weight: 600;\n}\n\n.level-btn:hover {\n  border-color: var(--kien-blue);\n  transform: translateY(-2px);\n}\n\n.level-btn.active {\n  background: var(--kien-blue-soft);\n  border-color: var(--kien-blue);\n  box-shadow: 0 0 0 3px rgba(22, 104, 163, 0.15);\n}\n\n/* Custom Range Box */\n.custom-range-box {\n  background: var(--surface-soft);\n  border: 2px dashed var(--border);\n  border-radius: 16px;\n  padding: 14px 16px;\n  transition: all 0.2s ease;\n}\n\n.custom-range-box.active {\n  background: var(--kien-gold-soft);\n  border-color: var(--kien-gold);\n  border-style: solid;\n}\n\n.custom-radio-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.88rem;\n  cursor: pointer;\n  margin-bottom: 10px;\n}\n\n.custom-radio-label input {\n  width: 17px;\n  height: 17px;\n  accent-color: var(--kien-red);\n}\n\n.custom-range-inputs {\n  display: flex;\n  align-items: flex-end;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.cr-field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.cr-field label {\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: var(--ink-muted);\n}\n\n.cr-field input {\n  width: 185px;\n  padding: 8px 12px;\n  border-radius: 10px;\n  border: 2px solid var(--border);\n  background: #fff;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--ink);\n  outline: none;\n}\n\n.cr-field input:focus {\n  border-color: var(--kien-red);\n}\n\n.cr-arrow {\n  font-size: 1.2rem;\n  font-weight: 800;\n  color: var(--ink-muted);\n  padding-bottom: 8px;\n}\n\n.cr-status {\n  margin-top: 8px;\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--kien-blue-dark);\n}\n\n.mode-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n\n.duration-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n\n.dur-btn {\n  border: 2px solid var(--border);\n  background: var(--surface-soft);\n  color: var(--ink);\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 0.96rem;\n  font-weight: 700;\n  padding: 9px 16px;\n  border-radius: 14px;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n\n.dur-btn:hover {\n  border-color: var(--kien-blue);\n  transform: translateY(-1px);\n}\n\n.dur-btn.active {\n  background: var(--kien-blue);\n  border-color: var(--kien-blue);\n  color: #fff;\n  box-shadow: 0 5px 14px rgba(22, 104, 163, 0.25);\n}\n\n.mode-card {\n  border: 2px solid var(--border);\n  background: var(--surface-soft);\n  border-radius: 16px;\n  padding: 16px;\n  cursor: pointer;\n  font-family: inherit;\n  text-align: left;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  transition: all 0.16s ease;\n}\n\n.mode-icon {\n  font-size: 1.8rem;\n  line-height: 1;\n}\n\n.mode-info {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.mode-info strong {\n  font-size: 0.98rem;\n  color: var(--ink);\n}\n\n.mode-info span {\n  font-size: 0.8rem;\n  color: var(--ink-muted);\n  line-height: 1.4;\n}\n\n.mode-card:hover {\n  border-color: var(--kien-red);\n  transform: translateY(-2px);\n}\n\n.mode-card.active {\n  background: var(--kien-red-soft);\n  border-color: var(--kien-red);\n  box-shadow: 0 0 0 3px rgba(232, 74, 39, 0.15);\n}\n\n.lobby-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  flex-wrap: wrap;\n  padding-top: 18px;\n  border-top: 2px dashed var(--border);\n}\n\n.lobby-best {\n  font-size: 0.92rem;\n  font-weight: 700;\n  color: var(--ink-muted);\n}\n\n.lobby-best strong {\n  color: var(--kien-red);\n}\n\n.start-game-btn {\n  border: none;\n  background: linear-gradient(135deg, var(--kien-red), #ff6f3c);\n  color: #fff;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.15rem;\n  font-weight: 700;\n  padding: 15px 30px;\n  border-radius: 16px;\n  cursor: pointer;\n  box-shadow: 0 8px 22px rgba(232, 74, 39, 0.34);\n  transition: transform 0.15s ease;\n}\n\n.start-game-btn:hover {\n  transform: translateY(-2px) scale(1.02);\n}\n\n/* =========================================\n   ACTIVE GAMEPLAY HUD & ARENAS\n   ========================================= */\n.game-play {\n  max-width: 860px;\n  margin: 0 auto;\n}\n\n.hud-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: var(--surface);\n  border: 2px solid var(--border);\n  border-radius: 18px;\n  padding: 12px 16px;\n  margin-bottom: 18px;\n  box-shadow: var(--shadow);\n  flex-wrap: wrap;\n}\n\n.hud-left,\n.hud-right {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.exit-btn {\n  border: 1px solid var(--border);\n  background: var(--surface-soft);\n  color: var(--ink-muted);\n  font-family: inherit;\n  font-size: 0.82rem;\n  font-weight: 700;\n  padding: 6px 12px;\n  border-radius: 10px;\n  cursor: pointer;\n}\n\n.exit-btn:hover {\n  background: var(--danger-soft);\n  color: var(--danger);\n}\n\n.hud-hearts {\n  font-size: 1.15rem;\n  letter-spacing: 2px;\n}\n\n.hud-timer-wrap {\n  flex: 1;\n  min-width: 160px;\n  max-width: 280px;\n}\n\n.hud-timer-text {\n  text-align: center;\n  font-size: 0.88rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n\n.timer-track {\n  height: 10px;\n  background: var(--surface-soft);\n  border-radius: 999px;\n  overflow: hidden;\n  border: 1px solid var(--border);\n}\n\n.timer-fill {\n  height: 100%;\n  width: 100%;\n  background: linear-gradient(90deg, var(--kien-gold), var(--kien-red));\n  transition: width 0.2s linear;\n}\n\n.hud-combo {\n  background: var(--kien-gold-soft);\n  border: 1px solid var(--kien-gold);\n  color: var(--kien-brown);\n  padding: 5px 11px;\n  border-radius: 999px;\n  font-size: 0.86rem;\n  font-weight: 800;\n}\n\n.hud-score {\n  background: var(--kien-blue-soft);\n  color: var(--kien-blue-dark);\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 0.92rem;\n  font-weight: 800;\n}\n\n.arena-card {\n  background: var(--surface);\n  border: 2px solid var(--border);\n  border-radius: var(--radius-lg);\n  padding: 24px;\n  box-shadow: var(--shadow);\n}\n\n.arena-top-meta {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n  min-height: 28px;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.bonus-toast {\n  font-size: 0.9rem;\n  font-weight: 800;\n  color: var(--green);\n}\n\n.arena-prompt {\n  min-height: 150px;\n  background: linear-gradient(145deg, #fffaf0, #f4f9ff);\n  border: 2px solid var(--border);\n  border-radius: 20px;\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 10px;\n  margin-bottom: 20px;\n}\n\n.prompt-big-num {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 3.8rem;\n  font-weight: 700;\n  color: var(--kien-red);\n  line-height: 1.1;\n  word-break: break-word;\n}\n\n.prompt-big-num.num-long {\n  font-size: 2.6rem;\n}\n\n.prompt-word-en {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.85rem;\n  font-weight: 700;\n  color: var(--kien-blue-dark);\n  line-height: 1.25;\n}\n\n.prompt-word-en.word-long {\n  font-size: 1.35rem;\n}\n\n.prompt-word-zh {\n  font-family: \"Noto Sans SC\", sans-serif;\n  font-size: 2.6rem;\n  font-weight: 900;\n  color: var(--kien-brown);\n  line-height: 1.2;\n}\n\n.prompt-word-zh.word-long {\n  font-size: 1.9rem;\n}\n\n.prompt-pinyin {\n  font-size: 1.08rem;\n  font-weight: 700;\n  color: var(--kien-blue);\n}\n\n.listen-big-btn {\n  border: none;\n  background: linear-gradient(135deg, var(--kien-blue), #2a85c7);\n  color: #fff;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.2rem;\n  font-weight: 600;\n  padding: 16px 32px;\n  border-radius: 999px;\n  cursor: pointer;\n  box-shadow: 0 8px 22px rgba(22, 104, 163, 0.3);\n  transition: transform 0.15s ease;\n}\n\n.listen-big-btn:hover {\n  transform: scale(1.05);\n}\n\n.arena-options {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 14px;\n}\n\n.game-opt-btn {\n  position: relative;\n  border: 2px solid var(--border);\n  background: #fff;\n  border-radius: 18px;\n  padding: 18px 16px 18px 36px;\n  cursor: pointer;\n  font-family: inherit;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  transition: all 0.12s ease;\n  box-shadow: 0 4px 0 var(--border);\n  text-align: center;\n}\n\n.game-opt-btn:hover:not(:disabled) {\n  border-color: var(--kien-blue);\n  transform: translateY(-2px);\n  box-shadow: 0 6px 0 var(--kien-blue-soft);\n}\n\n.game-opt-btn:active:not(:disabled) {\n  transform: translateY(2px);\n  box-shadow: 0 1px 0 var(--border);\n}\n\n.opt-key-hint {\n  position: absolute;\n  top: 10px;\n  left: 10px;\n  width: 24px;\n  height: 24px;\n  border-radius: 7px;\n  background: var(--surface-soft);\n  color: var(--ink-muted);\n  font-size: 0.75rem;\n  font-weight: 800;\n  display: grid;\n  place-items: center;\n}\n\n.game-opt-main {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.45rem;\n  font-weight: 700;\n  color: var(--ink);\n  line-height: 1.2;\n  word-break: break-word;\n}\n\n.game-opt-main.opt-sm {\n  font-size: 1.05rem;\n}\n\n.game-opt-main.zh-font {\n  font-family: \"Noto Sans SC\", sans-serif;\n  font-size: 1.65rem;\n}\n\n.game-opt-main.zh-font.opt-sm {\n  font-size: 1.25rem;\n}\n\n.game-opt-sub {\n  font-size: 0.84rem;\n  font-weight: 700;\n  color: var(--kien-blue);\n}\n\n.game-opt-btn.correct {\n  background: var(--green-soft);\n  border-color: var(--green);\n  box-shadow: 0 4px 0 #86efac;\n}\n\n.game-opt-btn.wrong {\n  background: var(--danger-soft);\n  border-color: var(--danger);\n  animation: shake 0.25s ease;\n}\n\n@keyframes shake {\n  0%, 100% { transform: translateX(0); }\n  25% { transform: translateX(-6px); }\n  75% { transform: translateX(6px); }\n}\n\n/* =========================================\n   DICTATION (LISTEN & TYPE) ARENA\n   ========================================= */\n.dictation-audio-row {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.dictation-form {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.dictation-input-row {\n  display: flex;\n  gap: 12px;\n  align-items: stretch;\n  flex-wrap: wrap;\n}\n\n.dictation-input {\n  flex: 1;\n  min-width: 220px;\n  padding: 15px 18px;\n  border-radius: 16px;\n  border: 2px solid var(--border);\n  background: var(--surface-soft);\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.7rem;\n  font-weight: 700;\n  color: var(--ink);\n  text-align: center;\n  letter-spacing: 0.04em;\n  outline: none;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n\n.dictation-input:focus {\n  border-color: var(--kien-blue);\n  background: #fff;\n}\n\n.dictation-input.input-ok {\n  border-color: var(--green);\n  background: var(--green-soft);\n}\n\n.dictation-input.input-bad {\n  border-color: var(--danger);\n  background: var(--danger-soft);\n  animation: shake 0.25s ease;\n}\n\n.dict-submit-btn {\n  padding: 14px 26px;\n  white-space: nowrap;\n}\n\n.dictation-preview {\n  text-align: center;\n  font-size: 0.92rem;\n  font-weight: 700;\n  color: var(--kien-blue-dark);\n  min-height: 22px;\n}\n\n.dictation-feedback {\n  text-align: center;\n  font-size: 1rem;\n  font-weight: 800;\n  min-height: 26px;\n}\n\n.dictation-feedback.ok {\n  color: var(--green);\n}\n\n.dictation-feedback.err {\n  color: var(--danger);\n}\n\n/* =========================================\n   BUBBLE POP ARENA\n   ========================================= */\n.bubble-target-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  background: linear-gradient(135deg, var(--kien-blue-soft), #fff8e1);\n  border: 2px solid var(--border);\n  border-radius: 16px;\n  padding: 14px 20px;\n  margin-bottom: 18px;\n}\n\n.bubble-target-label {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--ink-muted);\n}\n\n.bubble-target-word {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.55rem;\n  font-weight: 700;\n  color: var(--kien-brown);\n  line-height: 1.25;\n}\n\n.speak-circle-btn {\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  border: none;\n  background: var(--kien-blue);\n  color: #fff;\n  font-size: 1.3rem;\n  cursor: pointer;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(22, 104, 163, 0.28);\n}\n\n.bubble-field {\n  min-height: 310px;\n  background: radial-gradient(circle at 50% 30%, #f0f9ff, #fff9ec);\n  border: 2px dashed #c8dff0;\n  border-radius: 20px;\n  padding: 20px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  place-items: center;\n  gap: 18px;\n}\n\n.bubble-btn {\n  width: 124px;\n  height: 124px;\n  padding: 8px;\n  border-radius: 50%;\n  border: 3px solid rgba(255, 255, 255, 0.85);\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.55rem;\n  font-weight: 700;\n  color: #fff;\n  cursor: pointer;\n  display: grid;\n  place-items: center;\n  text-align: center;\n  word-break: break-word;\n  box-shadow: inset -6px -10px 18px rgba(0, 0, 0, 0.14), 0 10px 20px rgba(0, 0, 0, 0.12);\n  transition: transform 0.14s ease;\n  animation: floatBubble 2.8s ease-in-out infinite;\n}\n\n.bubble-btn.bubble-long {\n  width: 148px;\n  height: 92px;\n  border-radius: 46px;\n  font-size: 1.05rem;\n}\n\n.bubble-btn:nth-child(2n) {\n  animation-delay: 0.4s;\n}\n\n.bubble-btn:nth-child(3n) {\n  animation-delay: 0.8s;\n}\n\n.bubble-btn:hover {\n  transform: scale(1.08);\n}\n\n.bubble-btn.pop-ok {\n  transform: scale(1.25);\n  opacity: 0;\n  transition: all 0.2s ease;\n}\n\n.bubble-btn.pop-bad {\n  animation: shake 0.25s ease;\n  filter: grayscale(0.6);\n}\n\n@keyframes floatBubble {\n  0%, 100% { transform: translateY(0px); }\n  50% { transform: translateY(-8px); }\n}\n\n/* =========================================\n   TRUE / FALSE & COMPARE ARENAS\n   ========================================= */\n.tf-prompt {\n  gap: 14px;\n}\n\n.tf-pair {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n\n.tf-equals {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 2.2rem;\n  font-weight: 800;\n  color: var(--ink-muted);\n}\n\n.tf-shown-num {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 2.8rem;\n  font-weight: 800;\n  color: var(--kien-red);\n  background: #fff;\n  padding: 8px 22px;\n  border-radius: 16px;\n  border: 2px solid var(--border);\n}\n\n.tf-actions {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  margin-bottom: 10px;\n}\n\n.tf-btn {\n  position: relative;\n  border: 2px solid transparent;\n  border-radius: 18px;\n  padding: 20px 16px;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.45rem;\n  font-weight: 800;\n  cursor: pointer;\n  transition: transform 0.12s ease, box-shadow 0.12s ease;\n}\n\n.tf-true {\n  background: var(--green-soft);\n  color: var(--green);\n  border-color: #86efac;\n  box-shadow: 0 5px 0 #86efac;\n}\n\n.tf-false {\n  background: var(--danger-soft);\n  color: var(--danger);\n  border-color: #fca5a5;\n  box-shadow: 0 5px 0 #fca5a5;\n}\n\n.tf-btn:hover:not(:disabled) {\n  transform: translateY(-2px);\n}\n\n.tf-key {\n  position: absolute;\n  top: 10px;\n  left: 12px;\n  font-size: 0.8rem;\n  background: rgba(255, 255, 255, 0.8);\n  padding: 2px 8px;\n  border-radius: 6px;\n}\n\n.cmp-instruction {\n  text-align: center;\n  margin: 0 0 16px;\n  font-size: 0.96rem;\n  color: var(--ink-muted);\n}\n\n.cmp-grid {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  align-items: stretch;\n  gap: 14px;\n  margin-bottom: 12px;\n}\n\n.cmp-vs {\n  align-self: center;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: var(--kien-red);\n  background: var(--kien-gold-soft);\n  border: 2px solid var(--kien-gold);\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n}\n\n.cmp-card {\n  position: relative;\n  border: 2px solid var(--border);\n  background: linear-gradient(145deg, #fffdf8, #f4f9ff);\n  border-radius: 20px;\n  padding: 28px 16px;\n  cursor: pointer;\n  font-family: inherit;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  text-align: center;\n  box-shadow: 0 5px 0 var(--border);\n  transition: all 0.14s ease;\n}\n\n.cmp-card:hover:not(:disabled) {\n  border-color: var(--kien-blue);\n  transform: translateY(-3px);\n}\n\n.cmp-card.correct {\n  background: var(--green-soft);\n  border-color: var(--green);\n  box-shadow: 0 5px 0 #86efac;\n}\n\n.cmp-card.wrong {\n  background: var(--danger-soft);\n  border-color: var(--danger);\n  animation: shake 0.25s ease;\n}\n\n.cmp-reveal {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.15rem;\n  font-weight: 800;\n  color: var(--kien-red);\n  min-height: 24px;\n}\n\n/* =========================================\n   RESULT SCREEN\n   ========================================= */\n.result-card {\n  max-width: 620px;\n  margin: 0 auto;\n  background: var(--surface);\n  border: 2px solid var(--kien-gold);\n  border-radius: var(--radius-lg);\n  padding: 32px 26px;\n  text-align: center;\n  box-shadow: var(--shadow);\n}\n\n.result-stars {\n  font-size: 2.8rem;\n  margin-bottom: 6px;\n}\n\n.result-title {\n  margin: 0;\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.9rem;\n}\n\n.record-badge {\n  display: inline-block;\n  margin-top: 12px;\n  background: var(--kien-gold-soft);\n  border: 2px solid var(--kien-gold);\n  color: var(--kien-brown);\n  font-weight: 800;\n  font-size: 0.9rem;\n  padding: 6px 16px;\n  border-radius: 999px;\n}\n\n.result-stats {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n  margin: 22px 0;\n}\n\n.r-stat {\n  background: var(--surface-soft);\n  border-radius: 14px;\n  padding: 14px;\n  border: 1px solid var(--border);\n}\n\n.r-stat span {\n  display: block;\n  font-size: 0.8rem;\n  font-weight: 700;\n  color: var(--ink-muted);\n}\n\n.r-stat strong {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", sans-serif;\n  font-size: 1.6rem;\n  color: var(--kien-blue-dark);\n}\n\n.result-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  align-items: center;\n}\n\n/* FOOTER */\n.footer {\n  border-top: 2px solid var(--border);\n  padding: 16px 0;\n  background: rgba(255, 255, 255, 0.72);\n}\n\n.footer-inner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  font-size: 0.84rem;\n}\n\n.footer-brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.footer-logo {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  object-fit: cover;\n}\n\n/* RESPONSIVE */\n@media (max-width: 760px) {\n  .level-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .topic-group-tabs {\n    grid-template-columns: 1fr;\n  }\n  .mode-grid {\n    grid-template-columns: 1fr;\n  }\n  .bubble-field {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .cmp-grid {\n    grid-template-columns: 1fr;\n  }\n  .cmp-vs {\n    margin: 0 auto;\n  }\n}\n\n@media (max-width: 540px) {\n  .arena-options {\n    grid-template-columns: 1fr;\n  }\n  .prompt-big-num {\n    font-size: 2.8rem;\n  }\n  .prompt-big-num.num-long {\n    font-size: 1.9rem;\n  }\n  .hero-banner {\n    padding: 18px;\n  }\n  .cr-field input {\n    width: 140px;\n  }\n}\n\n.thanh { display: flex; justify-content: flex-end; gap: 10px; margin-bottom: 10px; }\n\n/* === Kiến Học English unified theme === */\n.wrap {\n  --kien-red: var(--t, #c23a1a);\n  --kien-red-dark: #a63014;\n  --kien-red-soft: var(--tpale, #fce7df);\n  --kien-blue: var(--n, #1666a5);\n  --kien-blue-dark: var(--n, #1666a5);\n  --kien-blue-soft: var(--npale, #e2eff9);\n  --kien-gold: var(--gold, #f2b33d);\n  --kien-gold-soft: var(--gpale, #fdf0cf);\n  --kien-brown: var(--ink, #241c15);\n  --bg: transparent;\n  --surface: var(--card, #ffffff);\n  --surface-soft: var(--panel, #f6efe1);\n  --ink: var(--ink, #241c15);\n  --ink-muted: var(--soft, #665747);\n  --border: var(--rule, #e6d8c1);\n  --green: var(--ok, #1f7a4d);\n  --green-soft: color-mix(in srgb, var(--ok, #1f7a4d) 16%, var(--card, #ffffff));\n  --danger: var(--t, #c23a1a);\n  --danger-soft: var(--tpale, #fce7df);\n  --radius-lg: 20px;\n  --radius-md: 14px;\n  --shadow: none;\n  --shadow-pop: none;\n  font-family: \"Be Vietnam Pro\", system-ui, sans-serif;\n  background: transparent;\n  color: var(--ink);\n  color-scheme: inherit;\n  padding: clamp(20px, 3vw, 32px) 0 clamp(28px, 4vw, 48px);\n}\n.container {\n  max-width: 1120px;\n  padding-inline: max(16px, 4vw);\n}\n.so-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px 14px;\n  margin-bottom: 18px;\n}\n.so-bar .main-nav {\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  background: none;\n  border: 0;\n  box-shadow: none;\n}\n.so-bar .thanh {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.nav-pill {\n  min-height: 44px;\n  padding: 8px 16px;\n  border: 2px solid var(--border);\n  border-radius: 14px;\n  background: var(--surface);\n  color: var(--ink);\n  font: 600 15px/1.25 \"Be Vietnam Pro\", system-ui, sans-serif;\n  box-shadow: none;\n}\n.nav-pill:hover { border-color: var(--kien-blue); color: var(--kien-blue); }\n.nav-pill.active {\n  background: var(--kien-blue-soft);\n  border-color: var(--kien-blue);\n  color: var(--kien-blue);\n  box-shadow: none;\n}\n.nav-pill-game.active {\n  background: var(--kien-red);\n  border-color: var(--kien-red);\n  color: #fff;\n  box-shadow: none;\n}\n.icon-pill {\n  width: 42px;\n  height: 42px;\n  border: 2px solid var(--border);\n  background: var(--surface);\n  color: var(--ink);\n  box-shadow: none;\n}\n.trophy-pill {\n  min-height: 42px;\n  padding: 6px 14px;\n  border-radius: 14px;\n  background: var(--kien-gold-soft);\n  border: 2px solid var(--kien-gold);\n  color: var(--ink);\n}\n/* Hide redundant marketing hero banner inside Kiến thức tab */\n.hero-banner { display: none; }\n\n/* Flat crisp cards matching index.html */\n.section-block,\n.lobby-card,\n.arena-card,\n.result-card {\n  background: var(--surface);\n  border: 2px solid var(--border);\n  border-radius: 20px;\n  box-shadow: none;\n}\n.section-block { padding: 18px 20px; margin-bottom: 16px; }\n.section-head h3 {\n  font-family: \"Baloo 2\", \"Be Vietnam Pro\", system-ui, sans-serif;\n  font-size: 20px;\n  color: var(--ink);\n}\n.core-card,\n.example-card,\n.level-btn,\n.dur-btn,\n.mode-card,\n.ext-tab,\n.tg-tab,\n.outline-btn,\n.ghost-btn,\n.exit-btn,\n.game-opt-btn,\n.cmp-card,\n.tf-btn {\n  background: var(--surface);\n  color: var(--ink);\n  border: 2px solid var(--border);\n  border-radius: 14px;\n  box-shadow: none;\n}\n.core-card:hover,\n.example-card:hover,\n.level-btn:hover,\n.dur-btn:hover,\n.mode-card:hover,\n.outline-btn:hover,\n.game-opt-btn:hover:not(:disabled),\n.cmp-card:hover:not(:disabled) {\n  background: var(--kien-blue-soft);\n  border-color: var(--kien-blue);\n  color: var(--ink);\n  transform: none;\n  box-shadow: none;\n}\n.core-card.speaking,\n.level-btn.active,\n.dur-btn.active,\n.mode-card.active,\n.ext-tab.active,\n.tg-tab.active {\n  background: var(--kien-blue-soft);\n  border-color: var(--kien-blue);\n  color: var(--kien-blue);\n  box-shadow: none;\n}\n.example-card { background: var(--surface-soft); }\n.example-breakdown {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  color: var(--ink-muted);\n}\n.quick-try-bar,\n.quick-try-output,\n.arena-prompt,\n.bubble-target-bar,\n.bubble-field,\n.hud-bar,\n.r-stat,\n.custom-range-box {\n  background: var(--surface-soft);\n  border: 2px solid var(--border);\n  border-radius: 16px;\n  color: var(--ink);\n  box-shadow: none;\n}\n.quick-try-input-group input,\n.dictation-input,\n.cr-field input {\n  background: var(--surface);\n  color: var(--ink);\n  border: 2px solid var(--border);\n  border-radius: 14px;\n}\n.quick-try-input-group code {\n  background: var(--surface);\n  color: var(--kien-blue);\n  border: 1px solid var(--border);\n}\n.start-game-btn,\n.listen-big-btn,\n.cta-game-btn {\n  background: var(--kien-red);\n  border: 2px solid var(--kien-red);\n  color: #fff;\n  border-radius: 14px;\n  box-shadow: none;\n}\n.start-game-btn:hover,\n.listen-big-btn:hover {\n  filter: brightness(1.06);\n  transform: none;\n  box-shadow: none;\n}\n.speak-circle-btn {\n  background: var(--kien-blue);\n  color: #fff;\n  border: 0;\n  box-shadow: none;\n}\n.bubble-btn {\n  background: var(--surface);\n  color: var(--ink);\n  border: 2px solid var(--kien-blue);\n  box-shadow: none;\n}\n.bubble-btn:hover:not(:disabled) {\n  background: var(--kien-blue-soft);\n}\n.game-opt-btn.correct,\n.cmp-card.correct,\n.bubble-btn.correct {\n  background: var(--green-soft);\n  border-color: var(--green);\n  color: var(--ink);\n  box-shadow: none;\n}\n.game-opt-btn.wrong,\n.cmp-card.wrong,\n.bubble-btn.wrong {\n  background: var(--danger-soft);\n  border-color: var(--danger);\n  color: var(--ink);\n  box-shadow: none;\n}\n.tf-shown-num {\n  background: var(--surface);\n  color: var(--kien-blue);\n  border: 2px solid var(--border);\n}\n.tf-true { border-color: var(--green); color: var(--green); }\n.tf-false { border-color: var(--danger); color: var(--danger); }\n.badge-en {\n  background: var(--kien-blue-soft);\n  color: var(--kien-blue);\n  border: 1px solid var(--kien-blue);\n}\n.timer-fill { background: var(--kien-blue); }\n.cmp-vs {\n  background: var(--kien-gold-soft);\n  border: 2px solid var(--kien-gold);\n  color: var(--ink);\n}\n.record-badge {\n  background: var(--kien-gold-soft);\n  border-color: var(--kien-gold);\n  color: var(--ink);\n}\n@media (max-width: 600px) {\n  .section-block { padding: 14px; }\n  .so-bar { gap: 8px; }\n}\n\n/* === Compact non-scrolling layout === */\n.quick-try-top {\n  margin: 0 0 14px;\n  padding: 12px 14px;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 12px;\n  align-items: center;\n}\n.quick-try-top .quick-try-input-group label { font-size: 13.5px; margin-bottom: 6px; display: block; }\n.quick-try-top .quick-try-input-group input { min-height: 42px; padding: 8px 12px; font-size: 15px; }\n.quick-try-top .quick-try-output { margin: 0; padding: 10px 12px; min-height: 48px; }\n@media (max-width: 720px) { .quick-try-top { grid-template-columns: 1fr; } }\n\n.learn-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n.learn-tab {\n  min-height: 38px;\n  padding: 6px 13px;\n  border: 2px solid var(--border);\n  border-radius: 12px;\n  background: var(--surface);\n  color: var(--ink-muted);\n  font: 600 14px/1.2 \"Be Vietnam Pro\", system-ui, sans-serif;\n  cursor: pointer;\n}\n.learn-tab:hover { border-color: var(--kien-blue); color: var(--kien-blue); }\n.learn-tab.active {\n  background: var(--kien-blue-soft);\n  border-color: var(--kien-blue);\n  color: var(--kien-blue);\n}\n.learn-pane { display: none; }\n.learn-pane.active { display: block; }\n.section-head { margin-bottom: 12px; }\n.core-grid { gap: 8px; }\n.core-card { padding: 10px 8px; }\n.example-grid { gap: 10px; }\n.example-card { padding: 12px; }\n.ext-tabs { gap: 6px; margin-bottom: 10px; }\n.ext-tab { padding: 6px 10px; font-size: 13px; }\n\n/* Compact Game Lobby */\n.lobby-header { display: none; }\n.lobby-card { padding: 18px; }\n.lobby-section { margin-bottom: 14px; }\n.lobby-label { font-size: 14px; margin-bottom: 8px; }\n.topic-group-tabs { gap: 8px; margin-bottom: 10px; }\n.tg-tab { padding: 8px 12px; font-size: 14px; }\n.level-grid { gap: 8px; }\n.level-btn { padding: 10px 8px; }\n.level-btn .lvl-icon { font-size: 1.15rem; }\n.level-btn small { font-size: 12px; }\n.custom-range-box { padding: 10px 12px; margin-top: 10px; }\n.custom-range-box:not(:has(#useCustomRange:checked)) .custom-range-inputs,\n.custom-range-box:not(:has(#useCustomRange:checked)) .cr-status { display: none; }\n.mode-grid { gap: 8px; }\n.mode-card { padding: 10px 12px; }\n.mode-card p { font-size: 12.5px; margin-top: 2px; }\n.duration-pills { gap: 8px; }\n.dur-btn { padding: 7px 12px; font-size: 13.5px; }\n.lobby-footer { margin-top: 14px; padding-top: 12px; }\n\n/* === Collapsible & 3-column mobile compact cards === */\n.learn-fold {\n  background: var(--surface);\n  border: 2px solid var(--border);\n  border-radius: 16px;\n  padding: 0 14px;\n}\n.learn-fold > summary {\n  list-style: none;\n  cursor: pointer;\n  min-height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  font-weight: 700;\n  font-size: 15px;\n  color: var(--ink);\n}\n.learn-fold > summary::-webkit-details-marker { display: none; }\n.learn-fold > summary::after {\n  content: \"Mở\";\n  flex: none;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--kien-blue);\n  background: var(--kien-blue-soft);\n  padding: 4px 10px;\n  border-radius: 10px;\n}\n.learn-fold[open] > summary::after { content: \"Ẩn\"; }\n.learn-fold-body { padding: 4px 0 14px; }\n.learn-fold .section-block {\n  border: 0;\n  padding: 6px 0 0;\n  margin: 0;\n  background: transparent;\n}\n.core-grid,\n.core-grid-compact {\n  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));\n  gap: 7px;\n}\n.core-grid-big {\n  grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));\n  gap: 8px;\n}\n.example-grid {\n  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));\n  gap: 8px;\n}\n.core-card {\n  padding: 8px 6px;\n  gap: 2px;\n  border-radius: 12px;\n}\n.core-dots { display: none; }\n.core-num {\n  font-size: 1.35rem;\n  line-height: 1.1;\n}\n.core-word {\n  font-size: 0.9rem;\n  line-height: 1.2;\n}\n.core-vi {\n  font-size: 0.74rem;\n  line-height: 1.2;\n}\n.core-speak-icon {\n  font-size: 0.75rem;\n  top: 4px;\n  right: 5px;\n  opacity: 0.55;\n}\n\n/* === Ultra-compact Game Lobby (fits 1 mobile screen) === */\n.lobby-card { padding: 14px; }\n.lobby-section { margin-bottom: 12px; }\n.lobby-label { font-size: 13.5px; margin-bottom: 6px; color: var(--ink-muted); }\n.topic-group-tabs {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr) !important;\n  gap: 6px;\n  margin-bottom: 8px;\n}\n.tg-tab {\n  padding: 7px 6px;\n  font-size: 13.5px;\n  white-space: nowrap;\n  justify-content: center;\n}\n.level-grid {\n  display: flex !important;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.level-btn {\n  flex: 1 1 auto;\n  flex-direction: row !important;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  padding: 7px 10px !important;\n  min-height: 38px;\n  border-radius: 11px !important;\n}\n.level-btn .lvl-icon { font-size: 1rem !important; margin: 0 !important; }\n.level-btn strong { font-size: 13.5px; line-height: 1.2; white-space: nowrap; }\n.level-btn small { display: none !important; }\n.custom-range-box { padding: 8px 10px; margin-top: 8px; border-radius: 12px; }\n.custom-radio-label { font-size: 13.5px; gap: 8px; }\n.mode-grid {\n  display: grid !important;\n  grid-template-columns: repeat(3, 1fr) !important;\n  gap: 6px;\n}\n.mode-card {\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 4px;\n  padding: 9px 6px !important;\n  border-radius: 12px !important;\n}\n.mode-card .mode-icon {\n  font-size: 1.2rem;\n  width: auto;\n  height: auto;\n  background: none;\n}\n.mode-card strong { font-size: 13px; line-height: 1.2; }\n.duration-grid {\n  display: grid !important;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 6px;\n}\n.dur-btn {\n  padding: 7px 4px !important;\n  font-size: 13px !important;\n  justify-content: center;\n  white-space: nowrap;\n  border-radius: 11px !important;\n}\n.lobby-footer {\n  margin-top: 10px;\n  padding-top: 10px;\n  gap: 8px;\n}\n.lobby-best { font-size: 13px; }\n.start-game-btn { width: 100%; min-height: 44px; font-size: 15px; }\n\n/* Hide sound & trophy pills and match 2-column Ngữ pháp mode bar */\n.so-bar { display: block; margin-bottom: 12px; }\n.so-bar .thanh { display: none !important; }\n.so-bar .main-nav { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }\n.so-bar .nav-pill { justify-content: center; min-height: 40px; padding: 6px 8px; font-size: 14px; }\n</style><div class=\"wrap\"><main class=\"container main-content\">\n    <!-- 2 MAIN VIEWS: 1) CORE NUMBERS, 2) REFLEX GAME -->\n    <div class=\"so-bar\">\n      <nav class=\"main-nav\" role=\"tablist\" aria-label=\"Chọn khu vực\">\n        <button class=\"nav-pill active\" data-view=\"learn\" role=\"tab\" aria-selected=\"true\" type=\"button\">📖 Học số</button>\n        <button class=\"nav-pill nav-pill-game\" data-view=\"game\" role=\"tab\" aria-selected=\"false\" type=\"button\">🎮 Game phản xạ</button>\n      </nav>\n      <div class=\"thanh\">\n        <button id=\"btnSfxToggle\" class=\"icon-pill\" type=\"button\" title=\"Bật/tắt âm thanh hiệu ứng\">🔊</button>\n        <div class=\"trophy-pill\" title=\"Kỷ lục điểm cao nhất\">🏆 <strong id=\"bestScoreTop\">0</strong></div>\n      </div>\n    </div>\n\n    <!-- =================================================\n         VIEW 1: CORE NUMBERS + EXTENDED TOPICS\n         ================================================= -->\n    <section id=\"view-learn\" class=\"view-panel active\" role=\"tabpanel\">\n      <div class=\"hero-banner\">\n        <div class=\"hero-banner-left\">\n          \n          <div>\n            <span id=\"learnLangBadge\" class=\"badge badge-en\">🇬🇧 Đang học: Tiếng Anh</span>\n            <h2 class=\"hero-heading\">Học nhanh số cốt lõi, số toán học &amp; đời sống — rồi vào game phản xạ!</h2>\n            <p class=\"hero-desc\">\n              Nắm vững từ <strong>0 → chục tỷ</strong>, đến <strong>số âm, độ, thập phân, phân số, %</strong> và <strong>giá tiền, số ĐT, năm, giờ</strong>. Nhấn từng thẻ để nghe đọc chuẩn.\n            </p>\n          </div>\n        </div>\n        <button id=\"btnGoPlay\" class=\"cta-game-btn\" type=\"button\">\n          🎮 Chơi Game Ngay →\n        </button>\n      </div>\n\n      <!-- Compact Quick Try at top -->\n      <div class=\"quick-try-bar quick-try-top\">\n        <div class=\"quick-try-input-group\">\n          <label for=\"quickTryInput\">🔎 Tra nhanh cách đọc số (VD: <code>743</code>, <code>-15</code>, <code>3/4</code>, <code>25%</code>, <code>21st</code>, <code>15/08/2026</code>):</label>\n          <input type=\"text\" id=\"quickTryInput\" value=\"743\" placeholder=\"Gõ số bất kỳ để xem cách đọc và nghe...\" />\n        </div>\n        <div id=\"quickTryOutput\" class=\"quick-try-output\"></div>\n      </div>\n\n      <details class=\"learn-fold\">\n        <summary><span>📖 Bảng học số (0–10, 11–90, 100→Tỷ, Toán &amp; Đời sống)</span></summary>\n        <div class=\"learn-fold-body\">\n      <!-- 5 Compact Sub-tabs (no long scrolling) -->\n      <div class=\"learn-tabs\" role=\"tablist\" aria-label=\"Nhóm số\">\n        <button class=\"learn-tab active\" data-lt=\"g1\" type=\"button\">0 – 10</button>\n        <button class=\"learn-tab\" data-lt=\"g2\" type=\"button\">11 – 90</button>\n        <button class=\"learn-tab\" data-lt=\"g3\" type=\"button\">100 → Tỷ</button>\n        <button class=\"learn-tab\" data-lt=\"g4\" type=\"button\">Ghép số lẻ</button>\n        <button class=\"learn-tab\" data-lt=\"g5\" type=\"button\">Toán &amp; Đời sống</button>\n      </div>\n\n      <!-- Group 1: 0 - 10 -->\n      <div class=\"section-block learn-pane active\" data-lp=\"g1\">\n        <div class=\"section-head\">\n          <h3>Các số nền tảng (0 – 10)</h3>\n          <button id=\"btnPlayCore10\" class=\"outline-btn\" type=\"button\">▶ Đọc 1 → 10</button>\n        </div>\n        <div id=\"coreGrid0to10\" class=\"core-grid\"></div>\n      </div>\n\n      <!-- Group 2: 11-19 & Tens (20 - 90) -->\n      <div class=\"section-block learn-pane\" data-lp=\"g2\">\n        <div class=\"section-head\">\n          <div>\n            <h3>11 – 19 &amp; Hàng chục (20 – 90)</h3>\n            <p id=\"tensRuleTip\" class=\"muted\"></p>\n          </div>\n        </div>\n        <div id=\"coreGrid11to19\" class=\"core-grid core-grid-compact\" style=\"margin-bottom:12px\"></div>\n        <div id=\"coreGridTens\" class=\"core-grid core-grid-compact\"></div>\n      </div>\n\n      <!-- Group 3: Big Milestone Numbers up to 10 Billion -->\n      <div class=\"section-block learn-pane\" data-lp=\"g3\">\n        <div class=\"section-head\">\n          <div>\n            <h3>Các mốc số lớn (100 → 10 Tỷ)</h3>\n            <p id=\"bigRuleTip\" class=\"muted\"></p>\n          </div>\n        </div>\n        <div id=\"coreGridBig\" class=\"core-grid core-grid-big\"></div>\n      </div>\n\n      <!-- Group 4: Compound Numbers -->\n      <div class=\"section-block learn-pane\" data-lp=\"g4\">\n        <div class=\"section-head\">\n          <div>\n            <h3>Cách ghép &amp; đọc số lẻ</h3>\n            <p id=\"compoundRuleTip\" class=\"muted\"></p>\n          </div>\n        </div>\n        <div id=\"coreGridExamples\" class=\"example-grid\"></div>\n      </div>\n\n      <!-- Group 5: Extended Math, Daily Life & Traps -->\n      <div class=\"section-block learn-pane\" data-lp=\"g5\">\n        <div class=\"ext-tabs\" id=\"extTabs\" role=\"tablist\">\n          <button class=\"ext-tab active\" data-ext=\"neg_deg\" type=\"button\">➖ Số âm &amp; Độ</button>\n          <button class=\"ext-tab\" data-ext=\"dec_pct\" type=\"button\">🔹 Thập phân &amp; %</button>\n          <button class=\"ext-tab\" data-ext=\"fraction\" type=\"button\">🍕 Phân số</button>\n          <button class=\"ext-tab\" data-ext=\"ordinal\" type=\"button\">🏅 Số thứ tự</button>\n          <button class=\"ext-tab\" data-ext=\"measure\" type=\"button\">📏 Đo lường</button>\n          <button class=\"ext-tab\" data-ext=\"pow_roman\" type=\"button\">⚡ Lũy thừa &amp; La Mã</button>\n          <button class=\"ext-tab\" data-ext=\"price\" type=\"button\">💰 Giá tiền</button>\n          <button class=\"ext-tab\" data-ext=\"phone\" type=\"button\">📱 Số ĐT</button>\n          <button class=\"ext-tab\" data-ext=\"date\" type=\"button\">📆 Ngày tháng</button>\n          <button class=\"ext-tab\" data-ext=\"year_time\" type=\"button\">⏰ Năm &amp; Giờ</button>\n          <button class=\"ext-tab\" data-ext=\"ratio_times\" type=\"button\">⚖️ Tỉ số &amp; Lần</button>\n          <button class=\"ext-tab\" data-ext=\"discount_approx\" type=\"button\">🏷️ Giảm giá</button>\n          <button class=\"ext-tab\" data-ext=\"room_floor\" type=\"button\">🏢 Tầng &amp; Phòng</button>\n          <button class=\"ext-tab\" data-ext=\"traps\" type=\"button\">⚠️ Bẫy phát âm</button>\n        </div>\n        <div id=\"extRuleBanner\" class=\"ext-rule-banner\"></div>\n        <div id=\"extCardsGrid\" class=\"example-grid\"></div>\n      </div>\n\n        </div>\n      </details>\n      <button id=\"btnGoPlayBottom\" type=\"button\" hidden></button>\n    </section>\n\n    <!-- =================================================\n         VIEW 2: REFLEX GAME ARENA\n         ================================================= -->\n    <section id=\"view-game\" class=\"view-panel\" role=\"tabpanel\">\n      <!-- LOBBY SCREEN -->\n      <div id=\"gameLobby\" class=\"game-lobby\">\n        <div class=\"lobby-card\">\n          <div class=\"lobby-header\">\n            <span id=\"gameLangBadge\" class=\"badge badge-en\">🇬🇧 Chế độ: Tiếng Anh</span>\n            <h2>🎮 Đấu Trường Phản Xạ Số</h2>\n            <p class=\"muted\">Chọn <strong>Chủ đề số</strong>, <strong>Trò chơi</strong> và <strong>Thời gian</strong> rồi bấm Bắt đầu!</p>\n          </div>\n\n          <!-- STEP 1: TOPIC GROUP TABS -->\n          <div class=\"lobby-section\">\n            <label class=\"lobby-label\">Bước 1: Chọn chủ đề / mức số muốn luyện</label>\n\n            <div class=\"topic-group-tabs\" id=\"topicGroupTabs\">\n              <button class=\"tg-tab active\" data-group=\"numbers\" type=\"button\">🔢 Số đếm</button>\n              <button class=\"tg-tab\" data-group=\"math\" type=\"button\">📐 Toán</button>\n              <button class=\"tg-tab\" data-group=\"life\" type=\"button\">🌍 Đời sống</button>\n            </div>\n\n            <!-- Group A: Standard Integers -->\n            <div id=\"group-numbers\" class=\"topic-group-panel active\">\n              <div class=\"level-grid\" id=\"levelGrid\">\n                <button class=\"level-btn active\" data-topic=\"integer\" data-min=\"1\" data-max=\"10\" data-key=\"10\" data-label=\"1 – 10\" type=\"button\">\n                  <span class=\"lvl-icon\">🌱</span>\n                  <strong>1 – 10</strong>\n                  <small>Khởi động</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"integer\" data-min=\"1\" data-max=\"100\" data-key=\"100\" data-label=\"1 – 100\" type=\"button\">\n                  <span class=\"lvl-icon\">🌿</span>\n                  <strong>1 – 100</strong>\n                  <small>Số lẻ 2 chữ số</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"integer\" data-min=\"1\" data-max=\"1000\" data-key=\"1000\" data-label=\"1 – 1.000\" type=\"button\">\n                  <span class=\"lvl-icon\">🌳</span>\n                  <strong>1 – 1.000</strong>\n                  <small>Hàng trăm</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"integer\" data-min=\"1000\" data-max=\"1000000\" data-key=\"1m\" data-label=\"1K – 1 Triệu\" type=\"button\">\n                  <span class=\"lvl-icon\">🔥</span>\n                  <strong>1K – 1 Triệu</strong>\n                  <small>Nghìn &amp; Triệu</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"integer\" data-min=\"1000000\" data-max=\"1000000000\" data-key=\"1b\" data-label=\"1Tr – 1 Tỷ\" type=\"button\">\n                  <span class=\"lvl-icon\">💎</span>\n                  <strong>1Tr – 1 Tỷ</strong>\n                  <small>Hàng tỷ</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"integer\" data-min=\"100000000\" data-max=\"99000000000\" data-key=\"99b\" data-label=\"100Tr – 99 Tỷ\" type=\"button\">\n                  <span class=\"lvl-icon\">👑</span>\n                  <strong>100Tr – 99 Tỷ</strong>\n                  <small>Siêu khó (Chục tỷ)</small>\n                </button>\n              </div>\n\n              <div id=\"customRangeBox\" class=\"custom-range-box\">\n                <div class=\"custom-range-top\">\n                  <label class=\"custom-radio-label\">\n                    <input type=\"checkbox\" id=\"useCustomRange\" />\n                    <span>✏️ <strong>Tự chọn khoảng số</strong></span>\n                  </label>\n                </div>\n                <div class=\"custom-range-inputs\">\n                  <div class=\"cr-field\">\n                    <label for=\"customMinInput\">Từ số</label>\n                    <input type=\"number\" id=\"customMinInput\" min=\"0\" max=\"99999999990\" value=\"10\" />\n                  </div>\n                  <span class=\"cr-arrow\">→</span>\n                  <div class=\"cr-field\">\n                    <label for=\"customMaxInput\">Đến số</label>\n                    <input type=\"number\" id=\"customMaxInput\" min=\"5\" max=\"99999999999\" value=\"999\" />\n                  </div>\n                  <button id=\"btnApplyCustom\" class=\"outline-btn\" type=\"button\">Dùng khoảng này</button>\n                </div>\n                <div id=\"customRangeStatus\" class=\"cr-status\"></div>\n              </div>\n            </div>\n\n            <!-- Group B: Math & Measurement -->\n            <div id=\"group-math\" class=\"topic-group-panel\">\n              <div class=\"level-grid\">\n                <button class=\"level-btn\" data-topic=\"negative\" data-key=\"negative\" data-label=\"Số âm\" type=\"button\">\n                  <span class=\"lvl-icon\">➖</span>\n                  <strong>Số âm</strong>\n                  <small>-15, -240...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"degree\" data-key=\"degree\" data-label=\"Nhiệt độ & Góc\" type=\"button\">\n                  <span class=\"lvl-icon\">🌡️</span>\n                  <strong>Nhiệt độ &amp; Độ</strong>\n                  <small>-5°C, 37.5°C, 90°</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"decimal\" data-key=\"decimal\" data-label=\"Số thập phân\" type=\"button\">\n                  <span class=\"lvl-icon\">🔹</span>\n                  <strong>Số thập phân</strong>\n                  <small>3.14, 0.05...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"fraction\" data-key=\"fraction\" data-label=\"Phân số\" type=\"button\">\n                  <span class=\"lvl-icon\">🍕</span>\n                  <strong>Phân số</strong>\n                  <small>1/2, 3/4, 2/5...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"percent\" data-key=\"percent\" data-label=\"Phần trăm\" type=\"button\">\n                  <span class=\"lvl-icon\">📊</span>\n                  <strong>Phần trăm</strong>\n                  <small>12.5%, 25%...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"ordinal\" data-key=\"ordinal\" data-label=\"Số thứ tự\" type=\"button\">\n                  <span class=\"lvl-icon\">🏅</span>\n                  <strong>Số thứ tự</strong>\n                  <small id=\"hintOrdinal\">1st, 2nd, 3rd...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"measure\" data-key=\"measure\" data-label=\"Đơn vị đo lường\" type=\"button\">\n                  <span class=\"lvl-icon\">📏</span>\n                  <strong>Đo lường</strong>\n                  <small>km, kg, cm, m, L</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"math_ops\" data-key=\"math_ops\" data-label=\"Tính nhẩm (+ − × ÷)\" type=\"button\">\n                  <span class=\"lvl-icon\">🧮</span>\n                  <strong>Tính nhẩm</strong>\n                  <small>Cộng, trừ, nhân, chia</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"power\" data-key=\"power\" data-label=\"Lũy thừa & Căn\" type=\"button\">\n                  <span class=\"lvl-icon\">⚡</span>\n                  <strong>Lũy thừa &amp; Căn</strong>\n                  <small>5², 2³, 10⁴, √9...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"roman\" data-key=\"roman\" data-label=\"Số La Mã\" type=\"button\">\n                  <span class=\"lvl-icon\">🏛️</span>\n                  <strong>Số La Mã</strong>\n                  <small>IV, IX, XIV, L, C...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"math_mix\" data-key=\"math_mix\" data-label=\"Tổng hợp Toán\" type=\"button\">\n                  <span class=\"lvl-icon\">🎲</span>\n                  <strong>Tổng hợp Toán</strong>\n                  <small>Trộn tất cả loại trên</small>\n                </button>\n              </div>\n            </div>\n\n            <!-- Group C: Daily Life & Traps -->\n            <div id=\"group-life\" class=\"topic-group-panel\">\n              <div class=\"level-grid\">\n                <button class=\"level-btn\" data-topic=\"price\" data-key=\"price\" data-label=\"Giá tiền\" type=\"button\">\n                  <span class=\"lvl-icon\">💰</span>\n                  <strong>Giá tiền</strong>\n                  <small>3.50, 25.80...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"phone\" data-key=\"phone\" data-label=\"Số điện thoại\" type=\"button\">\n                  <span class=\"lvl-icon\">📱</span>\n                  <strong>Số điện thoại</strong>\n                  <small id=\"hintPhone\">Đọc từng số, 0 → oh</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"date\" data-key=\"date\" data-label=\"Ngày tháng năm\" type=\"button\">\n                  <span class=\"lvl-icon\">📆</span>\n                  <strong>Ngày tháng năm</strong>\n                  <small>15/08/2026, 01/05...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"year\" data-key=\"year\" data-label=\"Năm\" type=\"button\">\n                  <span class=\"lvl-icon\">📅</span>\n                  <strong>Năm</strong>\n                  <small>1999, 2026...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"time\" data-key=\"time\" data-label=\"Giờ giấc\" type=\"button\">\n                  <span class=\"lvl-icon\">⏰</span>\n                  <strong>Giờ giấc</strong>\n                  <small>3:15, 3:30, 8:45...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"ratio\" data-key=\"ratio\" data-label=\"Tỉ số & Tỉ lệ\" type=\"button\">\n                  <span class=\"lvl-icon\">⚖️</span>\n                  <strong>Tỉ số &amp; Tỉ lệ</strong>\n                  <small>3:1, 2:0, 5:4...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"times\" data-key=\"times\" data-label=\"Số lần (1×, 2×...)\" type=\"button\">\n                  <span class=\"lvl-icon\">🔁</span>\n                  <strong>Số lần</strong>\n                  <small id=\"hintTimes\">once, twice, 3 times...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"discount\" data-key=\"discount\" data-label=\"Giảm giá\" type=\"button\">\n                  <span class=\"lvl-icon\">🏷️</span>\n                  <strong>Giảm giá</strong>\n                  <small id=\"hintDiscount\">20% off, 50% off...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"approx\" data-key=\"approx\" data-label=\"Khoảng & Ước lượng\" type=\"button\">\n                  <span class=\"lvl-icon\">≈</span>\n                  <strong>Ước lượng</strong>\n                  <small>10–15, ≈20, 100+</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"room_floor\" data-key=\"room_floor\" data-label=\"Tầng & Số phòng\" type=\"button\">\n                  <span class=\"lvl-icon\">🏢</span>\n                  <strong>Tầng &amp; Phòng</strong>\n                  <small>Tầng 3, Phòng 402...</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"traps\" data-key=\"traps\" data-label=\"Luyện Bẫy\" type=\"button\">\n                  <span class=\"lvl-icon\">⚠️</span>\n                  <strong>Luyện Bẫy</strong>\n                  <small>4/10/14/40, 13/30</small>\n                </button>\n                <button class=\"level-btn\" data-topic=\"life_mix\" data-key=\"life_mix\" data-label=\"Tổng hợp Đời sống\" type=\"button\">\n                  <span class=\"lvl-icon\">🎲</span>\n                  <strong>Tổng hợp Đời sống</strong>\n                  <small>Trộn tất cả loại trên</small>\n                </button>\n              </div>\n            </div>\n          </div>\n\n          <!-- STEP 2: 3 CORE GAME MODES -->\n          <div class=\"lobby-section\">\n            <label class=\"lobby-label\">Bước 2: Chọn chế độ chơi</label>\n            <div class=\"mode-grid\" id=\"gameModeGrid\">\n              <button class=\"mode-card active\" data-mode=\"speed\" type=\"button\">\n                <span class=\"mode-icon\">⚡</span><strong>Nhìn &amp; chọn</strong>\n              </button>\n              <button class=\"mode-card\" data-mode=\"listen\" type=\"button\">\n                <span class=\"mode-icon\">🎧</span><strong>Nghe &amp; chọn</strong>\n              </button>\n              <button class=\"mode-card\" data-mode=\"dictation\" type=\"button\">\n                <span class=\"mode-icon\">✍️</span><strong>Nghe &amp; gõ</strong>\n              </button>\n            </div>\n          </div>\n\n          <!-- STEP 3: DURATION -->\n          <div class=\"lobby-section\">\n            <label class=\"lobby-label\">Bước 3: Thời gian</label>\n            <div class=\"duration-grid\" id=\"durationGrid\">\n              <button class=\"dur-btn\" data-sec=\"60\" type=\"button\">1 phút</button>\n              <button class=\"dur-btn active\" data-sec=\"120\" type=\"button\">2 phút</button>\n              <button class=\"dur-btn\" data-sec=\"180\" type=\"button\">3 phút</button>\n              <button class=\"dur-btn\" data-sec=\"0\" type=\"button\">∞ Tự do</button>\n            </div>\n          </div>\n\n          <div class=\"lobby-footer\">\n            <div class=\"lobby-best\">\n              Đang chọn: <strong id=\"lobbyRangeSummary\">1 – 10</strong> • Kỷ lục: <strong id=\"lobbyBestScore\">0</strong> điểm\n            </div>\n            <button id=\"btnStartGame\" class=\"start-game-btn\" type=\"button\">\n              🚀 BẮT ĐẦU CHƠI (2 phút)\n            </button>\n          </div>\n        </div>\n      </div>\n\n      <!-- ACTIVE GAMEPLAY SCREEN -->\n      <div id=\"gamePlay\" class=\"game-play\" hidden>\n        <div class=\"hud-bar\">\n          <div class=\"hud-left\">\n            <button id=\"btnExitGame\" class=\"exit-btn\" type=\"button\" title=\"Thoát về chọn mức\">✕ Thoát</button>\n            <div class=\"hud-hearts\" id=\"hudHearts\" aria-label=\"Mạng sống\">❤️❤️❤️</div>\n          </div>\n\n          <div class=\"hud-timer-wrap\">\n            <div class=\"hud-timer-text\">⏱ <strong id=\"hudTime\">02:00</strong></div>\n            <div class=\"timer-track\">\n              <div id=\"timerFill\" class=\"timer-fill\"></div>\n            </div>\n          </div>\n\n          <div class=\"hud-right\">\n            <div class=\"hud-combo\" id=\"hudCombo\">🔥 x1</div>\n            <div class=\"hud-score\">⭐ <strong id=\"hudScore\">0</strong></div>\n          </div>\n        </div>\n\n        <!-- Arena 1: Speed & Listen (4 Choices) -->\n        <div id=\"arenaChoices\" class=\"arena-card\">\n          <div class=\"arena-top-meta\">\n            <span id=\"arenaModeTag\" class=\"badge badge-en\">⚡ Phản Xạ Tốc Độ</span>\n            <span id=\"arenaFastBonus\" class=\"bonus-toast\" aria-live=\"polite\"></span>\n          </div>\n          <div id=\"arenaPrompt\" class=\"arena-prompt\"></div>\n          <div id=\"arenaOptions\" class=\"arena-options\"></div>\n        </div>\n\n        <!-- Arena 2: Dictation (Listen & Type) -->\n        <div id=\"arenaDictation\" class=\"arena-card\" hidden>\n          <div class=\"arena-top-meta\">\n            <span id=\"dictationModeTag\" class=\"badge badge-en\">✍️ Nghe &amp; Tự Viết Số</span>\n            <span id=\"dictationToast\" class=\"bonus-toast\" aria-live=\"polite\"></span>\n          </div>\n          <div class=\"arena-prompt dictation-prompt\">\n            <p class=\"muted\" style=\"margin:0\">Nghe giọng đọc rồi gõ lại đúng con số bên dưới (nhấn <strong>Enter</strong> để nộp):</p>\n            <div class=\"dictation-audio-row\">\n              <button id=\"btnDictSpeak\" class=\"listen-big-btn\" type=\"button\">🔊 Nghe số</button>\n              <button id=\"btnDictSpeakSlow\" class=\"outline-btn\" type=\"button\">🐢 Nghe chậm</button>\n            </div>\n          </div>\n          <form id=\"dictationForm\" class=\"dictation-form\" autocomplete=\"off\">\n            <div class=\"dictation-input-row\">\n              <input type=\"text\" id=\"dictationInput\" class=\"dictation-input\" placeholder=\"Gõ con số bạn nghe được...\" autocomplete=\"off\" />\n              <button id=\"btnDictSubmit\" class=\"start-game-btn dict-submit-btn\" type=\"submit\">✓ Kiểm tra</button>\n            </div>\n            <div id=\"dictationPreview\" class=\"dictation-preview\"></div>\n            <div id=\"dictationFeedback\" class=\"dictation-feedback\" aria-live=\"polite\"></div>\n          </form>\n        </div>\n\n        <!-- Arena 3: Bubble Pop -->\n        <div id=\"arenaBubbles\" class=\"arena-card bubble-arena-card\" hidden>\n          <div class=\"bubble-target-bar\">\n            <div>\n              <span class=\"bubble-target-label\">Đập đúng bong bóng của số:</span>\n              <div id=\"bubbleTargetText\" class=\"bubble-target-word\"></div>\n            </div>\n            <button id=\"btnBubbleSpeak\" class=\"speak-circle-btn\" type=\"button\" title=\"Nghe lại\">🔊</button>\n          </div>\n          <div id=\"bubbleField\" class=\"bubble-field\"></div>\n        </div>\n\n        <!-- Arena 4: True / False Blitz -->\n        <div id=\"arenaTrueFalse\" class=\"arena-card\" hidden>\n          <div class=\"arena-top-meta\">\n            <span id=\"tfModeTag\" class=\"badge badge-en\">✅ Đúng hay Sai Siêu Tốc</span>\n            <span id=\"tfToast\" class=\"bonus-toast\" aria-live=\"polite\"></span>\n          </div>\n          <div id=\"tfPrompt\" class=\"arena-prompt tf-prompt\"></div>\n          <div class=\"tf-actions\">\n            <button id=\"btnTfTrue\" class=\"tf-btn tf-true\" type=\"button\">\n              <span class=\"tf-key\">←</span>\n              <strong>✓ ĐÚNG</strong>\n            </button>\n            <button id=\"btnTfFalse\" class=\"tf-btn tf-false\" type=\"button\">\n              <span class=\"tf-key\">→</span>\n              <strong>✕ SAI</strong>\n            </button>\n          </div>\n          <div id=\"tfFeedback\" class=\"dictation-feedback\" aria-live=\"polite\"></div>\n        </div>\n\n        <!-- Arena 5: Compare Blitz (Which is Bigger?) -->\n        <div id=\"arenaCompare\" class=\"arena-card\" hidden>\n          <div class=\"arena-top-meta\">\n            <span id=\"cmpModeTag\" class=\"badge badge-en\">⚖️ Số Nào Lớn Hơn?</span>\n            <span id=\"cmpToast\" class=\"bonus-toast\" aria-live=\"polite\"></span>\n          </div>\n          <p class=\"cmp-instruction\">Bấm chọn bên có <strong>GIÁ TRỊ LỚN HƠN</strong> (hoặc nhấn phím <strong>← / →</strong>):</p>\n          <div class=\"cmp-grid\">\n            <button id=\"btnCmpLeft\" class=\"cmp-card\" type=\"button\"></button>\n            <div class=\"cmp-vs\">VS</div>\n            <button id=\"btnCmpRight\" class=\"cmp-card\" type=\"button\"></button>\n          </div>\n          <div id=\"cmpFeedback\" class=\"dictation-feedback\" aria-live=\"polite\"></div>\n        </div>\n      </div>\n\n      <!-- GAME RESULT SCREEN -->\n      <div id=\"gameResult\" class=\"game-result\" hidden>\n        <div class=\"result-card\">\n          <div id=\"resultStars\" class=\"result-stars\">⭐⭐⭐</div>\n          <h2 id=\"resultTitle\" class=\"result-title\">Xuất sắc!</h2>\n          <p id=\"resultSub\" class=\"muted\">Phản xạ cực kỳ ấn tượng!</p>\n\n          <div id=\"newRecordBadge\" class=\"record-badge\" hidden>🏆 KỶ LỤC MỚI!</div>\n\n          <div class=\"result-stats\">\n            <div class=\"r-stat\">\n              <span>Tổng điểm</span>\n              <strong id=\"resScore\">0</strong>\n            </div>\n            <div class=\"r-stat\">\n              <span>Trả lời đúng</span>\n              <strong id=\"resCorrect\">0/0</strong>\n            </div>\n            <div class=\"r-stat\">\n              <span>Combo cao nhất</span>\n              <strong id=\"resCombo\">0</strong>\n            </div>\n            <div class=\"r-stat\">\n              <span>Tốc độ TB</span>\n              <strong id=\"resSpeed\">0.0s</strong>\n            </div>\n          </div>\n\n          <div class=\"result-actions\">\n            <button id=\"btnPlayAgain\" class=\"start-game-btn\" type=\"button\">🔄 Chơi lại ngay</button>\n            <button id=\"btnChangeLevel\" class=\"outline-btn\" type=\"button\">🎚️ Đổi chủ đề / game</button>\n            <button id=\"btnReviewCore\" class=\"ghost-btn\" type=\"button\">📖 Ôn lại số quan trọng</button>\n          </div>\n        </div>\n      </div>\n    </section>\n  </main></div>";
/* =========================================================
   Kiến Học Tập — UI Controller & 6 Reflex Game Modes
   Uses window.NumberEngine from numbers-engine.js
   ========================================================= */

const NE = window.NumberEngine;

const VI_MAP_EN = {
  0: "không", 1: "một", 2: "hai", 3: "ba", 4: "bốn", 5: "năm",
  6: "sáu", 7: "bảy", 8: "tám", 9: "chín", 10: "mười",
  11: "mười một", 12: "mười hai", 13: "mười ba", 14: "mười bốn", 15: "mười lăm",
  16: "mười sáu", 17: "mười bảy", 18: "mười tám", 19: "mười chín",
  20: "hai mươi", 30: "ba mươi", 40: "bốn mươi", 50: "năm mươi",
  60: "sáu mươi", 70: "bảy mươi", 80: "tám mươi", 90: "chín mươi",
  100: "một trăm",
  1000: "một nghìn",
  10000: "mười nghìn",
  100000: "một trăm nghìn",
  1000000: "một triệu",
  100000000: "một trăm triệu",
  1000000000: "một tỷ",
  10000000000: "mười tỷ"
};

const VI_MAP_ZH = {
  ...VI_MAP_EN,
  10000: "mười nghìn (1 vạn)",
  100000: "một trăm nghìn (10 vạn)",
  100000000: "một trăm triệu (1 ức)",
  1000000000: "một tỷ (10 ức)",
  10000000000: "mười tỷ (100 ức)"
};

/* =========================================================
   Audio: Speech Synthesis + Arcade Sound FX
   ========================================================= */
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  return audioCtx;
}

function playSfx(type) {
  if (!state.sfxEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === "ok") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (type === "combo") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(659.25, now);
      osc.frequency.setValueAtTime(880, now + 0.07);
      osc.frequency.setValueAtTime(1174.66, now + 0.14);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (type === "bad") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(135, now + 0.22);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (type === "finish") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      osc.frequency.setValueAtTime(1046.5, now + 0.3);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.55);
    }
  } catch (_) {}
}

function speakText(text, langOverride, rateOverride) {
  if (KH.speak(text, rateOverride || 0.96)) return;
  if (!("speechSynthesis" in window)) return;
  const lang = langOverride || state.lang;
  window.speechSynthesis.cancel();

  const code = lang === "en" ? "en-US" : "zh-CN";
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = code;
  utter.rate = rateOverride || 0.96;

  const voices = window.speechSynthesis.getVoices();
  const prefix = code.split("-")[0].toLowerCase();
  const match =
    voices.find((v) => v.lang.toLowerCase().startsWith(code.toLowerCase())) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  if (match) utter.voice = match;

  window.speechSynthesis.speak(utter);
}

function speakItem(item, rateOverride) {
  const txt = state.lang === "en" ? item.enText : item.zhHanzi;
  speakText(txt, state.lang, rateOverride);
}

function speakNumber(n, rateOverride) {
  const txt = state.lang === "en" ? NE.numberToEnglish(n) : NE.numberToChinese(n).hanzi;
  speakText(txt, state.lang, rateOverride);
}

/* =========================================================
   App State
   ========================================================= */
const state = {
  lang: "en",
  view: "learn",
  extTab: "neg_deg",
  sfxEnabled: localStorage.getItem("kien_en_sfx") !== "0",
  corePlayTimer: null,
  topic: "integer",
  topicLabel: "1 – 10",
  rangeMin: 1,
  rangeMax: 10,
  rangeKey: "10",
  isCustomRange: false,
  selectedMode: "speed", // speed | listen | dictation | bubble | truefalse | compare
  selectedDuration: 120,
  highScores: JSON.parse(localStorage.getItem("kien_en_highscores") || "{}"),
  game: {
    active: false,
    timeLeft: 120,
    totalTime: 120,
    timerId: null,
    hearts: 3,
    score: 0,
    combo: 0,
    maxCombo: 0,
    correct: 0,
    total: 0,
    questionStartMs: 0,
    reactionSumMs: 0,
    currentAnswer: null,
    currentOptions: [],
    tfIsTrue: true,
    tfShown: null,
    cmpLeft: null,
    cmpRight: null,
    locked: false
  }
};

function getRecordKey() {
  return `${state.lang}_${state.selectedMode}_${state.rangeKey}_${state.selectedDuration}`;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function getDurationLabel(sec) {
  if (sec === 0) return "Không giới hạn";
  return `${Math.round(sec / 60)} phút`;
}

function getBestOverall() {
  const vals = Object.values(state.highScores);
  return vals.length ? Math.max(...vals) : 0;
}

function updateTopScores() {
  root.getElementById("bestScoreTop").textContent = getBestOverall();
  root.getElementById("lobbyBestScore").textContent = state.highScores[getRecordKey()] || 0;
  root.getElementById("lobbyRangeSummary").textContent = state.topicLabel;
}

/* =========================================================
   Language & View Switching
   ========================================================= */
function setLanguage() {
  const lang = "en";
  state.lang = "en";
  stopCorePlayback();

  root.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  const isEn = lang === "en";
  const learnBadge = root.getElementById("learnLangBadge");
  learnBadge.textContent = isEn ? "🇬🇧 Đang học: Tiếng Anh" : "🇨🇳 Đang học: Tiếng Trung";
  learnBadge.className = `badge ${isEn ? "badge-en" : "badge-zh"}`;

  const gameBadge = root.getElementById("gameLangBadge");
  gameBadge.textContent = isEn ? "🇬🇧 Chế độ: Tiếng Anh" : "🇨🇳 Chế độ: Tiếng Trung";
  gameBadge.className = `badge ${isEn ? "badge-en" : "badge-zh"}`;

  root.getElementById("tensRuleTip").textContent = isEn
    ? "Mẹo Tiếng Anh: Hàng chục kết thúc bằng -ty (twenty, thirty...). Số 13–19 kết thúc bằng -teen."
    : "Mẹo Tiếng Trung: Lấy số (2–9) + 十 (shí). Ví dụ: 30 = 三十 (sānshí).";

  root.getElementById("bigRuleTip").textContent = isEn
    ? "Tiếng Anh tách nhóm mỗi 3 chữ số: thousand (nghìn), million (triệu), billion (tỷ)."
    : "Tiếng Trung tách nhóm mỗi 4 chữ số: 万 wàn (10 nghìn), 亿 yì (100 triệu), 十亿 shíyì (1 tỷ), 百亿 bǎiyì (10 tỷ). Lưu ý biến điệu 一 (yì bǎi, yì qiān, yí wàn, yí yì).";

  root.getElementById("compoundRuleTip").textContent = isEn
    ? "Đọc từ lớn đến nhỏ: hàng trăm (hundred) + hàng chục-đơn vị. Nhấn từng ví dụ để nghe!"
    : "Ghép lần lượt từ hàng lớn đến nhỏ; nếu có số 0 ở giữa thì thêm 零 (líng), số 110 đọc 一百一十 (yìbǎi yīshí).";

  const hintOrd = root.getElementById("hintOrdinal");
  if (hintOrd) hintOrd.textContent = isEn ? "1st, 2nd, 3rd... 100th" : "第一, 第二, 第三... 第一百";
  const hintPhone = root.getElementById("hintPhone");
  if (hintPhone) hintPhone.textContent = isEn ? "Đọc từng số, 0 → oh" : "Đọc từng số, 1 → 幺 (yāo)";
  const hintTimes = root.getElementById("hintTimes");
  if (hintTimes) hintTimes.textContent = isEn ? "once, twice, 3 times..." : "一次, 两次, 三次...";
  const hintDisc = root.getElementById("hintDiscount");
  if (hintDisc) hintDisc.textContent = isEn ? "20% off, 50% off..." : "打八折 (giảm 20%), 打五折...";

  renderCoreNumbers();
  renderExtendedLearnTab();
  updateQuickTry();
  updateTopScores();

  if (state.game.active) {
    startGame();
  }
}

function setView(view) {
  state.view = view;
  stopCorePlayback();
  if (view === "learn" && state.game.active) {
    stopGameToLobby();
  }
  root.querySelectorAll(".nav-pill").forEach((btn) => {
    const active = btn.dataset.view === view;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  root.querySelectorAll(".view-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `view-${view}`);
  });
}

/* =========================================================
   VIEW 1: CORE NUMBERS + EXTENDED TOPICS
   ========================================================= */
function createCoreCard(n, showDots = false) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "core-card";
  card.dataset.num = String(n);

  const isEn = state.lang === "en";
  const digitStr = NE.formatNum(n);
  const digitCls = digitStr.length >= 10 ? "core-digit digit-sm" : "core-digit";
  const zh = NE.numberToChinese(n, false);

  const mainWord = isEn
    ? `<div class="core-word">${NE.numberToEnglish(n)}</div>`
    : `<div class="core-word zh-font">${zh.hanzi}</div>
       <div class="core-pinyin">${zh.pinyin}</div>`;

  let dotsHtml = "";
  if (showDots && n > 0 && n <= 10) {
    dotsHtml = `<div class="core-dots">${'<span class="core-dot"></span>'.repeat(n)}</div>`;
  }

  const viLabel = (isEn ? VI_MAP_EN : VI_MAP_ZH)[n] || "";

  card.innerHTML = `
    <span class="core-sound-icon">🔊</span>
    <div class="${digitCls}">${digitStr}</div>
    ${mainWord}
    <div class="core-vi">${viLabel}</div>
    ${dotsHtml}
  `;

  card.addEventListener("click", () => {
    speakText(isEn ? NE.numberToEnglish(n) : zh.hanzi);
    card.classList.add("speaking");
    setTimeout(() => card.classList.remove("speaking"), 450);
  });

  return card;
}

const COMPOUND_EXAMPLES = [
  { num: 34, tag: "Số lẻ 2 chữ số", enRule: "30 (thirty) + 4 (four)", zhRule: "三十 sānshí (30) + 四 sì (4)" },
  { num: 110, tag: "Lưu ý số 110", enRule: "100 + 10", zhRule: "一百一十 yìbǎi yīshí (phải có 一 yī trước 十 shí!)" },
  { num: 743, tag: "Số lẻ 3 chữ số", enRule: "700 (seven hundred) + 43 (forty-three)", zhRule: "七百 qībǎi (700) + 四十 sìshí (40) + 三 sān (3)" },
  { num: 2508, tag: "Có số 0 ở giữa", enRule: "2.000 + 500 + 8", zhRule: "两千 liǎngqiān (2000) + 五百 wǔbǎi (500) + 零 líng (0) + 八 bā (8)" },
  { num: 1250000, tag: "Số lẻ hàng triệu", enRule: "1 million + 250 thousand", zhRule: "125 × 万 wàn (125 vạn = 1,25 triệu)" },
  { num: 24800000000, tag: "Hàng chục tỷ", enRule: "24 billion + 800 million", zhRule: "248 × 亿 yì (248 ức = 24,8 tỷ)" }
];

function renderCoreNumbers() {
  const g1 = root.getElementById("coreGrid0to10");
  const g1b = root.getElementById("coreGrid11to19");
  const g2 = root.getElementById("coreGridTens");
  const g3 = root.getElementById("coreGridBig");
  const g4 = root.getElementById("coreGridExamples");

  g1.innerHTML = "";
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((n) => g1.appendChild(createCoreCard(n, true)));

  g1b.innerHTML = "";
  [11, 12, 13, 14, 15, 16, 17, 18, 19].forEach((n) => g1b.appendChild(createCoreCard(n, false)));

  g2.innerHTML = "";
  [20, 30, 40, 50, 60, 70, 80, 90].forEach((n) => g2.appendChild(createCoreCard(n, false)));

  g3.innerHTML = "";
  [100, 1000, 10000, 100000, 1000000, 100000000, 1000000000, 10000000000].forEach((n) =>
    g3.appendChild(createCoreCard(n, false))
  );

  g4.innerHTML = "";
  const isEn = state.lang === "en";
  COMPOUND_EXAMPLES.forEach((ex) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "example-card";
    const zh = NE.numberToChinese(ex.num, true);

    const wordHtml = isEn
      ? `<div class="example-word">${NE.numberToEnglish(ex.num)}</div>`
      : `<div class="example-word zh-font">${zh.hanzi}</div>
         <div class="core-pinyin">${zh.pinyin}</div>`;

    card.innerHTML = `
      <div class="example-top">
        <span class="example-num">${NE.formatNum(ex.num)}</span>
        <span class="example-tag">${ex.tag} 🔊</span>
      </div>
      ${wordHtml}
      <div class="example-breakdown">💡 ${isEn ? ex.enRule : ex.zhRule}</div>
    `;
    card.addEventListener("click", () => speakText(isEn ? NE.numberToEnglish(ex.num) : zh.hanzi));
    g4.appendChild(card);
  });
}

/* ---------- Section 5: Extended Math, Daily Life & Traps (100% Language-Isolated) ---------- */
const EXT_CONTENT = {
  neg_deg: {
    ruleEn: "💡 <strong>Số âm:</strong> thêm <code>minus</code> (hoặc <code>negative</code>) trước số. <strong>Nhiệt độ / Góc:</strong> thêm <code>degrees</code> (hoặc <code>degrees Celsius</code>).",
    ruleZh: "💡 <strong>Số âm:</strong> thêm <code>负 (fù)</code> trước số. Riêng <strong>nhiệt độ âm</strong> người Trung nói <code>零下 (língxià) + số + 度 (dù)</code>!",
    itemsEn: [
      { disp: "-15", tag: "Số âm", word: "minus fifteen", tip: "Đọc minus + số đếm" },
      { disp: "-5°C", tag: "Nhiệt độ âm", word: "minus five degrees Celsius", tip: "Dùng minus + degrees Celsius" },
      { disp: "37.5°C", tag: "Nhiệt độ cơ thể", word: "thirty-seven point five degrees Celsius", tip: "Đọc số thập phân + degrees Celsius" },
      { disp: "90°", tag: "Góc vuông", word: "ninety degrees", tip: "Góc độ thêm degrees (số nhiều)" }
    ],
    itemsZh: [
      { disp: "-15", tag: "Số âm", word: "负十五", py: "fù shíwǔ", tip: "Dùng 负 (fù) + số đếm" },
      { disp: "-5°C", tag: "Nhiệt độ âm", word: "零下五度", py: "língxià wǔ dù", tip: "Nhiệt độ âm dùng 零下 (dưới 0 độ)" },
      { disp: "37.5°C", tag: "Nhiệt độ cơ thể", word: "三十七点五度", py: "sānshíqī diǎn wǔ dù", tip: "Số thập phân + 度 (dù)" },
      { disp: "90°", tag: "Góc vuông", word: "九十度", py: "jiǔshí dù", tip: "Góc độ thêm 度 (dù)" }
    ]
  },
  dec_pct: {
    ruleEn: "💡 <strong>Thập phân:</strong> Đọc <code>point</code> rồi đọc <strong>từng chữ số</strong> phía sau (<code>3.14</code> = three point one four). <strong>Phần trăm:</strong> số + <code>percent</code>.",
    ruleZh: "💡 <strong>Thập phân:</strong> Dùng <code>点 (diǎn)</code> + đọc từng chữ số. <strong>Phần trăm:</strong> Đọc <strong><code>百分之 (bǎi fēn zhī)</code> TRƯỚC</strong> rồi mới đọc số!",
    itemsEn: [
      { disp: "3.14", tag: "Thập phân", word: "three point one four", tip: "Đọc từng chữ số sau dấu chấm (one four, không đọc fourteen)" },
      { disp: "0.05", tag: "Thập phân nhỏ", word: "zero point zero five", tip: "Giữ nguyên số 0 sau dấu chấm" },
      { disp: "25%", tag: "Phần trăm", word: "twenty-five percent", tip: "Số đếm + percent" },
      { disp: "12.5%", tag: "% thập phân", word: "twelve point five percent", tip: "Số thập phân + percent" }
    ],
    itemsZh: [
      { disp: "3.14", tag: "Thập phân", word: "三点一四", py: "sān diǎn yī sì", tip: "Đọc từng chữ số sau 点 diǎn (yī sì, không đọc shísì)" },
      { disp: "0.05", tag: "Thập phân nhỏ", word: "零点零五", py: "líng diǎn líng wǔ", tip: "Giữ nguyên chữ 零 (líng) sau dấu chấm" },
      { disp: "25%", tag: "Phần trăm", word: "百分之二十五", py: "bǎi fēn zhī èrshíwǔ", tip: "Đọc 百分之 (bǎi fēn zhī) trước rồi mới đến số" },
      { disp: "12.5%", tag: "% thập phân", word: "百分之十二点五", py: "bǎi fēn zhī shí'èr diǎn wǔ", tip: "Kết hợp 百分之 (bǎi fēn zhī) + 点 (diǎn)" }
    ]
  },
  fraction: {
    ruleEn: "💡 <strong>Phân số Tiếng Anh:</strong> Tử số (số đếm) + Mẫu số (số thứ tự; thêm <code>s</code> nếu tử &gt; 1). Riêng <code>1/2 = half</code>, <code>1/4 = quarter</code>.",
    ruleZh: "💡 <strong>Phân số Tiếng Trung ĐỌC NGƯỢC:</strong> <strong><code>Mẫu số + 分之 (fēn zhī) + Tử số</code></strong>! VD: <code>3/4</code> đọc là <em>4 phần của 3</em> (四分之三).",
    itemsEn: [
      { disp: "1/2", tag: "Một nửa", word: "one half", tip: "Mẫu số 2 đọc là half" },
      { disp: "1/4", tag: "Một phần tư", word: "one quarter", tip: "Mẫu số 4 hay đọc là quarter (hoặc fourth)" },
      { disp: "3/4", tag: "Ba phần tư", word: "three quarters", tip: "Tử > 1 nên thêm s (quarters)" },
      { disp: "2/5", tag: "Hai phần năm", word: "two fifths", tip: "Tử số đếm (two) + mẫu số thứ tự thêm s (fifths)" }
    ],
    itemsZh: [
      { disp: "1/2", tag: "Một nửa", word: "二分之一", py: "èr fēn zhī yī", tip: "Đọc mẫu (二 èr) trước → 分之 (fēn zhī) → tử (一 yī)" },
      { disp: "1/4", tag: "Một phần tư", word: "四分之一", py: "sì fēn zhī yī", tip: "Mẫu (四 sì) + 分之 (fēn zhī) + Tử (一 yī)" },
      { disp: "3/4", tag: "Ba phần tư", word: "四分之三", py: "sì fēn zhī sān", tip: "Cẩn thận bẫy đọc ngược thành 4/3!" },
      { disp: "2/5", tag: "Hai phần năm", word: "五分之二", py: "wǔ fēn zhī èr", tip: "Mẫu (五 wǔ) + 分之 (fēn zhī) + Tử (二 èr)" }
    ]
  },
  ordinal: {
    ruleEn: "💡 <strong>Số thứ tự Tiếng Anh:</strong> Ngoại lệ <code>1st first</code>, <code>2nd second</code>, <code>3rd third</code>, <code>5th fifth</code>; còn lại thường thêm đuôi <code>-th</code>.",
    ruleZh: "💡 <strong>Số thứ tự Tiếng Trung cực dễ:</strong> Chỉ cần thêm <strong><code>第 (dì)</code></strong> trước bất kỳ con số nào!",
    itemsEn: [
      { disp: "1st", tag: "Thứ nhất", word: "first", tip: "Ngoại lệ: không dùng oneth" },
      { disp: "2nd", tag: "Thứ hai", word: "second", tip: "Ngoại lệ: không dùng twoth" },
      { disp: "3rd", tag: "Thứ ba", word: "third", tip: "Ngoại lệ: không dùng threeth" },
      { disp: "21st", tag: "Thứ 21", word: "twenty-first", tip: "Chỉ đổi chữ số hàng đơn vị sang thứ tự" }
    ],
    itemsZh: [
      { disp: "Thứ 1", tag: "Đứng đầu", word: "第一", py: "dì yī", tip: "第 (dì) + 一 (yī)" },
      { disp: "Thứ 2", tag: "Đứng hai", word: "第二", py: "dì èr", tip: "Số thứ tự luôn dùng 二 (èr), không dùng 两 (liǎng)" },
      { disp: "Thứ 3", tag: "Đứng ba", word: "第三", py: "dì sān", tip: "第 (dì) + 三 (sān)" },
      { disp: "Thứ 21", tag: "Số lớn", word: "第二十一", py: "dì èrshíyī", tip: "第 (dì) + 二十一 (èrshíyī)" }
    ]
  },
  measure: {
    ruleEn: "💡 <strong>Đo lường:</strong> Số + đơn vị (<code>km</code> kilometers, <code>kg</code> kilograms, <code>m</code> meters, <code>cm</code> centimeters, <code>L</code> liters). <strong>Phép tính:</strong> <code>+</code> plus, <code>−</code> minus, <code>×</code> times, <code>÷</code> divided by, <code>=</code> equals.",
    ruleZh: "💡 <strong>Đo lường:</strong> <code>公里 (gōnglǐ)</code> = km, <code>公斤 (gōngjīn)</code> = kg, <code>米 (mǐ)</code> = m, <code>厘米 (límǐ)</code> = cm, <code>升 (shēng)</code> = lít (số 2 dùng <code>两 liǎng</code>). <strong>Phép tính:</strong> <code>加 (jiā)</code> +, <code>减 (jiǎn)</code> −, <code>乘 (chéng)</code> ×, <code>除以 (chúyǐ)</code> ÷, <code>等于 (děngyú)</code> =.",
    itemsEn: [
      { disp: "2 km", tag: "Đo: km", word: "two kilometers", tip: "kilometer = kilômét (số nhiều thêm s)" },
      { disp: "75 kg", tag: "Đo: kg", word: "seventy-five kilograms", tip: "kilogram = kilôgam" },
      { disp: "10 m", tag: "Đo: m", word: "ten meters", tip: "meter = mét" },
      { disp: "170 cm", tag: "Đo: cm", word: "one hundred seventy centimeters", tip: "centimeter = xentimét" },
      { disp: "1.5 L", tag: "Đo: Lít", word: "one point five liters", tip: "liter = lít" },
      { disp: "12 + 8 = 20", tag: "Phép cộng (+)", word: "twelve plus eight equals twenty", tip: "plus = cộng (+); equals = bằng (=)" },
      { disp: "25 − 7 = 18", tag: "Phép trừ (−)", word: "twenty-five minus seven equals eighteen", tip: "minus = trừ (−); equals = bằng (=)" },
      { disp: "6 × 7 = 42", tag: "Phép nhân (×)", word: "six times seven equals forty-two", tip: "times = nhân (×); equals = bằng (=)" },
      { disp: "36 ÷ 4 = 9", tag: "Phép chia (÷)", word: "thirty-six divided by four equals nine", tip: "divided by = chia (÷); equals = bằng (=)" }
    ],
    itemsZh: [
      { disp: "2 km", tag: "Đo: km", word: "两公里", py: "liǎng gōnglǐ", tip: "公里 (gōnglǐ) = km; trước đơn vị dùng 两 (liǎng)" },
      { disp: "75 kg", tag: "Đo: kg", word: "七十五公斤", py: "qīshíwǔ gōngjīn", tip: "公斤 (gōngjīn) = kg" },
      { disp: "10 m", tag: "Đo: m", word: "十米", py: "shí mǐ", tip: "米 (mǐ) = mét" },
      { disp: "170 cm", tag: "Đo: cm", word: "一百七十厘米", py: "yìbǎi qīshí límǐ", tip: "厘米 (límǐ) = cm" },
      { disp: "1.5 L", tag: "Đo: Lít", word: "一点五升", py: "yī diǎn wǔ shēng", tip: "升 (shēng) = lít" },
      { disp: "12 + 8 = 20", tag: "Phép cộng (+)", word: "十二加八等于二十", py: "shí'èr jiā bā děngyú èrshí", tip: "加 (jiā) = cộng; 等于 (děngyú) = bằng" },
      { disp: "25 − 7 = 18", tag: "Phép trừ (−)", word: "二十五减七等于十八", py: "èrshíwǔ jiǎn qī děngyú shíbā", tip: "减 (jiǎn) = trừ; 等于 (děngyú) = bằng" },
      { disp: "6 × 7 = 42", tag: "Phép nhân (×)", word: "六乘七等于四十二", py: "liù chéng qī děngyú sìshí'èr", tip: "乘 (chéng) = nhân; 等于 (děngyú) = bằng" },
      { disp: "36 ÷ 4 = 9", tag: "Phép chia (÷)", word: "三十六除以四等于九", py: "sānshíliù chúyǐ sì děngyú jiǔ", tip: "除以 (chúyǐ) = chia; 等于 (děngyú) = bằng" }
    ]
  },
  date: {
    ruleEn: "💡 <strong>Ngày tháng năm Tiếng Anh (Mỹ):</strong> Đọc <strong>Tháng + Ngày (số thứ tự) + Năm</strong>. VD: <code>15/08/2026</code> → <em>August fifteenth, twenty twenty-six</em>.",
    ruleZh: "💡 <strong>Ngày tháng năm Tiếng Trung (TỪ LỚN ĐẾN NHỎ):</strong> <strong><code>Năm + 年 (nián) + Tháng + 月 (yuè) + Ngày + 号 (hào)</code></strong> (văn viết dùng <code>日 rì</code>).",
    itemsEn: [
      { disp: "15/08/2026", tag: "Ngày đầy đủ", word: "August fifteenth, twenty twenty-six", tip: "Tháng (August) → Ngày thứ tự (15th) → Năm" },
      { disp: "01/01/2000", tag: "Đầu năm", word: "January first, two thousand", tip: "Ngày mùng 1 đọc là first" },
      { disp: "20/11", tag: "Ngày & Tháng", word: "November twentieth", tip: "Tháng 11 (November) + ngày 20 (twentieth)" },
      { disp: "02/09/1945", tag: "Mốc lịch sử", word: "September second, nineteen forty-five", tip: "Ngày mùng 2 đọc là second" }
    ],
    itemsZh: [
      { disp: "15/08/2026", tag: "Ngày đầy đủ", word: "二零二六年八月十五号", py: "èr líng èr liù nián bā yuè shíwǔ hào", tip: "Thứ tự ngược với Việt: Năm (年 nián) → Tháng (月 yuè) → Ngày (号 hào)" },
      { disp: "01/01/2000", tag: "Đầu năm", word: "二零零零年一月一号", py: "èr líng líng líng nián yī yuè yī hào", tip: "Năm đọc từng chữ số + 年 (nián)" },
      { disp: "20/11", tag: "Ngày & Tháng", word: "十一月二十号", py: "shíyī yuè èrshí hào", tip: "Tháng 11 (十一月 shíyī yuè) trước → Ngày 20 (二十号 èrshí hào) sau" },
      { disp: "02/09/1945", tag: "Mốc lịch sử", word: "一九四五年九月二号", py: "yī jiǔ sì wǔ nián jiǔ yuè èr hào", tip: "Ngày mùng 2 dùng 二号 (èr hào), không dùng 两 (liǎng)" }
    ]
  },
  pow_roman: {
    ruleEn: "💡 <strong>Lũy thừa:</strong> mũ 2 là <code>squared</code>, mũ 3 là <code>cubed</code>, mũ n là <code>to the n-th power</code>. <strong>Căn bậc 2:</strong> <code>square root of...</code>. <strong>La Mã:</strong> đọc như số đếm bình thường.",
    ruleZh: "💡 <strong>Lũy thừa:</strong> mũ 2 là <code>的平方 (de píngfāng)</code>, mũ 3 là <code>的立方 (de lìfāng)</code>, mũ n là <code>的n次方 (de n cìfāng)</code>. <strong>Căn bậc 2:</strong> <code>根号 (gēnhào)</code>.",
    itemsEn: [
      { disp: "5²", tag: "Bình phương", word: "five squared", tip: "Mũ 2 đọc là squared" },
      { disp: "2³", tag: "Lập phương", word: "two cubed", tip: "Mũ 3 đọc là cubed" },
      { disp: "√9", tag: "Căn bậc hai", word: "square root of nine", tip: "Căn bậc 2 = square root of" },
      { disp: "XIV", tag: "Số La Mã (14)", word: "fourteen", tip: "X (10) + IV (4) = 14" }
    ],
    itemsZh: [
      { disp: "5²", tag: "Bình phương", word: "五的平方", py: "wǔ de píngfāng", tip: "平方 (píngfāng) = bình phương" },
      { disp: "2³", tag: "Lập phương", word: "二的立方", py: "èr de lìfāng", tip: "立方 (lìfāng) = lập phương" },
      { disp: "√9", tag: "Căn bậc hai", word: "根号九", py: "gēnhào jiǔ", tip: "根号 (gēnhào) = dấu căn" },
      { disp: "XIV", tag: "Số La Mã (14)", word: "十四", py: "shísì", tip: "Đọc theo giá trị số (14)" }
    ]
  },
  ratio_times: {
    ruleEn: "💡 <strong>Tỉ số (3:1):</strong> Dùng <code>to</code> (<em>three to one</em>). <strong>Số lần:</strong> 1 lần = <code>once</code>, 2 lần = <code>twice</code>, từ 3 lần trở lên = <code>số + times</code>.",
    ruleZh: "💡 <strong>Tỉ số (3:1):</strong> Dùng <code>比 (bǐ)</code> (<em>三比一</em>). <strong>Số lần:</strong> Dùng <code>次 (cì)</code> — lưu ý 2 lần là <code>两次 (liǎng cì)</code>!",
    itemsEn: [
      { disp: "3:1", tag: "Tỉ số / Tỉ lệ", word: "three to one", tip: "Dấu : đọc là to" },
      { disp: "1 lần", tag: "Một lần", word: "once", tip: "Ngoại lệ: không dùng one time" },
      { disp: "2 lần", tag: "Hai lần", word: "twice", tip: "Ngoại lệ: hay dùng twice" },
      { disp: "5 lần", tag: "Nhiều lần", word: "five times", tip: "Từ 3 trở lên: số + times" }
    ],
    itemsZh: [
      { disp: "3:1", tag: "Tỉ số / Tỉ lệ", word: "三比一", py: "sān bǐ yī", tip: "比 (bǐ) = tỉ số / so với" },
      { disp: "1 lần", tag: "Một lần", word: "一次", py: "yí cì", tip: "Biến điệu: 一 trước thanh 4 (cì) đọc yí" },
      { disp: "2 lần", tag: "Hai lần", word: "两次", py: "liǎng cì", tip: "Trước 次 phải dùng 两 (liǎng)!" },
      { disp: "5 lần", tag: "Nhiều lần", word: "五次", py: "wǔ cì", tip: "Số + 次 (cì)" }
    ]
  },
  discount_approx: {
    ruleEn: "💡 <strong>Giảm giá:</strong> <code>20% off</code> = giảm 20% (trả 80%). <strong>Ước lượng:</strong> <code>10–15</code> (ten to fifteen), <code>about</code> (khoảng), <code>over</code> (hơn), <code>under</code> (dưới).",
    ruleZh: "💡 <strong>Giảm giá ĐỌC NGƯỢC:</strong> <code>打八折 (dǎ bā zhé)</code> = trả 80% → <strong>GIẢM 20%</strong>! <strong>Ước lượng:</strong> <code>到 (dào)</code> = đến, <code>左右 (zuǒyòu)</code> = khoảng, <code>多 (duō)</code> = hơn, <code>不到 (búdào)</code> = chưa tới.",
    itemsEn: [
      { disp: "Giảm 20%", tag: "Giảm giá", word: "twenty percent off", tip: "Trả 80% giá gốc" },
      { disp: "Giảm 50%", tag: "Giảm một nửa", word: "fifty percent off", tip: "Hoặc half price (nửa giá)" },
      { disp: "10–15", tag: "Khoảng số", word: "ten to fifteen", tip: "Dùng to để nối khoảng" },
      { disp: "≈ 20", tag: "Khoảng chừng", word: "about twenty", tip: "about / around = khoảng chừng" },
      { disp: "100+", tag: "Hơn 100", word: "over one hundred", tip: "over / more than = hơn" }
    ],
    itemsZh: [
      { disp: "Giảm 20%", tag: "Bẫy giảm giá!", word: "打八折", py: "dǎ bā zhé", tip: "Trả 8 phần (80%) → giảm 20% (không phải giảm 80%!)" },
      { disp: "Giảm 25%", tag: "Giảm lẻ", word: "打七五折", py: "dǎ qī wǔ zhé", tip: "Trả 75% → giảm 25%" },
      { disp: "Giảm 50%", tag: "Giảm nửa giá", word: "打五折", py: "dǎ wǔ zhé", tip: "Trả 50% → giảm 50%" },
      { disp: "10–15", tag: "Khoảng số", word: "十到十五", py: "shí dào shíwǔ", tip: "到 (dào) = đến" },
      { disp: "≈ 20", tag: "Khoảng chừng", word: "二十左右", py: "èrshí zuǒyòu", tip: "左右 (zuǒyòu) đặt SAU số = khoảng" },
      { disp: "100+", tag: "Hơn 100", word: "一百多", py: "yìbǎi duō", tip: "多 (duō) đặt SAU số = hơn" }
    ]
  },
  room_floor: {
    ruleEn: "💡 <strong>Số tầng:</strong> Dùng số thứ tự + <code>floor</code> (<em>third floor</em>). <strong>Số phòng / Xe buýt:</strong> Đọc từng chữ số, số <code>0</code> đọc là <code>oh</code>.",
    ruleZh: "💡 <strong>Số tầng:</strong> Số + <code>楼 (lóu)</code> (tầng 2 dùng <code>二楼 èr lóu</code>). <strong>Số phòng (<code>室 shì</code>) &amp; Xe buýt (<code>路 lù</code>):</strong> Đọc từng chữ số, số <code>1</code> đọc là <code>幺 (yāo)</code>!",
    itemsEn: [
      { disp: "Tầng 3", tag: "Số tầng", word: "third floor", tip: "Số thứ tự (third) + floor" },
      { disp: "Tầng 12", tag: "Số tầng", word: "twelfth floor", tip: "Lưu ý cách viết twelfth" },
      { disp: "Phòng 402", tag: "Số phòng", word: "room four oh two", tip: "Số 0 đọc là oh" },
      { disp: "Xe buýt 108", tag: "Tuyến xe", word: "bus one oh eight", tip: "Đọc từng chữ số" }
    ],
    itemsZh: [
      { disp: "Tầng 2", tag: "Số tầng", word: "二楼", py: "èr lóu", tip: "Số tầng dùng 二 (èr), không dùng 两 (liǎng)" },
      { disp: "Tầng 3", tag: "Số tầng", word: "三楼", py: "sān lóu", tip: "楼 (lóu) = tầng / lầu" },
      { disp: "Phòng 201", tag: "Số phòng", word: "二零幺室", py: "èr líng yāo shì", tip: "室 (shì) = phòng; số 1 đọc 幺 (yāo)" },
      { disp: "Xe buýt 108", tag: "Tuyến xe", word: "幺零八路", py: "yāo líng bā lù", tip: "路 (lù) = tuyến xe buýt; số 1 đọc 幺 (yāo)" }
    ]
  },
  price: {
    ruleEn: "💡 <strong>Giá tiền Tiếng Anh:</strong> Trong giao tiếp thường đọc nhanh phần nguyên + phần xu lẻ (VD: <code>$3.50</code> → <em>three fifty</em>).",
    ruleZh: "💡 <strong>Giá tiền Tiếng Trung:</strong> Văn nói dùng <code>块 (kuài)</code> thay cho <code>元 (yuán)</code> và thường lược bỏ đơn vị cuối (<code>¥3.50</code> → <code>三块五</code>).",
    itemsEn: [
      { disp: "$3.50", tag: "Giá lẻ", word: "three fifty", tip: "Đọc gọn: phần đô + phần xu" },
      { disp: "$25.80", tag: "Giá phổ biến", word: "twenty-five eighty", tip: "Không cần đọc chữ dollars / cents" },
      { disp: "$2.50", tag: "Hai đô rưỡi", word: "two fifty", tip: "Hoặc two dollars and fifty cents" },
      { disp: "$100.00", tag: "Giá chẵn", word: "one hundred dollars", tip: "Số tròn thì thêm dollars ở cuối" }
    ],
    itemsZh: [
      { disp: "¥3.50", tag: "Giá lẻ", word: "三块五", py: "sān kuài wǔ", tip: "3 tệ 5 hào (lược bỏ chữ 毛 máo ở cuối)" },
      { disp: "¥25.80", tag: "Giá phổ biến", word: "二十五块八", py: "èrshíwǔ kuài bā", tip: "25 tệ 8 hào (块 kuài = tệ)" },
      { disp: "¥2.50", tag: "Lưu ý số 2", word: "两块五", py: "liǎng kuài wǔ", tip: "Trước 块 (kuài) phải dùng 两 (liǎng)!" },
      { disp: "¥100.00", tag: "Giá chẵn", word: "一百块", py: "yìbǎi kuài", tip: "Số tròn chỉ cần thêm 块 (kuài)" }
    ]
  },
  phone: {
    ruleEn: "💡 <strong>Số điện thoại Tiếng Anh:</strong> Đọc từng chữ số; số <code>0</code> thường đọc là <strong><code>oh</code></strong> thay vì <em>zero</em>.",
    ruleZh: "💡 <strong>Số điện thoại / Số phòng Tiếng Trung:</strong> Đọc từng chữ số, đặc biệt số <strong><code>1</code> đọc là <code>幺 (yāo)</code></strong> để không bị nhầm với <code>七 (qī - 7)</code>!",
    itemsEn: [
      { disp: "138 019", tag: "Có số 0", word: "one three eight oh one nine", tip: "Số 0 đọc nhanh là oh" },
      { disp: "911", tag: "Khẩn cấp", word: "nine one one", tip: "Đọc tách từng chữ số" },
      { disp: "090 502", tag: "Nhiều số 0", word: "oh nine oh five oh two", tip: "Mỗi số 0 đều đọc là oh" }
    ],
    itemsZh: [
      { disp: "138 019", tag: "Có số 1 & 0", word: "幺三八 零幺九", py: "yāo sān bā líng yāo jiǔ", tip: "Số 1 đổi thành 幺 (yāo)" },
      { disp: "110", tag: "Cảnh sát (TQ)", word: "幺幺零", py: "yāo yāo líng", tip: "Đọc từng số, không đọc một trăm mười!" },
      { disp: "171 502", tag: "Bẫy 1 và 7", word: "幺七幺 五零二", py: "yāo qī yāo wǔ líng èr", tip: "Phân biệt rõ 幺 (1) và 七 (7)" }
    ]
  },
  year_time: {
    ruleEn: "💡 <strong>Năm:</strong> Tách làm đôi (<code>1999</code> → <em>nineteen ninety-nine</em>). <strong>Giờ:</strong> <code>:15 = quarter past</code>, <code>:30 = half past</code>, <code>:45 = quarter to</code>.",
    ruleZh: "💡 <strong>Năm:</strong> Đọc từng chữ số + <code>年 (nián)</code>. <strong>Giờ:</strong> <code>点 (diǎn)</code> = giờ, <code>一刻 (yí kè)</code> = 15 phút, <code>半 (bàn)</code> = 30 phút. Riêng 2 giờ là <code>两点 (liǎng diǎn)</code>.",
    itemsEn: [
      { disp: "1999", tag: "Năm", word: "nineteen ninety-nine", tip: "Tách làm 2 cặp: 19 + 99" },
      { disp: "2026", tag: "Năm hiện tại", word: "twenty twenty-six", tip: "Tách làm 2 cặp: 20 + 26" },
      { disp: "3:15", tag: "Giờ (15 phút)", word: "quarter past three", tip: "quarter past = hơn 15 phút" },
      { disp: "2:30", tag: "Giờ rưỡi", word: "half past two", tip: "half past = rưỡi (30 phút)" }
    ],
    itemsZh: [
      { disp: "1999", tag: "Năm", word: "一九九九年", py: "yī jiǔ jiǔ jiǔ nián", tip: "Đọc từng chữ số + 年 (nián)" },
      { disp: "2026", tag: "Năm hiện tại", word: "二零二六年", py: "èr líng èr liù nián", tip: "Đọc từng chữ số + 年" },
      { disp: "3:15", tag: "Giờ (15 phút)", word: "三点一刻", py: "sān diǎn yí kè", tip: "一刻 (yí kè) = 1 khắc (15 phút)" },
      { disp: "2:30", tag: "Giờ rưỡi", word: "两点半", py: "liǎng diǎn bàn", tip: "2 giờ phải dùng 两点 (không dùng 二点)!" }
    ]
  },
  traps: {
    ruleEn: "💡 <strong>Bẫy kinh điển Tiếng Anh:</strong> <code>-teen</code> (nhấn âm cuối, kéo dài: <em>four-TEEN</em>) vs <code>-ty</code> (nhấn âm đầu, ngắn: <em>FOR-ty</em>).",
    ruleZh: "💡 <strong>Bẫy kinh điển Tiếng Trung:</strong> Thanh điệu <code>四 (sì - 4)</code> vs <code>十 (shí - 10)</code>; phân biệt <code>二 (èr - đếm)</code> vs <code>两 (liǎng - lượng từ / 2.000 / 20.000)</code>.",
    itemsEn: [
      { disp: "14 vs 40", tag: "Bẫy 14 / 40", word: "fourteen — forty", tip: "forty viết không có chữ u!" },
      { disp: "13 vs 30", tag: "Bẫy 13 / 30", word: "thirteen — thirty", tip: "Nghe kỹ trọng âm âm tiết cuối vs đầu" },
      { disp: "15 vs 50", tag: "Bẫy 15 / 50", word: "fifteen — fifty", tip: "Dùng fif- (không phải five-)" },
      { disp: "19 vs 90", tag: "Bẫy 19 / 90", word: "nineteen — ninety", tip: "Phân biệt đuôi -teen kéo dài và -ty ngắn" }
    ],
    itemsZh: [
      { disp: "14 vs 40", tag: "Bẫy 14 / 40", word: "十四 — 四十", py: "shísì — sìshí", tip: "Chú ý thanh 2 (shí) và thanh 4 (sì)" },
      { disp: "4 vs 10", tag: "Bẫy thanh điệu", word: "四 — 十", py: "sì — shí", tip: "Hai âm cực dễ nhầm khi nghe nhanh" },
      { disp: "2.000", tag: "Bẫy 二 (èr) vs 两 (liǎng)", word: "两千", py: "liǎngqiān", tip: "Người bản xứ nói 两千 (liǎngqiān) thay vì 二千 (èrqiān)" },
      { disp: "250.000", tag: "Bẫy hàng 万 (wàn)", word: "二十五万", py: "èrshíwǔ wàn", tip: "25 vạn = 250.000 (không phải 25.000!)" }
    ]
  }
};

function renderExtendedLearnTab() {
  const data = EXT_CONTENT[state.extTab];
  if (!data) return;
  const isEn = state.lang === "en";

  root.getElementById("extRuleBanner").innerHTML = isEn ? data.ruleEn : data.ruleZh;
  const grid = root.getElementById("extCardsGrid");
  grid.innerHTML = "";

  const list = isEn ? data.itemsEn : data.itemsZh;
  list.forEach((it) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "example-card";

    const wordHtml = isEn
      ? `<div class="example-word">${it.word}</div>`
      : `<div class="example-word zh-font">${it.word}</div>
         <div class="core-pinyin">${it.py}</div>`;

    card.innerHTML = `
      <div class="example-top">
        <span class="example-num">${it.disp}</span>
        <span class="example-tag">${it.tag} 🔊</span>
      </div>
      ${wordHtml}
      <div class="example-breakdown">💡 ${it.tip}</div>
    `;
    card.addEventListener("click", () => speakText(it.word));
    grid.appendChild(card);
  });
}

function updateQuickTry() {
  const raw = root.getElementById("quickTryInput").value;
  const parsed = NE.parseAnyInput(raw);
  const out = root.getElementById("quickTryOutput");

  if (!parsed) {
    out.innerHTML = `<span class="muted">Hãy nhập số hợp lệ — VD: <code>743</code>, <code>-15</code>, <code>3.14</code>, <code>3/4</code>, <code>25%</code>, <code>-5C</code></span>`;
    return;
  }

  const isEn = state.lang === "en";
  if (isEn) {
    out.innerHTML = `
      <div>
        <span class="example-tag" style="margin-right:6px">${parsed.note}</span>
        <strong style="color:var(--kien-red);margin-right:8px">${parsed.display}</strong>
        <span style="font-weight:800">${parsed.en}</span>
      </div>
      <button type="button" class="outline-btn" id="btnQuickSpeak">🔊 Nghe</button>
    `;
  } else {
    out.innerHTML = `
      <div>
        <span class="example-tag" style="margin-right:6px">${parsed.note}</span>
        <strong style="color:var(--kien-red);margin-right:8px">${parsed.display}</strong>
        <span class="zh-font" style="font-weight:800;font-size:1.2rem;margin-right:8px">${parsed.zhHanzi}</span>
        <span style="color:var(--kien-blue);font-weight:700">${parsed.zhPinyin}</span>
      </div>
      <button type="button" class="outline-btn" id="btnQuickSpeak">🔊 Nghe</button>
    `;
  }
  root.getElementById("btnQuickSpeak").addEventListener("click", () => {
    speakText(isEn ? parsed.en : parsed.zhHanzi);
  });
}

function stopCorePlayback() {
  if (state.corePlayTimer) {
    clearInterval(state.corePlayTimer);
    state.corePlayTimer = null;
    const btn = root.getElementById("btnPlayCore10");
    if (btn) btn.textContent = "▶ Đọc lần lượt 1 → 10";
  }
  root.querySelectorAll(".core-card.speaking").forEach((c) => c.classList.remove("speaking"));
}

function toggleCorePlayback() {
  if (state.corePlayTimer) {
    stopCorePlayback();
    return;
  }
  const btn = root.getElementById("btnPlayCore10");
  btn.textContent = "⏹ Dừng đọc";
  let cur = 1;
  const playOne = (num) => {
    root.querySelectorAll(".core-card.speaking").forEach((c) => c.classList.remove("speaking"));
    const el = root.querySelector(`#coreGrid0to10 .core-card[data-num="${num}"]`);
    if (el) el.classList.add("speaking");
    speakNumber(num);
  };
  playOne(cur);
  state.corePlayTimer = setInterval(() => {
    cur += 1;
    if (cur > 10) {
      stopCorePlayback();
      return;
    }
    playOne(cur);
  }, 1150);
}

/* =========================================================
   VIEW 2: GAME LIFECYCLE & 6 MODES
   ========================================================= */
function updateHud() {
  const g = state.game;
  root.getElementById("hudHearts").textContent =
    "❤️".repeat(Math.max(0, g.hearts)) + "🤍".repeat(Math.max(0, 3 - g.hearts));

  if (g.totalTime === 0) {
    root.getElementById("hudTime").textContent = "♾️ Tự do";
    root.getElementById("timerFill").style.width = "100%";
  } else {
    root.getElementById("hudTime").textContent = formatTime(g.timeLeft);
    root.getElementById("timerFill").style.width = `${(Math.max(0, g.timeLeft) / g.totalTime) * 100}%`;
  }

  const mult = g.combo >= 8 ? 5 : g.combo >= 5 ? 3 : g.combo >= 3 ? 2 : 1;
  root.getElementById("hudCombo").textContent = `🔥 x${mult} (${g.combo})`;
  root.getElementById("hudScore").textContent = g.score;
}

function applyCustomRange(activateCheckbox = true) {
  let minVal = Math.floor(Number(root.getElementById("customMinInput").value) || 0);
  let maxVal = Math.floor(Number(root.getElementById("customMaxInput").value) || 100);

  minVal = Math.max(0, Math.min(NE.MAX_SUPPORTED - 10, minVal));
  maxVal = Math.max(0, Math.min(NE.MAX_SUPPORTED, maxVal));
  if (maxVal < minVal) [minVal, maxVal] = [maxVal, minVal];
  if (maxVal - minVal < 5) maxVal = Math.min(NE.MAX_SUPPORTED, minVal + 5);

  root.getElementById("customMinInput").value = minVal;
  root.getElementById("customMaxInput").value = maxVal;

  state.topic = "integer";
  state.rangeMin = minVal;
  state.rangeMax = maxVal;
  state.rangeKey = `custom_${minVal}_${maxVal}`;
  state.topicLabel = `${NE.formatNum(minVal)} – ${NE.formatNum(maxVal)}`;
  state.isCustomRange = true;

  if (activateCheckbox) root.getElementById("useCustomRange").checked = true;
  root.getElementById("customRangeBox").classList.add("active");
  root.querySelectorAll(".level-btn").forEach((b) => b.classList.remove("active"));
  root.getElementById("customRangeStatus").textContent = `✓ Đang dùng khoảng tự chọn: ${state.topicLabel}`;
  updateTopScores();
}

function startGame() {
  if (state.topic === "integer" && root.getElementById("useCustomRange").checked) {
    applyCustomRange(true);
  }
  if (state.game.timerId) clearInterval(state.game.timerId);

  state.game = {
    active: true,
    timeLeft: state.selectedDuration,
    totalTime: state.selectedDuration,
    timerId: null,
    hearts: 3,
    score: 0,
    combo: 0,
    maxCombo: 0,
    correct: 0,
    total: 0,
    questionStartMs: performance.now(),
    reactionSumMs: 0,
    currentAnswer: null,
    currentOptions: [],
    tfIsTrue: true,
    tfShown: null,
    cmpLeft: null,
    cmpRight: null,
    locked: false
  };

  root.getElementById("gameLobby").hidden = true;
  root.getElementById("gameResult").hidden = true;
  root.getElementById("gamePlay").hidden = false;
  top();

  const m = state.selectedMode;
  root.getElementById("arenaChoices").hidden = !(m === "speed" || m === "listen");
  root.getElementById("arenaDictation").hidden = m !== "dictation";
  root.getElementById("arenaBubbles").hidden = m !== "bubble";
  root.getElementById("arenaTrueFalse").hidden = m !== "truefalse";
  root.getElementById("arenaCompare").hidden = m !== "compare";

  updateHud();
  nextRound();

  if (state.selectedDuration > 0) {
    state.game.timerId = setInterval(() => {
      state.game.timeLeft -= 1;
      updateHud();
      if (state.game.timeLeft <= 0) {
        finishGame("⏰ Hết giờ rồi!");
      }
    }, 1000);
  }
}

function stopGameToLobby() {
  if (state.game.timerId) clearInterval(state.game.timerId);
  state.game.active = false;
  window.speechSynthesis?.cancel();

  root.getElementById("gamePlay").hidden = true;
  root.getElementById("gameResult").hidden = true;
  root.getElementById("gameLobby").hidden = false;
  updateTopScores();
}

function finishGame(reasonTitle) {
  if (state.game.timerId) clearInterval(state.game.timerId);
  state.game.active = false;
  playSfx("finish"); KH.counted();

  const g = state.game;
  const key = getRecordKey();
  const prevBest = state.highScores[key] || 0;
  const isNewRecord = g.score > prevBest && g.score > 0;
  if (isNewRecord) {
    state.highScores[key] = g.score;
    localStorage.setItem("kien_en_highscores", JSON.stringify(state.highScores)); KH.save("so-diem", { ...state.highScores });
  }
  updateTopScores();

  const acc = g.total > 0 ? Math.round((g.correct / g.total) * 100) : 0;
  const avgSec = g.correct > 0 ? (g.reactionSumMs / g.correct / 1000).toFixed(1) : "0.0";
  const stars = g.score >= 220 ? "⭐⭐⭐" : g.score >= 100 ? "⭐⭐" : "⭐";

  root.getElementById("resultStars").textContent = stars;
  root.getElementById("resultTitle").textContent = reasonTitle || "Hoàn thành!";
  root.getElementById("resultSub").textContent =
    acc >= 85 ? "Phản xạ cực kỳ sắc bén! Thử đổi sang chủ đề khó hơn nhé." : "Làm tốt lắm! Chơi thêm ván nữa để phá kỷ lục nào.";
  root.getElementById("newRecordBadge").hidden = !isNewRecord;

  root.getElementById("resScore").textContent = g.score;
  root.getElementById("resCorrect").textContent = `${g.correct}/${g.total} (${acc}%)`;
  root.getElementById("resCombo").textContent = `🔥 ${g.maxCombo}`;
  root.getElementById("resSpeed").textContent = `${avgSec}s`;

  root.getElementById("gamePlay").hidden = true;
  root.getElementById("gameResult").hidden = false;
}

function awardPoints(elapsedMs, basePts = 10, fastMs = 2500) {
  const g = state.game;
  g.correct += 1;
  g.combo += 1;
  g.maxCombo = Math.max(g.maxCombo, g.combo);
  g.reactionSumMs += elapsedMs;

  const mult = g.combo >= 8 ? 5 : g.combo >= 5 ? 3 : g.combo >= 3 ? 2 : 1;
  const speedBonus = elapsedMs < fastMs ? 10 : 0;
  const gained = basePts * mult + speedBonus;
  g.score += gained;
  playSfx(g.combo >= 3 ? "combo" : "ok");
  updateHud();
  return { gained, speedBonus };
}

function nextRound() {
  const g = state.game;
  if (!g.active) return;

  g.locked = false;
  g.questionStartMs = performance.now();

  const m = state.selectedMode;
  const optCount = m === "bubble" ? 6 : 4;
  const q = NE.generateQuestion(state.topic, {
    min: state.rangeMin,
    max: state.rangeMax,
    optionCount: optCount
  });

  g.currentAnswer = q.answer;
  g.currentOptions = q.options;

  if (m === "bubble") renderBubbleRound(q);
  else if (m === "dictation") renderDictationRound(q.answer);
  else if (m === "truefalse") renderTrueFalseRound(q);
  else if (m === "compare") renderCompareRound(q);
  else renderChoiceRound(q);
}

/* ---------- Mode 1 & 2: Speed & Listen (4 Choices) ---------- */
function renderChoiceRound(q) {
  const isEn = state.lang === "en";
  const mode = state.selectedMode;
  const ans = q.answer;

  root.getElementById("arenaFastBonus").textContent = "";
  const tagEl = root.getElementById("arenaModeTag");
  tagEl.className = `badge ${isEn ? "badge-en" : "badge-zh"}`;

  const promptEl = root.getElementById("arenaPrompt");
  const optionsEl = root.getElementById("arenaOptions");
  optionsEl.innerHTML = "";

  const askWordToNum = mode === "listen" || state.topic === "math_ops" || (mode === "speed" && Math.random() < 0.5);

  if (mode === "listen") {
    tagEl.textContent = `🎧 Nghe & Bắt Số • ${state.topicLabel}`;
    promptEl.innerHTML = `
      <p class="muted" style="margin:0">Nghe và chọn ngay đáp án đúng!</p>
      <button id="btnListenAgain" class="listen-big-btn" type="button">🔊 Nghe lại</button>
    `;
    root.getElementById("btnListenAgain").addEventListener("click", () => speakItem(ans));
    setTimeout(() => speakItem(ans), 80);
  } else if (askWordToNum) {
    tagEl.textContent = `⚡ Nhìn chữ → Chọn số • ${state.topicLabel}`;
    if (isEn) {
      const cls = ans.enText.length > 26 ? "prompt-word-en word-long" : "prompt-word-en";
      promptEl.innerHTML = `<div class="${cls}">${ans.enText}</div>`;
    } else {
      const cls = ans.zhHanzi.length > 7 ? "prompt-word-zh word-long" : "prompt-word-zh";
      promptEl.innerHTML = `
        <div class="${cls}">${ans.zhHanzi}</div>
        <div class="prompt-pinyin">${ans.zhPinyin}</div>
      `;
    }
    setTimeout(() => speakItem(ans), 60);
  } else {
    tagEl.textContent = `⚡ Nhìn số → Chọn chữ • ${state.topicLabel}`;
    const cls = ans.display.length > 9 ? "prompt-big-num num-long" : "prompt-big-num";
    promptEl.innerHTML = `<div class="${cls}">${ans.display}</div>`;
  }

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-opt-btn";
    btn.dataset.idx = String(idx);

    let inner = `<span class="opt-key-hint">${idx + 1}</span>`;
    if (askWordToNum) {
      const sm = opt.display.length > 9 ? " opt-sm" : "";
      inner += `<span class="game-opt-main${sm}">${opt.display}</span>`;
    } else if (isEn) {
      const sm = opt.enText.length > 18 ? " opt-sm" : "";
      inner += `<span class="game-opt-main${sm}">${opt.enText}</span>`;
    } else {
      const sm = opt.zhHanzi.length > 6 ? " opt-sm" : "";
      inner += `
        <span class="game-opt-main zh-font${sm}">${opt.zhHanzi}</span>
        <span class="game-opt-sub">${opt.zhPinyin}</span>
      `;
    }

    btn.innerHTML = inner;
    btn.addEventListener("click", () => handleChoiceClick(opt, btn));
    optionsEl.appendChild(btn);
  });
}

function handleChoiceClick(selectedOpt, btnEl) {
  const g = state.game;
  if (!g.active || g.locked) return;
  g.locked = true;
  g.total += 1;

  const elapsed = performance.now() - g.questionStartMs;
  if (selectedOpt.key === g.currentAnswer.key) {
    const { gained, speedBonus } = awardPoints(elapsed, 10, 2500);
    btnEl.classList.add("correct");
    root.getElementById("arenaFastBonus").textContent =
      speedBonus > 0 ? `⚡ Siêu nhanh! +${gained}` : `+${gained} điểm`;
    setTimeout(() => nextRound(), 320);
  } else {
    g.combo = 0;
    g.hearts -= 1;
    btnEl.classList.add("wrong");
    playSfx("bad");
    root.querySelectorAll(".game-opt-btn").forEach((b, idx) => {
      if (g.currentOptions[idx]?.key === g.currentAnswer.key) b.classList.add("correct");
    });
    root.getElementById("arenaFastBonus").textContent = `Đáp án đúng: ${g.currentAnswer.display}`;
    updateHud();
    if (g.hearts <= 0) setTimeout(() => finishGame("💔 Hết mạng rồi!"), 650);
    else setTimeout(() => nextRound(), 850);
  }
}

/* ---------- Mode 3: Dictation (Listen & Type) ---------- */
function renderDictationRound(ans) {
  const isEn = state.lang === "en";
  const tagEl = root.getElementById("dictationModeTag");
  tagEl.className = `badge ${isEn ? "badge-en" : "badge-zh"}`;
  tagEl.textContent = `✍️ Nghe & Tự Viết • ${state.topicLabel}`;

  root.getElementById("dictationToast").textContent = "";
  const input = root.getElementById("dictationInput");
  input.value = "";
  input.className = "dictation-input";
  input.disabled = false;
  input.placeholder = ans.inputHint || "Gõ đáp án bạn nghe được...";
  root.getElementById("dictationPreview").textContent = `Gợi ý định dạng: ${ans.inputHint}`;

  const fb = root.getElementById("dictationFeedback");
  fb.textContent = "";
  fb.className = "dictation-feedback";

  setTimeout(() => {
    input.focus();
    speakItem(ans);
  }, 80);
}

function handleDictationSubmit(e) {
  e.preventDefault();
  const g = state.game;
  if (!g.active || g.locked || state.selectedMode !== "dictation") return;

  const input = root.getElementById("dictationInput");
  const raw = input.value.trim();
  if (!raw) {
    input.focus();
    return;
  }

  g.locked = true;
  g.total += 1;
  input.disabled = true;

  const ans = g.currentAnswer;
  const elapsed = performance.now() - g.questionStartMs;
  const fb = root.getElementById("dictationFeedback");
  const isEn = state.lang === "en";

  if (ans.matchInput(raw)) {
    const { gained, speedBonus } = awardPoints(elapsed, 15, 4000);
    input.classList.add("input-ok");
    root.getElementById("dictationToast").textContent =
      speedBonus > 0 ? `⚡ Chính xác siêu tốc! +${gained}` : `+${gained} điểm`;
    fb.className = "dictation-feedback ok";
    fb.textContent = `✓ Chuẩn xác! ${ans.display}`;
    setTimeout(() => nextRound(), 600);
  } else {
    g.combo = 0;
    g.hearts -= 1;
    input.classList.add("input-bad");
    playSfx("bad");
    const wordDesc = isEn ? ans.enText : `${ans.zhHanzi} (${ans.zhPinyin})`;
    fb.className = "dictation-feedback err";
    fb.textContent = `✕ Đáp án đúng: ${ans.display} — ${wordDesc}`;
    updateHud();
    if (g.hearts <= 0) setTimeout(() => finishGame("💔 Hết mạng rồi!"), 1200);
    else setTimeout(() => nextRound(), 1600);
  }
}

/* ---------- Mode 4: Bubble Pop ---------- */
const BUBBLE_COLORS = [
  "linear-gradient(135deg, #ff7043, #e84a27)",
  "linear-gradient(135deg, #2a9df4, #1668a3)",
  "linear-gradient(135deg, #f6b73c, #e58e00)",
  "linear-gradient(135deg, #26c6da, #00838f)",
  "linear-gradient(135deg, #66bb6a, #2e7d32)",
  "linear-gradient(135deg, #ab47bc, #6a1b9a)"
];

function renderBubbleRound(q) {
  const g = state.game;
  const isEn = state.lang === "en";
  const ans = q.answer;

  const targetEl = root.getElementById("bubbleTargetText");
  if (isEn) {
    targetEl.textContent = ans.enText;
  } else {
    targetEl.innerHTML = `<span class="zh-font">${ans.zhHanzi}</span> <span style="font-size:1rem;color:#1668a3">${ans.zhPinyin}</span>`;
  }
  setTimeout(() => speakItem(ans), 60);

  const field = root.getElementById("bubbleField");
  field.innerHTML = "";
  const colors = NE.shuffleArr(BUBBLE_COLORS);

  q.options.forEach((opt, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = opt.display.length >= 7 ? "bubble-btn bubble-long" : "bubble-btn";
    b.style.background = colors[idx % colors.length];
    b.textContent = opt.display;

    b.addEventListener("click", () => {
      if (!g.active || g.locked) return;
      g.total += 1;
      if (opt.key === ans.key) {
        g.locked = true;
        awardPoints(performance.now() - g.questionStartMs, 10, 2500);
        b.classList.add("pop-ok");
        setTimeout(() => nextRound(), 260);
      } else {
        g.combo = 0;
        g.hearts -= 1;
        b.classList.add("pop-bad");
        b.disabled = true;
        playSfx("bad");
        updateHud();
        if (g.hearts <= 0) {
          g.locked = true;
          setTimeout(() => finishGame("💔 Hết mạng rồi!"), 500);
        }
      }
    });
    field.appendChild(b);
  });
}

/* ---------- Mode 5: True / False Blitz ---------- */
function renderTrueFalseRound(q) {
  const g = state.game;
  const isEn = state.lang === "en";
  const ans = q.answer;
  const isTrue = Math.random() < 0.5;
  const wrongPool = q.options.filter((o) => o.key !== ans.key);
  const shown = isTrue || !wrongPool.length ? ans : wrongPool[0];

  g.tfIsTrue = shown.key === ans.key;
  g.tfShown = shown;

  const tagEl = root.getElementById("tfModeTag");
  tagEl.className = `badge ${isEn ? "badge-en" : "badge-zh"}`;
  tagEl.textContent = `✅ Đúng hay Sai • ${state.topicLabel}`;
  root.getElementById("tfToast").textContent = "";
  const fb = root.getElementById("tfFeedback");
  fb.textContent = "";
  fb.className = "dictation-feedback";

  const wordBlock = isEn
    ? `<div class="${ans.enText.length > 22 ? "prompt-word-en word-long" : "prompt-word-en"}">${ans.enText}</div>`
    : `<div>
         <div class="${ans.zhHanzi.length > 7 ? "prompt-word-zh word-long" : "prompt-word-zh"}">${ans.zhHanzi}</div>
         <div class="prompt-pinyin">${ans.zhPinyin}</div>
       </div>`;

  root.getElementById("tfPrompt").innerHTML = `
    <div class="tf-pair">
      ${wordBlock}
      <span class="tf-equals">=</span>
      <span class="tf-shown-num">${shown.display}</span>
    </div>
  `;

  root.getElementById("btnTfTrue").disabled = false;
  root.getElementById("btnTfFalse").disabled = false;
  setTimeout(() => speakItem(ans), 60);
}

function handleTrueFalse(userSaysTrue) {
  const g = state.game;
  if (!g.active || g.locked || state.selectedMode !== "truefalse") return;
  g.locked = true;
  g.total += 1;
  root.getElementById("btnTfTrue").disabled = true;
  root.getElementById("btnTfFalse").disabled = true;

  const elapsed = performance.now() - g.questionStartMs;
  const fb = root.getElementById("tfFeedback");

  if (userSaysTrue === g.tfIsTrue) {
    const { gained, speedBonus } = awardPoints(elapsed, 10, 2000);
    root.getElementById("tfToast").textContent = speedBonus > 0 ? `⚡ Siêu tốc! +${gained}` : `+${gained} điểm`;
    fb.className = "dictation-feedback ok";
    fb.textContent = g.tfIsTrue
      ? `✓ Chính xác! (${g.currentAnswer.display})`
      : `✓ Bắt bẫy chuẩn! Đúng phải là ${g.currentAnswer.display}`;
    setTimeout(() => nextRound(), 450);
  } else {
    g.combo = 0;
    g.hearts -= 1;
    playSfx("bad");
    fb.className = "dictation-feedback err";
    fb.textContent = `✕ Sai rồi! Đáp án thật là ${g.currentAnswer.display}`;
    updateHud();
    if (g.hearts <= 0) setTimeout(() => finishGame("💔 Hết mạng rồi!"), 700);
    else setTimeout(() => nextRound(), 950);
  }
}

/* ---------- Mode 6: Compare Blitz (Which is Bigger?) ---------- */
function renderCompareRound(q) {
  const g = state.game;
  const isEn = state.lang === "en";

  // Pick 2 distinct items with different numericValue
  const left = q.answer;
  let right = q.options.find((o) => o.numericValue !== left.numericValue);
  if (!right) {
    const q2 = NE.generateQuestion(state.topic, { min: state.rangeMin, max: state.rangeMax, optionCount: 4 });
    right = q2.options.find((o) => o.numericValue !== left.numericValue) || q2.answer;
  }

  const pair = Math.random() < 0.5 ? [left, right] : [right, left];
  g.cmpLeft = pair[0];
  g.cmpRight = pair[1];

  const tagEl = root.getElementById("cmpModeTag");
  tagEl.className = `badge ${isEn ? "badge-en" : "badge-zh"}`;
  tagEl.textContent = `⚖️ Số Nào Lớn Hơn? • ${state.topicLabel}`;
  root.getElementById("cmpToast").textContent = "";
  const fb = root.getElementById("cmpFeedback");
  fb.textContent = "";
  fb.className = "dictation-feedback";

  const renderCard = (btnId, item, keyHint) => {
    const btn = root.getElementById(btnId);
    btn.disabled = false;
    btn.className = "cmp-card";
    const wordHtml = isEn
      ? `<div class="${item.enText.length > 20 ? "prompt-word-en word-long" : "prompt-word-en"}">${item.enText}</div>`
      : `<div class="${item.zhHanzi.length > 7 ? "prompt-word-zh word-long" : "prompt-word-zh"}">${item.zhHanzi}</div>
         <div class="prompt-pinyin">${item.zhPinyin}</div>`;
    btn.innerHTML = `
      <span class="opt-key-hint">${keyHint}</span>
      ${wordHtml}
      <div class="cmp-reveal"></div>
    `;
  };

  renderCard("btnCmpLeft", g.cmpLeft, "←");
  renderCard("btnCmpRight", g.cmpRight, "→");
}

function handleCompare(side) {
  const g = state.game;
  if (!g.active || g.locked || state.selectedMode !== "compare") return;
  g.locked = true;
  g.total += 1;

  const leftBtn = root.getElementById("btnCmpLeft");
  const rightBtn = root.getElementById("btnCmpRight");
  leftBtn.disabled = true;
  rightBtn.disabled = true;

  // Reveal actual numbers!
  leftBtn.querySelector(".cmp-reveal").textContent = `= ${g.cmpLeft.display}`;
  rightBtn.querySelector(".cmp-reveal").textContent = `= ${g.cmpRight.display}`;

  const leftIsBigger = g.cmpLeft.numericValue >= g.cmpRight.numericValue;
  const userRight = (side === "left" && leftIsBigger) || (side === "right" && !leftIsBigger);
  const elapsed = performance.now() - g.questionStartMs;
  const fb = root.getElementById("cmpFeedback");

  if (userRight) {
    const { gained, speedBonus } = awardPoints(elapsed, 12, 2800);
    (side === "left" ? leftBtn : rightBtn).classList.add("correct");
    root.getElementById("cmpToast").textContent = speedBonus > 0 ? `⚡ Chuẩn nhanh! +${gained}` : `+${gained} điểm`;
    fb.className = "dictation-feedback ok";
    fb.textContent = `✓ Đúng! ${g.cmpLeft.display} ${leftIsBigger ? ">" : "<"} ${g.cmpRight.display}`;
    setTimeout(() => nextRound(), 650);
  } else {
    g.combo = 0;
    g.hearts -= 1;
    playSfx("bad");
    (side === "left" ? leftBtn : rightBtn).classList.add("wrong");
    (leftIsBigger ? leftBtn : rightBtn).classList.add("correct");
    fb.className = "dictation-feedback err";
    fb.textContent = `✕ Chưa đúng! ${g.cmpLeft.display} ${leftIsBigger ? ">" : "<"} ${g.cmpRight.display}`;
    updateHud();
    if (g.hearts <= 0) setTimeout(() => finishGame("💔 Hết mạng rồi!"), 800);
    else setTimeout(() => nextRound(), 1100);
  }
}

/* =========================================================
   Init & Event Bindings
   ========================================================= */
function init() {
  const sfxBtn = root.getElementById("btnSfxToggle");
  sfxBtn.textContent = state.sfxEnabled ? "🔊" : "🔇";
  sfxBtn.addEventListener("click", () => {
    state.sfxEnabled = !state.sfxEnabled;
    localStorage.setItem("kien_en_sfx", state.sfxEnabled ? "1" : "0");
    sfxBtn.textContent = state.sfxEnabled ? "🔊" : "🔇";
  });

  root.querySelectorAll(".nav-pill").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });
  root.getElementById("btnGoPlay").addEventListener("click", () => setView("game"));
  root.getElementById("btnGoPlayBottom").addEventListener("click", () => setView("game"));
  root.getElementById("btnPlayCore10").addEventListener("click", toggleCorePlayback);
  root.getElementById("quickTryInput").addEventListener("input", updateQuickTry);

  // Compact Learn Sub-tabs
  root.querySelectorAll(".learn-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.lt;
      root.querySelectorAll(".learn-tab").forEach((b) => b.classList.toggle("active", b === btn));
      root.querySelectorAll(".learn-pane").forEach((p) => p.classList.toggle("active", p.dataset.lp === k));
    });
  });

  // Section 5 Extended Learn Tabs
  root.querySelectorAll(".ext-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.extTab = btn.dataset.ext;
      root.querySelectorAll(".ext-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderExtendedLearnTab();
    });
  });

  // Lobby Topic Group Tabs (Numbers / Math / Life)
  root.querySelectorAll(".tg-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const grp = btn.dataset.group;
      root.querySelectorAll(".tg-tab").forEach((b) => b.classList.toggle("active", b === btn));
      root.querySelectorAll(".topic-group-panel").forEach((p) => {
        p.classList.toggle("active", p.id === `group-${grp}`);
      });
      // Auto-select first topic in that group
      const firstBtn = root.querySelector(`#group-${grp} .level-btn`);
      if (firstBtn) firstBtn.click();
    });
  });

  // All Topic / Level buttons across the 3 groups
  root.querySelectorAll(".level-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.topic = btn.dataset.topic || "integer";
      state.rangeKey = btn.dataset.key;
      state.topicLabel = btn.dataset.label || btn.dataset.key;
      if (state.topic === "integer") {
        state.rangeMin = Number(btn.dataset.min || 1);
        state.rangeMax = Number(btn.dataset.max || 10);
      }
      state.isCustomRange = false;
      root.getElementById("useCustomRange").checked = false;
      root.getElementById("customRangeBox").classList.remove("active");
      root.getElementById("customRangeStatus").textContent = "";

      root.querySelectorAll(".level-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updateTopScores();
    });
  });

  // Custom range controls
  root.getElementById("useCustomRange").addEventListener("change", (e) => {
    if (e.target.checked) {
      applyCustomRange(true);
    } else {
      root.getElementById("customRangeBox").classList.remove("active");
      root.getElementById("customRangeStatus").textContent = "";
      const first = root.querySelector("#group-numbers .level-btn");
      if (first) first.click();
    }
  });
  root.getElementById("btnApplyCustom").addEventListener("click", () => applyCustomRange(true));

  // Game modes
  root.querySelectorAll(".mode-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedMode = btn.dataset.mode;
      root.querySelectorAll(".mode-card").forEach((b) => b.classList.toggle("active", b === btn));
      updateTopScores();
    });
  });

  // Duration presets
  root.querySelectorAll(".dur-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedDuration = Number(btn.dataset.sec);
      root.querySelectorAll(".dur-btn").forEach((b) => b.classList.toggle("active", b === btn));
      root.getElementById("btnStartGame").textContent =
        `🚀 BẮT ĐẦU CHƠI (${getDurationLabel(state.selectedDuration)})`;
      updateTopScores();
    });
  });

  // Dictation controls
  root.getElementById("dictationForm").addEventListener("submit", handleDictationSubmit);
  root.getElementById("btnDictSpeak").addEventListener("click", () => {
    if (state.game.currentAnswer) speakItem(state.game.currentAnswer);
  });
  root.getElementById("btnDictSpeakSlow").addEventListener("click", () => {
    if (state.game.currentAnswer) speakItem(state.game.currentAnswer, 0.65);
  });
  root.getElementById("dictationInput").addEventListener("input", (e) => {
    if (state.topic !== "integer" && state.topic !== "traps") return;
    const cleaned = e.target.value.replace(/[\s.,_]/g, "");
    const prevEl = root.getElementById("dictationPreview");
    if (cleaned && /^-?\d+$/.test(cleaned)) {
      prevEl.textContent = `Bạn đang gõ: ${NE.formatNum(Number(cleaned))}`;
    } else if (state.game.currentAnswer) {
      prevEl.textContent = `Gợi ý định dạng: ${state.game.currentAnswer.inputHint}`;
    }
  });

  // True/False & Compare buttons
  root.getElementById("btnTfTrue").addEventListener("click", () => handleTrueFalse(true));
  root.getElementById("btnTfFalse").addEventListener("click", () => handleTrueFalse(false));
  root.getElementById("btnCmpLeft").addEventListener("click", () => handleCompare("left"));
  root.getElementById("btnCmpRight").addEventListener("click", () => handleCompare("right"));

  root.getElementById("btnStartGame").addEventListener("click", startGame);
  root.getElementById("btnExitGame").addEventListener("click", stopGameToLobby);
  root.getElementById("btnBubbleSpeak").addEventListener("click", () => {
    if (state.game.currentAnswer) speakItem(state.game.currentAnswer);
  });
  root.getElementById("btnPlayAgain").addEventListener("click", startGame);
  root.getElementById("btnChangeLevel").addEventListener("click", stopGameToLobby);
  root.getElementById("btnReviewCore").addEventListener("click", () => {
    stopGameToLobby();
    setView("learn");
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (!state.game.active || state.game.locked || !root.host.offsetParent) return;
    const m = state.selectedMode;
    if ((m === "speed" || m === "listen") && ["1", "2", "3", "4"].includes(e.key)) {
      const btn = root.querySelector(`.game-opt-btn[data-idx="${Number(e.key) - 1}"]`);
      if (btn) btn.click();
    } else if (m === "truefalse") {
      if (e.key === "ArrowLeft") handleTrueFalse(true);
      else if (e.key === "ArrowRight") handleTrueFalse(false);
    } else if (m === "compare") {
      if (e.key === "ArrowLeft") handleCompare("left");
      else if (e.key === "ArrowRight") handleCompare("right");
    }
  });

  setLanguage(state.lang);
}

init(); updateTopScores();

KH.onDocs(docs => { const d = docs.find(([k]) => k === "so-diem")?.[1] || {}; let up = false; for (const k in d) if (+d[k] > (state.highScores[k] || 0)) state.highScores[k] = +d[k]; for (const k in state.highScores) if (state.highScores[k] > (+d[k] || 0)) up = true; localStorage.setItem("kien_en_highscores", JSON.stringify(state.highScores)); if (up) KH.save("so-diem", { ...state.highScores }); updateTopScores(); });
return { leave() { if (state.game.active) stopGameToLobby(); window.speechSynthesis?.cancel(); } };
};
