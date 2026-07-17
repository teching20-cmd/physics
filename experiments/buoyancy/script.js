/*=========================================
    تجربة قوة الطفو في السوائل - المنطق البرمجي
=========================================*/

"use strict";

// === DATA ===
const concepts = [
    {title:'قوة الطفو', def:'القوة التي يؤثر بها السائل على الجسم المغمور فيه ويدفعه للأعلى', example:'عند محاولة غمر كرة في الماء تشعر بقوة تدفعها للأعلى', icon:'⬆️'},
    {title:'الوزن', def:'قوة جذب الأرض للجسم نحو الأسفل، ويساوي الكتلة × تسارع الجاذبية', example:'كتاب على الطاولة يضغط عليها بسبب وزنه', icon:'⬇️'},
    {title:'الكثافة', def:'كتلة وحدة الحجوم من المادة، وتقاس بـ kg/m³', example:'الحديد أكثف من الخشب لذلك قطعة حديد صغيرة أثقل من قطعة خشب بنفس الحجم', icon:'📦'},
    {title:'حجم الجسم', def:'مقدار الحيز الذي يشغله الجسم في الفراغ', example:'كرة القدم تشغل حيزاً أكبر من كرة التنس', icon:'⚽'},
    {title:'حجم السائل المزاح', def:'حجم السائل الذي يحل الجسم محله عند غمره', example:'عند نزولك في حوض الاستحمام يرتفع مستوى الماء', icon:'💧'},
    {title:'العلاقة بين الكثافة والطفو', def:'إذا كانت كثافة الجسم أقل من كثافة السائل يطفو، وإذا كانت أكبر يغوص', example:'الخشب يطفو على الماء لأن كثافته أقل', icon:'⚖️'},
    {title:'الأجسام الطافية', def:'أجسام كثافتها أقل من كثافة السائل فتبقى على السطح', example:'قطعة الفلين على سطح الماء', icon:'🟢'},
    {title:'الأجسام المعلقة', def:'أجسام كثافتها تساوي كثافة السائل فتبقى ثابتة في أي مكان', example:'بعض الأسماك تتحكم بمثانة العوم لتبقى معلقة', icon:'🟡'},
    {title:'الأجسام الغائصة', def:'أجسام كثافتها أكبر من كثافة السائل فتهبط للقاع', example:'حجر يُلقى في بركة ماء', icon:'🔴'},
    {title:'مبدأ أرخميدس', def:'قوة الطفو المؤثرة على جسم مغمور تساوي وزن السائل الذي أزاحه الجسم', example:'أرخميدس اكتشف هذا المبدأ في حوض الاستحمام', icon:'🏛️'},
];

const applications = [
    {title:'السفن', desc:'تُصمم بحجم كبير وتجويف داخلي لتقليل الكثافة المتوسطة', icon:'🚢'},
    {title:'الغواصات', desc:'تتحكم بالطفو بملء أو تفريغ خزانات الماء لتغيير كثافتها', icon:'🔱'},
    {title:'عوامات النجاة', desc:'مصنوعة من مواد خفيفة جداً لتوفير قوة طفو كبيرة', icon:'🛟'},
    {title:'المناطيد', desc:'تستخدم غازات أخف من الهواء كالهيليوم للطفو في الجو', icon:'🎈'},
    {title:'الصيد البحري', desc:'يستخدم الصيادون عوامات لإبقاء الشباك قرب السطح', icon:'🎣'},
];

