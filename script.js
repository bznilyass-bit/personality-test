// الحالة العامة للتطبيق
const appState = {
    currentQuestion: 0,
    answers: {},
    personalityScores: {
        extraversion: 0,
        conscientiousness: 0,
        openness: 0,
        agreeableness: 0,
        neuroticism: 0
    },
    iqScores: {
        logical: 0,
        verbal: 0,
        spatial: 0
    }
};

// عناصر DOM
const pages = {
    home: document.getElementById('home-page'),
    test: document.getElementById('test-page'),
    results: document.getElementById('results-page')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    submitBtn: document.getElementById('submit-btn'),
    restartBtn: document.getElementById('restart-btn'),
    shareBtn: document.getElementById('share-btn'),
    homeBtn: document.getElementById('home-btn'),
    questionText: document.getElementById('question-text'),
    questionType: document.getElementById('question-type'),
    optionsContainer: document.getElementById('options-container'),
    progressFill: document.getElementById('progress-fill'),
    currentQuestion: document.getElementById('current-question'),
    totalQuestions: document.getElementById('total-questions')
};

// تهيئة التطبيق
function initApp() {
    elements.totalQuestions.textContent = testQuestions.length;
    elements.startBtn.addEventListener('click', startTest);
    elements.prevBtn.addEventListener('click', previousQuestion);
    elements.nextBtn.addEventListener('click', nextQuestion);
    elements.submitBtn.addEventListener('click', showResults);
    elements.restartBtn.addEventListener('click', restartTest);
    elements.shareBtn.addEventListener('click', shareResults);
    elements.homeBtn.addEventListener('click', goHome);
    
    // إخفاء زر السابق في البداية
    elements.prevBtn.style.display = 'none';
}

// بدء الاختبار
function startTest() {
    pages.home.classList.remove('active');
    pages.test.classList.add('active');
    loadQuestion(0);
}

