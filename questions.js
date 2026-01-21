// أسئلة الاختبار
const testQuestions = [
    // أسئلة الشخصية (15 سؤال)
    {
        id: 1,
        type: 'شخصية',
        category: 'extraversion',
        text: 'هل تستمتع بالاجتماعات الاجتماعية؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 2,
        type: 'شخصية',
        category: 'conscientiousness',
        text: 'هل تفضل الروتين على العفوية؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 3,
        type: 'شخصية',
        category: 'openness',
        text: 'هل تستمتع بالمخاطرة والتجارب الجديدة؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 4,
        type: 'شخصية',
        category: 'agreeableness',
        text: 'هل تجد أنه من السهل التعاطف مع الآخرين؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 5,
        type: 'شخصية',
        category: 'neuroticism',
        text: 'هل تشعر غالبًا بالإرهاق في التجمعات؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 6,
        type: 'شخصية',
        category: 'extraversion',
        text: 'هل تأخذ زمام المبادرة في المجموعات؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 7,
        type: 'شخصية',
        category: 'conscientiousness',
        text: 'هل أنت جيد في تنظيم المعلومات منطقيًا؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 8,
        type: 'شخصية',
        category: 'openness',
        text: 'هل تستمتع بتعلم لغات جديدة؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 9,
        type: 'شخصية',
        category: 'agreeableness',
        text: 'هل أنت مستمع جيد للآخرين؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 10,
        type: 'شخصية',
        category: 'neuroticism',
        text: 'هل تقلق كثيرًا من الأخطاء؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 11,
        type: 'شخصية',
        category: 'extraversion',
        text: 'هل تفضل العمل ضمن فريق؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 12,
        type: 'شخصية',
        category: 'conscientiousness',
        text: 'هل تلتزم بالمواعيد دائمًا؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 13,
        type: 'شخصية',
        category: 'openness',
        text: 'هل تبحث عن تجارب جديدة باستمرار؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 14,
        type: 'شخصية',
        category: 'agreeableness',
        text: 'هل تضع احتياجات الآخرين قبل احتياجاتك؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },
    {
        id: 15,
        type: 'شخصية',
        category: 'neuroticism',
        text: 'هل تشعر بالتوتر في المواقف الجديدة؟',
        options: [
            { text: 'أوافق بشدة', value: 5 },
            { text: 'أوافق', value: 4 },
            { text: 'محايد', value: 3 },
            { text: 'أعترض', value: 2 },
            { text: 'أعترض بشدة', value: 1 }
        ]
    },

    // أسئلة الذكاء (15 سؤال)
    {
        id: 16,
        type: 'ذكاء',
        category: 'logical',
        text: 'ما الرقم التالي في التسلسل: 2, 4, 8, 16, __؟',
        options: [
            { text: '24', value: 0 },
            { text: '32', value: 1 },
            { text: '28', value: 0 },
            { text: '20', value: 0 }
        ]
    },
    {
        id: 17,
        type: 'ذكاء',
        category: 'verbal',
        text: 'ما المرادف العربي لكلمة "سرعة"؟',
        options: [
            { text: 'بطء', value: 0 },
            { text: 'عجلة', value: 1 },
            { text: 'هدوء', value: 0 },
            { text: 'قوة', value: 0 }
        ]
    },
    {
        id: 18,
        type: 'ذكاء',
        category: 'spatial',
        text: 'إذا كان لديك مكعب طول ضلعه 3 سم، فما حجمه؟',
        options: [
            { text: '9 سم³', value: 0 },
            { text: '18 سم³', value: 0 },
            { text: '27 سم³', value: 1 },
            { text: '36 سم³', value: 0 }
        ]
    },
    {
        id: 19,
        type: 'ذكاء',
        category: 'logical',
        text: 'إذا كان جميع الطيور لها أجنحة، والعصفور طائر، فهل للعصفور أجنحة؟',
        options: [
            { text: 'نعم', value: 1 },
            { text: 'لا', value: 0 },
            { text: 'لا أعرف', value: 0 },
            { text: 'أحيانًا', value: 0 }
        ]
    },
    {
        id: 20,
        type: 'ذكاء',
        category: 'verbal',
        text: 'ما عكس كلمة "سهل"؟',
        options: [
            { text: 'بسيط', value: 0 },
            { text: 'معقد', value: 0 },
            { text: 'صعب', value: 1 },
            { text: 'متوسط', value: 0 }
        ]
    },
    {
        id: 21,
        type: 'ذكاء',
        category: 'spatial',
        text: 'ما الشكل الذي يأتي بعد: مربع، دائرة، مثلث، مربع، دائرة، __؟',
        options: [
            { text: 'مثلث', value: 1 },
            { text: 'مربع', value: 0 },
            { text: 'دائرة', value: 0 },
            { text: 'مستطيل', value: 0 }
        ]
    },
    {
        id: 22,
        type: 'ذكاء',
        category: 'logical',
        text: 'إذا كان 5 أشخاص يحتاجون 5 دقائق لصنع 5 أشياء، فكم دقيقة يحتاج 100 شخص لصنع 100 شيء؟',
        options: [
            { text: '100 دقيقة', value: 0 },
            { text: '5 دقائق', value: 1 },
            { text: '20 دقيقة', value: 0 },
            { text: '500 دقيقة', value: 0 }
        ]
    },
    {
        id: 23,
        type: 'ذكاء',
        category: 'verbal',
        text: 'ما الكلمة التي لا تنتمي للمجموعة: تفاحة، برتقال، موز، جزر؟',
        options: [
            { text: 'تفاحة', value: 0 },
            { text: 'برتقال', value: 0 },
            { text: 'موز', value: 0 },
            { text: 'جزر', value: 1 }
        ]
    },
    {
        id: 24,
        type: 'ذكاء',
        category: 'spatial',
        text: 'كم وجه للمكعب؟',
        options: [
            { text: '4', value: 0 },
            { text: '6', value: 1 },
            { text: '8', value: 0 },
            { text: '12', value: 0 }
        ]
    },
    {
        id: 25,
        type: 'ذكاء',
        category: 'logical',
        text: 'ما الرقم الناقص: 1, 4, 9, 16, __, 36؟',
        options: [
            { text: '25', value: 1 },
            { text: '24', value: 0 },
            { text: '26', value: 0 },
            { text: '30', value: 0 }
        ]
    },
    {
        id: 26,
        type: 'ذكاء',
        category: 'verbal',
        text: 'ما جمع كلمة "كتاب"؟',
        options: [
            { text: 'كتب', value: 1 },
            { text: 'كتابات', value: 0 },
            { text: 'كتابان', value: 0 },
            { text: 'مكتبة', value: 0 }
        ]
    },
    {
        id: 27,
        type: 'ذكاء',
        category: 'spatial',
        text: 'إذا نظرت إلى المرآة، فكيف تبدو يدك اليمنى؟',
        options: [
            { text: 'يمنى', value: 0 },
            { text: 'يسرى', value: 1 },
            { text: 'نفسها', value: 0 },
            { text: 'مقلوبة', value: 0 }
        ]
    },
    {
        id: 28,
        type: 'ذكاء',
        category: 'logical',
        text: 'إذا كان اليوم الإثنين، فما اليوم بعد 72 ساعة؟',
        options: [
            { text: 'الخميس', value: 1 },
            { text: 'الجمعة', value: 0 },
            { text: 'السبت', value: 0 },
            { text: 'الأحد', value: 0 }
        ]
    },
    {
        id: 29,
        type: 'ذكاء',
        category: 'verbal',
        text: 'ما الكلمة التي تعني "محب للمعرفة"؟',
        options: [
            { text: 'عالم', value: 0 },
            { text: 'طالب', value: 0 },
            { text: 'فضولي', value: 1 },
            { text: 'متعلم', value: 0 }
        ]
    },
    {
        id: 30,
        type: 'ذكاء',
        category: 'spatial',
        text: 'ما عدد المثلثات في الشكل التالي: △△△؟',
        options: [
            { text: '2', value: 0 },
            { text: '3', value: 1 },
            { text: '4', value: 0 },
            { text: '5', value: 0 }
        ]
    }
];

// نقاط القوة المحتملة
const strengths = {
    extraversion: ['قدرة قيادية', 'مهارات تواصل ممتازة', 'ثقة بالنفس'],
    conscientiousness: ['منظم', 'موثوق', 'دقيق', 'ملتزم'],
    openness: ['مبدع', 'فضولي', 'مرن', 'مغامر'],
    agreeableness: ['متعاطف', 'ودود', 'متسامح', 'مساعد'],
    neuroticism: ['حساس', 'متيقظ', 'دقيق في الملاحظة'],
    logical: ['تحليل منطقي', 'حل مشكلات', 'تفكير رياضي'],
    verbal: ['مهارات لغوية', 'تعبير ممتاز', 'حفظ سريع'],
    spatial: ['تفكير بصري', 'إدراك مكاني', 'تخيل ثلاثي الأبعاد']
};

// التوصيات المحتملة
const recommendations = {
    extraversion: ['تعلم الاستماع أكثر', 'مارس العمل الفردي'],
    conscientiousness: ['تعلم المرونة', 'جرب أشياء عفوية'],
    openness: ['طور مهارات التنفيذ', 'ركز على التفاصيل'],
    agreeableness: ['تعلم قول لا', 'ضع حدودًا شخصية'],
    neuroticism: ['مارس التأمل', 'تعلم إدارة التوتر'],
    logical: ['طور الجانب الإبداعي', 'تعلم التفكير خارج الصندوق'],
    verbal: ['طور المنطق الرياضي', 'تمرن على التفكير المكاني'],
    spatial: ['طور المهارات اللفظية', 'تمرن على المنطق']
};