const quizQuestions = [
    {q:'ما هي قوة الطفو؟', type:'mc', opts:['قوة تدفع الجسم للأعلى في السائل','قوة تسحب الجسم للأسفل','قوة تدفع الجسم أفقياً','قوة الاحتكاك'], ans:0},
    {q:'جسم كثافته أقل من كثافة السائل:', type:'mc', opts:['يغوص','يطفو','يبقى معلقاً','يتبخر'], ans:1},
    {q:'مبدأ أرخميدس ينص على أن قوة الطفو تساوي وزن السائل المزاح', type:'tf', ans:true},
    {q:'كلما زادت كثافة السائل قلّت قوة الطفو', type:'tf', ans:false},
    {q:'ما وحدة قياس قوة الطفو؟', type:'mc', opts:['كيلوجرام','نيوتن','متر','لتر'], ans:1},
    {q:'السفينة تطفو لأن:', type:'mc', opts:['مصنوعة من خشب','كثافتها المتوسطة أقل من الماء','خفيفة الوزن','صغيرة الحجم'], ans:1},
    {q:'الغواصة تغوص عندما تملأ خزاناتها بالماء', type:'tf', ans:true},
    {q:'جسم معلق في سائل يعني أن:', type:'mc', opts:['كثافته = كثافة السائل','كثافته > كثافة السائل','كثافته < كثافة السائل','وزنه = صفر'], ans:0},
    {q:'قوة الطفو في الزئبق أكبر منها في الماء لنفس الجسم', type:'tf', ans:true},
    {q:'حجم السائل المزاح يساوي:', type:'mc', opts:['وزن الجسم','حجم الجسم المغمور','كثافة الجسم','مساحة الجسم'], ans:1},
];

// === STATE ===
let currentSection = 'intro';
let labObject = null;
let challengeScore = 0;
let challengeTarget = null;
let challengeSucceeded = false;   // prevents score farming on one challenge
let quizIndex = 0;
let quizScore = 0;

// === SECTIONS ===
function showSection(id) {
    document.querySelectorAll('[id^="sec-"]').forEach(s => s.classList.add('hidden'));
    document.getElementById('sec-' + id).classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('active');
        if (b.dataset.nav === id) b.classList.add('active');
    });
    currentSection = id;
}

// === CONCEPTS ===
function renderConcepts() {
    const grid = document.getElementById('concepts-grid');
    grid.innerHTML = concepts.map((c, i) => `
        <div class="concept-card bg-slate-800 border border-slate-700 rounded-xl p-4 cursor-pointer" onclick="showConcept(${i})">
            <div class="text-3xl mb-2">${c.icon}</div>
            <h3 class="font-bold text-ocean-300">${c.title}</h3>
            <p class="text-xs text-slate-500 mt-1">اضغط للتفاصيل</p>
        </div>
    `).join('');
}

function showConcept(i) {
    const c = concepts[i];
    document.getElementById('modal-title').textContent = c.icon + ' ' + c.title;
    document.getElementById('modal-def').textContent = c.def;
    document.getElementById('modal-example').textContent = '💡 مثال: ' + c.example;
    document.getElementById('concept-modal').classList.remove('hidden');
}

// === LAB ===
const objects = {
    wood: {name:'كرة خشبية', density:600, volume:150, color:'#D97706'},
    metal: {name:'كرة معدنية', density:7800, volume:50, color:'#6B7280'},
    plastic: {name:'مكعب بلاستيكي', density:950, volume:120, color:'#3B82F6'},
    iron: {name:'مكعب حديدي', density:7874, volume:80, color:'#4B5563'},
    ship: {name:'سفينة', density:300, volume:400, color:'#DC2626'},
    cork: {name:'قطعة فلين', density:200, volume:100, color:'#FBBF24'},
};

function placeObject(type) {
    labObject = type;
    const obj = objects[type];
    document.getElementById('obj-density').value = obj.density;
    document.getElementById('obj-volume').value = obj.volume;
    updateLab();
}

