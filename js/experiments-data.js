/*=========================================
    SKISince - Experiments Data
=========================================

    هذا الملف هو المصدر الوحيد لكل التجارب المعروضة في الموقع
    (الصفحة الرئيسية وصفحة "جميع التجارب").

    لإضافة تجربة جديدة:
    1) أنشئ مجلد التجربة داخل experiments/ (مثال: experiments/my-experiment/)
       ثم ضع بداخله index.html و style.css و script.js الخاصين بها
       (يمكنك نسخ مجلد experiments/buoyancy كنقطة بداية جاهزة).
       - أو إذا كانت التجربة بسيطة (صفحة واحدة فقط) يمكنك نسخ
         experiments/template.html وتعديله مباشرة.

    2) أضف عنصرًا جديدًا (object) في المصفوفة experimentsData بالأسفل
       بنفس الشكل الموجود، وعدّل القيم التالية:

       id          : معرف فريد قصير بالإنجليزية (مثال: "buoyancy")
       title       : اسم التجربة كما يظهر للزائر
       description : وصف قصير (سطر أو سطرين)
       field       : المجال العلمي (فيزياء، كيمياء، أحياء ...)
       image       : مسار صورة التجربة (اختياري - إن لم تضف صورة
                     سيظهر placeholder تلقائيًا)
       url         : رابط صفحة التجربة (نسبةً لجذر الموقع)
       featured    : true لعرضها ضمن "أحدث التجارب" في الصفحة الرئيسية

    هذا كل ما تحتاجه - لا داعي لتعديل أي HTML آخر، الموقع سيقوم
    تلقائيًا بعرض التجربة في الصفحتين.
=========================================*/

"use strict";

const experimentsData = [

    {
        id: "buoyancy",
        title: "قوة الطفو في السوائل",
        description: "استكشف كيف تعمل قوة الطفو عند غمر الأجسام في سوائل مختلفة، مع محاكاة تفاعلية واختبار قصير.",
        field: "الفيزياء",
        image: "images/experiments/placeholder.svg",
        url: "experiments/buoyancy/index.html",
        featured: true
    },

    {
        id: "refraction",
        title: "انكسار الضوء",
        description: "جرّب انكسار الضوء بين أوساط مختلفة، وتعرّف على قانون سنيل والزاوية الحرجة من خلال مختبر تفاعلي واختبار وتحدٍ ممتع.",
        field: "الفيزياء",
        image: "images/experiments/placeholder.svg",
        url: "experiments/refraction/index.html",
        featured: true
    },

    {
        id: "pressure",
        title: "الضغط في السوائل",
        description: "استكشف العلاقة بين العمق والضغط الهيدروستاتيكي، جرّب فتح ثقوب الخزان، وشاهد الرسم البياني وتطبيقات الضغط في الحياة.",
        field: "الفيزياء",
        image: "images/experiments/placeholder.svg",
        url: "experiments/pressure/index.html",
        featured: true
    },

    {
        id: "waves",
        title: "استكشاف أنواع الموجات",
        description: "تعرّف على الموجة المستعرضة والطولية من خلال محاكاة تفاعلية حية، ومقارنة بينهما، واختبار قصير من 10 أسئلة.",
        field: "الفيزياء",
        image: "images/experiments/placeholder.svg",
        url: "experiments/waves/index.html",
        featured: true
    },

    {
        id: "magnetic-field",
        title: "استكشاف المجال المغناطيسي",
        description: "اكتشف المجال المغناطيسي وخطوطه وأقطابه عبر مختبر تفاعلي، محاكاة برادة الحديد، بوصلة افتراضية، وأشكال مغناطيس مختلفة، مع اختبار قصير.",
        field: "الفيزياء",
        image: "images/experiments/placeholder.svg",
        url: "experiments/magnetic-field/index.html",
        featured: true
    }

    // أضف تجاربك الجديدة هنا بنفس الشكل، مثال:
    //
    // {
    //     id: "my-experiment",
    //     title: "اسم التجربة",
    //     description: "وصف مختصر للتجربة.",
    //     field: "الكيمياء",
    //     image: "images/experiments/my-experiment.jpg",
    //     url: "experiments/my-experiment/index.html",
    //     featured: false
    // }

];
