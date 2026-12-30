// Auto-generated from output/data/chapters_skeleton.json & output/assets/visual_prompts.json
// Enables 100% Offline file:// execution without CORS blocks.
window.BIOCHEM_DATA = {
  "meta": {
    "course_title": "الكيمياء الحيوية الزراعية 1",
    "university": "جامعة أسوان — كلية الزراعة والموارد الطبيعية",
    "phase": "Complete — All 7 Chapters, Verified Chem Assets, 2027 Exam Radar & 21-Q Quiz",
    "sources": [
      "فاينل.txt",
      "predictions.md"
    ],
    "total_past_exams_analyzed": 7,
    "recent_updates": [
      "2024/2025 ف1",
      "2024/2025 ف3",
      "2025/2026"
    ],
    "target_print_pages": "18-22 A4",
    "narrative_status": "complete"
  },
  "dashboard": {
    "top_triangle": [
      {
        "rank": 1,
        "question_slot": "السؤال الأول (الصيغ البنائية)",
        "title": "رسم صيغة حمض السيستئين (Cysteine)",
        "frequency": "7/7",
        "percent": 100,
        "key_tip": "مجموعة الثيول (`-SH`) على CH2 أعلى كربون ألفا — واحفظ معه السيستين (`-S-S-`) لمقارنة 2025/2026.",
        "target_section": "formulas",
        "target_id": "cysteine"
      },
      {
        "rank": 2,
        "question_slot": "السؤال الثاني (رسم تخطيطي)",
        "title": "تركيب الأحماض النووية وتحلل البروتينات النووية",
        "frequency": "7/7",
        "percent": 100,
        "key_tip": "ارسم الشجرة الهرمية كاملة من البروتينات النووية حتى القواعد (A, G, C, T, U) والريبوز/ديوكسي ريبوز.",
        "target_section": "equations",
        "target_id": "nucleic-tree"
      },
      {
        "rank": 3,
        "question_slot": "السؤال الثالث (قارن في جدول)",
        "title": "الأميلوز (Amylose) vs الأميلوبكتين (Amylopectin)",
        "frequency": "7/7",
        "percent": 100,
        "key_tip": "لا تنسَ رسم الروابط `α(1→4)` و `α(1→6)` + النسبة في النشا (15-20% مقابل 80-85%) + الذوبان + اليود.",
        "target_section": "comparisons",
        "target_id": "comp_amylose_amylopectin"
      }
    ],
    "semi_certain": [
      {
        "title": "صيغة الألانين (Alanine)",
        "freq": "6/7",
        "slot": "السؤال الأول"
      },
      {
        "title": "مقارنة الليسيثين والسيفالين مع التركيب الكيميائي",
        "freq": "5/7+",
        "slot": "السؤال الثالث"
      },
      {
        "title": "صيغة المالتوز (سكر الشعير / المولت)",
        "freq": "5/7",
        "slot": "السؤال الأول"
      },
      {
        "title": "صيغة حامض الأوليك (Oleic acid — رابطة Δ9)",
        "freq": "5/7",
        "slot": "السؤال الأول"
      },
      {
        "title": "الفيتامينات (الأهمية، المصادر، الوظائف، أعراض النقص)",
        "freq": "5/7",
        "slot": "السؤال الثاني"
      }
    ],
    "high_frequency": [
      {
        "title": "حامض البالمتيك + اليوراسيل",
        "freq": "4/7",
        "slot": "السؤال الأول"
      },
      {
        "title": "النشاط الضوئي للسكريات (Optical activity) + أمثلة",
        "freq": "4/7",
        "slot": "السؤال الثاني"
      },
      {
        "title": "السكروز، ديوكسي ريبوز، الفركتوز، الريبوز، التيروسين، الأسبارتيك",
        "freq": "3/7",
        "slot": "السؤال الأول"
      },
      {
        "title": "دنترة البروتينات + التحلل المائي للجلسريدات + الهرمونات والغدد الصماء",
        "freq": "3/7",
        "slot": "السؤال الثاني"
      },
      {
        "title": "مقارنة DNA vs RNA",
        "freq": "3/7",
        "slot": "السؤال الثالث"
      },
      {
        "title": "مقارنة الهرمونات vs الإنزيمات (تكررت مرتين في آخر 3 سنوات: 2022/2023 و 2024/2025 ف1)",
        "freq": "2/3 حديثاً",
        "slot": "السؤال الثالث"
      },
      {
        "title": "أكسدة واختزال السكريات البسيطة (جلوكوز، مانوز، فركتوز)",
        "freq": "أولوية قصوى",
        "slot": "السؤال الثاني"
      }
    ]
  },
  "exam_gaps": [
    {
      "id": "gap_rna_types",
      "chapter_id": "ch5_nucleic_acids",
      "style": "gap",
      "badge": "⚠️ فجوة امتحانية هامة",
      "title": "أنواع الـ RNA الفرعية (mRNA / tRNA / rRNA)",
      "why_gap": "ورد سؤال «اذكر فقط أنواع RNA» و«وظائف وأنواع RNA» في 2024/2025 ف1 و2025/2026 رغم غياب شرحها التفصيلي في الشرائح.",
      "items": [
        {
          "code": "mRNA",
          "name": "الرسول (Messenger — Message)",
          "desc": "ينقل الشفرة الوراثية من `DNA` إلى الريبوسومات ويحمل الكودونات."
        },
        {
          "code": "tRNA",
          "name": "الناقل (Transfer — Transport)",
          "desc": "ينقل الأحماض الأمينية إلى الريبوسوم ويحمل مضاد الكودون (`Anticodon`)."
        },
        {
          "code": "rRNA",
          "name": "الريبوسومي (Ribosomal — Ribosome)",
          "desc": "يدخل في تركيب الريبوسومات ويساهم في تكوين الروابط الببتيدية."
        }
      ]
    },
    {
      "id": "gap_saponification_mw",
      "chapter_id": "ch3_lipids",
      "style": "gap",
      "badge": "⚠️ فجوة امتحانية هامة",
      "title": "رقم التصبن والعلاقة العكسية الصحيحة علمياً",
      "why_gap": "احذر العبارة المتعارضة في بعض الملخصات؛ اكتب التعريف أولاً ثم العلاقة العكسية الصحيحة علمياً.",
      "items": [
        {
          "code": "التعريف",
          "name": "رقم التصبن",
          "desc": "عدد مليجرامات `KOH` اللازمة لتصبن **1 جرام** من الدهن أو الزيت."
        },
        {
          "code": "العلاقة العكسية",
          "name": "مع متوسط الوزن الجزيئي",
          "desc": "كلما **قلّ** متوسط الوزن الجزيئي للأحماض الدهنية (سلاسل أقصر) ← زاد عدد جزيئات الجلسريد في الجرام ← **ارتفع** رقم التصبن (والعكس صحيح)."
        }
      ]
    },
    {
      "id": "gap_adrenaline_class",
      "chapter_id": "ch7_hormones_enzymes",
      "style": "gap",
      "badge": "⚠️ فجوة امتحانية هامة",
      "title": "تنبيه تصنيف الأدرينالين تحت هرمونات الغدة الكظرية حسب شرائح المنهج",
      "why_gap": "يُدرج المنهج الأدرينالين مع هرمونات الغدة الكظرية تحت «الإستيرويدية» كتصنيف مبسط حسب الغدة، رغم أنه كيميائياً مشتق من الأحماض الأمينية (كاتيكولامين).",
      "items": [
        {
          "code": "قاعدة الامتحان",
          "name": "التزم بشرائح المنهج",
          "desc": "عند سؤال تقسيم الهرمونات في المقرر، اذكر **هرمونات الغدة الكظرية** تحت الإستيرويدية مع التمييز الدقيق بين **القشرة** و**النخاع**."
        },
        {
          "code": "القشرة vs النخاع",
          "name": "التفصيل الكامل",
          "desc": "**القشرة (`Cortex`):** ألدوستيرون (الأملاح) + كورتيزول/كورتيزون (الاتزان الأيضي والروماتيزم) • **النخاع (`Medulla`):** الأدرينالين (حالة الخطر والقلب)."
        }
      ]
    },
    {
      "id": "gap_pi_charge",
      "chapter_id": "ch4_proteins",
      "style": "gap",
      "badge": "⚠️ فجوة امتحانية هامة",
      "title": "الدقة العلمية في نقطة التعادل الكهربي (PI)",
      "why_gap": "الخطأ الشائع كتابة «الجزيء خالٍ من الشحنات»، والصحيح علمياً «محصلة الشحنات = صفر».",
      "items": [
        {
          "code": "PI",
          "name": "نقطة التعادل الكهربي",
          "desc": "قيمة `pH` التي تكون عندها **محصلة الشحنات الموجبة والسالبة = صفر** (صورة `Zwitterion`)، فلا يهاجر في المجال الكهربي ويكون ذوبان البروتين أدنى ما يمكن (فصل وترسيب بالتفريد الكهربي)."
        }
      ]
    },
    {
      "id": "gap_oleic_formula",
      "chapter_id": "ch3_lipids",
      "style": "warning",
      "badge": "⚠️ تحذير خلط",
      "title": "تحذير خلط: حمض الأوليك (غير مشبع) vs حمض الستياريك (مشبع)",
      "why_gap": "صيغة حمض الأوليك في المنهج (`فاينل.txt`) صحيحة تماماً، لكن تتشابه صيغته مع الستياريك (كلاهما 18 كربون) فيكثر الخلط بينهما أثناء سرعة الحل في اللجنة.",
      "items": [
        {
          "code": "الأوليك (C18:1 Δ9)",
          "name": "غير مشبع — رابطة مزدوجة واحدة",
          "desc": "`CH3-(CH2)7-CH=CH-(CH2)7-COOH` — متماثل (7 — رابطة مزدوجة — 7)، سائل، يُهدرج ويمتص اليود."
        },
        {
          "code": "الستياريك (C18:0)",
          "name": "مشبع تماماً — بدون روابط مزدوجة",
          "desc": "`CH3-(CH2)16-COOH` — سلسلة مشبعة كاملة، صلب، لا يُهدرج ولا يمتص اليود."
        }
      ]
    }
  ],
  "chapters": [
    {
      "id": "ch1_intro",
      "number": 1,
      "title": "الباب الأول: المقدمة والتركيب الكيميائي والماء",
      "short_title": "المقدمة والماء",
      "exam_weight": "تأسيسي",
      "weight_color": "slate",
      "infographic_id": null,
      "gap_ids": [],
      "status": "complete",
      "quick_tags": [
        "أهمية الزراعة والغذاء",
        "عناصر كبرى 99%",
        "الماء 80% عضلات",
        "البناء والهدم",
        "الإنسولين والجلوكاجون"
      ],
      "sections": [
        {
          "id": "ch1_s1",
          "title": "علم الكيمياء الحيوية وأهميته في الزراعة (7 نقاط) والصناعات الغذائية (5 نقاط)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch1_s2",
          "title": "التركيب الكيميائي للكائن الحي وتقسيم العناصر (كبرى 99%، متوسطة، أثرية)",
          "summary_slot": "يُحقن جدول العناصر المعدنية (Mg, Fe, Co, Ca, Zn, Na, K, Cl) في المرحلة الثانية"
        },
        {
          "id": "ch1_s3",
          "title": "الماء (النسب في الأنسجة، مستويات الفقد 10% و20%، الخواص الحيوية)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch1_s4",
          "title": "الجزيئات الحيوية وملاحظات د. رضا (الإنسولين والجلوكاجون)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        }
      ]
    },
    {
      "id": "ch2_carbohydrates",
      "number": 2,
      "title": "الباب الثاني: الكربوهيدرات وإنزيمات تحلل النشا",
      "short_title": "الكربوهيدرات",
      "exam_weight": "أولوية قصوى (7/7)",
      "weight_color": "emerald",
      "infographic_id": "infographic_01_polarimeter",
      "secondary_infographic_id": "infographic_02_amylose_amylopectin",
      "gap_ids": [],
      "status": "complete",
      "quick_tags": [
        "ألدوز vs كيتوز",
        "النشاط الضوئي",
        "مالتوز/سيلوبيوز/سكروز",
        "أميلوز vs أميلوبكتين",
        "α/β-Amylase"
      ],
      "sections": [
        {
          "id": "ch2_s1",
          "title": "التعريف والصيغة العامة [CH2O]n ووظائف الكربوهيدرات (6 نقاط)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch2_s2",
          "title": "السكريات الأحادية، التشابه والنشاط الضوئي (Optical Activity) والموتاروتيشن",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch2_s3",
          "title": "السكريات الأوليجو الثنائية (المالتوز، اللاكتوز، السكروز، السيلوبيوز)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch2_s4",
          "title": "السكريات العديدة (النشا: أميلوز وأميلوبكتين، الجليكوجين، السليلوز، الكيتين) وإنزيمات تحلل النشا",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        }
      ]
    },
    {
      "id": "ch3_lipids",
      "number": 3,
      "title": "الباب الثالث: الليبيدات والدهون والكوليسترول",
      "short_title": "الليبيدات",
      "exam_weight": "عالي جداً (5/7+)",
      "weight_color": "amber",
      "infographic_id": "infographic_03_phospholipid_emulsification",
      "gap_ids": [
        "gap_saponification_mw",
        "gap_oleic_formula"
      ],
      "status": "complete",
      "quick_tags": [
        "الجلسريدات",
        "أحماض دهنية مشبعة/غير مشبعة",
        "التحلل والهدرجة والتزنخ",
        "الرقم اليودي والتصبن",
        "الليسيثين vs السيفالين"
      ],
      "sections": [
        {
          "id": "ch3_s1",
          "title": "التعريف والخواص الفيزيائية وأهمية الليبيدات (6 نقاط) وتصنيفها الثلاثي",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch3_s2",
          "title": "الأحماض الدهنية (مشبعة/غير مشبعة، أساسية/غير أساسية) والليبيدات البسيطة",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch3_s3",
          "title": "التفاعلات الكيميائية (التحلل المائي، التصبن، الهدرجة، التزنخ التحللي والأكسيدي) والأرقام القياسية",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch3_s4",
          "title": "الليبيدات المركبة (الليسيثين، السيفالين، الإسفينجوميلين، السيريبروسيد) والمشتقة (الكوليسترول)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        }
      ]
    },
    {
      "id": "ch4_proteins",
      "number": 4,
      "title": "الباب الرابع: الأحماض الأمينية والبروتينات والدنترة",
      "short_title": "البروتينات",
      "exam_weight": "أولوية قصوى (7/7)",
      "weight_color": "blue",
      "infographic_id": "infographic_04_protein_denaturation",
      "gap_ids": [
        "gap_pi_charge"
      ],
      "status": "complete",
      "quick_tags": [
        "السيستئين 7/7",
        "الألانين 6/7",
        "Zwitterion و PI",
        "دنترة البروتينات",
        "ليفية vs كروية"
      ],
      "sections": [
        {
          "id": "ch4_s1",
          "title": "تركيب وتقسيم الأحماض الأمينية (أليفاتية، أروماتية، كبريتية، حامضية، قاعدية)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch4_s2",
          "title": "الخاصية الأمفوتيرية، الأيون الثنائي القطب (Zwitterion)، ونقطة التعادل الكهربي (PI)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch4_s3",
          "title": "تقسيم البروتينات (بسيطة، مقترنة، مشتقة / كروية وليفية) وتخليق وتحلل الروابط الببتيدية",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch4_s4",
          "title": "دنترة البروتينات (Denaturation): الأسباب والنتائج والأهمية الحيوية للبروتينات",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        }
      ]
    },
    {
      "id": "ch5_nucleic_acids",
      "number": 5,
      "title": "الباب الخامس: الأحماض النووية والبروتينات النووية",
      "short_title": "الأحماض النووية",
      "exam_weight": "أولوية قصوى (7/7)",
      "weight_color": "violet",
      "infographic_id": null,
      "gap_ids": [
        "gap_rna_types"
      ],
      "status": "complete",
      "quick_tags": [
        "مخطط التحلل 7/7",
        "DNA vs RNA",
        "اليوراسيل 4/7",
        "mRNA/tRNA/rRNA",
        "الطفرة Mutation"
      ],
      "sections": [
        {
          "id": "ch5_s1",
          "title": "مكونات الأحماض النووية (السكر الخماسي، القواعد البيورينية والبيريميدينية، الفوسفات)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch5_s2",
          "title": "النيوكليوسيدات والنيوكليوتيدات (UMP, CMP, AMP/ATP) والرسم التخطيطي لتحلل البروتينات النووية",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch5_s3",
          "title": "المقارنة الشاملة بين DNA و RNA + الفجوة الامتحانية لأنواع RNA الفرعية",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch5_s4",
          "title": "الطفرة الوراثية (Mutation): المفهوم والصور والعوامل المسببة لها",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        }
      ]
    },
    {
      "id": "ch6_vitamins",
      "number": 6,
      "title": "الباب السادس: الفيتامينات (الذائبة في الدهون والماء)",
      "short_title": "الفيتامينات",
      "exam_weight": "عالي جداً (5/7)",
      "weight_color": "rose",
      "infographic_id": "infographic_05_vitamin_deficiency_map",
      "gap_ids": [],
      "status": "complete",
      "quick_tags": [
        "ADEK الكبد",
        "مجموعة B + C",
        "D2 و D3 بالـ UV",
        "B12 والكوبلت",
        "أعراض النقص"
      ],
      "sections": [
        {
          "id": "ch6_s1",
          "title": "تعريف الفيتامينات وأهميتها ومقارنة الذائبة في الدهون مقابل الذائبة في الماء",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch6_s2",
          "title": "الفيتامينات الذائبة في الدهون (A, D, E, K): المصادر، الوظائف، أعراض النقص، وتحول D2/D3",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch6_s3",
          "title": "الفيتامينات الذائبة في الماء (فيتامين C ومجموعة B المركبة B1..B12 والبانتوثينيك)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        }
      ]
    },
    {
      "id": "ch7_hormones_enzymes",
      "number": 7,
      "title": "الباب السابع: الهرمونات والإنزيمات والغدد الصماء",
      "short_title": "الهرمونات والإنزيمات",
      "exam_weight": "مهم (3/7)",
      "weight_color": "teal",
      "infographic_id": "infographic_06_enzyme_lock_key_insulin",
      "gap_ids": [
        "gap_adrenaline_class"
      ],
      "status": "complete",
      "quick_tags": [
        "7 غدد صماء",
        "بروتينية vs إستيرويدية",
        "تخصص الإنزيمات",
        "الإنسولين والجلوكوكينيز",
        "الهرمونات vs الإنزيمات"
      ],
      "sections": [
        {
          "id": "ch7_s1",
          "title": "الغدد الصماء السبعة وتقسيم الهرمونات (بروتينية/عديدة الببتيد مقابل إستيرويدية)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch7_s2",
          "title": "جدول أمثلة الهرمونات والغدد المفرزة ووظائفها (الإنسولين، الثيروكسين، ACTH، الكورتيزول...)",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        },
        {
          "id": "ch7_s3",
          "title": "الإنزيمات وتخصصها (القفل والمفتاح) وميكانيكية عمل الإنسولين وهرمون النمو مع الجلوكوكينيز",
          "summary_slot": "يُحقن الشرح المختصر المنهجي في المرحلة الثانية"
        }
      ]
    }
  ],
  "formulas": [
    {
      "id": "cysteine",
      "name_ar": "السيستئين",
      "name_en": "Cysteine (Cys)",
      "aliases": "حمض أميني كبريتي",
      "category": "amino_acids",
      "formula_text": "H2N—CH(CH2—SH)—COOH",
      "svg": "assets/chem/cysteine.svg",
      "freq": 7,
      "freq_label": "7/7 (ملك الامتحان)",
      "tag": "كبريتي متعادل (-SH)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم الهيكل الثابت للحمض الأميني: ذرة C مركزية، يسارها H2N، يمينها COOH، وأسفلها H.",
        "فوق ذرة الكربون المركزية ارسم CH2 ثم اربط بها مجموعة الثيول SH (تذكر: زي السيرين بس بدّل O بـ S)."
      ],
      "trap": "لا تخلط بين السيستئين (مفرد به -SH) والسيستين (مزدوج به -S-S-)."
    },
    {
      "id": "alanine",
      "name_ar": "الألانين",
      "name_en": "Alanine (Ala)",
      "aliases": "أليفاتي متعادل",
      "category": "amino_acids",
      "formula_text": "H2N—CH(CH3)—COOH",
      "svg": "assets/chem/alanine.svg",
      "freq": 6,
      "freq_label": "6/7 (شبه مؤكد)",
      "tag": "أليفاتي متعادل (نشط ضوئياً)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم الهيكل الثابت: `H2N-CH-COOH`.",
        "ضع مجموعة ميثيل CH3 واحدة فقط أعلى ذرة الكربون ألفا (أبسط حمض نشط ضوئياً)."
      ],
      "trap": "الألانين نشط ضوئياً بعكس الجلايسين (R = H) غير النشط ضوئياً."
    },
    {
      "id": "maltose",
      "name_ar": "المالتوز",
      "name_en": "Maltose",
      "aliases": "سكر الشعير / سكر المولت",
      "category": "carbohydrates",
      "formula_text": "C12H22O11 — α(1→4)",
      "svg": "assets/chem/maltose.svg",
      "freq": 5,
      "freq_label": "5/7 (شبه مؤكد)",
      "tag": "سكر ثنائي مختزل α(1→4)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم حلقتي α-D-جلوكوز سداسيتين متجاورتين (O في الركن العلوي الأيمن).",
        "اربط C1 من الحلقة اليسرى (لأسفل) مع C4 من الحلقة اليمنى (لأسفل) عبر جسر —O— على شكل حرف U.",
        "اترك OH حراً عند C1 للحلقة اليمنى (لذا فهو سكر مختزل)."
      ],
      "trap": "الفرق بين المالتوز والسيلوبيوز هو الرابطة فقط: المالتوز `α(1→4)` لأسفل، والسيلوبيوز `β(1→4)` مائلة."
    },
    {
      "id": "oleic",
      "name_ar": "حامض الأوليك",
      "name_en": "Oleic Acid",
      "aliases": "C18:1 Δ9",
      "category": "lipids",
      "formula_text": "CH3—(CH2)7—CH=CH—(CH2)7—COOH",
      "svg": "assets/chem/oleic.svg",
      "freq": 5,
      "freq_label": "5/7 (شبه مؤكد)",
      "tag": "غير مشبع (رابطة مزدوجة واحدة)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "احفظ القاعدة المتماثلة (7 — رابطة مزدوجة — 7): اكتب CH3 ثم (CH2)7.",
        "ضع الرابطة المزدوجة CH=CH في المنتصف (عند C9=C10).",
        "أكمل بـ (CH2)7 ثم COOH (المجموع 18 كربون)."
      ],
      "trap": "⚠️ تحذير خلط: صيغة الأوليك (C18:1) بها رابطة مزدوجة واحدة عند Δ9 — لا تخلط بينها وبين الستياريك المشبع `CH3-(CH2)16-COOH`!"
    },
    {
      "id": "palmitic",
      "name_ar": "حامض البالمتيك",
      "name_en": "Palmitic Acid",
      "aliases": "C16:0",
      "category": "lipids",
      "formula_text": "CH3—(CH2)14—COOH",
      "svg": "assets/chem/palmitic.svg",
      "freq": 4,
      "freq_label": "4/7+ (عالي التكرار)",
      "tag": "مشبع غير طيار (16 كربون)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "اكتب CH3 يساراً و COOH يميناً (هاتان ذرتا كربون).",
        "املأ المنتصف بـ (CH2)14 ليكون المجموع 1 + 14 + 1 = 16 ذرة كربون بدون أي رابطة مزدوجة."
      ],
      "trap": "القاعدة السريعة للمشبع: عدد مجموعات CH2 = (عدد الكربون − 2)."
    },
    {
      "id": "uracil",
      "name_ar": "اليوراسيل",
      "name_en": "Uracil (U)",
      "aliases": "قاعدة الـ RNA",
      "category": "nucleic_acids",
      "formula_text": "C4H4N2O2",
      "svg": "assets/chem/uracil.svg",
      "freq": 4,
      "freq_label": "4/7 (عالي التكرار)",
      "tag": "بيريميدين (RNA فقط)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم حلقة سداسية رأسها لأعلى، ضع NH في الأسفل (موقع 1) و HN في اليسار العلوي (موقع 3).",
        "أخرج رابطتين مزدوجتين =O عند القمة (موقع 4) وعند اليسار السفلي (موقع 2).",
        "ضع رابطة مزدوجة واحدة داخل الحلقة على الضلع الأيمن (C5=C6)."
      ],
      "trap": "إذا أضفت CH3 عند C5 (يمين علوي) يتحول اليوراسيل فوراً إلى ثايمين (DNA)!"
    },
    {
      "id": "sucrose",
      "name_ar": "السكروز",
      "name_en": "Sucrose",
      "aliases": "سكر القصب / البنجر / المائدة",
      "category": "carbohydrates",
      "formula_text": "C12H22O11 — α(1→2)β",
      "svg": "assets/chem/sucrose.svg",
      "freq": 3,
      "freq_label": "3/7 (عالي التكرار)",
      "tag": "سكر ثنائي غير مختزل!",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم حلقة α-D-جلوكوز سداسية يساراً، وبجانبها حلقة β-D-فركتوز خماسية مقلوبة بحيث تواجه C2 فيها ذرة C1 للجلوكوز.",
        "اربط C1 للجلوكوز لأسفل عبر —O— مع C2 للفركتوز لأسفل (رابطة `α(1→2)β`).",
        "لاحظ انشغال المجموعتين الفعالتين معاً لذا السكروز غير مختزل."
      ],
      "trap": "السكروز هو السكر الثنائي الوحيد غير المختزل في المنهج لأن الرابطة أغلقت C1 و C2 معاً."
    },
    {
      "id": "deoxyribose",
      "name_ar": "ديوكسي ريبوز",
      "name_en": "2-Deoxy-D-ribose",
      "aliases": "سكر الـ DNA",
      "category": "carbohydrates",
      "formula_text": "C5H10O4",
      "svg": "assets/chem/deoxyribose.svg",
      "freq": 3,
      "freq_label": "3/7 (عالي التكرار)",
      "tag": "خماسي منزوع الأكسجين عند C2",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم حلقة خماسية رأسها ذرة O، ضع CH2OH لأعلى عند C4، و OH لأعلى عند C1 (β)، و OH لأسفل عند C3.",
        "عند ذرة الكربون C2 (الركن السفلي الأيمن) ضع H فقط لأسفل (وليس OH!) — هذا هو سر الاسم Deoxy."
      ],
      "trap": "الفرق الوحيد بينه وبين الريبوز هو فقدان ذرة O عند C2 (`C5H10O4` مقابل `C5H10O5`)."
    },
    {
      "id": "fructose",
      "name_ar": "الفركتوز",
      "name_en": "D-Fructose",
      "aliases": "سكر الفواكه / ليفيولوز (Levulose)",
      "category": "carbohydrates",
      "formula_text": "C6H12O6 (Ketohexose)",
      "svg": "assets/chem/fructose.svg",
      "freq": 3,
      "freq_label": "3/7 (عالي التكرار)",
      "tag": "كيتوهكسوز / حلقة Furanose",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "مفتوح: 6 كربونات؛ C1 و C6 هما CH2OH، و C2 هي مجموعة كيتون C=O، ثم C3 شمال، C4 و C5 يمين.",
        "حلقي (Furanose): حلقة خماسية رأسها O؛ عند C2 (يمين) ضع OH لأعلى و CH2OH لأسفل، وعند C3 لأعلى، C4 لأسفل، C5 بها CH2OH لأعلى."
      ],
      "trap": "الفركتوز يساري الاستقطاب (-92.3°) وحلقته خماسية، بعكس الجلوكوز (+52.5°) وحلقته سداسية."
    },
    {
      "id": "ribose",
      "name_ar": "الريبوز",
      "name_en": "β-D-Ribose",
      "aliases": "سكر الـ RNA",
      "category": "carbohydrates",
      "formula_text": "C5H10O5",
      "svg": "assets/chem/ribose.svg",
      "freq": 3,
      "freq_label": "3/7 (عالي التكرار)",
      "tag": "ألدوبنتوز / حلقة Furanose",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم حلقة خماسية رأسها ذرة O.",
        "ضع OH لأسفل عند كل من C2 و C3 (احفظها: اثنان تحت!)، و OH لأعلى عند C1 (β)، و CH2OH لأعلى عند C4."
      ],
      "trap": "تأكد من وجود OH عند C2 للتمييز عن الديوكسي ريبوز."
    },
    {
      "id": "tyrosine",
      "name_ar": "التيروسين",
      "name_en": "Tyrosine (Tyr)",
      "aliases": "هيدروكسي فينيل ألانين",
      "category": "amino_acids",
      "formula_text": "H2N—CH(CH2—C6H4—OH)—COOH",
      "svg": "assets/chem/tyrosine.svg",
      "freq": 3,
      "freq_label": "3/7 (عالي التكرار)",
      "tag": "أروماتي متعادل (أساسي)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم فينيل ألانين بالكامل: الهيكل الأميني + CH2 + حلقة بنزين سداسية.",
        "أضف مجموعة —OH في قمة حلقة البنزين (الوضع بارا المقابل لـ CH2)."
      ],
      "trap": "التيروسين = فينيل ألانين + OH في القمة (لا تنسَ مجموعة CH2 الفاصلة عن الحلقة)."
    },
    {
      "id": "aspartic",
      "name_ar": "حامض الأسبارتيك",
      "name_en": "Aspartic Acid (Asp)",
      "aliases": "أسبارتك",
      "category": "amino_acids",
      "formula_text": "H2N—CH(CH2—COOH)—COOH",
      "svg": "assets/chem/aspartic.svg",
      "freq": 3,
      "freq_label": "3/7 (عالي التكرار)",
      "tag": "حمض أميني حامضي (2 COOH)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم الهيكل الأميني الثابت `H2N-CH-COOH`.",
        "فوق كربون ألفا ضع CH2 واحدة فقط ثم مجموعة COOH ثانية."
      ],
      "trap": "الأسبارتيك به CH2 واحدة، أما الجلوتاميك فبه اثنتان (`CH2-CH2-COOH`)."
    },
    {
      "id": "glucose_open",
      "name_ar": "الجلوكوز (مفتوح)",
      "name_en": "D-Glucose (Fischer)",
      "aliases": "سكر العنب / دكستروز (Dextrose)",
      "category": "carbohydrates",
      "formula_text": "C6H12O6 (Aldohexose)",
      "svg": "assets/chem/glucose_open.svg",
      "freq": 2,
      "freq_label": "2/7 + 2025/2026",
      "tag": "ألدوهكسوز (مفتوح)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم عموداً من 6 كربونات: أعلى CHO (C1)، أسفل CH2OH (C6).",
        "قاعدة الأصابع للـ OH على C2 إلى C5: يمين — شمال (C3 فقط!) — يمين — يمين."
      ],
      "trap": "تذكّر أن C3 وحدها شمال! وإذا أصبحت C4 شمالاً أيضاً يتحول إلى جالاكتوز."
    },
    {
      "id": "glucose_cyclic",
      "name_ar": "الجلوكوز (حلقي)",
      "name_en": "α-D-Glucopyranose",
      "aliases": "حلقة بيرانوز (Pyranose)",
      "category": "carbohydrates",
      "formula_text": "C6H12O6 (Pyranose)",
      "svg": "assets/chem/glucose_cyclic.svg",
      "freq": 2,
      "freq_label": "أساس كل السكريات الثنائية",
      "tag": "حلقة سداسية (Pyranose)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم سداسياً أفقياً مع O في الركن العلوي الأيمن.",
        "اليمين في فيشر ينزل لأسفل، والشمال يطلع لأعلى: C1 لأسفل (α)، C2 لأسفل، C3 لأعلى، C4 لأسفل، C5 بها CH2OH لأعلى."
      ],
      "trap": "في β-جلوكوز تكون OH عند C1 لأعلى، وفي α-جلوكوز لأسفل."
    },
    {
      "id": "stearic",
      "name_ar": "حامض الستياريك",
      "name_en": "Stearic Acid",
      "aliases": "C18:0",
      "category": "lipids",
      "formula_text": "CH3—(CH2)16—COOH",
      "svg": "assets/chem/stearic.svg",
      "freq": 2,
      "freq_label": "2/7 + 2025/2026",
      "tag": "مشبع (18 كربون)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "اكتب CH3 يساراً و COOH يميناً.",
        "ضع بينهما (CH2)16 ليصبح المجموع 18 ذرة كربون مشبعة تماماً."
      ],
      "trap": "ينتج من هدرجة حامض الأوليك (`C18:1 + H2 → C18:0` عند Ni و 160–200°C)."
    },
    {
      "id": "linoleic",
      "name_ar": "حامض اللينوليك",
      "name_en": "Linoleic Acid",
      "aliases": "C18:2 Δ9,12",
      "category": "lipids",
      "formula_text": "CH3—(CH2)4—CH=CH—CH2—CH=CH—(CH2)7—COOH",
      "svg": "assets/chem/linoleic.svg",
      "freq": 2,
      "freq_label": "2/7 + ف1 2024/2025",
      "tag": "غير مشبع أساسي (رابطتان)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "احفظ الشفرة (4 — زوجي — CH2 — زوجي — 7): ابدأ بـ `CH3-(CH2)4`.",
        "ارسم `CH=CH-CH2-CH=CH` ثم اختم بـ `(CH2)7-COOH` (المجموع 18 كربون)."
      ],
      "trap": "حمض دهني أساسي (لا يُصنّع بالجسم) وبه رابطتان مزدوجتان بينهما CH2 واحدة."
    },
    {
      "id": "phenylalanine",
      "name_ar": "فينيل ألانين",
      "name_en": "Phenylalanine (Phe)",
      "aliases": "أروماتي أساسي",
      "category": "amino_acids",
      "formula_text": "H2N—CH(CH2—C6H5)—COOH",
      "svg": "assets/chem/phenylalanine.svg",
      "freq": 2,
      "freq_label": "2/7",
      "tag": "أروماتي متعادل (أساسي)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم الألانين ولكن حوّل CH3 إلى CH2.",
        "اربط حلقة بنزين سداسية مباشرة بـ CH2 أعلى كربون ألفا."
      ],
      "trap": "إضافة OH لقمة حلقة البنزين تحوله إلى تيروسين."
    },
    {
      "id": "cellobiose",
      "name_ar": "السيلوبيوز",
      "name_en": "Cellobiose",
      "aliases": "وحدة السليلوز الثنائية",
      "category": "carbohydrates",
      "formula_text": "C12H22O11 — β(1→4)",
      "svg": "assets/chem/cellobiose.svg",
      "freq": 2,
      "freq_label": "2/7 + 2025/2026",
      "tag": "سكر ثنائي مختزل β(1→4)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم حلقتي β-D-جلوكوز (لاحظ: C4 في الحلقة اليسرى OH لأسفل مثل الجلوكوز).",
        "اربط C1 من الحلقة اليسرى (لأعلى) برابطة مائلة عبر —O— إلى C4 للحلقة اليمنى (لأسفل)."
      ],
      "trap": "قارن مع اللاكتوز: كلاهما رابطة `β(1→4)` مائلة، لكن اللاكتوز حلقته اليسرى جالاكتوز (C4 لأعلى)!"
    },
    {
      "id": "lactose",
      "name_ar": "اللاكتوز",
      "name_en": "Lactose",
      "aliases": "سكر اللبن",
      "category": "carbohydrates",
      "formula_text": "C12H22O11 — β(1→4)",
      "svg": "assets/chem/lactose.svg",
      "freq": 1,
      "freq_label": "1/7 + تنبؤات 2027",
      "tag": "جالاكتوز + جلوكوز β(1→4)",
      "is_top": false,
      "is_ibn_khaldun": true,
      "draw_steps": [
        "ارسم حلقة β-جالاكتوز يساراً (تنبيه: OH عند C4 لأعلى!) وحلقة جلوكوز يميناً.",
        "اربط C1 اليسرى (لأعلى) بـ C4 اليمنى (لأسفل) عبر رابطة مائلة `β(1→4)`."
      ],
      "trap": "المرشح القوي في قائمة تنبؤات 2027 بعد مجيء المالتوز والسيلوبيوز."
    },
    {
      "id": "amylose",
      "name_ar": "الأميلوز",
      "name_en": "Amylose",
      "aliases": "الجزء الخطي للنشا (15–20%)",
      "category": "carbohydrates",
      "formula_text": "(C6H10O5)n — α(1→4)",
      "svg": "assets/chem/amylose.svg",
      "freq": 7,
      "freq_label": "7/7 (مع السؤال الثالث)",
      "tag": "بوليمر خطي غير متفرع",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم 3 حلقات α-جلوكوز متتالية بنفس خط المالتوز.",
        "اربطها جميعاً بروابط `α(1→4)` لأسفل، وضع قوسين كبيرين [ ... ]n مع شرط ممتدة من الطرفين."
      ],
      "trap": "يذوب في الماء ويعطي اللون الأزرق مع اليود."
    },
    {
      "id": "amylopectin",
      "name_ar": "الأميلوبكتين",
      "name_en": "Amylopectin",
      "aliases": "الجزء المتفرع للنشا (80–85%)",
      "category": "carbohydrates",
      "formula_text": "(C6H10O5)n — α(1→4) + α(1→6)",
      "svg": "assets/chem/amylopectin.svg",
      "freq": 7,
      "freq_label": "7/7 (مع السؤال الثالث)",
      "tag": "بوليمر متفرع كل 25 وحدة",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم سلسلة رئيسية من 3 حلقات α-جلوكوز بروابط `α(1→4)` تماماً مثل الأميلوز.",
        "من C5 للحلقة الوسطى اصعد بـ —CH2—O— واربطها بـ C1 لحلقة جلوكوز علوية لتشكيل تفرع `α(1→6)`."
      ],
      "trap": "يتفرع كل 25 وحدة (مقابل الجليكوجين الحيواني الأكثر تفرعاً كل 12–18 وحدة)."
    },
    {
      "id": "lecithin",
      "name_ar": "الليسيثين",
      "name_en": "Lecithin (Phosphatidylcholine)",
      "aliases": "فوسفاتيديل كولين",
      "category": "lipids",
      "formula_text": "Glycerol + R1 + R2 + P + Choline",
      "svg": "assets/chem/lecithin.svg",
      "freq": 5,
      "freq_label": "5/7+ (مع السؤال الثالث)",
      "tag": "فوسفوليبيد (يذوب بالكحول والإيثر)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم عمود الجلسرول (CH2 — CH — CH2) رأسياً يساراً.",
        "أخرج من C1 و C2 رابطتي إستر —O—CO—R1 (مشبع) و —O—CO—R2 (غير مشبع).",
        "أخرج من C3 مجموعة فوسفات —O—P(=O)(O⁻)—O— ثم قاعدة الكولين `-CH2-CH2-N+(CH3)3`."
      ],
      "trap": "يذوب في الكحول والإيثر معاً، ونسبة N:P = 1:1."
    },
    {
      "id": "cephalin",
      "name_ar": "السيفالين",
      "name_en": "Cephalin (Phosphatidylethanolamine)",
      "aliases": "فوسفاتيديل إيثانول أمين",
      "category": "lipids",
      "formula_text": "Glycerol + R1 + R2 + P + Ethanolamine",
      "svg": "assets/chem/cephalin.svg",
      "freq": 5,
      "freq_label": "5/7+ (مع السؤال الثالث)",
      "tag": "فوسفوليبيد (لا يذوب بالكحول)",
      "is_top": true,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "انسخ رسم الليسيثين بالكامل (جلسرول + حمضين دهنيين + فوسفات).",
        "استبدل الكولين في النهاية بقاعدة الإيثانول أمين (الكولامين): —CH2—CH2—NH3⁺ (أو NH2)."
      ],
      "trap": "يذوب في الإيثر ولا يذوب في الكحول (هذا أشهر فرق في المقارنة مع الليسيثين!)."
    },
    {
      "id": "cystine",
      "name_ar": "السيستين",
      "name_en": "Cystine",
      "aliases": "ثنائي السيستئين (-S-S-)",
      "category": "amino_acids",
      "formula_text": "Cys—CH2—S—S—CH2—Cys",
      "svg": "assets/chem/cystine.svg",
      "freq": 2,
      "freq_label": "ورد في 2025/2026",
      "tag": "رابطة ثنائية الكبريتيد (-S-S-)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم جزيئي سيستئين متقابلين (أحدهما يساراً والآخر يميناً).",
        "انزع ذرتي H من مجموعتي —SH واربط الكبريتين معاً برابطة —S—S—."
      ],
      "trap": "يحتوي على مجموعتي NH2 ومجموعتي COOH ويثبّت التركيب الثلاثي للبروتين كالإنسولين."
    },
    {
      "id": "lysine",
      "name_ar": "الليسين",
      "name_en": "Lysine (Lys)",
      "aliases": "قاعدي أساسي",
      "category": "amino_acids",
      "formula_text": "H2N—(CH2)4—CH(NH2)—COOH",
      "svg": "assets/chem/lysine.svg",
      "freq": 1,
      "freq_label": "ورد في ف1 2024/2025",
      "tag": "حمض أميني قاعدي (2 NH2)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم سلسلة أفقية من 4 مجموعات CH2 تبدأ يساراً بـ H2N.",
        "صلها يميناً بذرة CH تحمل NH2 أسفلها و COOH يمينها."
      ],
      "trap": "احفظ الرقم 4 (أربع مجموعات CH2 بين مجموعتي الأمين)."
    },
    {
      "id": "ump",
      "name_ar": "UMP (يوريدين أحادي الفوسفات)",
      "name_en": "Uridine 5'-monophosphate",
      "aliases": "نيوكليوتيد RNA",
      "category": "nucleic_acids",
      "formula_text": "Uracil + Ribose + Phosphate",
      "svg": "assets/chem/ump.svg",
      "freq": 1,
      "freq_label": "ورد سابقاً",
      "tag": "نيوكليوتيد (يوراسيل + ريبوز + P)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "ارسم حلقة الريبوز الخماسية (لا تنسَ OH عند C2!).",
        "اربط اليوراسيل بـ C1' لأعلى عبر N1، واربط مجموعة فوسفات واحدة بـ CH2 عند C5'."
      ],
      "trap": "بدون مجموعة الفوسفات يسمى نيوكليوسيد (يوريدين)، وبإضافتها يصبح نيوكليوتيد (UMP)."
    },
    {
      "id": "cmp",
      "name_ar": "CMP (سيتيدين أحادي الفوسفات)",
      "name_en": "Cytidine 5'-monophosphate",
      "aliases": "نيوكليوتيد RNA",
      "category": "nucleic_acids",
      "formula_text": "Cytosine + Ribose + Phosphate",
      "svg": "assets/chem/cmp.svg",
      "freq": 1,
      "freq_label": "ورد في ف1 2024/2025",
      "tag": "نيوكليوتيد (سيتوزين + ريبوز + P)",
      "is_top": false,
      "is_ibn_khaldun": false,
      "draw_steps": [
        "نفس خطوات UMP تماماً: حلقة ريبوز + فوسفات على C5'.",
        "عند C1' ارسم قاعدة السيتوزين (نفس اليوراسيل لكن ضع NH2 في القمة بدلاً من =O، ورابطة مزدوجة N3=C4)."
      ],
      "trap": "تأكد أن السكر ريبوز (به OH عند C2) وليس ديوكسي ريبوز لأن الرمز CMP وليس dCMP."
    },
    {
      "id": "glycerol",
      "name_ar": "الجلسرول",
      "name_en": "Glycerol",
      "aliases": "الجليسرين (مرشح تنبؤات 2027)",
      "category": "lipids",
      "formula_text": "CH2OH—CHOH—CH2OH",
      "svg": "assets/chem/glycerol.svg",
      "freq": 0,
      "freq_label": "🎯 تنبؤات 2027",
      "tag": "كحول ثلاثي الهيدروكسيل",
      "is_top": false,
      "is_ibn_khaldun": true,
      "draw_steps": [
        "ارسم عموداً من 3 ذرات كربون (CH2 — CH — CH2).",
        "اربط كل ذرة كربون بمجموعة —OH يميناً."
      ],
      "trap": "أساس تركيب الجلسريدات والفوسفوليبيدات ولم يُسأل مفرداً بعد."
    },
    {
      "id": "galactose",
      "name_ar": "الجالاكتوز",
      "name_en": "D-Galactose",
      "aliases": "إبيمر الجلوكوز عند C4",
      "category": "carbohydrates",
      "formula_text": "C6H12O6",
      "svg": "assets/chem/galactose.svg",
      "freq": 0,
      "freq_label": "🎯 تنبؤات 2027",
      "tag": "ألدوهكسوز (C4 لأعلى)",
      "is_top": false,
      "is_ibn_khaldun": true,
      "draw_steps": [
        "ارسم الجلوكوز الحلقي بالكامل.",
        "اعكس اتجاه OH عند C4 فقط لتصبح لأعلى (أو يساراً في الشكل المفتوح)."
      ],
      "trap": "يدخل في تركيب اللاكتوز (سكر اللبن) والسيريبروسيد."
    },
    {
      "id": "glutamic",
      "name_ar": "حامض الجلوتاميك",
      "name_en": "Glutamic Acid (Glu)",
      "aliases": "مرشح تنبؤات 2027",
      "category": "amino_acids",
      "formula_text": "H2N—CH(CH2—CH2—COOH)—COOH",
      "svg": "assets/chem/glutamic.svg",
      "freq": 0,
      "freq_label": "🎯 تنبؤات 2027",
      "tag": "حمض أميني حامضي (2 CH2)",
      "is_top": false,
      "is_ibn_khaldun": true,
      "draw_steps": [
        "ارسم حامض الأسبارتيك ثم زد مجموعة CH2 واحدة إضافية في السلسلة الجانبية."
      ],
      "trap": "أسبارتيك = CH2 واحدة، جلوتاميك = CH2—CH2."
    },
    {
      "id": "thymine",
      "name_ar": "الثايمين",
      "name_en": "Thymine (T)",
      "aliases": "5-ميثيل يوراسيل (احتياط تنبؤات 2027)",
      "category": "nucleic_acids",
      "formula_text": "C5H6N2O2",
      "svg": "assets/chem/thymine.svg",
      "freq": 0,
      "freq_label": "🎯 احتياط 2027",
      "tag": "بيريميدين (DNA فقط)",
      "is_top": false,
      "is_ibn_khaldun": true,
      "draw_steps": [
        "ارسم اليوراسيل بالكامل، ثم أضف مجموعة —CH3 عند الكربون رقم 5 (اليمين العلوي)."
      ],
      "trap": "يمكن أن يحل محل اليوراسيل في سؤال الرسم كقاعدة مميزة للـ DNA."
    }
  ],
  "nucleic_tree_nodes": [
    {
      "id": "np",
      "level": 0,
      "title": "البروتينات النووية (Nucleoproteins)",
      "sub": "بروتينات مقترنة",
      "detail": "تتحلل مائياً إلى شقين رئيسيين: البروتين (هيستون/بروتامين) + الأحماض النووية (DNA أو RNA)."
    },
    {
      "id": "prot",
      "level": 1,
      "title": "البروتين (Protein)",
      "sub": "الشق البروتيني",
      "detail": "يتحلل في النهاية إلى أحماض أمينية حرة."
    },
    {
      "id": "na",
      "level": 1,
      "title": "الأحماض النووية (Nucleic Acids)",
      "sub": "DNA & RNA",
      "detail": "تتحلل بإنزيمات DNase (للـ DNA) و RNase (للـ RNA) إلى وحداتها البنائية: النيوكليوتيدات."
    },
    {
      "id": "nuc",
      "level": 2,
      "title": "النيوكليوتيدات (Nucleotides)",
      "sub": "الوحدة التركيبية",
      "detail": "تُسمى نيوكليوسيدات أحادية الفوسفات (مثل UMP, CMP, AMP) وتتحلل بإنزيم Nucleotidase / Phosphatase إلى فوسفات + نيوكليوسيد."
    },
    {
      "id": "phos",
      "level": 3,
      "title": "حمض الفوسفوريك (H3PO4)",
      "sub": "مجموعة الفوسفات",
      "detail": "يرتبط برابطة فوسفوإسترية عند ذرة الكربون 5' و 3' لربط النيوكليوتيدات وتكوين هيكل الحمض النووي."
    },
    {
      "id": "nsid",
      "level": 3,
      "title": "النيوكليوسيد (Nucleoside)",
      "sub": "سكر + قاعدة فقط",
      "detail": "يتكون من سكر خماسي مرتبط بقاعدة نيتروجينية عبر رابطة جليكوسيدية عند C1' (بدون فوسفات)."
    },
    {
      "id": "pent",
      "level": 4,
      "title": "سكر خماسي (Pentose)",
      "sub": "ريبوز (RNA) | ديوكسي ريبوز (DNA)",
      "detail": "الريبوز (C5H10O5) يحتوي على OH عند C2؛ بينما ديوكسي ريبوز (C5H10O4) منزوع الأكسجين عند C2."
    },
    {
      "id": "base",
      "level": 4,
      "title": "قاعدة نيتروجينية (Nitrogenous Base)",
      "sub": "بيورين (A, G) | بيريميدين (C, T, U)",
      "detail": "البيورينات (حلقتان): الأدينين A والجوانين G في كليهما. البيريميدينات (حلقة سداسية): السيتوزين C (كليهما)، الثايمين T (DNA فقط)، اليوراسيل U (RNA فقط)."
    }
  ],
  "equations": [
    {
      "chapter": "الكربوهيدرات",
      "title": "تحلل السكروز (السكر المحول — Invert Sugar)",
      "formula": "Sucrose (+66.5°) + H2O —[Invertase]→ D-Glucose (+52.5°) + D-Fructose (−92.3°)",
      "note": "محصلة الخليط يسارية (≈ −20°) لذا يُسمى السكر المحول."
    },
    {
      "chapter": "الكربوهيدرات",
      "title": "اختزال وأكسدة السكريات الأحادية",
      "formula": "Glucose + H2 —[Reductase]→ Sorbitol  |  Glucose —[Oxidase]→ Gluconic acid  |  Fructose + H2 → Sorbitol + Mannitol",
      "note": "السوربيتول يُستخدم لتحضير فيتامين C؛ والمانيتول مكسب للطعم."
    },
    {
      "chapter": "الكربوهيدرات",
      "title": "تحلل النشا بالإنزيمات (تكرر مرتين)",
      "formula": "Starch —[α-Amylase Endo]→ Dextrins (6–9) + Maltose  |  Starch —[β-Amylase Exo]→ Maltose  |  Starch + PO4³⁻ —[Phosphorylase]→ Glucose-1-P + Dextrin",
      "note": "ثم يتحلل المالتوز بإنزيم Maltase إلى جزيئي D-Glucose."
    },
    {
      "chapter": "الليبيدات",
      "title": "الأسترة والتحلل المائي للجلسريدات (تكرر 3 مرات)",
      "formula": "Glycerol (CH2OH-CHOH-CH2OH) + 3 R-COOH ⇌ Triglyceride + 3 H2O",
      "note": "التحلل المائي يتم بالماء/البخار أو حمض/قلوي أو إنزيم Lipase."
    },
    {
      "chapter": "الليبيدات",
      "title": "التصبن (Saponification)",
      "formula": "Triglyceride + 3 KOH → Glycerol + 3 R-COOK (صابون ذائب)",
      "note": "رقم التصبن: ملجم KOH اللازمة لتصبن 1 جم دهن (يتناسب عكسياً مع الوزن الجزيئي للأحماض الدهنية)."
    },
    {
      "chapter": "الليبيدات",
      "title": "هدرجة الزيوت (Hydrogenation — تكرر مرتين)",
      "formula": "Oleic (C18:1) + H2 —[Ni, 160–200°C]→ Stearic (C18:0)  |  Linoleic (C18:2) + H2 → Oleic (C18:1)",
      "note": "تحول الزيوت السائلة إلى مسلى صناعي صلب وتقلل التزنخ الأكسيدي."
    },
    {
      "chapter": "الليبيدات",
      "title": "الأكسدة (التزنخ الأكسيدي) وتحول الكوليسترول لفيتامين D3",
      "formula": "Unsat. FA + O2 → Peroxides / Epoxides → Hydroperoxides (ROOH) → Aldehydes + Ketones  ||  Cholesterol → 7-Dehydrocholesterol —[UV]→ Vitamin D3",
      "note": "يُقاس التزنخ الأكسيدي برقم البيروكسيد، والتحللي بالرقم الحمضي."
    },
    {
      "chapter": "الأحماض الأمينية",
      "title": "الخاصية الأمفوتيرية والأيون الثنائي القطب (Zwitterion)",
      "formula": "H2N-CH2-COOH ⇌ ⁺H3N-CH2-COO⁻  |  + NaOH → H2N-CH2-COONa + H2O  |  + HCl → ⁺H3N-CH2-COOH Cl⁻",
      "note": "عند نقطة التعادل الكهربي PI تكون محصلة الشحنة = صفر ولا يتحرك في المجال الكهربي."
    },
    {
      "chapter": "الأحماض الأمينية",
      "title": "تكوين الرابطة الببتيدية ونزع الكربوكسيل والتخليق المعملي",
      "formula": "AA1 + AA2 —[-H2O]→ Dipeptide (—CO—NH—)  |  R-CH(NH2)-COOH —[-CO2]→ R-CH2-NH2  |  Cl-CH2-COOH + NH3 → Glycine + HCl",
      "note": "تخليص السموم: Benzoic acid + Glycine —[-H2O]→ Hippuric acid."
    },
    {
      "chapter": "الأحماض النووية",
      "title": "إنزيمات تحلل الأحماض النووية والطفرة (Mutation)",
      "formula": "DNA —[DNase]→ Deoxyribonucleotides  |  RNA —[RNase]→ Ribonucleotides  |  Nucleotide + H2O —[Nucleotidase]→ Nucleoside + H3PO4",
      "note": "الطفرة: تغير بالزيادة أو الحذف في تسلسل قواعد DNA بسبب الإشعاع أو الكيماويات المركزة."
    },
    {
      "chapter": "الفيتامينات والهرمونات",
      "title": "تحول فيتامين D وتنظيم الجلوكوز بالهرمونات والإنزيمات",
      "formula": "Ergosterol —[UV]→ Vitamin D2  |  الإنسولين —[ينشّط]→ Glucokinase (دخول الجلوكوز)  |  هرمون النمو —[يثبّط]→ Glucokinase  |  E + S → ES → E + P",
      "note": "الببسينوجين —[HCl, pH 2–5]→ الببسين النشط؛ وكازين اللبن —[الرنين]→ باراكازين."
    }
  ],
  "comparisons": [
    {
      "id": "comp_amylose_amylopectin",
      "title": "الأميلوز (Amylose) vs الأميلوبكتين (Amylopectin)",
      "badge": "7/7 (مثلث القمة)",
      "category": "carbohydrates",
      "is_top": true,
      "headers": [
        "وجه المقارنة",
        "الأميلوز (Amylose)",
        "الأميلوبكتين (Amylopectin)"
      ],
      "rows": [
        [
          "التركيب والروابط",
          "سلسلة لولبية غير متفرعة (200–1000 وحدة α-جلوكوز) بروابط `α(1→4)` فقط",
          "سلاسل متفرعة: الرئيسية `α(1→4)` وتتفرع كل 25 وحدة بروابط `α(1→6)`"
        ],
        [
          "النسبة في النشا",
          "15 – 20%",
          "80 – 85%"
        ],
        [
          "الذوبان في الماء",
          "قابل للذوبان في الماء",
          "غير قابل للذوبان في الماء"
        ],
        [
          "التفاعل مع اليود",
          "يعطي اللون الأزرق الصريح",
          "لا يعطي أزرق صريحاً (بنفسجي محمر)"
        ]
      ]
    },
    {
      "id": "comp_lecithin_cephalin",
      "title": "الليسيثين (Lecithin) vs السيفالين (Cephalin)",
      "badge": "5/7+ (شبه مؤكد)",
      "category": "lipids",
      "is_top": true,
      "headers": [
        "وجه المقارنة",
        "الليسيثين (فوسفاتيديل كولين)",
        "السيفالين (فوسفاتيديل إيثانول أمين)"
      ],
      "rows": [
        [
          "التركيب الكيميائي",
          "جلسرول + حمضين دهنيين + فوسفات + قاعدة الكولين",
          "جلسرول + حمضين دهنيين + فوسفات + إيثانول أمين (كولامين)"
        ],
        [
          "صيغة القاعدة",
          "`-CH2-CH2-N+(CH3)3`",
          "`-CH2-CH2-NH2` (أو NH3⁺)"
        ],
        [
          "الذوبان في الكحول والإيثر",
          "يذوب في الإيثر والكحول معاً",
          "يذوب في الإيثر ولا يذوب في الكحول"
        ],
        [
          "نسبة N : P",
          "1 : 1",
          "1 : 1"
        ]
      ]
    },
    {
      "id": "comp_dna_rna",
      "title": "الحمض النووي DNA vs الحمض النووي RNA",
      "badge": "3/7 (عالي التكرار)",
      "category": "nucleic_acids",
      "is_top": true,
      "headers": [
        "وجه المقارنة",
        "DNA",
        "RNA"
      ],
      "rows": [
        [
          "السكر الخماسي",
          "ديوكسي ريبوز (`C5H10O4`)",
          "ريبوز (`C5H10O5`)"
        ],
        [
          "قواعد البيريميدين",
          "سيتوزين (C) وثايمين (T)",
          "سيتوزين (C) ويوراسيل (U)"
        ],
        [
          "الشكل والوزن الجزيئي",
          "شريط مزدوج / وزن جزيئي مرتفع جداً",
          "شريط مفرد / وزن جزيئي منخفض نسبياً"
        ],
        [
          "الموقع والإنزيم المحلل",
          "النواة أساساً / DNase",
          "السيتوبلازم أساساً / RNase"
        ],
        [
          "الوظيفة الأساسية",
          "حفظ ونقل المادة الوراثية",
          "بناء البروتين (mRNA, tRNA, rRNA)"
        ]
      ]
    },
    {
      "id": "comp_cysteine_cystine",
      "title": "السيستئين (Cysteine) vs السيستين (Cystine)",
      "badge": "ورد في 2025/2026",
      "category": "proteins",
      "is_top": true,
      "headers": [
        "وجه المقارنة",
        "السيستئين (Cysteine)",
        "السيستين (Cystine)"
      ],
      "rows": [
        [
          "الصيغة والرابطة",
          "حمض مفرد به مجموعة ثيول حرة (`-SH`): `H2N-CH(CH2-SH)-COOH`",
          "اتحاد جزيئي سيستئين (-H2) برابطة ثنائية الكبريتيد (`-S-S-`)"
        ],
        [
          "مجموعات NH2 و COOH",
          "واحدة أمين + واحدة كربوكسيل",
          "مجموعتا أمين + مجموعتا كربوكسيل"
        ],
        [
          "الدور الحيوي",
          "يكوّن روابط تساهمية عند الأكسدة",
          "يثبّت التركيب الثلاثي للبروتينات (الإنسولين والكيراتين)"
        ]
      ]
    },
    {
      "id": "comp_stearic_oleic",
      "title": "حامض الستياريك (Stearic) vs حامض الأوليك (Oleic)",
      "badge": "ورد في 2025/2026",
      "category": "lipids",
      "is_top": true,
      "headers": [
        "وجه المقارنة",
        "حامض الستياريك (C18:0)",
        "حامض الأوليك (C18:1 Δ9)"
      ],
      "rows": [
        [
          "الصيغة البنائية",
          "`CH3-(CH2)16-COOH`",
          "`CH3-(CH2)7-CH=CH-(CH2)7-COOH`"
        ],
        [
          "درجة التشبع",
          "مشبع تماماً (لا توجد روابط مزدوجة)",
          "غير مشبع (رابطة مزدوجة Cis عند C9)"
        ],
        [
          "الهدرجة واليود",
          "لا يُهدرج ولا يمتص اليود",
          "يُهدرج (يتحول لستياريك) ويمتص اليود"
        ],
        [
          "حالة الجلسريد",
          "صلبة في حرارة الغرفة (دهن)",
          "سائلة في حرارة الغرفة (زيت)"
        ]
      ]
    },
    {
      "id": "comp_disaccharides",
      "title": "السكريات الثنائية: المالتوز vs السيلوبيوز vs اللاكتوز vs السكروز",
      "badge": "شامل 2025/2026",
      "category": "carbohydrates",
      "is_top": true,
      "headers": [
        "السكر",
        "الوحدات",
        "الرابطة",
        "الاختزال",
        "الإنزيم / المصدر"
      ],
      "rows": [
        [
          "المالتوز",
          "α-جلوكوز + جلوكوز",
          "`α(1→4)`",
          "مختزل",
          "Maltase / الشعير"
        ],
        [
          "السيلوبيوز",
          "β-جلوكوز + جلوكوز",
          "`β(1→4)`",
          "مختزل",
          "تحلل السليلوز"
        ],
        [
          "اللاكتوز",
          "β-جالاكتوز + جلوكوز",
          "`β(1→4)`",
          "مختزل",
          "Lactase / اللبن"
        ],
        [
          "السكروز",
          "α-جلوكوز + β-فركتوز",
          "`α(1→2)β`",
          "غير مختزل!",
          "Invertase / القصب"
        ]
      ]
    },
    {
      "id": "comp_glucose_fructose",
      "title": "الجلوكوز (Dextrose) vs الفركتوز (Levulose)",
      "badge": "ورد في 2025/2026",
      "category": "carbohydrates",
      "is_top": false,
      "headers": [
        "وجه المقارنة",
        "الجلوكوز (سكر العنب)",
        "الفركتوز (سكر الفواكه)"
      ],
      "rows": [
        [
          "المجموعة والحلقة",
          "ألدوهكسوز (CHO على C1) / سداسية Pyranose",
          "كيتوهكسوز (C=O على C2) / خماسية Furanose"
        ],
        [
          "النشاط الضوئي والحلاوة",
          "يميني (+52.5°) / حلاوة 50–60%",
          "يساري (−92.3°) / حلاوة 160% (الأحلى)"
        ],
        [
          "ناتج الاختزال والأكسدة",
          "اختزال: سوربيتول | أكسدة: جلوكونيك",
          "اختزال: سوربيتول + مانيتول | أكسدة: جليكوليك + ثلاثي هيدروكسي بيوتيريك"
        ]
      ]
    },
    {
      "id": "comp_glycogen_amylopectin",
      "title": "الجليكوجين (Glycogen) vs الأميلوبكتين (Amylopectin)",
      "badge": "🎯 تنبؤات 2027",
      "category": "carbohydrates",
      "is_top": false,
      "headers": [
        "وجه المقارنة",
        "الجليكوجين",
        "الأميلوبكتين"
      ],
      "rows": [
        [
          "التفرع والروابط",
          "`α(1→4)` + تفرع `α(1→6)` شديد كل 12–18 وحدة (سلاسل أقصر)",
          "`α(1→4)` + تفرع `α(1→6)` كل 25 وحدة"
        ],
        [
          "المصدر والإنزيم",
          "الحيوان (الكبد والعضلات) / Phosphorylase",
          "النبات (80–85% من النشا) / أميليز وفوسفوريلاز"
        ]
      ]
    },
    {
      "id": "comp_cerebroside_sphingomyelin",
      "title": "السيريبروسيد (Cerebroside) vs الإسفينجوميلين (Sphingomyelin)",
      "badge": "🎯 تنبؤات 2027",
      "category": "lipids",
      "is_top": false,
      "headers": [
        "وجه المقارنة",
        "السيريبروسيد (جليكوليبيد)",
        "الإسفينجوميلين (فوسفوليبيد)"
      ],
      "rows": [
        [
          "التركيب الكيميائي",
          "إسفينجوسين + حمض دهني + سكر جالاكتوز (بدون فوسفور!)",
          "إسفينجوسين + حمض دهني + حمض فوسفوريك + قاعدة كولين"
        ],
        [
          "التواجد",
          "أنسجة المخ والأنسجة العصبية",
          "الأنسجة العصبية والأغشية الخلوية"
        ]
      ]
    },
    {
      "id": "comp_fibrous_globular",
      "title": "البروتينات الكروية (Globular) vs الليفية (Fibrous)",
      "badge": "🎯 تنبؤات 2027",
      "category": "proteins",
      "is_top": false,
      "headers": [
        "وجه المقارنة",
        "الكروية (Globular)",
        "الليفية (Fibrous)"
      ],
      "rows": [
        [
          "الشكل والنسبة المحورية",
          "متكدسة كروياً / نسبة طول:عرض أقل من 10 (عادة 2–4)",
          "ممتدة ليفية حلزونية / نسبة طول:عرض أكثر من 10"
        ],
        [
          "الذوبان والوزن الجزيئي",
          "وزن صغير نسبياً، تذوب بالماء والأملاح وتُبلور",
          "وزن مرتفع، لا تذوب بالماء، قوام كثيف"
        ],
        [
          "الأمثلة والوظيفة",
          "الإنزيمات، الإنسولين، الهيموجلوبين",
          "الكيراتين، الكولاجين، الحرير، الميوسين والفيبرينوجين"
        ]
      ]
    },
    {
      "id": "comp_rancidity",
      "title": "التزنخ التحللي (Hydrolytic) vs التزنخ الأكسيدي (Oxidative)",
      "badge": "🎯 تنبؤات 2027",
      "category": "lipids",
      "is_top": false,
      "headers": [
        "وجه المقارنة",
        "التزنخ التحللي",
        "التزنخ الأكسيدي"
      ],
      "rows": [
        [
          "الآلية والنواتج",
          "تحلل مائي بإنزيم Lipase → أحماض دهنية حرة قصيرة + جلسرول",
          "أكسدة الروابط المزدوجة بـ O2 → بيروكسيدات → ألدهيدات وكيتونات"
        ],
        [
          "مؤشر القياس والوقاية",
          "الرقم الحمضي (Acid Value) / التبريد ومنع الرطوبة",
          "رقم البيروكسيد (Peroxide Value) / منع O2 ومضادات الأكسدة والهدرجة"
        ]
      ]
    },
    {
      "id": "comp_vitamins_fat_water",
      "title": "الفيتامينات الذائبة في الدهون vs الذائبة في الماء",
      "badge": "مهم (5/7)",
      "category": "vitamins",
      "is_top": false,
      "headers": [
        "وجه المقارنة",
        "الذائبة في الدهون (A, D, E, K)",
        "الذائبة في الماء (B المركبة + C)"
      ],
      "rows": [
        [
          "التخزين والإخراج",
          "تُخزن بالكبد لشهور ولا تُطرح في البول",
          "لا تُخزن بكميات كبيرة ويُطرح الزائد في البول"
        ],
        [
          "التسمم والطبخ",
          "الإفراط قد يصل لحد التسمم",
          "لا تتراكم للتسمم؛ تُفقد في ماء السلق والنقع الطويل"
        ]
      ]
    },
    {
      "id": "comp_hormones_enzymes",
      "title": "الهرمونات (Hormones) vs الإنزيمات (Enzymes)",
      "badge": "محورية (2022/2023)",
      "category": "hormones_enzymes",
      "is_top": false,
      "headers": [
        "وجه المقارنة",
        "الهرمونات",
        "الإنزيمات"
      ],
      "rows": [
        [
          "التركيب الكيميائي",
          "بروتينية (إنسولين/ثيروكسين) أو إستيرويدية دهنية (كوليسترول)",
          "دائماً بروتينات (كلياً أو جزئياً)"
        ],
        [
          "مكان الفعل والدم",
          "تُفرز من غدة صماء إلى الدم وتعمل على عضو مستهدف بعيد",
          "تعمل غالباً في موقع إفرازها وتُقاس بمعدل التفاعل"
        ],
        [
          "الوظيفة",
          "منظمات حيوية (قد تنشط أو تثبط الإنزيمات)",
          "عوامل مساعدة حيوية تسرّع التفاعلات مليون مرة فأكثر"
        ]
      ]
    }
  ],
  "ibn_khaldun": {
    "intro": "تحليل تحول عقلية واضعي امتحان الكيمياء الحيوية الزراعية 1 (جامعة أسوان) من 2016 حتى 2025/2026، مع قائمة الأولوية القصوى وأسئلة الغدر والثغرات الامتحانية ومحاكاة ورقة 60 درجة بضغط الوقت الحقيقي.",
    "exam_shift": [
      {
        "era": "2016 – 2022",
        "pattern": "أسئلة مباشرة محفوظة: ارسم السيستئين، اشرح الفيتامينات، قارن الأميلوز والأميلوبكتين."
      },
      {
        "era": "2024 / 2025",
        "pattern": "توسيع الدائرة: السليلوز والكيتين، ديوكسي ريبوز، دكستروز، هدرجة الزيوت، CMP، والهرمونات vs الإنزيمات (ف1)."
      },
      {
        "era": "2025 / 2026",
        "pattern": "مقارنات مركبة **مع كتابة التركيب البنائي** (الجلوكوز والفركتوز، المالتوز والسيلوبيوز، الريبوز وديوكسي ريبوز، السيستئين والسيستين) وأسئلة مباشرة مثل «اذكر فقط أنواع RNA» و«أسباب الدنترة»."
      }
    ],
    "priority_highlights": [
      {
        "title": "🔥 أهم 10 صيغ (السؤال الأول)",
        "text": "السيستئين (7/7 + السيستين)، الألانين (6/7)، المالتوز (5/7 + السيلوبيوز)، الأوليك (5/7 + الستياريك)، البالمتيك (4/7)، اليوراسيل (4/7)، السكروز، ديوكسي ريبوز، الفركتوز، الريبوز (3/7 + الجلوكوز)."
      },
      {
        "title": "🔥 أهم أسئلة الشرح والمعادلات (السؤال الثاني)",
        "text": "مخطط تحلل الأحماض النووية (7/7)، الفيتامينات (5/7)، النشاط الضوئي (4/7)، دنترة البروتينات (3/7)، التحلل المائي للجلسريدات (3/7)، و**أكسدة واختزال السكريات البسيطة**."
      },
      {
        "title": "🔥 أهم المقارنات (السؤال الثالث)",
        "text": "الأميلوز vs الأميلوبكتين (7/7)، الليسيثين vs السيفالين (5/7+)، `DNA` vs `RNA` (3/7)، و**الهرمونات vs الإنزيمات** (تكررت مرتين في آخر 3 سنوات: `2022/2023` و `2024/2025 ف1`)."
      }
    ],
    "candidate_compounds": [
      {
        "name": "الجلسرول (Glycerol)",
        "formula": "`CH2OH-CHOH-CH2OH`",
        "reason": "أساس تركيب الجلسريدات والفوسفوليبيدات ولم يُطلب مفرداً."
      },
      {
        "name": "اللاكتوز (Lactose)",
        "formula": "β-جالاكتوز + جلوكوز `β(1→4)`",
        "reason": "بديل طبيعي بعد المالتوز والسيلوبيوز (ظهر مرة واحدة فقط)."
      },
      {
        "name": "الجالاكتوز (Galactose)",
        "formula": "`C6H12O6` (`OH` عند `C4` لأعلى)",
        "reason": "مرتبط باللاكتوز ومقارنات السكريات الأحادية."
      },
      {
        "name": "حمض الجلوتاميك (Glutamic)",
        "formula": "`H2N-CH(CH2-CH2-COOH)-COOH`",
        "reason": "شقيق الأسبارتيك الحامضي بزيادة مجموعة `CH2`."
      },
      {
        "name": "الأرجينين (Arginine)",
        "formula": "`H2N-C(=NH)-NH-(CH2)3-CH(NH2)-COOH`",
        "reason": "حمض قاعدي شبه أساسي بتركيب جوانيديني مميز."
      },
      {
        "name": "`ATP` (أدينوسين ثلاثي الفوسفات)",
        "formula": "أدينين + ريبوز + `3 P`",
        "reason": "ينقل السؤال من القواعد المفردة إلى مركبات الطاقة."
      },
      {
        "name": "**`AMP`** (أدينوسين أحادي الفوسفات) ⭐",
        "formula": "أدينين + ريبوز + `1 P` (عند `C5'`)",
        "reason": "مكمل لسلسلة نيوكليوتيدات `UMP` و `CMP` التي وردت في `2024/2025`."
      },
      {
        "name": "**حمض اللينولينيك** (`Linolenic C18:3`) ⭐",
        "formula": "`CH3-CH2-CH=CH-CH2-CH=CH-CH2-CH=CH-(CH2)7-COOH`",
        "reason": "حمض دهني أساسي بـ 3 روابط مزدوجة (`Δ9,12,15`)؛ مرشح طبيعي بعد الأوليك واللينوليك."
      },
      {
        "name": "**ثلاثي الجلسريد** (`Triglyceride`) ⭐",
        "formula": "`CH2(OCOR1)-CH(OCOR2)-CH2(OCOR3)`",
        "reason": "ورد سابقاً (`2019/2020`) وعماد معادلات الأسترة والتحلل والتصبن."
      }
    ],
    "reserve_note": "احتياط إضافي: السيرين (`H2N-CH(CH2OH)-COOH`)، الجوانين (`G`)، والثايمين (`T` = يوراسيل + `CH3` عند `C5`).",
    "short_explain_traps": [
      {
        "title": "🔥 أكسدة واختزال السكريات البسيطة (أولوية قصوى / غدر)",
        "key": "**الجلوكوز:** اختزال (`+H2`) ← **سوربيتول** | أكسدة (`+O2`) ← **حمض الجلوكونيك** • **المانوز:** اختزال ← **مانيتول** • **الفركتوز:** اختزال ← **سوربيتول + مانيتول** | أكسدة ← **حمض الجليكوليك + حمض بيوتيريك ثلاثي الهيدروكسيل**."
      },
      {
        "title": "الرقم اليودي وتقسيم الزيوت",
        "key": "جافة `> 130` (بذرة الكتان) | نصف جافة `90–130` (القطن والصويا) | غير جافة `< 90` (الزيتون) — يقيس درجة عدم التشبع (الروابط المزدوجة)."
      },
      {
        "title": "نقطة التعادل الكهربي (`PI`)",
        "key": "قيمة `pH` التي تكون عندها **محصلة الشحنات = صفر** (`Zwitterion`)، لا يهاجر بالمجال الكهربي، وأدنى ذوبان (ترسيب وفصل البروتينات بالتفريد الكهربي)."
      },
      {
        "title": "الطفرة الوراثية (`Mutation`)",
        "key": "تغير بالزيادة أو الحذف في تسلسل قواعد `DNA` نتيجة التعرض للإشعاع أو المواد الكيميائية المركزة."
      },
      {
        "title": "الفيتامينات الذائبة في الماء (`B` المركبة + `C`)",
        "key": "المصادر، الوظائف، أعراض النقص (الامتحان السابق ركّز على `ADEK` ومن المحتمل التبادل بين المجموعتين)."
      }
    ],
    "priority_comparisons": [
      {
        "title": "🔥 الهرمونات vs الإنزيمات",
        "key": "تكررت مرتين في آخر 3 سنوات (`2022/2023` و `2024/2025 ف1`): التركيب (بروتينية/إستيرويدية vs دائماً بروتينات)، الغدة الصماء والدم، المنظمات vs المحفزات (مليون مرة).",
        "target": "comp_hormones_enzymes"
      },
      {
        "title": "⭐ الجليكوجين vs الأميلوبكتين",
        "key": "حيوان (كبد وعضلات، تفرع كل 12–18 وحدة) vs نبات (80–85% من النشا، تفرع كل 25 وحدة).",
        "target": "comp_glycogen_amylopectin"
      },
      {
        "title": "⭐ السيريبروسيد vs الإسفينجوميلين",
        "key": "جليكوليبيد (إسفينجوسين + حمض دهني + جالاكتوز بلا فوسفور) vs فوسفوليبيد (+ فوسفات وكولين).",
        "target": "comp_cerebroside_sphingomyelin"
      },
      {
        "title": "⭐ البروتينات الليفية vs الكروية",
        "key": "نسبة محورية `> 10` ولا تذوب (كيراتين، كولاجين) vs `< 10` (`2–4`) وتذوب (إنزيمات، إنسولين، هيموجلوبين).",
        "target": "comp_fibrous_globular"
      },
      {
        "title": "⭐ التزنخ التحللي vs الأكسيدي",
        "key": "إنزيم `Lipase` وأحماض حرة قصيرة (الرقم الحمضي) vs أكسجين `O2` وبيروكسيدات وألدهيدات (رقم البيروكسيد).",
        "target": "comp_rancidity"
      }
    ],
    "three_traps": [
      "**المالتوز vs السيلوبيوز:** كلاهما جلوكوز×2 ومختزل؛ الفرق الوحيد الرابطة `α(1→4)` مقابل `β(1→4)`.",
      "**الجلوكوز vs الفركتوز:** ألدوهكسوز (حلقة سداسية `Pyranose`، يميني `+52.5°`) مقابل كيتوهكسوز (حلقة خماسية `Furanose`، يساري `−92.3°`).",
      "**الريبوز vs الديوكسي ريبوز:** الفرق عند الكربون `C2` فقط — وجود `OH` (`C5H10O5`) مقابل `H` فقط (`C5H10O4`)."
    ],
    "gap_ids": [
      "gap_oleic_formula",
      "gap_rna_types",
      "gap_saponification_mw",
      "gap_adrenaline_class",
      "gap_pi_charge"
    ],
    "mock_exam_60": [
      {
        "q": "السؤال الأول (20 درجة — 10 مركبات × درجتين): اكتب الصيغ البنائية والرموز الكيميائية",
        "items": [
          "السيستئين (`Cysteine`) — كبريتي `-SH`",
          "الجلسرول (`Glycerol`) — كحول ثلاثي الهيدروكسيل",
          "اللاكتوز (`Lactose`) — سكر اللبن `β(1→4)`",
          "حمض الأوليك (`Oleic acid — C18:1 Δ9`)",
          "حمض اللينولينيك (`Linolenic acid — C18:3 Δ9,12,15`)",
          "ثلاثي الجلسريد (`Triglyceride`)",
          "حمض الجلوتاميك (`Glutamic acid`)",
          "الجالاكتوز (`D-Galactose`)",
          "اليوراسيل (`Uracil`) أو الثايمين (`Thymine`)",
          "`AMP` (أدينوسين أحادي الفوسفات) أو `ATP`"
        ]
      },
      {
        "q": "السؤال الثاني (20 درجة — أجب عن 4 فقط × 5 درجات)",
        "items": [
          "اذكر أنواع `RNA` الفرعية الثلاثة (`mRNA, tRNA, rRNA`) موضحاً وظيفة كل نوع باختصار.",
          "وضح بالمعادلات **أكسدة واختزال السكريات البسيطة** (الجلوكوز، المانوز، الفركتوز).",
          "عرّف **الرقم اليودي** واشرح تقسيم الزيوت الثلاثي، ثم اذكر تعريف **رقم التصبن** وعلاقته بالوزن الجزيئي.",
          "ما المقصود بنقطة التعادل الكهربي (`PI`) وأهميتها في فصل البروتينات؟ (أو عرّف الطفرة `Mutation` وعواملها).",
          "اشرح **الفيتامينات الذائبة في الماء** من حيث المصادر والوظائف وأعراض النقص."
        ]
      },
      {
        "q": "السؤال الثالث (20 درجة — قارن في جدول × 5 درجات، مع التركيب الكيميائي)",
        "items": [
          "**الهرمونات (`Hormones`)** vs **الإنزيمات (`Enzymes`)**.",
          "**الجليكوجين (`Glycogen`)** vs **الأميلوبكتين (`Amylopectin`)**.",
          "**السيريبروسيد (`Cerebroside`)** vs **الإسفينجوميلين (`Sphingomyelin`)**.",
          "**التزنخ التحللي** vs **التزنخ الأكسيدي** (أو **البروتينات الليفية** vs **الكروية**)."
        ]
      }
    ]
  },
  "quiz": [
    {
      "id": "q1_ch1_water",
      "tag": "الباب 1 — المقدمة والماء",
      "question": "ما النسبة الصحيحة للماء في النسيج العضلي مقابل النسيج الدهني، ومتى يصبح فقد الماء من الجسم مميتاً؟",
      "options": [
        "العضلي 25% والدهني 80% — وفقد 10% مميت",
        "العضلي 80% والدهني 25% — وفقد 10% خطر بينما فقد 20% مميت",
        "كلاهما 61% — وفقد 5% مميت",
        "العضلي 99% والدهني 50% — وفقد 30% مميت"
      ],
      "correct": 1,
      "explanation": "النسيج العضلي يحتوي على 80% ماء مقابل 25% فقط في الدهني (متوسط جسم الإنسان 61%)؛ وفقد 10% يهدد الحياة بالخطر، أما فقد 20% فمميت."
    },
    {
      "id": "q2_ch1_ions",
      "tag": "الباب 1 — العناصر والأيونات",
      "question": "أي عبارة مما يلي تصف توزيع الكاتيونات والأنيونات الرئيسية داخل وخارج الخلايا بشكل صحيح؟",
      "options": [
        "`Na` داخل الخلايا و`K` خارج الخلايا و`Cl` خارجها فقط",
        "`Na` الكاتيون الرئيسي خارج الخلايا، `K` داخل الخلايا، و`Cl` الأنيون الرئيسي داخل وخارج الخلايا",
        "`K` أنيون خارج الخلايا و`Na` كاتيون داخلها",
        "`Cl` كاتيون داخل الخلايا فقط"
      ],
      "correct": 1,
      "explanation": "شفرة الحفظ: «النا برّه والكا جوّه» (`Na` خارج الخلايا، `K` داخلها)، بينما الكلور (`Cl`) هو الأنيون الرئيسي داخل وخارج الخلايا خاصة في الحيوان."
    },
    {
      "id": "q3_ch1_minerals",
      "tag": "الباب 1 — فخ العناصر المعدنية",
      "question": "أي ربط مما يلي صحيح 100% بين العنصر المعدني والمركب الحيوي الذي يدخل في تركيبه؟",
      "options": [
        "`Mg` في الهيموجلوبين، `Fe` في الكلوروفيل، `I` في فيتامين B12",
        "`Mg` في الكلوروفيل، `Fe` في الهيموجلوبين، `Co` في فيتامين B12، و`I` في الثيروكسين",
        "`Co` في الثيروكسين و`Ca` في الكلوروفيل",
        "العناصر الكبرى (`CHON`) تمثل 50% فقط من الخلية"
      ],
      "correct": 1,
      "explanation": "`Mg` ← الكلوروفيل، `Fe` ← الهيموجلوبين، `Co` ← فيتامين `B12`، و`I` ← هرمون الثيروكسين؛ والعناصر الكبرى `C, H, O, N` تشكل 99% من الخلية."
    },
    {
      "id": "q4_ch2_formula_trap",
      "tag": "الباب 2 — فخ الصيغة العامة",
      "question": "أي مما يلي ينطبق عليه الصيغة `[CH2O]n` ومع ذلك **لا يُعد** من الكربوهيدرات؟",
      "options": [
        "الجلوكوز (`C6H12O6`) والريبوز (`C5H10O5`)",
        "حمض الخليك (`C2H4O2`) وحمض اللاكتيك (`C3H6O3`) والفورمالدهيد (`HCHO`)",
        "الفركتوز والجالاكتوز",
        "الجليسرالدهيد (`C3H6O3`)"
      ],
      "correct": 1,
      "explanation": "الكربوهيدرات يجب أن تكون ألدهيدات أو كيتونات **متعددة الهيدروكسيل**؛ لذا حمض الخليك واللاكتيك والفورمالدهيد ليست كربوهيدرات رغم انطباق `[CH2O]n`."
    },
    {
      "id": "q5_ch2_disaccharides",
      "tag": "الباب 2 — فخ السكريات الثنائية (2025/2026)",
      "question": "ما الفرق البنائي الدقيق بين المالتوز والسيلوبيوز، ولماذا يُعد السكروز غير مختزل؟",
      "options": [
        "المالتوز `β(1→4)` والسيلوبيوز `α(1→4)`؛ والسكروز لا يحتوي على أكسجين",
        "المالتوز `α(1→4)` والسيلوبيوز `β(1→4)` وكلاهما مختزل؛ والسكروز غير مختزل لأن الرابطة `α(1→2)β` أغلقت `C1` و`C2` معاً",
        "المالتوز غير مختزل والسكروز مختزل",
        "السيلوبيوز يتكون من جالاكتوز + جلوكوز"
      ],
      "correct": 1,
      "explanation": "المالتوز والسيلوبيوز كلاهما (جلوكوز×2) ومختزلان والفرق الرابطة فقط (`α` vs `β`)؛ أما السكروز فرابطته `α(1→2)β` أغلقت المجموعتين الفعالتين فلا يوجد `OH` أنوميري حر."
    },
    {
      "id": "q6_ch2_redox",
      "tag": "الباب 2 — 🔥 أكسدة واختزال السكريات",
      "question": "ما ناتج اختزال الفركتوز (`+H2`) وناتج أكسدة الجلوكوز (`+O2`) على الترتيب؟",
      "options": [
        "سوربيتول فقط — ومانيتول",
        "سوربيتول + مانيتول معاً — وحمض الجلوكونيك",
        "حمض الجلوكونيك — وسوربيتول",
        "حمض الجليكوليك — ومالتوز"
      ],
      "correct": 1,
      "explanation": "اختزال الفركتوز يعطي **ناتجين** (سوربيتول + مانيتول) وأكسدته تعطي (حمض الجليكوليك + حمض ثلاثي هيدروكسي بيوتيريك)؛ بينما الجلوكوز بالاختزال يعطي سوربيتول وبالأكسدة يعطي حمض الجلوكونيك."
    },
    {
      "id": "q7_ch3_oleic_stearic",
      "tag": "الباب 3 — ⚠️ تحذير خلط الأوليك والستياريك",
      "question": "أي الصيغ التالية تمثل **حمض الأوليك** (`Oleic acid — C18:1 Δ9`) بشكل صحيح 100%؟",
      "options": [
        "`CH3-(CH2)16-COOH`",
        "`CH3-(CH2)7-CH=CH-(CH2)7-COOH`",
        "`CH3-(CH2)14-COOH`",
        "`CH3-(CH2)4-CH=CH-CH2-CH=CH-(CH2)7-COOH`"
      ],
      "correct": 1,
      "explanation": "الأوليك متماثل (`7 — رابطة مزدوجة — 7`): `CH3-(CH2)7-CH=CH-(CH2)7-COOH`. احذر الخلط مع الصيغة الأولى فهي **للستياريك المشبع** (`C18:0`)!"
    },
    {
      "id": "q8_ch3_saponification_iodine",
      "tag": "الباب 3 — ⚠️ فجوة رقم التصبن + الرقم اليودي",
      "question": "إذا قلّ متوسط الوزن الجزيئي للأحماض الدهنية في الدهن فماذا يحدث لرقم التصبن؟ وما نطاق الرقم اليودي للزيوت «الجافة»؟",
      "options": [
        "ينخفض رقم التصبن — والزيوت الجافة `< 90`",
        "يرتفع رقم التصبن (علاقة عكسية) — والزيوت الجافة `> 130` (مثل زيت بذرة الكتان)",
        "لا يتأثر رقم التصبن — والزيوت الجافة `90–130`",
        "يرتفع رقم التصبن — والزيوت الجافة `< 90`"
      ],
      "correct": 1,
      "explanation": "العلاقة عكسية علمياً: سلاسل أقصر = جزيئات أكثر في 1 جم = استهلاك `KOH` أعلى = رقم تصبن أعلى. والرقم اليودي: جافة `> 130`، نصف جافة `90–130`، غير جافة `< 90`."
    },
    {
      "id": "q9_ch3_phospholipids",
      "tag": "الباب 3 — فخ الفوسفوليبيدات (5/7+)",
      "question": "ما الفرق الحاسم في الذوبان بين الليسيثين والسيفالين، وأي فوسفوليبيد **لا يحتوي على جلسرول**؟",
      "options": [
        "الليسيثين يذوب في الإيثر والكحول، السيفالين يذوب في الإيثر ولا يذوب في الكحول — والإسفينجوميلين بلا جلسرول",
        "السيفالين يذوب في الكحول والليسيثين لا يذوب — والليسيثين بلا جلسرول",
        "كلاهما يذوب في الماء فقط — والسيريبروسيد به فوسفور",
        "نسبة `N:P` في الليسيثين `2:1`"
      ],
      "correct": 0,
      "explanation": "السيفالين (إيثانول أمين) «قفل» على الكحول فلا يذوب فيه (يذوب في الإيثر فقط)، وكلاهما `N:P = 1:1`. والإسفينجوميلين به إسفينجوسين بدلاً من الجلسرول (والسيريبروسيد بلا فوسفور)."
    },
    {
      "id": "q10_ch4_pi",
      "tag": "الباب 4 — ⚠️ فجوة نقطة التعادل الكهربي PI",
      "question": "ما الوصف العلمي الأدق للحمض الأميني أو البروتين عند نقطة التعادل الكهربي (`PI`)؟",
      "options": [
        "يكون الجزيء خالياً تماماً من أي شحنات وأعلى ذوبانية",
        "تكون **محصلة الشحنات الموجبة والسالبة = صفر** (`Zwitterion`)، لا يتحرك بالمجال الكهربي، وأدنى ذوبان (فيترسب)",
        "يحمل شحنة موجبة ويتجه بسرعة للكاثود",
        "يحمل شحنة سالبة ويتجه للأنود"
      ],
      "correct": 1,
      "explanation": "عند `PI` يحمل الجزيء شحنة موجبة وسالبة متساويتين (`+H3N-CH(R)-COO-`) فمحصلتهما صفر، ويكون ذوبانه ولزوجته عند الحد الأدنى (يُستخدم في الفصل بالتفريد الكهربي)."
    },
    {
      "id": "q11_ch4_gly_pro",
      "tag": "الباب 4 — فخ الأحماض الأمينية",
      "question": "أي حمض أميني هو الوحيد **غير النشط ضوئياً**، وأي حمضين يُصنّفان كـ **أحماض إيمينية**؟",
      "options": [
        "الألانين غير نشط — والسيستئين والسيستين أحماض إيمينية",
        "الجلايسين (`R=H`) غير نشط ضوئياً — والبرولين والهيدروكسي برولين أحماض إيمينية",
        "التيروسين غير نشط — والأسبارتيك والجلوتاميك إيمينية",
        "جميع الأحماض العشرين نشطة ضوئياً وأمينية"
      ],
      "correct": 1,
      "explanation": "الجلايسين (`H2N-CH2-COOH`) لا يملك كربوناً كيرالياً فهو غير نشط ضوئياً؛ والبرولين والهيدروكسي برولين بهما `NH` داخل حلقة خماسية فهما أحماض إيمينية."
    },
    {
      "id": "q12_ch4_denaturation_cystine",
      "tag": "الباب 4 — الدنترة والسيستين (2025/2026)",
      "question": "ماذا يحدث للروابط الببتيدية أثناء **دنترة البروتين**؟ وما الرابطة التي تميّز **السيستين (`Cystine`)** عن السيستئين؟",
      "options": [
        "تنكسر كل الروابط الببتيدية — والسيستين به `-SH`",
        "**لا تنكسر الروابط الببتيدية** (يتفكك الشكل الثانوي/الثلاثي فقط) — والسيستين به رابطة ثنائية الكبريتيد `-S-S-`",
        "تنكسر الروابط الببتيدية وتزداد الذوبانية — والسيستين بلا كبريت",
        "يزداد التبلور وتبقى الوظيفة الحيوية — والسيستين حمض مفرد"
      ],
      "correct": 1,
      "explanation": "الدنترة تفك الهيكل المطوي دون كسر الروابط الببتيدية (الأولي ثابت) فتفقد الوظيفة والذوبان؛ والسيستين ناتج اتحاد جزيئي سيستئين (`-H2`) برابطة `-S-S-`."
    },
    {
      "id": "q13_ch5_rna_types",
      "tag": "الباب 5 — ⚠️ فجوة أنواع RNA الفرعية",
      "question": "أي نوع من أنواع `RNA` ينقل الأحماض الأمينية إلى الريبوسوم ويحمل مضاد الكودون (`Anticodon`)؟",
      "options": [
        "`mRNA` (الرسول)",
        "`tRNA` (الناقل)",
        "`rRNA` (الريبوسومي)",
        "`DNase`"
      ],
      "correct": 1,
      "explanation": "`tRNA` (`Transfer = Transport`) ينقل الأحماض الأمينية ويحمل `Anticodon`؛ بينما `mRNA` (`Message`) يحمل الكودونات من `DNA`، و`rRNA` (`Ribosome`) يدخل في تركيب الريبوسوم."
    },
    {
      "id": "q14_ch5_ribose_nuc",
      "tag": "الباب 5 — فخ الريبوز والنيوكليوتيد",
      "question": "أين يقع الفرق بين الريبوز وديوكسي ريبوز؟ وما الفرق بين النيوكليوسيد والنيوكليوتيد؟",
      "options": [
        "الفرق عند `C5` — والنيوكليوسيد به فوسفات والنيوكليوتيد بلا فوسفات",
        "الفرق عند `C2` (`OH` في الريبوز مقابل `H` فقط في الديوكسي) — والنيوكليوسيد (سكر + قاعدة) بدون فوسفات بينما النيوكليوتيد به فوسفات",
        "الريبوز سداسي والديوكسي خماسي — ولا فرق بينهما",
        "الفرق عند `C1` — وكلاهما يحتوي على 3 فوسفات"
      ],
      "correct": 1,
      "explanation": "الديوكسي ريبوز منزوع الأكسجين عند `C2` (`C5H10O4` مقابل `C5H10O5`). والنيوكليوسيد = سكر + قاعدة فقط، وبإضافة الفوسفات يصبح نيوكليوتيد."
    },
    {
      "id": "q15_ch5_bases_hbonds",
      "tag": "الباب 5 — القواعد واللولب المزدوج",
      "question": "ما عدد الروابط الهيدروجينية بين `A` و`T` وبين `G` و`C` في جزيء `DNA`؟ وكيف يتحول اليوراسيل إلى ثايمين؟",
      "options": [
        "`A≡T` ثلاثية و`G=C` ثنائية — بإضافة `OH`",
        "`A=T` ثنائية و`G≡C` ثلاثية — بإضافة مجموعة ميثيل `-CH3` عند `C5` في اليوراسيل",
        "كلاهما رابطة واحدة — بإضافة فوسفات",
        "`A=U` ثنائية في `DNA`"
      ],
      "correct": 1,
      "explanation": "في `DNA` يرتبط `A = T` برابطتين هيدروجينيتين و`G ≡ C` بثلاث روابط؛ والثايمين هو (5-ميثيل يوراسيل)."
    },
    {
      "id": "q16_ch6_b12",
      "tag": "الباب 6 — الفيتامينات (5/7)",
      "question": "أي فيتامين يُعد المركب العضوي **الوحيد** الذي يحتوي على ذرة عنصر الكوبلت (`Co`) ويمنع الأنيميا الخبيثة؟",
      "options": [
        "فيتامين `A`",
        "فيتامين `K`",
        "فيتامين `B12` (الكوبلامين)",
        "فيتامين `C` (حمض الأسكوربيك)"
      ],
      "correct": 2,
      "explanation": "فيتامين `B12` (الكوبلامين) مادة حمراء اللون وهو المركب العضوي الوحيد المحتوي على الكوبلت (`Co`)، ونقصه يسبب الأنيميا الخبيثة."
    },
    {
      "id": "q17_ch6_biotin_avidin",
      "tag": "الباب 6 — فخ البيض النيئ والبيوتين",
      "question": "لماذا يُوصى بطهي البيض وعدم تناوله نيئاً حسب منهج الفيتامينات؟",
      "options": [
        "لأن البيض النيئ يكسر فيتامين `D`",
        "لأنه يحتوي على مادة **الأفدين (`Avidin`)** التي تتحد بالبيوتين (`B8`) وتمنع امتصاصه، والطهي يهدمها",
        "لأنه يسبب تسمم فيتامين `C`",
        "لأنه يمنع تكوين الكاروتين"
      ],
      "correct": 1,
      "explanation": "مادة `Avidin` في البيض النيئ تتحد بفيتامين `B8` (البيوتين) مكونةً مركباً غير ذائب لا يُمتص، وطهي البيض يهدم الأفدين."
    },
    {
      "id": "q18_ch6_adek_d",
      "tag": "الباب 6 — فيتامينات ADEK وتحول D",
      "question": "أي مما يلي صحيح حول الفيتامينات الذائبة في الدهون (`ADEK`) وتكوين فيتامين `D`؟",
      "options": [
        "يُطرح الزائد منها في البول ولا تسبب تسمماً؛ والإرجوستيرول يعطي `D3`",
        "تُخزن في الكبد لشهور وقد تسبب تسمماً بالإفراط؛ والإرجوستيرول يعطي `D2` بينما `7-Dehydrocholesterol` تحت الجلد يعطي `D3` بالـ `UV`",
        "فيتامين `K` يمنع الاسقربوط وفيتامين `A` يمنع الكساح",
        "فيتامين `C` يذوب في الدهون ويُخزن في الكبد"
      ],
      "correct": 1,
      "explanation": "`ADEK` تُخزن في الكبد ولا تُطرح بالبول (خطر التسمم)؛ والنبات/الخميرة بها `Ergosterol —UV→ D2` وتحت الجلد `7-Dehydrocholesterol —UV→ D3`."
    },
    {
      "id": "q19_ch7_glucokinase",
      "tag": "الباب 7 — علاقة الهرمون بالإنزيم",
      "question": "كيف يؤثر كل من هرمون الإنسولين وهرمون النمو على إنزيم الجلوكوكينيز (`Glucokinase`)؟",
      "options": [
        "كلاهما ينشّط الإنزيم",
        "الإنسولين **ينشّط** الجلوكوكينيز (دخول الجلوكوز للخلية وخفضه بالدم) بينما هرمون النمو **يثبّطه**",
        "هرمون النمو ينشّطه والإنسولين يثبّطه",
        "الإنسولين يفرز من الفص الأمامي للنخامية"
      ],
      "correct": 1,
      "explanation": "الإنسولين (من خلايا بيتا بالبنكرياس) يحفز الجلوكوكينيز لاستهلاك الجلوكوز، أما هرمون النمو (الفص الأمامي للنخامية) فيثبطه بتأثير معاكس."
    },
    {
      "id": "q20_ch7_adrenaline_horm_enz",
      "tag": "الباب 7 — ⚠️ فجوة الأدرينالين + الهرمونات vs الإنزيمات",
      "question": "ما الفرق الجوهري في التركيب الكيميائي بين الهرمونات والإنزيمات؟ ومن أي جزء من الغدة الكظرية يُفرز الأدرينالين؟",
      "options": [
        "كلاهما دائماً بروتينات — والأدرينالين من القشرة",
        "الإنزيمات **دائماً بروتينات** أما الهرمونات فبروتينية أو إستيرويدية — والأدرينالين من **نخاع** الغدة الكظرية (بينما الألدوستيرون والكورتيزول من القشرة)",
        "الإنزيمات دهنية والهرمونات بروتينية فقط — والأدرينالين من الدرقية",
        "تركيز الإنزيم بالدم مقياس نشاط الغدد الصماء"
      ],
      "correct": 1,
      "explanation": "الإنزيمات دائماً بروتينات وتسرّع التفاعلات مليون مرة فأكثر، أما الهرمونات فتختلف (بروتينية وإستيرويدية) وتُقاس بتركيزها في الدم؛ والأدرينالين من **نخاع** الكظرية (ويُدرجه المنهج ضمن هرمونات الكظرية)."
    },
    {
      "id": "q21_ch7_specificity",
      "tag": "الباب 7 — تخصص الإنزيمات",
      "question": "لماذا يحلل إنزيم الأميلاز (`Amylase`) النشا ولا يحلل السليلوز؟ وكيف يُنشّط إنزيم الببسين في المعدة؟",
      "options": [
        "لأن النشا به روابط `β` والسليلوز `α` — والببسينوجين ينشط بالقلوي",
        "لتخصص الإنزيمات للرابطة (`α` في النشا مقابل `β` في السليلوز) — والببسينوجين ينشط بـ `HCl` عند `pH = 2–5`",
        "لأن السليلوز يتكون من فركتوز — والببسين يعمل في الأمعاء",
        "الأميلاز يحلل كليهما لكن ببطء"
      ],
      "correct": 1,
      "explanation": "الإنزيم المتخصص لرابطة `α` لا يعمل على `β` (القفل والمفتاح)؛ والببسين يُفرز كببسينوجين غير فعال وينشط بحمض `HCl` عند `pH = 2–5`."
    }
  ]
};
window.VISUAL_PROMPTS = {
  "project": "الكيمياء الحيوية الزراعية 1 - جامعة أسوان",
  "target_generator": "Nano Banana (Gemini Image Generation)",
  "design_rules": {
    "no_arabic_text_in_image": true,
    "no_complex_chemical_formulas": true,
    "overlay_strategy": "All Arabic annotations and exam captions are overlaid via HTML/CSS for 100% sharp rendering in screen and PDF print.",
    "aspect_ratio": "16:9",
    "style_system": "Clean modern flat-vector scientific editorial infographic, crisp white background (#FFFFFF), subtle slate outlines (#1E293B), emerald (#059669), royal blue (#2563EB), amber (#D97706), and coral (#DC2626) accents, high print contrast, zero text clutter."
  },
  "infographics": [
    {
      "id": "infographic_01_polarimeter",
      "chapter_id": "ch2_carbohydrates",
      "target_filename": "assets/infographics/polarimeter_optical_activity.png",
      "title_ar": "جهاز البولاريمتر والنشاط الضوئي للسكريات",
      "exam_link": "السؤال الثاني (تكرر 4 مرات): النشاط الضوئي للسكريات مع الأمثلة (جلوكوز +52.5°، فركتوز -92.3°)",
      "prompt": "Clean modern scientific flat-vector infographic diagram of a laboratory polarimeter optical path on a pure white background. From left to right: a warm glowing light source emitting multi-directional unpolarized light waves, passing through a vertical polarizing prism filter that produces a single vertical plane-polarized light beam, entering a transparent glass sample tube filled with glowing translucent sugar solution, and exiting rotated to the right (clockwise green arrow marked '+' for Dextrorotatory) with a subtle split comparison showing left rotation (counter-clockwise orange arrow marked '-' for Levorotatory) toward a circular degree analyzer dial. Crisp editorial textbook illustration style, emerald green, cobalt blue, and warm amber accents, NO text words, NO Arabic letters, NO chemical formulas, clean negative space for external caption overlays, 16:9 aspect ratio.",
      "negative_prompt": "text, words, labels, Arabic script, garbled letters, chemical formulas, cluttered background, photorealistic dark studio, watermark",
      "html_overlay_labels_ar": [
        "مصدر ضوئي عادي",
        "المستقطب (ضوء مستقطب في مستوى واحد)",
        "أنبوبة محلول السكر النشط ضوئياً",
        "انحراف يميني (+) دكستروز | يساري (-) فركتوز"
      ]
    },
    {
      "id": "infographic_02_amylose_amylopectin",
      "chapter_id": "ch2_carbohydrates",
      "target_filename": "assets/infographics/amylose_vs_amylopectin.png",
      "title_ar": "الفرق البصري بين سلسلة الأميلوز الخطية والأميلوبكتين المتفرعة",
      "exam_link": "مثلث القمة (7/7): مقارنة الأميلوز والأميلوبكتين في النشا",
      "prompt": "Clean modern split-panel scientific vector infographic on a pure white background comparing two starch polymer architectures using glowing stylized hexagonal beads (no chemical symbols). Left panel: a single smooth linear helical chain of emerald-green hexagonal beads coiling gracefully like a spring, symbolizing Amylose (15-20%, linear unbranched). Right panel: a rich tree-like branching network of royal-blue hexagonal beads with warm amber highlight nodes marking regular branch junctions splitting outward, symbolizing Amylopectin (80-85%, branched). Minimalist flat-vector textbook aesthetic, crisp visual contrast, subtle drop shadows, NO words, NO Arabic text, NO letters, NO chemical equations, 16:9 aspect ratio.",
      "negative_prompt": "text, words, labels, Arabic script, letters, numbers, chemical structures, clutter, dark background, 3D messy noise",
      "html_overlay_labels_ar": [
        "الأميلوز: سلسلة خطية لولبية غير متفرعة — روابط α(1→4) فقط — 15–20%",
        "الأميلوبكتين: شبكة متفرعة كل 25 وحدة — روابط α(1→4) + α(1→6) — 80–85%"
      ]
    },
    {
      "id": "infographic_03_phospholipid_emulsification",
      "chapter_id": "ch3_lipids",
      "target_filename": "assets/infographics/phospholipid_amphipathic.png",
      "title_ar": "الطبيعة المزدوجة للفوسفوليبيد والاستحلاب",
      "exam_link": "السؤال الثالث (5 مرات): الليسيثين والسيفالين + أهمية الفوسفوليبيدات في الأغشية والاستحلاب",
      "prompt": "Clean modern scientific flat-vector infographic on a pure white background showing the dual amphipathic nature of phospholipids and emulsification. Left side: a large magnified stylized phospholipid unit with a glossy royal-blue spherical hydrophilic head surrounded by tiny light-blue water droplets, connected to two wavy golden-amber hydrophobic tails (one straight, one gently kinked) dipping into golden oil droplets. Right side: a neat spherical micelle ring of these phospholipids encapsulating a golden oil droplet at the center while facing outward toward pale cyan water, illustrating emulsification. Crisp modern biology textbook vector art, clean flat shading, NO text, NO words, NO Arabic script, NO chemical formulas, 16:9 aspect ratio.",
      "negative_prompt": "text, words, labels, Arabic letters, chemical formulas, messy textures, dark background, watermark",
      "html_overlay_labels_ar": [
        "رأس قطبي محب للماء (فوسفات + كولين/إيثانول أمين)",
        "ذيلان غير قطبيين محبان للدهون (أحماض دهنية)",
        "الاستحلاب: إحاطة قطرة الزيت لتوزيعها في الماء"
      ]
    },
    {
      "id": "infographic_04_protein_denaturation",
      "chapter_id": "ch4_proteins",
      "target_filename": "assets/infographics/protein_denaturation.png",
      "title_ar": "عملية دنترة البروتين (تحول الهيكل المطوي إلى سلسلة مفكوكة)",
      "exam_link": "السؤال الثاني (تكرر 3 مرات + 2025/2026): دنترة البروتينات أسبابها ونتائجها",
      "prompt": "Clean modern scientific flat-vector horizontal transformation diagram on a pure white background illustrating protein denaturation. Left side: a compact, tightly folded 3D-ribbon globular protein structure in vibrant emerald green and royal blue, neatly coiled with tiny glowing dashed hydrogen-bond sparks holding its native functional fold. Center: a bold smooth amber arrow surrounded by minimalist flat icons representing heat flame, pH acid drop, and UV/agitation waves (pure icons, zero text). Right side: the same protein ribbon completely unfolded, stretched, tangled, and aggregated into loose coral-red and muted gray strands, representing loss of biological activity and solubility. Crisp modern scientific illustration, high contrast for printing, NO text, NO words, NO Arabic letters, NO formulas, 16:9 aspect ratio.",
      "negative_prompt": "text, words, labels, Arabic script, letters, equations, cluttered background, realistic photo, egg photo",
      "html_overlay_labels_ar": [
        "بروتين طبيعي مطوي (نشط بيولوجياً وذائب)",
        "عوامل الدنترة: حرارة، أحماض/قلويات، رج عنيف، أشعة",
        "سلسلة مفكوكة متخثرة (فقد النشاط الحيوي مع بقاء الروابط الببتيدية)"
      ]
    },
    {
      "id": "infographic_05_vitamin_deficiency_map",
      "chapter_id": "ch6_vitamins",
      "target_filename": "assets/infographics/vitamin_deficiency_body_map.png",
      "title_ar": "خريطة جسم الإنسان لأعراض نقص الفيتامينات (A, D, K, C, B1)",
      "exam_link": "السؤال الثاني (تكرر 5 مرات): الفيتامينات الذائبة في الدهون والماء وأعراض نقصها",
      "prompt": "Clean modern medical editorial vector infographic on a pure white background featuring a minimalist stylized human silhouette in soft slate-blue outline at the center, with 5 neat color-coded circular callout icons connected by thin dotted pointer lines to exact anatomical zones: (1) Eye icon in emerald circle pointing to eyes with big crisp Latin letter 'A' only, (2) Gum/Tooth icon in coral circle pointing to mouth with letter 'C' only, (3) Blood drop/clot icon in crimson circle pointing to arm vessel with letter 'K' only, (4) Bone/skeleton icon in amber circle pointing to leg bones with letter 'D' only, (5) Nerve/neuron spark icon in royal-blue circle pointing to spine/nerves with 'B1' only. Ultra-clean modern textbook iconography, balanced layout, NO sentences, NO Arabic text, NO small words, pure visual mnemonic map, 16:9 aspect ratio.",
      "negative_prompt": "sentences, paragraphs, Arabic script, garbled text, anatomy gore, photorealistic body, cluttered background, tiny labels",
      "html_overlay_labels_ar": [
        "A — العين: العشى الليلي وجفاف العين",
        "C — اللثة: الإسقربوط ونزيف اللثة",
        "K — الدم: النزيف وطول زمن التجلط",
        "D — العظام: الكساح ولين العظام",
        "B1 — الأعصاب: مرض البري بري والتهاب الأعصاب"
      ]
    },
    {
      "id": "infographic_06_enzyme_lock_key_insulin",
      "chapter_id": "ch7_hormones_enzymes",
      "target_filename": "assets/infographics/enzyme_lock_key_insulin.png",
      "title_ar": "القفل والمفتاح لتخصص الإنزيمات وعلاقة الإنسولين بإنزيم الجلوكوكينيز",
      "exam_link": "السؤال الثاني والثالث: تخصص الإنزيمات + علاقة الإنسولين وهرمون النمو بإنزيم الجلوكوكينيز",
      "prompt": "Clean modern scientific flat-vector two-part conceptual infographic on a pure white background. Top/Left scene: classic Lock-and-Key enzyme specificity shown as a geometric royal-blue enzyme block with a precise triangular-and-curved active site notch fitting seamlessly with a matching emerald-green substrate piece, while a mismatched coral-red square piece bounces away rejected. Bottom/Right scene: a stylized cellular gate/enzyme mechanism where a glowing emerald-green hormone signal key (activation plus icon) switches ON a blue enzyme gear allowing golden glucose hexagons to enter smoothly, contrasted with a small coral-red pause/stop hormone icon showing opposite inhibition. Clean flat-vector textbook style, crisp geometric clarity, NO words, NO Arabic script, NO chemical formulas, 16:9 aspect ratio.",
      "negative_prompt": "text, words, labels, Arabic text, letters, chemical structures, dark background, messy 3D render",
      "html_overlay_labels_ar": [
        "نموذج القفل والمفتاح: لكل إنزيم مادة تفاعل متوافقة هندسياً (E + S → ES → E + P)",
        "الإنسولين ينشّط إنزيم الجلوكوكينيز ← دخول الجلوكوز للخلية",
        "هرمون النمو يثبّط الإنزيم ← تأثير معاكس للإنسولين"
      ]
    }
  ]
};