function updateLab() {
    const objDensity = +document.getElementById('obj-density').value;
    const objVolume = +document.getElementById('obj-volume').value;
    const liqDensity = +document.getElementById('liq-density').value;

    document.getElementById('obj-density-val').textContent = objDensity;
    document.getElementById('obj-volume-val').textContent = objVolume;
    document.getElementById('liq-density-val').textContent = liqDensity;

    const volM3 = objVolume / 1e6;
    const mass = objDensity * volM3;
    const weight = mass * 9.8;
    const buoyancy = liqDensity * volM3 * 9.8;

    document.getElementById('calc-weight').textContent = weight.toFixed(3) + ' N';
    document.getElementById('calc-displaced').textContent = objVolume + ' cm³';
    document.getElementById('calc-buoyancy').textContent = buoyancy.toFixed(3) + ' N';

    let state, stateClass, reason;
    if (objDensity < liqDensity * 0.99) {
        state = 'يطفو ✓'; stateClass = 'text-green-400';
        reason = 'كثافة الجسم أقل من كثافة السائل، فقوة الطفو أكبر من الوزن';
    } else if (objDensity > liqDensity * 1.01) {
        state = 'يغوص ✗'; stateClass = 'text-red-400';
        reason = 'كثافة الجسم أكبر من كثافة السائل، فالوزن أكبر من قوة الطفو';
    } else {
        state = 'معلق ≈'; stateClass = 'text-yellow-400';
        reason = 'كثافة الجسم تساوي تقريباً كثافة السائل';
    }

    const stateEl = document.getElementById('calc-state');
    stateEl.textContent = state;
    stateEl.className = stateClass + ' font-bold';
    document.getElementById('calc-reason').textContent = reason;

    // Animate object in tank
    const tankObj = document.getElementById('tank-object');
    const arrows = document.getElementById('force-arrows');
    tankObj.classList.remove('hidden');
    arrows.classList.remove('hidden');

    let topPercent;
    if (objDensity < liqDensity * 0.99) topPercent = 20;
    else if (objDensity > liqDensity * 1.01) topPercent = 70;
    else topPercent = 45;

    const size = Math.max(30, Math.min(60, objVolume / 8));
    const objColor = labObject ? objects[labObject].color : '#3B82F6';
    tankObj.style.cssText = `top:${topPercent}%;left:50%;transform:translateX(-50%);width:${size}px;height:${size}px;background:${objColor};border-radius:${labObject==='wood'||labObject==='metal'||labObject==='cork'?'50%':'8px'};border:2px solid rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;font-size:10px;transition:top 1s ease`;
    tankObj.textContent = labObject ? objects[labObject].name.split(' ')[0] : '';

    arrows.style.cssText = `top:${topPercent}%;left:50%;transform:translate(-50%,-50%);width:${size}px;height:${size}px;`;
}

function changeLiquid() {
    const val = document.getElementById('liquid-type').value;
    document.getElementById('liq-density').value = val;
    updateLab();
}

// === APPLICATIONS ===
function renderApps() {
    const grid = document.getElementById('apps-grid');
    grid.innerHTML = applications.map(a => `
        <div class="bg-slate-800 border border-slate-700 rounded-xl p-5 concept-card">
            <div class="text-4xl mb-3">${a.icon}</div>
            <h3 class="font-bold text-ocean-300 mb-2">${a.title}</h3>
            <p class="text-sm text-slate-400">${a.desc}</p>
        </div>
    `).join('');
}

// === CHALLENGE ===
function newChallenge() {
    const targets = [
        {text:'اجعل الجسم يطفو في الماء', goal:'float', liq:1000},
        {text:'اجعل الجسم يغوص في الزئبق', goal:'sink', liq:13600},
        {text:'اجعل الجسم معلقاً في الماء المالح', goal:'suspend', liq:1025},
    ];
    challengeTarget = targets[Math.floor(Math.random() * targets.length)];
    document.getElementById('challenge-target').innerHTML = `<p class="font-bold text-amber-300">${challengeTarget.text}</p>`;
    document.getElementById('ch-liquid').value = challengeTarget.liq;
    document.getElementById('challenge-result').innerHTML = '';
    challengeSucceeded = false;
}

