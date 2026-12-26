// بنك الأسئلة الكامل: 74 سؤالاً مطابقة لجميع صفحات الدفتر الـ 44 ومحقّقة رياضياً 100%
window.QUESTIONS = [
  // ==================== الوحدة 1: المجموعات ====================
  {
    id: 1,
    unit: "sets",
    page: "IMG-2532",
    tags: ["مهم"],
    prompt: "ما التعريف الصحيح لـ <strong>المجموعة</strong> كما ورد في الدرس؟",
    options: [
      "أي تجمع من الأشياء الحسية أو المعنوية التي تتميز بمعيار دقيق وقاطع",
      "أي تجمع من الأرقام فقط دون كلمات أو حروف",
      "أي تجمع من الأشياء التي تختلف الآراء حولها كالجمال والقوة",
      "تجمع لا يحتوي على أي عنصر إطلاقاً"
    ],
    answer: 0,
    explanation: "المجموعة هي أي تجمع من الأشياء الحسية أو المعنوية التي تتميز بمعيار دقيق وقاطع يمكن به تحديد انتماء أي عنصر إليها بوضوح."
  },
  {
    id: 2,
    unit: "sets",
    page: "IMG-2532",
    tags: ["مهم"],
    prompt: "أيٌّ من التعبيرات التالية <strong>يمثّل مجموعة</strong>؟",
    options: [
      "مجموعة المباني المرتفعة في جدة",
      "مجموعة المدارس الثانوية بالرياض",
      "مجموعة الحدائق الجميلة في بريدة",
      "مجموعة الأندية القوية في المملكة"
    ],
    answer: 1,
    explanation: "«المدارس الثانوية بالرياض» محددة بمعيار دقيق وقاطع، أما المرتفعة والجميلة والقوية فهي صفات نسبية تختلف من شخص لآخر."
  },
  {
    id: 3,
    unit: "sets",
    page: "IMG-2532",
    tags: [],
    prompt: "أيٌّ من التعبيرات التالية <strong>لا يمثّل مجموعة</strong>؟",
    options: [
      "مجموعة أيام الأسبوع السبعة",
      "مجموعة المدارس الثانوية بالرياض",
      "مجموعة الأندية القوية في المملكة",
      "مجموعة الأعداد الصحيحة بين 1 و 5"
    ],
    answer: 2,
    explanation: "كلمة «القوية» ليست معياراً دقيقاً وقاطعاً، لذلك «مجموعة الأندية القوية في المملكة» لا تمثل مجموعة رياضية."
  },
  {
    id: 4,
    unit: "sets",
    page: "IMG-2533",
    tags: [],
    prompt: "المجموعة التي لا تحتوي على أي عنصر تسمى <strong>المجموعة الخالية</strong>، وما رمزها ورمز المجموعة الشاملة على الترتيب؟",
    options: [
      `${M.inline("∅")} و ${M.inline("U")}`,
      `${M.inline("U")} و ${M.inline("∅")}`,
      `${M.inline("∪")} و ${M.inline("∩")}`,
      `${M.inline("I")} و ${M.inline("D")}`
    ],
    answer: 0,
    explanation: `يرمز للمجموعة الخالية بالرمز ${M.inline("∅")} ويرمز للمجموعة الشاملة بالرمز ${M.inline("U")}.`
  },
  {
    id: 5,
    unit: "sets",
    page: "IMG-2534",
    tags: ["مهم", "شهري", "نهائي"],
    prompt: `إذا كان ${M.inline("A = {1, 3, 5, 6, 7}")} و ${M.inline("B = {2, 4, 5, 6, 7}")}، فأوجد الاتحاد ${M.inline("A ∪ B")}:`,
    options: [
      M.set([1, 2, 3, 4, 5, 6, 7]),
      M.set([5, 6, 7]),
      M.set([1, 3]),
      M.set([1, 2, 3, 4])
    ],
    answer: 0,
    explanation: `الاتحاد ${M.inline("A ∪ B")} يضم جميع العناصر الموجودة في ${M.inline("A")} و ${M.inline("B")} دون تكرار: ${M.set([1, 2, 3, 4, 5, 6, 7])}.`
  },
  {
    id: 6,
    unit: "sets",
    page: "IMG-2534",
    tags: ["مهم", "شهري", "نهائي"],
    prompt: `إذا كان ${M.inline("A = {1, 3, 5, 6, 7}")} و ${M.inline("B = {2, 4, 5, 6, 8}")}، فأوجد التقاطع ${M.inline("A ∩ B")}:`,
    options: [
      M.set([1, 2, 3, 4, 5, 6, 7, 8]),
      M.set([5, 6]),
      M.set([5, 6, 7]),
      M.set([1, 3, 7])
    ],
    answer: 1,
    explanation: `التقاطع ${M.inline("A ∩ B")} هو العناصر المشتركة فقط بين المجموعتين، وهي ${M.set([5, 6])}.`
  },
  {
    id: 7,
    unit: "sets",
    page: "IMG-2535",
    tags: ["مهم"],
    prompt: `إذا كان ${M.inline("A = {1, 3, 4, 5, 6, 8}")} و ${M.inline("B = {2, 4, 5, 7, 9}")}، فأوجد الفرق ${M.inline("A − B")}:`,
    options: [
      M.set([2, 7, 9]),
      M.set([4, 5]),
      M.set([1, 3, 6, 8]),
      M.set([1, 2, 3, 6, 7, 8, 9])
    ],
    answer: 2,
    explanation: `${M.inline("A − B")} هي العناصر الموجودة في ${M.inline("A")} وليست في ${M.inline("B")}. نحذف المشترك (4 و 5) من ${M.inline("A")} فيتبقى ${M.set([1, 3, 6, 8])}.`
  },
  {
    id: 8,
    unit: "sets",
    page: "IMG-2535",
    tags: ["مهم"],
    prompt: `لنفس المجموعتين ${M.inline("A = {1, 3, 4, 5, 6, 8}")} و ${M.inline("B = {2, 4, 5, 7, 9}")}، أوجد ${M.inline("B − A")}:`,
    options: [
      M.set([1, 3, 6, 8]),
      M.set([2, 7, 9]),
      M.set([4, 5]),
      M.set([2, 4, 5, 7, 9])
    ],
    answer: 1,
    explanation: `${M.inline("B − A")} هي العناصر الموجودة في ${M.inline("B")} وليست في ${M.inline("A")}، وبعد استبعاد (4 و 5) يتبقى ${M.set([2, 7, 9])}.`
  },
  {
    id: 9,
    unit: "sets",
    page: "IMG-2536",
    tags: [],
    prompt: `إذا كان ${M.inline("A = {1, 3, 5, 6, 8}")} و ${M.inline("B = {2, 4, 5, 8, 9}")}، فأوجد الفرق التناظري ${M.inline("A ⊕ B")}:`,
    options: [
      M.set([5, 8]),
      M.set([1, 3, 6]),
      M.set([1, 2, 3, 4, 6, 9]),
      M.set([1, 2, 3, 4, 5, 6, 8, 9])
    ],
    answer: 2,
    explanation: `الفرق التناظري ${M.inline("A ⊕ B")} يأخذ جميع عناصر المجموعتين مع حذف المشترك (${M.inline("5, 8")})، فالناتج ${M.set([1, 2, 3, 4, 6, 9])}.`
  },
  {
    id: 10,
    unit: "sets",
    page: "IMG-2537",
    tags: [],
    prompt: `إذا كانت المجموعة الشاملة ${M.inline("U = {1, 2, 3, 4, 5, 6, 7, 8}")} و ${M.inline("A = {2, 4, 6}")}، فأوجد المتممة ${M.inline(M.bar("A"))}:`,
    options: [
      M.set([1, 3, 5, 7, 8]),
      M.set([2, 4, 5, 6, 7]),
      M.set([1, 3, 8]),
      M.set([2, 4, 6])
    ],
    answer: 0,
    explanation: `المتممة ${M.inline(M.bar("A"))} هي كل العناصر في ${M.inline("U")} وغير الموجودة في ${M.inline("A")}، أي ${M.set([1, 3, 5, 7, 8])}.`
  },
  {
    id: 11,
    unit: "sets",
    page: "IMG-2538",
    tags: ["مهم"],
    prompt: `إذا كان ${M.inline("U = {A, B, C, D, E, F, G, H}")} و ${M.inline("A = {A, C, D, H}")} و ${M.inline("B = {B, D, F, G}")}، فأوجد ${M.inline(M.bar("B"))} و ${M.inline("A ∩ B")}:`,
    options: [
      `${M.inline(`${M.bar("B")} = {A, C, E, H}`)} ، ${M.inline("A ∩ B = {D}")}`,
      `${M.inline(`${M.bar("B")} = {B, E, F, G}`)} ، ${M.inline("A ∩ B = {D}")}`,
      `${M.inline(`${M.bar("B")} = {A, C, H}`)} ، ${M.inline("A ∩ B = {E}")}`,
      `${M.inline(`${M.bar("B")} = {A, C, E, H}`)} ، ${M.inline("A ∩ B = {A, D}")}`
    ],
    answer: 0,
    explanation: `العناصر الموجودة في ${M.inline("U")} وليست في ${M.inline("B")} هي ${M.set(["A", "C", "E", "H"])}، والعنصر المشترك الوحيد بين ${M.inline("A")} و ${M.inline("B")} هو ${M.set(["D"])}.`
  },

  // ==================== الوحدة 2: الأعداد النسبية ====================
  {
    id: 12,
    unit: "rationals",
    page: "IMG-2539",
    tags: ["نهائي"],
    prompt: `احسب ناتج جمع الكسرين: ${M.inline(`${M.frac(2, 3)} + ${M.frac(5, 3)}`)}`,
    options: [
      M.inline(M.frac(7, 3)),
      M.inline(M.frac(7, 6)),
      M.inline(M.frac(10, 9)),
      M.inline(M.frac(3, 3))
    ],
    answer: 0,
    explanation: `المقامات موحدة (3)، فنجمع البسطين فقط: ${M.inline(`${M.frac("2 + 5", 3)} = ${M.frac(7, 3)}`)}.`
  },
  {
    id: 13,
    unit: "rationals",
    page: "IMG-2539",
    tags: ["نهائي"],
    prompt: `احسب ناتج طرح الكسرين: ${M.inline(`${M.frac(9, 2)} − ${M.frac(7, 2)}`)}`,
    options: [
      M.inline("2"),
      M.inline("1"),
      M.inline(M.frac(2, 4)),
      M.inline("8")
    ],
    answer: 1,
    explanation: `المقامات موحدة: ${M.inline(`${M.frac("9 − 7", 2)} = ${M.frac(2, 2)} = 1`)}.`
  },
  {
    id: 14,
    unit: "rationals",
    page: "IMG-2539",
    tags: ["شهري"],
    prompt: `احسب ناتج الجمع (مقامات غير موحدة): ${M.inline(`${M.frac(1, 3)} + ${M.frac(3, 2)}`)}`,
    options: [
      M.inline(M.frac(4, 5)),
      M.inline(M.frac(11, 6)),
      M.inline(M.frac(5, 6)),
      M.inline(M.frac(9, 6))
    ],
    answer: 1,
    explanation: `بتوحيد المقامات بالمقص: ${M.inline(`${M.frac("1×2 + 3×3", "3×2")} = ${M.frac("2 + 9", 6)} = ${M.frac(11, 6)}`)}.`
  },
  {
    id: 15,
    unit: "rationals",
    page: "IMG-2539",
    tags: ["شهري"],
    prompt: `احسب ناتج الطرح: ${M.inline(`${M.frac(11, 2)} − ${M.frac(1, 3)}`)}`,
    options: [
      M.inline(M.frac(31, 6)),
      M.inline(M.frac(10, 6)),
      M.inline(M.frac(35, 6)),
      M.inline("10")
    ],
    answer: 0,
    explanation: `نوحد المقامات بالمقص: ${M.inline(`${M.frac("11×3 − 1×2", "2×3")} = ${M.frac("33 − 2", 6)} = ${M.frac(31, 6)}`)}.`
  },
  {
    id: 16,
    unit: "rationals",
    page: "IMG-2540",
    tags: [],
    prompt: `احسب ناتج الضرب: ${M.inline(`${M.frac(9, 2)} × ${M.frac(4, 3)}`)}`,
    options: [
      M.inline(M.frac(13, 5)),
      M.inline("6"),
      M.inline(M.frac(27, 8)),
      M.inline("12")
    ],
    answer: 1,
    explanation: `نضرب البسط في البسط والمقام في المقام: ${M.inline(`${M.frac("9×4", "2×3")} = ${M.frac(36, 6)} = 6`)}.`
  },
  {
    id: 17,
    unit: "rationals",
    page: "IMG-2540",
    tags: [],
    prompt: `احسب ناتج القسمة: ${M.inline(`${M.frac(9, 4)} ÷ ${M.frac(2, 7)}`)}`,
    options: [
      M.inline(M.frac(18, 28)),
      M.inline(M.frac(63, 8)),
      M.inline(M.frac(8, 63)),
      M.inline(M.frac(11, 11))
    ],
    answer: 1,
    explanation: `نحول القسمة إلى ضرب في مقلوب الكسر الثاني: ${M.inline(`${M.frac(9, 4)} × ${M.frac(7, 2)} = ${M.frac(63, 8)}`)}.`
  },
  {
    id: 18,
    unit: "rationals",
    page: "IMG-2540",
    tags: [],
    prompt: `احسب ناتج القسمة: ${M.inline(`${M.frac(10, 8)} ÷ ${M.frac(5, 4)}`)}`,
    options: [
      M.inline("2"),
      M.inline(M.frac(50, 32)),
      M.inline("1"),
      M.inline(M.frac(1, 2))
    ],
    answer: 2,
    explanation: `نحول القسمة لضرب في المقلوب: ${M.inline(`${M.frac(10, 8)} × ${M.frac(4, 5)} = ${M.frac(40, 40)} = 1`)}.`
  },

  // ==================== الوحدة 3: الأسس ====================
  {
    id: 19,
    unit: "exponents",
    page: "IMG-2541",
    tags: [],
    prompt: `احسب قيمة ${M.inline("3<sup>2</sup>")} و ${M.inline("2<sup>3</sup>")} على الترتيب:`,
    options: [
      "6 و 6",
      "9 و 8",
      "8 و 9",
      "9 و 6"
    ],
    answer: 1,
    explanation: `<strong>القاعدة:</strong> ${M.inline("x<sup>n</sup>")} تعني ضرب العدد ${M.inline("x")} في نفسه ${M.inline("n")} مرة.<br>• ${M.inline("3<sup>2</sup> = 3 × 3 = 9")}<br>• ${M.inline("2<sup>3</sup> = 2 × 2 × 2 = 8")}<br>إذن الناتجان هما <strong>9 و 8</strong>.`
  },
  {
    id: 20,
    unit: "exponents",
    page: "IMG-2541",
    tags: ["مهم"],
    prompt: `ما قيمة ${M.inline("(−4)<sup>2</sup>")} مقابل ${M.inline("−4<sup>2</sup>")} على الترتيب؟`,
    options: [
      `${M.inline("16")} و ${M.inline("−16")}`,
      `${M.inline("−16")} و ${M.inline("16")}`,
      `${M.inline("16")} و ${M.inline("16")}`,
      `${M.inline("−8")} و ${M.inline("−8")}`
    ],
    answer: 0,
    explanation: `مع الأقواس: ${M.inline("(−4)<sup>2</sup> = (−4)×(−4) = 16")}. أما بدون أقواس فالسالب خارج التربيع: ${M.inline("−4<sup>2</sup> = −(4×4) = −16")}.`
  },
  {
    id: 21,
    unit: "exponents",
    page: "IMG-2541",
    tags: ["مهم"],
    prompt: `احسب القيمة الصحيحة لـ ${M.inline("(−2)<sup>5</sup>")}:`,
    options: [
      M.inline("32"),
      M.inline("−32"),
      M.inline("−10"),
      M.inline("−16")
    ],
    answer: 1,
    explanation: `الأس 5 فردي، لذا يبقى الناتج سالباً: ${M.inline("(−2)×(−2)×(−2)×(−2)×(−2) = −32")}. <em>(تنبيه من الدفتر: كُتب 32 سهواً بدون سالب، والصحيح −32)</em>.`
  },
  {
    id: 22,
    unit: "exponents",
    page: "IMG-2541",
    tags: [],
    prompt: `احسب قيمة ${M.inline("−5<sup>3</sup>")}:`,
    options: [
      M.inline("125"),
      M.inline("−15"),
      M.inline("−125"),
      M.inline("−25")
    ],
    answer: 2,
    explanation: `<strong>القاعدة:</strong> لا توجد أقواس، إذن الإشارة السالبة خارج التكعيب.<br>الخطوة 1: نحسب ${M.inline("5<sup>3</sup> = 5 × 5 × 5 = 125")}.<br>الخطوة 2: نضع الإشارة السالبة أمام الناتج فيصبح <strong>${M.inline("−125")}</strong>.`
  },
  {
    id: 23,
    unit: "exponents",
    page: "IMG-2541",
    tags: ["مهم"],
    prompt: `احسب القيمة الصحيحة للأس السالب ${M.inline("2<sup>−5</sup>")}:`,
    options: [
      M.inline(M.frac(1, 32)),
      M.inline(M.frac(1, 36)),
      M.inline("−32"),
      M.inline(M.frac(1, 10))
    ],
    answer: 0,
    explanation: `بقانون ${M.inline(`x<sup>−n</sup> = ${M.frac(1, "x<sup>n</sup>")}`)}: نجد ${M.inline(`2<sup>−5</sup> = ${M.frac(1, "2<sup>5</sup>")} = ${M.frac(1, 32)}`)}. <em>(تنبيه: كُتب في الدفتر 1/36 سهواً، والصحيح 1/32)</em>.`
  },
  {
    id: 24,
    unit: "exponents",
    page: "IMG-2541",
    tags: [],
    prompt: `احسب قيمة ${M.inline("4<sup>−2</sup>")}:`,
    options: [
      M.inline("−16"),
      M.inline(M.frac(1, 8)),
      M.inline(M.frac(1, 16)),
      M.inline("16")
    ],
    answer: 2,
    explanation: `<strong>قانون الأس السالب:</strong> ${M.inline(`x<sup>−n</sup> = ${M.frac(1, "x<sup>n</sup>")}`)}.<br>الخطوة 1: نحوّل الأس السالب إلى كسر: ${M.inline(`4<sup>−2</sup> = ${M.frac(1, "4<sup>2</sup>")}`)}.<br>الخطوة 2: نحسب المقام ${M.inline("4 × 4 = 16")}، فالناتج <strong>${M.inline(M.frac(1, 16))}</strong>.`
  },
  {
    id: 25,
    unit: "exponents",
    page: "IMG-2541",
    tags: ["مهم"],
    prompt: `احسب القيمة الصحيحة لـ ${M.inline("5<sup>−3</sup>")}:`,
    options: [
      M.inline("125"),
      M.inline("−125"),
      M.inline(M.frac(1, 15)),
      M.inline(M.frac(1, 125))
    ],
    answer: 3,
    explanation: `${M.inline(`5<sup>−3</sup> = ${M.frac(1, "5<sup>3</sup>")} = ${M.frac(1, 125)}`)}. <em>(تنبيه: نُسي الكسر في السطر الأخير بالدفتر فكُتب 125، والصحيح 1/125)</em>.`
  },

  // ==================== الوحدة 4: كثيرات الحدود ====================
  {
    id: 26,
    unit: "polynomials",
    page: "IMG-2542",
    tags: ["مهم", "شهري", "نهائي"],
    prompt: `في كثيرة الحدود ${M.inline("2x<sup>5</sup> + 3x<sup>4</sup> + 20")}، ما الدرجة والمعامل الرئيسي؟`,
    options: [
      "الدرجة 5، المعامل الرئيسي 2",
      "الدرجة 4، المعامل الرئيسي 3",
      "الدرجة 5، المعامل الرئيسي 20",
      "الدرجة 9، المعامل الرئيسي 5"
    ],
    answer: 0,
    explanation: `أكبر أس للمتغير هو 5 (إذن الدرجة = 5)، ومعامل الحد ${M.inline("2x<sup>5</sup>")} هو 2 (المعامل الرئيسي).`
  },
  {
    id: 27,
    unit: "polynomials",
    page: "IMG-2542",
    tags: ["مهم", "شهري", "نهائي"],
    prompt: `في كثيرة الحدود ${M.inline("8x<sup>4</sup> − 2x<sup>6</sup> − 30")}، ما الدرجة والمعامل الرئيسي؟`,
    options: [
      "الدرجة 4، المعامل الرئيسي 8",
      "الدرجة 6، المعامل الرئيسي −2",
      "الدرجة 6، المعامل الرئيسي 2",
      "الدرجة 6، المعامل الرئيسي −30"
    ],
    answer: 1,
    explanation: `انتبه لعدم الترتيب! الحد صاحب أكبر أس هو ${M.inline("−2x<sup>6</sup>")}، لذلك الدرجة هي 6 والمعامل الرئيسي هو −2 بإشارته السالبة.`
  },
  {
    id: 28,
    unit: "polynomials",
    page: "IMG-2542",
    tags: ["مهم", "شهري", "نهائي"],
    prompt: `في كثيرة الحدود ${M.inline("11x − 70")}، ما الدرجة والمعاملات؟`,
    options: [
      `الدرجة 0، المعاملات: ${M.inline("11, 70")}`,
      `الدرجة 1، المعاملات: ${M.inline("11, −70")}`,
      `الدرجة 11، المعاملات: ${M.inline("1, −70")}`,
      `الدرجة 2، المعاملات: ${M.inline("11, −70")}`
    ],
    answer: 1,
    explanation: `أس المتغير ${M.inline("x")} هو 1، والمعاملات بإشاراتها هي 11 و −70، والمعامل الرئيسي هو 11.`
  },
  {
    id: 29,
    unit: "polynomials",
    page: "IMG-2543",
    tags: ["نهائي"],
    prompt: `أوجد ناتج الجمع: ${M.inline("(8x<sup>3</sup> − 14x<sup>2</sup> − 11) + (2x<sup>3</sup> + 6x<sup>2</sup> − 9)")}`,
    options: [
      M.inline("10x<sup>3</sup> − 8x<sup>2</sup> − 20"),
      M.inline("10x<sup>3</sup> − 20x<sup>2</sup> − 2"),
      M.inline("6x<sup>3</sup> − 8x<sup>2</sup> − 20"),
      M.inline("10x<sup>6</sup> − 8x<sup>4</sup> − 20")
    ],
    answer: 0,
    explanation: `نجمع معاملات الحدود المتشابهة: ${M.inline("(8+2)x<sup>3</sup> + (−14+6)x<sup>2</sup> + (−11−9) = 10x<sup>3</sup> − 8x<sup>2</sup> − 20")}.`
  },
  {
    id: 30,
    unit: "polynomials",
    page: "IMG-2543",
    tags: ["نهائي"],
    prompt: `أوجد ناتج الجمع: ${M.inline("(6x<sup>3</sup> − 7) + (−9x<sup>3</sup> − 13)")}`,
    options: [
      M.inline("15x<sup>3</sup> − 20"),
      M.inline("−3x<sup>3</sup> + 6"),
      M.inline("−3x<sup>3</sup> − 20"),
      M.inline("3x<sup>3</sup> − 20")
    ],
    answer: 2,
    explanation: `<strong>القاعدة:</strong> نجمع معاملات الحدود المتشابهة (نفس الأس) مع مراعاة الإشارات.<br>• معامل ${M.inline("x<sup>3</sup>")}: ${M.inline("6 + (−9) = −3")}<br>• الحد الثابت: ${M.inline("−7 + (−13) = −20")}<br>إذن الناتج: <strong>${M.inline("−3x<sup>3</sup> − 20")}</strong>.`
  },
  {
    id: 31,
    unit: "polynomials",
    page: "IMG-2544",
    tags: [],
    prompt: `اختصر ناتج الطرح: ${M.inline("(2x<sup>3</sup> − 8x + 11) − (−4x<sup>3</sup> + 2x − 9)")}`,
    options: [
      M.inline("−2x<sup>3</sup> − 6x + 2"),
      M.inline("6x<sup>3</sup> − 10x + 20"),
      M.inline("6x<sup>3</sup> − 6x + 2"),
      M.inline("6x<sup>3</sup> − 10x + 2")
    ],
    answer: 1,
    explanation: `نعكس إشارات القوس الثاني فتصبح ${M.inline("+4x<sup>3</sup> − 2x + 9")} ثم نجمع: ${M.inline("6x<sup>3</sup> − 10x + 20")}.`
  },
  {
    id: 32,
    unit: "polynomials",
    page: "IMG-2544",
    tags: [],
    prompt: `اختصر ناتج الطرح: ${M.inline("(6x<sup>4</sup> − 2x + 8) − (5x<sup>4</sup> − 7x + 2)")}`,
    options: [
      M.inline("x<sup>4</sup> − 9x + 10"),
      M.inline("11x<sup>4</sup> + 5x + 6"),
      M.inline("x<sup>4</sup> + 5x + 6"),
      M.inline("x<sup>4</sup> − 5x + 6")
    ],
    answer: 2,
    explanation: `نوزع الإشارة السالبة: ${M.inline("(6−5)x<sup>4</sup> + (−2+7)x + (8−2) = x<sup>4</sup> + 5x + 6")}.`
  },
  {
    id: 33,
    unit: "polynomials",
    page: "IMG-2545",
    tags: [],
    prompt: `اختصر ناتج الضرب: ${M.inline("(3x<sup>5</sup> + 8)(4x + 2)")}`,
    options: [
      M.inline("12x<sup>6</sup> + 6x<sup>5</sup> + 32x + 16"),
      M.inline("12x<sup>5</sup> + 6x<sup>5</sup> + 32x + 16"),
      M.inline("7x<sup>6</sup> + 5x<sup>5</sup> + 12x + 10"),
      M.inline("12x<sup>6</sup> + 38x + 16")
    ],
    answer: 0,
    explanation: `نوزع كل حد في القوس الأول على الثاني: ${M.inline("3x<sup>5</sup>(4x) + 3x<sup>5</sup>(2) + 8(4x) + 8(2) = 12x<sup>6</sup> + 6x<sup>5</sup> + 32x + 16")}.`
  },
  {
    id: 34,
    unit: "polynomials",
    page: "IMG-2545",
    tags: [],
    prompt: `أوجد ناتج الضرب في أبسط صورة: ${M.inline("(6x + 4)(3x + 1)")}`,
    options: [
      M.inline("18x<sup>2</sup> + 4"),
      M.inline("18x<sup>2</sup> + 18x + 4"),
      M.inline("18x<sup>2</sup> + 12x + 4"),
      M.inline("9x<sup>2</sup> + 18x + 5")
    ],
    answer: 1,
    explanation: `بالتوزيع: ${M.inline("18x<sup>2</sup> + 6x + 12x + 4")}، ثم نجمع الحدين المتشابهين ${M.inline("6x + 12x = 18x")} ليصبح ${M.inline("18x<sup>2</sup> + 18x + 4")}.`
  },
  {
    id: 35,
    unit: "polynomials",
    page: "IMG-2546",
    tags: [],
    prompt: `احسب قيمة كثيرة الحدود ${M.inline("2x<sup>3</sup> + 3x<sup>2</sup> − 10")} عندما ${M.inline("x = 2")}:`,
    options: [
      M.inline("18"),
      M.inline("28"),
      M.inline("14"),
      M.inline("22")
    ],
    answer: 0,
    explanation: `<strong>الخطوات (بالتعويض عن ${M.inline("x = 2")}):</strong><br>1) ${M.inline("2(2)<sup>3</sup> + 3(2)<sup>2</sup> − 10")}<br>2) نحسب الأسس أولاً: ${M.inline("2(8) + 3(4) − 10")}<br>3) نضرب ثم نجمع ونطرح: ${M.inline("16 + 12 − 10 = 18")}.`
  },
  {
    id: 36,
    unit: "polynomials",
    page: "IMG-2546",
    tags: [],
    prompt: `احسب قيمة كثيرة الحدود ${M.inline("2x<sup>3</sup> + 3x<sup>2</sup> − 10")} عندما ${M.inline("x = 3")}:`,
    options: [
      M.inline("81"),
      M.inline("61"),
      M.inline("71"),
      M.inline("54")
    ],
    answer: 2,
    explanation: `<strong>الخطوات (بالتعويض عن ${M.inline("x = 3")}):</strong><br>1) ${M.inline("2(3)<sup>3</sup> + 3(3)<sup>2</sup> − 10")}<br>2) نحسب الأسس أولاً: ${M.inline("2(27) + 3(9) − 10")}<br>3) نضرب ثم نجمع ونطرح: ${M.inline("54 + 27 − 10 = 71")}.`
  },

  // ==================== الوحدة 5: المصفوفات ====================
  {
    id: 37,
    unit: "matrices",
    page: "IMG-2547",
    tags: ["مهم"],
    prompt: `ما رتبة المصفوفة التالية؟ ${M.eq(`<span>A =</span> ${M.mat([[2, 3, 5], [0, -9, 8]])}`)}`,
    options: [
      M.inline("3 × 2"),
      M.inline("2 × 3"),
      M.inline("2 × 2"),
      M.inline("6 × 1")
    ],
    answer: 1,
    explanation: "رتبة المصفوفة = عدد الصفوف × عدد الأعمدة. لدينا صفّان و 3 أعمدة، إذن الرتبة 2 × 3."
  },
  {
    id: 38,
    unit: "matrices",
    page: "IMG-2547",
    tags: ["مهم"],
    prompt: `ما رتبة المصفوفة التالية؟ ${M.eq(`<span>B =</span> ${M.mat([[7, -5], [2, 1], [0, 4]])}`)}`,
    options: [
      M.inline("2 × 3"),
      M.inline("3 × 3"),
      M.inline("3 × 2"),
      M.inline("2 × 2")
    ],
    answer: 2,
    explanation: "تتكون المصفوفة من 3 صفوف وعمودين، إذن رتبتها 3 × 2."
  },
  {
    id: 39,
    unit: "matrices",
    page: "IMG-2548",
    tags: ["مهم"],
    prompt: `ما رتبة المصفوفة العمودية التالية؟ ${M.eq(`<span>D =</span> ${M.mat([[8], [3], [-2]])}`)}`,
    options: [
      M.inline("1 × 3"),
      M.inline("3 × 1"),
      M.inline("3 × 3"),
      M.inline("1 × 1")
    ],
    answer: 1,
    explanation: "تتكون من 3 صفوف وعمود واحد، إذن رتبتها 3 × 1."
  },
  {
    id: 40,
    unit: "matrices",
    page: "IMG-2549",
    tags: ["نهائي"],
    prompt: `إذا كان ${M.eq(`<span>A =</span> ${M.mat([[2, -8, 4], [1, 0, -5]])}`)} و ${M.eq(`<span>B =</span> ${M.mat([[3, -2, 7], [-9, -4, 5]])}`)}، فأوجد ${M.inline("A + B")}:`,
    options: [
      M.mat([[5, -10, 11], [-8, -4, 0]]),
      M.mat([[5, -6, 11], [10, -4, 0]]),
      M.mat([[-1, -6, -3], [10, 4, -10]]),
      M.mat([[5, -10, 11], [-8, 4, 10]])
    ],
    answer: 0,
    explanation: `نجمع كل عنصر مع نظيره:<br>• الصف الأول: ${M.inline("2+3 = 5")} ، ${M.inline("−8+(−2) = −10")} ، ${M.inline("4+7 = 11")}<br>• الصف الثاني: ${M.inline("1+(−9) = −8")} ، ${M.inline("0+(−4) = −4")} ، ${M.inline("−5+5 = 0")}.`
  },
  {
    id: 41,
    unit: "matrices",
    page: "IMG-2549",
    tags: ["شهري"],
    prompt: `لنفس المصفوفتين ${M.eq(`<span>A =</span> ${M.mat([[2, -8, 4], [1, 0, -5]])}`)} و ${M.eq(`<span>B =</span> ${M.mat([[3, -2, 7], [-9, -4, 5]])}`)}، أوجد ${M.inline("A − B")}:`,
    options: [
      M.mat([[5, -10, 11], [-8, -4, 0]]),
      M.mat([[-1, -6, -3], [10, 4, -10]]),
      M.mat([[-1, -10, -3], [-8, -4, 0]]),
      M.mat([[1, 6, 3], [-10, -4, 10]])
    ],
    answer: 1,
    explanation: `نعكس إشارات ${M.inline("B")} ثم نجمع مع ${M.inline("A")}:<br>• الصف الأول: ${M.inline("2−3 = −1")} ، ${M.inline("−8+2 = −6")} ، ${M.inline("4−7 = −3")}<br>• الصف الثاني: ${M.inline("1+9 = 10")} ، ${M.inline("0+4 = 4")} ، ${M.inline("−5−5 = −10")}.`
  },
  {
    id: 42,
    unit: "matrices",
    page: "IMG-2554",
    tags: [],
    prompt: `إذا كان ${M.eq(`<span>A =</span> ${M.mat([[8, -2], [-5, 4]])}`)} و ${M.eq(`<span>B =</span> ${M.mat([[2, -12], [-10, 6]])}`)}، فأوجد ${M.inline("A + B")} و ${M.inline("A − B")}:`,
    options: [
      `${M.eq(`<span>A+B =</span> ${M.mat([[10, -14], [-15, 10]])}`)} &nbsp;،&nbsp; ${M.eq(`<span>A−B =</span> ${M.mat([[6, 10], [5, -2]])}`)}`,
      `${M.eq(`<span>A+B =</span> ${M.mat([[10, 10], [-15, 10]])}`)} &nbsp;،&nbsp; ${M.eq(`<span>A−B =</span> ${M.mat([[6, -14], [5, -2]])}`)}`,
      `${M.eq(`<span>A+B =</span> ${M.mat([[6, 10], [5, -2]])}`)} &nbsp;،&nbsp; ${M.eq(`<span>A−B =</span> ${M.mat([[10, -14], [-15, 10]])}`)}`,
      `${M.eq(`<span>A+B =</span> ${M.mat([[10, -14], [5, 10]])}`)} &nbsp;،&nbsp; ${M.eq(`<span>A−B =</span> ${M.mat([[6, 10], [-15, -2]])}`)}`
    ],
    answer: 0,
    explanation: `• في الجمع: ${M.inline("8+2 = 10")} ، ${M.inline("−2+(−12) = −14")} ، ${M.inline("−5+(−10) = −15")} ، ${M.inline("4+6 = 10")}.<br>• في الطرح: ${M.inline("8−2 = 6")} ، ${M.inline("−2−(−12) = 10")} ، ${M.inline("−5−(−10) = 5")} ، ${M.inline("4−6 = −2")}.`
  },
  {
    id: 43,
    unit: "matrices",
    page: "IMG-2550",
    tags: ["مهم"],
    prompt: `احسب حاصل ضرب المصفوفتين ${M.inline("A × B")} حيث ${M.eq(`<span>A =</span> ${M.mat([[2, 8, 1], [3, 0, 4]])}`)} و ${M.eq(`<span>B =</span> ${M.mat([[5, 3], [1, 0], [2, 4]])}`)}:`,
    options: [
      M.mat([[20, 10], [23, 25]]),
      M.mat([[20, 10], [13, 25]]),
      M.mat([[10, 20], [25, 23]]),
      M.mat([[18, 10], [23, 16]])
    ],
    answer: 0,
    explanation: `• الصف 1 × العمود 1: ${M.inline("2(5) + 8(1) + 1(2) = 10 + 8 + 2 = 20")}<br>• الصف 1 × العمود 2: ${M.inline("2(3) + 8(0) + 1(4) = 6 + 0 + 4 = 10")}<br>• الصف 2 × العمود 1: ${M.inline("3(5) + 0(1) + 4(2) = 15 + 0 + 8 = 23")}<br>• الصف 2 × العمود 2: ${M.inline("3(3) + 0(0) + 4(4) = 9 + 0 + 16 = 25")}.`
  },
  {
    id: 44,
    unit: "matrices",
    page: "IMG-2555",
    tags: ["نهائي"],
    prompt: `احسب ناتج ضرب المصفوفة في عدد: ${M.eq(`<span>5 ×</span> ${M.mat([[6, 3], [4, 4]])}`)}`,
    options: [
      M.mat([[11, 8], [9, 9]]),
      M.mat([[30, 15], [20, 20]]),
      M.mat([[30, 3], [4, 20]]),
      M.mat([[30, 15], [4, 4]])
    ],
    answer: 1,
    explanation: `نضرب العدد 5 في كل عنصر داخل المصفوفة: ${M.inline("5×6 = 30")} ، ${M.inline("5×3 = 15")} ، ${M.inline("5×4 = 20")} ، ${M.inline("5×4 = 20")}.`
  },
  {
    id: 45,
    unit: "matrices",
    page: "IMG-2551",
    tags: ["شهري", "نهائي"],
    prompt: `إذا كانت ${M.eq(`<span>A =</span> ${M.mat([[2, 8], [-10, 6], [12, 20]])}`)}، فأوجد ${M.inline(M.frac("A", 2))}:`,
    options: [
      M.mat([[1, 4], [-5, 3], [6, 10]]),
      M.mat([[4, 16], [-20, 12], [24, 40]]),
      M.mat([[1, 4], [5, 3], [6, 10]]),
      M.mat([[6, 24], [-30, 18], [36, 60]])
    ],
    answer: 0,
    explanation: `نقسم جميع عناصر المصفوفة على 2: ${M.inline("2÷2 = 1")} ، ${M.inline("8÷2 = 4")} ، ${M.inline("−10÷2 = −5")} ، ${M.inline("6÷2 = 3")} ، ${M.inline("12÷2 = 6")} ، ${M.inline("20÷2 = 10")}.`
  },
  {
    id: 46,
    unit: "matrices",
    page: "IMG-2552",
    tags: ["شهري"],
    prompt: `أوجد منقول المصفوفة ${M.inline("A<sup>T</sup>")} حيث ${M.eq(`<span>A =</span> ${M.mat([[3, 5], [2, 4], [1, 6]])}`)}:`,
    options: [
      M.mat([[5, 3], [4, 2], [6, 1]]),
      M.mat([[3, 2, 1], [5, 4, 6]]),
      M.mat([[1, 2, 3], [6, 4, 5]]),
      M.mat([[3, 5, 2], [4, 1, 6]])
    ],
    answer: 1,
    explanation: "لإيجاد المنقول نجعل الصفوف أعمدة (أو الأعمدة صفوفاً)، فتتحول المصفوفة من 3×2 إلى 2×3."
  },
  {
    id: 47,
    unit: "matrices",
    page: "IMG-2552",
    tags: ["شهري"],
    prompt: `أوجد منقول المصفوفة ${M.inline("D<sup>T</sup>")} حيث ${M.eq(`<span>D =</span> ${M.mat([[8], [2], [3]])}`)}:`,
    options: [
      M.mat([[3], [2], [8]]),
      M.mat([[8, 2, 3]]),
      M.mat([[3, 2, 8]]),
      M.mat([[8, 0, 0], [0, 2, 0], [0, 0, 3]])
    ],
    answer: 1,
    explanation: `منقول المصفوفة العمودية (3×1) هو مصفوفة صف (1×3) لها نفس العناصر بالترتيب: ${M.mat([[8, 2, 3]])}.`
  },
  {
    id: 48,
    unit: "matrices",
    page: "IMG-2553",
    tags: ["شهري", "نهائي"],
    prompt: `أيٌّ من المصفوفات التالية تمثّل <strong>مصفوفة الوحدة</strong> ${M.inline("I<sub>3</sub>")}؟`,
    options: [
      M.mat([[1, 1, 1], [1, 1, 1], [1, 1, 1]]),
      M.mat([[0, 0, 1], [0, 1, 0], [1, 0, 0]]),
      M.mat([[1, 0, 0], [0, 1, 0], [0, 0, 1]]),
      M.mat([[1, 0, 0], [0, 0, 0], [0, 0, 1]])
    ],
    answer: 2,
    explanation: "مصفوفة الوحدة هي مصفوفة مربعة جميع عناصرها أصفار عدا عناصر القطر الرئيسي تساوي 1."
  },

  // ==================== الوحدة 6: المحددات ومقلوب المصفوفة ====================
  {
    id: 49,
    unit: "determinants",
    page: "IMG-2556",
    tags: ["مهم"],
    prompt: `احسب قيمة المحدد: ${M.det([[3, 2], [4, 5]])}`,
    options: [
      M.inline("7"),
      M.inline("23"),
      M.inline("−7"),
      M.inline("15")
    ],
    answer: 0,
    explanation: `<strong>قانون المحدد 2×2:</strong> حاصل ضرب القطر الرئيسي − حاصل ضرب القطر الثانوي.<br>• القطر الرئيسي: ${M.inline("3 × 5 = 15")}<br>• القطر الثانوي: ${M.inline("4 × 2 = 8")}<br>• الناتج: ${M.inline("15 − 8 = 7")}.`
  },
  {
    id: 50,
    unit: "determinants",
    page: "IMG-2556",
    tags: ["مهم"],
    prompt: `احسب قيمة المحدد: ${M.det([[8, -3], [-10, 3]])}`,
    options: [
      M.inline("54"),
      M.inline("−6"),
      M.inline("6"),
      M.inline("−54")
    ],
    answer: 1,
    explanation: `<strong>قانون المحدد 2×2:</strong> القطر الرئيسي − القطر الثانوي.<br>• القطر الرئيسي: ${M.inline("8 × 3 = 24")}<br>• القطر الثانوي: ${M.inline("(−10) × (−3) = +30")}<br>• الناتج: ${M.inline("24 − 30 = −6")}.`
  },
  {
    id: 51,
    unit: "determinants",
    page: "IMG-2556",
    tags: ["مهم"],
    prompt: `احسب القيمة الرياضية الصحيحة للمحدد: ${M.det([[-4, 5], [3, 6]])}`,
    options: [
      M.inline("−9"),
      M.inline("−39"),
      M.inline("39"),
      M.inline("9")
    ],
    answer: 1,
    explanation: `${M.inline("(−4×6) − (3×5) = −24 − 15 = −39")}. <em>(تنبيه من الدفتر: عُوّض في الدفتر عن 5 بـ −5 سهواً فكان الناتج −9، أما للمحدد المكتوب فالصحيح −39)</em>.`
  },
  {
    id: 52,
    unit: "determinants",
    page: "IMG-2557",
    tags: ["مهم"],
    prompt: `احسب قيمة المحدد ${M.inline("3 × 3")}: ${M.det([[3, 5, 4], [1, 0, 3], [2, 1, 2]])}`,
    options: [
      M.inline("53"),
      M.inline("15"),
      M.inline("−15"),
      M.inline("34")
    ],
    answer: 1,
    explanation: `مجموع الأقطار الرئيسية: ${M.inline("0 + 30 + 4 = 34")}. مجموع الأقطار الثانوية: ${M.inline("0 + 9 + 10 = 19")}. الناتج: ${M.inline("34 − 19 = 15")}.`
  },
  {
    id: 53,
    unit: "determinants",
    page: "IMG-2557",
    tags: ["مهم"],
    prompt: `احسب قيمة المحدد ${M.inline("3 × 3")}: ${M.det([[7, 1, 5], [2, 3, 0], [0, 4, 4]])}`,
    options: [
      M.inline("124"),
      M.inline("132"),
      M.inline("116"),
      M.inline("84")
    ],
    answer: 2,
    explanation: `الأقطار الرئيسية: ${M.inline("(7×3×4) + (1×0×0) + (5×2×4) = 84 + 0 + 40 = 124")}. الأقطار الثانوية: ${M.inline("0 + 0 + 8 = 8")}. الناتج: ${M.inline("124 − 8 = 116")}.`
  },
  {
    id: 54,
    unit: "determinants",
    page: "IMG-2559",
    tags: ["مهم"],
    prompt: `أوجد مقلوب المصفوفة ${M.inline("A<sup>−1</sup>")} حيث ${M.eq(`<span>A =</span> ${M.mat([[2, 1], [4, 3]])}`)}:`,
    options: [
      M.mat([[M.frac(3, 2), M.frac(-1, 2)], [-2, 1]]),
      M.mat([[3, -1], [-4, 2]]),
      M.mat([[M.frac(2, 2), M.frac(-1, 2)], [-2, M.frac(3, 2)]]),
      M.mat([[M.frac(3, 2), M.frac(1, 2)], [2, 1]])
    ],
    answer: 0,
    explanation: `المحدد = ${M.inline("(2×3)−(4×1) = 2")}. نقلب القطر الرئيسي ونعكس إشارات الثانوي ثم نقسم على 2: ${M.mat([[M.frac(3, 2), M.frac(-1, 2)], [-2, 1]])}.`
  },
  {
    id: 55,
    unit: "determinants",
    page: "IMG-2560",
    tags: [],
    prompt: `أوجد مقلوب المصفوفة ${M.inline("B<sup>−1</sup>")} حيث ${M.eq(`<span>B =</span> ${M.mat([[1, 3], [2, 5]])}`)}:`,
    options: [
      M.mat([[5, -3], [-2, 1]]),
      M.mat([[-5, 3], [2, -1]]),
      M.mat([[-1, 3], [2, -5]]),
      M.mat([[5, 3], [2, 1]])
    ],
    answer: 1,
    explanation: `المحدد = ${M.inline("(1×5)−(2×3) = −1")}. بعد قلب القطر الرئيسي وتغيير إشارات الثانوي والقسمة على −1 نحصل على ${M.mat([[-5, 3], [2, -1]])}.`
  },
  {
    id: 56,
    unit: "determinants",
    page: "IMG-2560",
    tags: [],
    prompt: `أوجد مقلوب المصفوفة ${M.inline("C<sup>−1</sup>")} حيث ${M.eq(`<span>C =</span> ${M.mat([[2, 3], [1, 2]])}`)}:`,
    options: [
      M.mat([[2, -3], [-1, 2]]),
      M.mat([[-2, 3], [1, -2]]),
      M.mat([[2, 3], [1, 2]]),
      M.mat([[1, -3], [-2, 2]])
    ],
    answer: 0,
    explanation: `المحدد = ${M.inline("(2×2)−(1×3) = 1")}. نقلب القطر الرئيسي ونعكس إشارات الثانوي ونقسم على 1 فيبقى ${M.mat([[2, -3], [-1, 2]])}.`
  },

  // ==================== الوحدة 7: المعادلات ====================
  {
    id: 57,
    unit: "equations",
    page: "IMG-2561",
    tags: [],
    prompt: `حل المعادلة من الدرجة الأولى: ${M.inline("3x + 5 = 8")}`,
    options: [
      M.inline("x = 1"),
      M.inline("x = 3"),
      M.inline("x = −1"),
      M.inline(`x = ${M.frac(13, 3)}`)
    ],
    answer: 0,
    explanation: `<strong>الخطوات:</strong><br>1) ننقل ${M.inline("+5")} للطرف الآخر بعكس الإشارة: ${M.inline("3x = 8 − 5")}<br>2) نبسط: ${M.inline("3x = 3")}<br>3) نقسم الطرفين على 3: ${M.inline(`x = ${M.frac(3, 3)} = 1`)}.`
  },
  {
    id: 58,
    unit: "equations",
    page: "IMG-2561",
    tags: [],
    prompt: `حل المعادلة من الدرجة الأولى: ${M.inline("6x − 2 = 16")}`,
    options: [
      M.inline("x = 2"),
      M.inline("x = 3"),
      M.inline("x = 18"),
      M.inline("x = −3")
    ],
    answer: 1,
    explanation: `<strong>الخطوات:</strong><br>1) ننقل ${M.inline("−2")} للطرف الآخر فتصبح موجبة: ${M.inline("6x = 16 + 2")}<br>2) نبسط: ${M.inline("6x = 18")}<br>3) نقسم الطرفين على 6: ${M.inline(`x = ${M.frac(18, 6)} = 3`)}.`
  },
  {
    id: 59,
    unit: "equations",
    page: "IMG-2561",
    tags: ["مهم"],
    prompt: `حل المعادلة: ${M.inline("4x − 3 = 2x + 21")}`,
    options: [
      M.inline("x = 9"),
      M.inline("x = 24"),
      M.inline("x = 12"),
      M.inline("x = 4")
    ],
    answer: 2,
    explanation: `نجمع حدود x في طرف والأعداد في الطرف الآخر: ${M.inline("4x − 2x = 21 + 3 ⇒ 2x = 24 ⇒ x = 12")}.`
  },
  {
    id: 60,
    unit: "equations",
    page: "IMG-2563",
    tags: [],
    prompt: `حل المعادلة: ${M.inline("2x − 4 = 16")}`,
    options: [
      M.inline("x = 6"),
      M.inline("x = 10"),
      M.inline("x = 20"),
      M.inline("x = 8")
    ],
    answer: 1,
    explanation: `<strong>الخطوات:</strong><br>1) ننقل ${M.inline("−4")} للطرف الآخر بعكس الإشارة: ${M.inline("2x = 16 + 4")}<br>2) نبسط: ${M.inline("2x = 20")}<br>3) نقسم على معامل ${M.inline("x")} (وهو 2): ${M.inline(`x = ${M.frac(20, 2)} = 10`)}.`
  },
  {
    id: 61,
    unit: "equations",
    page: "IMG-2562",
    tags: ["شهري"],
    prompt: `باستخدام المميز والقانون العام، أوجد قيمة المميز ${M.inline("Δ")} وحلول المعادلة ${M.inline("x<sup>2</sup> + 7x + 12 = 0")}:`,
    options: [
      `${M.inline("Δ = 1")} ، والحلان ${M.inline("(−3, −4)")}`,
      `${M.inline("Δ = 1")} ، والحلان ${M.inline("(3, 4)")}`,
      `${M.inline("Δ = 97")} ، والحلان ${M.inline("(−3, −4)")}`,
      `${M.inline("Δ = 4")} ، والحلان ${M.inline("(−2, −6)")}`
    ],
    answer: 0,
    explanation: `${M.inline("Δ = 7<sup>2</sup> − 4(1)(12) = 49 − 48 = 1")}. ثم ${M.inline(`x = ${M.frac("−7 ± 1", 2)}`)} فيكون ${M.inline("x₁ = −3")} و ${M.inline("x₂ = −4")}.`
  },
  {
    id: 62,
    unit: "equations",
    page: "IMG-2564",
    tags: ["شهري"],
    prompt: `حل المعادلة التربيعية ${M.inline("x<sup>2</sup> + 8x + 15 = 0")} باستخدام القانون العام:`,
    options: [
      M.inline("(3, 5)"),
      M.inline("(−3, −5)"),
      M.inline("(−2, −6)"),
      M.inline("(−3, 5)")
    ],
    answer: 1,
    explanation: `${M.inline("Δ = 8<sup>2</sup> − 4(1)(15) = 64 − 60 = 4")}. ثم ${M.inline(`x = ${M.frac("−8 ± √4", 2)} = ${M.frac("−8 ± 2", 2)}`)}، إذن ${M.inline("x₁ = −3")} و ${M.inline("x₂ = −5")}.`
  },

  // ==================== الوحدة 8: قاعدة كرامر ====================
  {
    id: 63,
    unit: "cramer",
    page: "IMG-2565",
    tags: ["نهائي", "6 درجات"],
    prompt: `عند حل النظام التالي بقاعدة كرامر:<br>${M.inline("2x + 5y = 19")}<br>${M.inline("x + 4y = 14")}<br>ما قيمة كلٍّ من ${M.inline("D")} و ${M.inline("Dₓ")} على الترتيب؟`,
    options: [
      `${M.inline("D = 3")} ، ${M.inline("Dₓ = 6")}`,
      `${M.inline("D = 13")} ، ${M.inline("Dₓ = 6")}`,
      `${M.inline("D = 3")} ، ${M.inline("Dₓ = 9")}`,
      `${M.inline("D = 6")} ، ${M.inline("Dₓ = 3")}`
    ],
    answer: 0,
    explanation: `${M.eq(`<span>D =</span> ${M.det([[2, 5], [1, 4]])} <span>= 8 − 5 = 3</span>`)}<br>${M.eq(`<span>Dₓ =</span> ${M.det([[19, 5], [14, 4]])} <span>= 76 − 70 = 6</span>`)}.`
  },
  {
    id: 64,
    unit: "cramer",
    page: "IMG-2566",
    tags: ["نهائي", "6 درجات"],
    prompt: `أوجد حل النظام الخطي التالي باستخدام قاعدة كرامر:<br>${M.inline("2x + 5y = 19")}<br>${M.inline("x + 4y = 14")}`,
    options: [
      M.inline("x = 3 , y = 2"),
      M.inline("x = 2 , y = 3"),
      M.inline("x = 4 , y = 2"),
      M.inline("x = 6 , y = 9")
    ],
    answer: 1,
    explanation: `${M.inline("D = 3")}، ${M.inline("Dₓ = 6")}، ${M.inline("Dᵧ = 28 − 19 = 9")}. إذن ${M.inline(`x = ${M.frac(6, 3)} = 2`)} و ${M.inline(`y = ${M.frac(9, 3)} = 3`)}.`
  },
  {
    id: 65,
    unit: "cramer",
    page: "IMG-2567",
    tags: ["نهائي"],
    prompt: `حل النظام التالي بقاعدة كرامر:<br>${M.inline("2x + y = 8")}<br>${M.inline("x + 3y = 9")}`,
    options: [
      M.inline("x = 2 , y = 3"),
      M.inline("x = 3 , y = 2"),
      M.inline("x = 4 , y = 0"),
      M.inline("x = 5 , y = 2")
    ],
    answer: 1,
    explanation: `${M.inline("Δ = 6 − 1 = 5")}، ${M.inline("Δₓ = 24 − 9 = 15")}، ${M.inline("Δᵧ = 18 − 8 = 10")}. إذن ${M.inline("x = 15 ÷ 5 = 3")} و ${M.inline("y = 10 ÷ 5 = 2")}.`
  },
  {
    id: 66,
    unit: "cramer",
    page: "IMG-2568",
    tags: ["نهائي"],
    prompt: `حل النظام التالي بقاعدة كرامر:<br>${M.inline("5x + y = 22")}<br>${M.inline("3x + 6y = 24")}`,
    options: [
      M.inline("x = 2 , y = 4"),
      M.inline("x = 4 , y = 2"),
      M.inline("x = 3 , y = 7"),
      M.inline("x = 4 , y = 3")
    ],
    answer: 1,
    explanation: `${M.inline("D = 30 − 3 = 27")}، ${M.inline("Dₓ = 132 − 24 = 108")}، ${M.inline("Dᵧ = 120 − 66 = 54")}. إذن ${M.inline("x = 108 ÷ 27 = 4")} و ${M.inline("y = 54 ÷ 27 = 2")}.`
  },

  // ==================== الوحدة 9: الهندسة المستوية والفراغية ====================
  {
    id: 67,
    unit: "geometry",
    page: "IMG-2569",
    tags: ["نهائي", "3 درجات"],
    prompt: "مستطيل طول ضلعه الأول <strong>2</strong> وطول ضلعه الآخر <strong>6</strong>، أوجد <strong>المساحة والمحيط</strong>:",
    options: [
      "المساحة = 12 ، المحيط = 16",
      "المساحة = 16 ، المحيط = 12",
      "المساحة = 12 ، المحيط = 8",
      "المساحة = 8 ، المحيط = 16"
    ],
    answer: 0,
    explanation: `<strong>القوانين:</strong><br>• مساحة المستطيل = الطول × العرض = ${M.inline("6 × 2 = 12")}<br>• محيط المستطيل = 2 × (الطول + العرض) = ${M.inline("2 × (6 + 2) = 2 × 8 = 16")}.`
  },
  {
    id: 68,
    unit: "geometry",
    page: "IMG-2570",
    tags: ["نهائي"],
    prompt: "احسب <strong>المساحة والمحيط</strong> لمربع طول ضلعه <strong>5</strong>:",
    options: [
      "المساحة = 20 ، المحيط = 25",
      "المساحة = 25 ، المحيط = 20",
      "المساحة = 10 ، المحيط = 20",
      "المساحة = 25 ، المحيط = 10"
    ],
    answer: 1,
    explanation: `<strong>القوانين:</strong><br>• مساحة المربع = طول الضلع × نفسه = ${M.inline("5 × 5 = 25")}<br>• محيط المربع = طول الضلع × 4 = ${M.inline("5 × 4 = 20")}.`
  },
  {
    id: 69,
    unit: "geometry",
    page: "IMG-2571",
    tags: [],
    prompt: "مثلث طول قاعدته <strong>6 سم</strong> وارتفاعه <strong>8 سم</strong>، احسب <strong>مساحته</strong>:",
    options: [
      "48 سم²",
      "14 سم²",
      "24 سم²",
      "28 سم²"
    ],
    answer: 2,
    explanation: `<strong>القانون:</strong> مساحة المثلث = ${M.inline(M.frac(1, 2))} × القاعدة × الارتفاع.<br>بالتعويض: ${M.inline(`${M.frac(1, 2)} × 6 × 8 = 3 × 8 = 24`)} سم².`
  },
  {
    id: 70,
    unit: "geometry",
    page: "IMG-2571",
    tags: [],
    prompt: "مثلث أطوال أضلاعه <strong>61</strong> و <strong>42</strong> و <strong>57</strong> سم، احسب <strong>محيطه</strong>:",
    options: [
      "150 سم",
      "160 سم",
      "170 سم",
      "158 سم"
    ],
    answer: 1,
    explanation: `<strong>القانون:</strong> محيط المثلث = مجموع أطوال أضلاعه الثلاثة.<br>بالتعويض: ${M.inline("61 + 42 + 57 = 160")} سم.`
  },
  {
    id: 71,
    unit: "geometry",
    page: "IMG-2572",
    tags: ["مهم"],
    prompt: `احسب <strong>المساحة والمحيط</strong> لدائرة نصف قطرها <strong>3</strong> (علماً بأن ${M.inline("π = 3.14")}):`,
    options: [
      "المساحة = 28.26 ، المحيط = 18.84",
      "المساحة = 18.84 ، المحيط = 28.26",
      "المساحة = 9.42 ، المحيط = 18.84",
      "المساحة = 28.26 ، المحيط = 9.42"
    ],
    answer: 0,
    explanation: `المساحة = ${M.inline("πr<sup>2</sup> = 3.14 × 3<sup>2</sup> = 3.14 × 9 = 28.26")}. والمحيط = ${M.inline("2πr = 2 × 3.14 × 3 = 18.84")}.`
  },
  {
    id: 72,
    unit: "geometry",
    page: "IMG-2574",
    tags: ["مهم"],
    prompt: "احسب <strong>المساحة الكلية والحجم</strong> لمكعب طول ضلعه <strong>3 سم</strong>:",
    options: [
      "المساحة الكلية = 27 سم² ، الحجم = 54 سم³",
      "المساحة الكلية = 54 سم² ، الحجم = 27 سم³",
      "المساحة الكلية = 18 سم² ، الحجم = 27 سم³",
      "المساحة الكلية = 36 سم² ، الحجم = 9 سم³"
    ],
    answer: 1,
    explanation: `المساحة الكلية ${M.inline("S = 6a<sup>2</sup> = 6 × 3<sup>2</sup> = 6 × 9 = 54")} سم². والحجم ${M.inline("V = a<sup>3</sup> = 3<sup>3</sup> = 27")} سم³.`
  },
  {
    id: 73,
    unit: "geometry",
    page: "IMG-2575",
    tags: ["مهم"],
    prompt: `أسطوانة نصف قطرها ${M.inline("r = 6")} وارتفاعها ${M.inline("h = 10")} (${M.inline("π = 3.14")})، احسب <strong>المساحة الكلية</strong> ${M.inline("S")}:`,
    options: [
      M.inline("602.88"),
      M.inline("376.8"),
      M.inline("226.08"),
      M.inline("1130.4")
    ],
    answer: 0,
    explanation: `${M.inline("S = 2πr<sup>2</sup> + 2πrh = 2(3.14)(36) + 2(3.14)(6)(10) = 226.08 + 376.8 = 602.88")}.`
  },
  {
    id: 74,
    unit: "geometry",
    page: "IMG-2575",
    tags: ["مهم"],
    prompt: `لنفس الأسطوانة (نصف قطرها ${M.inline("r = 6")} وارتفاعها ${M.inline("h = 10")} و ${M.inline("π = 3.14")})، احسب <strong>الحجم</strong> ${M.inline("V")}:`,
    options: [
      M.inline("602.88"),
      M.inline("188.4"),
      M.inline("1130.4"),
      M.inline("1884")
    ],
    answer: 2,
    explanation: `${M.inline("V = πr<sup>2</sup>h = 3.14 × 6<sup>2</sup> × 10 = 3.14 × 36 × 10 = 1130.4")}.`
  }
];