// تحميل السؤال
function loadQuestion(index) {
    appState.currentQuestion = index;
    const question = testQuestions[index];
    
    // تحديث نص السؤال والنوع
    elements.questionText.textContent = question.text;
    elements.questionType.textContent = question.type;
    
    // تحديث شريط التقدم
    const progress = ((index + 1) / testQuestions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    elements.currentQuestion.textContent = index + 1;
    
    // إدارة عرض الأزرار
    elements.prevBtn.style.display = index === 0 ? 'none' : 'block';
    elements.nextBtn.style.display = index === testQuestions.length - 1 ? 'none' : 'block';
    elements.submitBtn.style.display = index === testQuestions.length - 1 ? 'block' : 'none';
    
    // إنشاء الخيارات
    elements.optionsContainer.innerHTML = '';
    question.options.forEach((option, optionIndex) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        if (appState.answers[index] === optionIndex) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            ${option.text}
            <div class="option-value">${question.type === 'شخصية' ? 'مقياس: ' + option.value : ''}</div>
        `;
        
        optionElement.addEventListener('click', () => selectOption(optionIndex));
        elements.optionsContainer.appendChild(optionElement);
    });
}

// اختيار إجابة
function selectOption(optionIndex) {
    const question = testQuestions[appState.currentQuestion];
    const selectedValue = question.options[optionIndex].value;
    
    // حفظ الإجابة
    appState.answers[appState.currentQuestion] = optionIndex;
    
    // تحديث النقاط
    if (question.type === 'شخصية') {
        appState.personalityScores[question.category] += selectedValue;
    } else {
        appState.iqScores[question.category] += selectedValue;
    }
    
    // تحديث الواجهة
    const options = document.querySelectorAll('.option');
    options.forEach((opt, idx) => {
        opt.classList.toggle('selected', idx === optionIndex);
    });
}

// الانتقال للسؤال التالي
function nextQuestion() {
    if (appState.currentQuestion < testQuestions.length - 1) {
        loadQuestion(appState.currentQuestion + 1);
    }
}

// الانتقال للسؤال السابق
function previousQuestion() {
    if (appState.currentQuestion > 0) {
        loadQuestion(appState.currentQuestion - 1);
    }
}

// عرض النتائج
function showResults() {
    pages.test.classList.remove('active');
    pages.results.classList.add('active');
    
    // حساب النتائج النهائية
    calculateResults();
    
    // عرض النتائج
    displayResults();
}

// حساب النتائج
function calculateResults() {
    // حساب نسبة الشخصية (من 0 إلى 100)
    const personalityMax = 15 * 5; // 15 سؤال × أقصى قيمة 5
    Object.keys(appState.personalityScores).forEach(key => {
        appState.personalityScores[key] = Math.round((appState.personalityScores[key] / personalityMax) * 100);
    });
    
    // حساب الذكاء
    const iqMax = 5 * 3; // 5 أسئلة لكل فئة × 3 فئات
    const totalIQScore = Object.values(appState.iqScores).reduce((a, b) => a + b, 0);
    const iqPercentage = (totalIQScore / iqMax) * 100;
    
    // تقدير معدل الذكاء (من 80 إلى 140)
    appState.finalIQ = Math.round(80 + (iqPercentage * 0.6));
}

// عرض النتائج
function displayResults() {
    // عرض نتائج الشخصية
    document.getElementById('extraversion-score').textContent = 
        appState.personalityScores.extraversion + '%';
    document.getElementById('extraversion-bar').style.width = 
        appState.personalityScores.extraversion + '%';
    
    document.getElementById('conscientiousness-score').textContent = 
        appState.personalityScores.conscientiousness + '%';
    document.getElementById('conscientiousness-bar').style.width = 
        appState.personalityScores.conscientiousness + '%';
    
    document.getElementById('openness-score').textContent = 
        appState.personalityScores.openness + '%';
    document.getElementById('openness-bar').style.width = 
        appState.personalityScores.openness + '%';
    
    document.getElementById('agreeableness-score').textContent = 
        appState.personalityScores.agreeableness + '%';
    document.getElementById('agreeableness-bar').style.width = 
        appState.personalityScores.agreeableness + '%';
    
    document.getElementById('neuroticism-score').textContent = 
        appState.personalityScores.neuroticism + '%';
    document.getElementById('neuroticism-bar').style.width = 
        appState.personalityScores.neuroticism + '%';
    
    // عرض تقدير الذكاء
    document.getElementById('iq-score').textContent = appState.finalIQ;
    
    // وصف الذكاء
    let iqDescription = '';
    if (appState.finalIQ < 90) iqDescription = 'منخفض';
    else if (appState.finalIQ < 110) iqDescription = 'متوسط';
    else if (appState.finalIQ < 130) iqDescription = 'مرتفع';
    else iqDescription = 'متفوق';
    
    document.getElementById('iq-description').textContent = iqDescription + ' - ' + 
        (appState.finalIQ < 100 ? 'قابل للتحسين' : 
         appState.finalIQ < 120 ? 'جيد جدًا' : 'ممتاز');
    
    // شريط الذكاء
    const iqFill = ((appState.finalIQ - 80) / 60) * 100;
    document.getElementById('iq-scale-fill').style.width = iqFill + '%';
    
    // عرض نقاط القوة
    displayStrengthsAndRecommendations();
}

// عرض نقاط القوة والتوصيات
function displayStrengthsAndRecommendations() {
    const strengthsList = document.getElementById('strengths-list');
    const recommendationsList = document.getElementById('recommendations-list');
    
    strengthsList.innerHTML = '';
    recommendationsList.innerHTML = '';
    
    // تحديد أعلى ثلاث نقاط قوة في الشخصية
    const personalityEntries = Object.entries(appState.personalityScores);
    personalityEntries.sort((a, b) => b[1] - a[1]);
    
    const topTraits = personalityEntries.slice(0, 3);
    
    topTraits.forEach(([trait, score]) => {
        if (score > 60 && strengths[trait]) {
            const randomStrength = strengths[trait][Math.floor(Math.random() * strengths[trait].length)];
            const li = document.createElement('li');
            li.textContent = randomStrength;
            strengthsList.appendChild(li);
        }
    });
    
    // إضافة نقاط قوة الذكاء
    const iqEntries = Object.entries(appState.iqScores);
    iqEntries.sort((a, b) => b[1] - a[1]);
    
    if (iqEntries[0][1] > 0) {
        const iqTrait = iqEntries[0][0];
        if (strengths[iqTrait]) {
            const randomStrength = strengths[iqTrait][Math.floor(Math.random() * strengths[iqTrait].length)];
            const li = document.createElement('li');
            li.textContent = randomStrength;
            strengthsList.appendChild(li);
        }
    }
    
    // التوصيات (أقل ثلاث نقاط)
    const bottomTraits = personalityEntries.slice(-2);
    
    bottomTraits.forEach(([trait, score]) => {
        if (score < 70 && recommendations[trait]) {
            const randomRec = recommendations[trait][Math.floor(Math.random() * recommendations[trait].length)];
            const li = document.createElement('li');
            li.textContent = randomRec;
            recommendationsList.appendChild(li);
        }
    });
    
    // إذا كانت التوصيات قليلة، أضف بعض العام
    if (recommendationsList.children.length < 2) {
        const generalRecs = [
            'مارس القراءة يوميًا',
            'تعلم مهارة جديدة',
            'شارك في أنشطة اجتماعية',
            'طور مهارات التفكير النقدي'
        ];
        
        const rec = generalRecs[Math.floor(Math.random() * generalRecs.length)];
        const li = document.createElement('li');
        li.textContent = rec;
        recommendationsList.appendChild(li);
    }
}

// مشاركة النتائج
function shareResults() {
    const shareText = `حصلت على ${appState.finalIQ} في اختبار الذكاء و${appState.personalityScores.extraversion}% في الانبساطية! جرب الاختبار: ${window.location.href}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'نتائج اختبار الشخصية والذكاء',
            text: shareText,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            alert('تم نسخ النتائج! يمكنك مشاركتها الآن.');
        });
    }
}

// إعادة الاختبار
function restartTest() {
    // إعادة تعيين الحالة
    appState.currentQuestion = 0;
    appState.answers = {};
    appState.personalityScores = {
        extraversion: 0,
        conscientiousness: 0,
        openness: 0,
        agreeableness: 0,
        neuroticism: 0
    };
    appState.iqScores = {
        logical: 0,
        verbal: 0,
        spatial: 0
    };
    
    // العودة لصفحة الاختبار
    pages.results.classList.remove('active');
    pages.test.classList.add('active');
    loadQuestion(0);
}

// العودة للصفحة الرئيسية
function goHome() {
    pages.results.classList.remove('active');
    pages.home.classList.add('active');
}

// بدء التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initApp);