function updateChallenge() {
    const d = +document.getElementById('ch-obj-d').value;
    const v = +document.getElementById('ch-obj-v').value;
    const l = +document.getElementById('ch-liquid').value;
    document.getElementById('ch-obj-d-val').textContent = d;
    document.getElementById('ch-obj-v-val').textContent = v;

    if (!challengeTarget) return;

    let success = false;
    if (challengeTarget.goal === 'float' && d < l * 0.99) success = true;
    if (challengeTarget.goal === 'sink' && d > l * 1.01) success = true;
    if (challengeTarget.goal === 'suspend' && d >= l * 0.99 && d <= l * 1.01) success = true;

    const res = document.getElementById('challenge-result');
    if (success) {
        if (!challengeSucceeded) {
            challengeSucceeded = true;
            challengeScore++;
            document.getElementById('challenge-score').textContent = challengeScore;
        }
        res.innerHTML = '<p class="text-green-400 font-bold text-lg">🎉 أحسنت! نجحت! اضغط "تحدي جديد" للمتابعة.</p>';
    } else {
        res.innerHTML = '<p class="text-slate-400 text-sm">حاول مرة أخرى...</p>';
    }
}

// === QUIZ ===
function renderQuestion() {
    const q = quizQuestions[quizIndex];
    const container = document.getElementById('quiz-container');
    document.getElementById('q-num').textContent = quizIndex + 1;
    document.getElementById('quiz-next').classList.add('hidden');

    let html = `<p class="text-lg font-bold mb-4">${q.q}</p>`;
    if (q.type === 'mc') {
        html += q.opts.map((o, i) => `<button onclick="answerQuiz(${i})" class="quiz-opt block w-full text-right p-3 mb-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition border border-slate-600">${o}</button>`).join('');
    } else {
        html += `<div class="flex gap-3"><button onclick="answerQuiz(true)" class="quiz-opt flex-1 p-3 bg-green-900/30 hover:bg-green-800/40 border border-green-500/30 rounded-lg font-bold">صح ✓</button><button onclick="answerQuiz(false)" class="quiz-opt flex-1 p-3 bg-red-900/30 hover:bg-red-800/40 border border-red-500/30 rounded-lg font-bold">خطأ ✗</button></div>`;
    }
    container.innerHTML = html;
}

function answerQuiz(answer) {
    const q = quizQuestions[quizIndex];
    const correct = answer === q.ans;
    if (correct) quizScore++;
    document.getElementById('q-score').textContent = quizScore;

    // Disable buttons
    document.querySelectorAll('.quiz-opt').forEach(b => {
        b.disabled = true;
        b.classList.add('opacity-50', 'cursor-not-allowed');
    });

    const container = document.getElementById('quiz-container');
    container.innerHTML += `<div class="mt-3 p-3 rounded-lg ${correct ? 'bg-green-900/30 border border-green-500/30' : 'bg-red-900/30 border border-red-500/30'}"><p class="font-bold ${correct ? 'text-green-400' : 'text-red-400'}">${correct ? 'إجابة صحيحة! 🎉' : 'إجابة خاطئة'}</p></div>`;

    if (quizIndex < quizQuestions.length - 1) {
        document.getElementById('quiz-next').classList.remove('hidden');
    } else {
        document.getElementById('quiz-final').classList.remove('hidden');
        document.getElementById('quiz-final').innerHTML = `<p class="text-2xl font-bold text-ocean-300 mb-2">انتهى الاختبار!</p><p class="text-lg">حصلت على <span class="text-amber-400 font-bold">${quizScore}</span> من 10</p><p class="mt-2 text-sm text-slate-400">${quizScore >= 8 ? 'ممتاز! أداء رائع 🌟' : quizScore >= 5 ? 'جيد! واصل التعلم 📚' : 'حاول مراجعة الدرس وإعادة الاختبار 💪'}</p><button onclick="resetQuiz()" class="mt-3 px-4 py-2 bg-ocean-600 rounded-lg font-bold">إعادة الاختبار</button>`;
    }
}

function nextQuestion() {
    quizIndex++;
    renderQuestion();
}

function resetQuiz() {
    quizIndex = 0;
    quizScore = 0;
    document.getElementById('q-score').textContent = 0;
    document.getElementById('quiz-final').classList.add('hidden');
    renderQuestion();
}

// === INIT ===
renderConcepts();
renderApps();
updateLab();
newChallenge();
renderQuestion();
