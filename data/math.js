// أدوات تنسيق الرياضيات (تعمل دون إنترنت وتضمن اتجاه LTR للرموز والمصفوفات داخل الصفحات العربية RTL)
window.M = {
  // تعبير رياضي سطري مضبوط الاتجاه
  inline(html) {
    return `<span class="math" dir="ltr">${html}</span>`;
  },
  // معادلة مركّبة (مثل A = [مصفوفة] أو D = |محدد| = 3) مضبوطة بالكامل من اليسار لليمين داخل النص العربي
  eq(html) {
    return `<span class="math-eq" dir="ltr">${html}</span>`;
  },
  // كسر اعتيادي
  frac(num, den) {
    return `<span class="frac" dir="ltr"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
  },
  // مصفوفة بأقواس مربعة
  mat(rows) {
    const cols = rows[0].length;
    const cells = rows
      .flat()
      .map((c) => `<span class="m-cell">${c}</span>`)
      .join("");
    return `<span class="matrix-wrap" dir="ltr"><span class="matrix-grid" style="grid-template-columns:repeat(${cols},minmax(1.4em,auto))">${cells}</span></span>`;
  },
  // محدد بخطوط عمودية
  det(rows) {
    const cols = rows[0].length;
    const cells = rows
      .flat()
      .map((c) => `<span class="m-cell">${c}</span>`)
      .join("");
    return `<span class="det-wrap" dir="ltr"><span class="matrix-grid" style="grid-template-columns:repeat(${cols},minmax(1.4em,auto))">${cells}</span></span>`;
  },
  // مجموعة
  set(items) {
    return `<span class="math" dir="ltr">{ ${items.join(", ")} }</span>`;
  },
  // متممة مجموعة
  bar(letter) {
    return `<span class="overline">${letter}</span>`;
  },
  // أس
  pow(base, exp) {
    return `${base}<sup>${exp}</sup>`;
  }
};
