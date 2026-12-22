// ============================================================
// ENGLISH 7 - 25 RANDOM PRACTICE TESTS (GLOBAL SUCCESS: UNIT 1 - 6)
// Duration: 60 minutes | Word Form from Grade 7 Word List (20 roots)
// ============================================================
(function () {
    const WORD_FORM_POOL = [
        { root: 'compose', q: 'The famous ________ spent three years writing this symphony. (compose)', answer: ['composer'], display: 'composer', explain: 'Sau "famous" cần danh từ chỉ người → composer.' },
        { root: 'compose', q: 'She loves to ________ folk songs in her free time. (compose)', answer: ['compose'], display: 'compose', explain: 'Sau "to" cần động từ nguyên mẫu → compose.' },
        { root: 'compose', q: 'That piano ________ won first prize at the school festival. (compose)', answer: ['composition'], display: 'composition', explain: 'Sau "piano" cần danh từ chỉ tác phẩm → composition.' },
        { root: 'perform', q: 'The students gave a brilliant ________ on Teachers’ Day. (perform)', answer: ['performance'], display: 'performance', explain: 'Sau "a brilliant" cần danh từ → performance.' },
        { root: 'perform', q: 'Every ________ on stage wore traditional costumes. (perform)', answer: ['performer'], display: 'performer', explain: 'Sau "Every" làm chủ ngữ chỉ người → performer.' },
        { root: 'photography', q: 'My brother joined the school ________ club last month. (photography)', answer: ['photography'], display: 'photography', explain: 'Danh từ ghép "photography club" → photography.' },
        { root: 'photography', q: 'A professional ________ took pictures at our charity fair. (photography)', answer: ['photographer'], display: 'photographer', explain: 'Danh từ chỉ người làm nghề chụp ảnh → photographer.' },
        { root: 'photography', q: 'She has a ________ memory and remembers every detail. (photography)', answer: ['photographic'], display: 'photographic', explain: 'Trước danh từ "memory" cần tính từ → photographic.' },
        { root: 'origin', q: 'Historians are studying the ________ of water puppetry. (origin)', answer: ['origin'], display: 'origin', explain: 'Sau "the" và trước "of" cần danh từ → origin.' },
        { root: 'origin', q: 'This is the ________ painting, not a copy. (origin)', answer: ['original'], display: 'original', explain: 'Trước danh từ "painting" cần tính từ → original.' },
        { root: 'origin', q: '________, this dish came from northern Viet Nam. (origin)', answer: ['originally'], display: 'originally', explain: 'Đầu câu trước dấu phẩy cần trạng từ → originally.' },
        { root: 'art', q: 'The young ________ painted a mural for the community center. (art)', answer: ['artist'], display: 'artist', explain: 'Danh từ chỉ người → artist.' },
        { root: 'art', q: 'Making pottery requires patience and ________ skill. (art)', answer: ['artistic'], display: 'artistic', explain: 'Trước danh từ "skill" cần tính từ → artistic.' },
        { root: 'music', q: 'He dreams of becoming a classical ________. (music)', answer: ['musician'], display: 'musician', explain: 'Danh từ chỉ người → musician.' },
        { root: 'music', q: 'We watched a lively ________ theater show last weekend. (music)', answer: ['musical'], display: 'musical', explain: 'Trước "theater" cần tính từ → musical.' },
        { root: 'science', q: 'Marie Curie was a world-famous ________. (science)', answer: ['scientist'], display: 'scientist', explain: 'Danh từ chỉ người → scientist.' },
        { root: 'science', q: 'We need ________ evidence to support our project. (science)', answer: ['scientific'], display: 'scientific', explain: 'Trước danh từ "evidence" cần tính từ → scientific.' },
        { root: 'relax', q: 'Listening to acoustic guitar is very ________ after school. (relax)', answer: ['relaxing'], display: 'relaxing', explain: 'Miêu tả hoạt động/trải nghiệm → relaxing.' },
        { root: 'relax', q: 'After finishing the exam, everyone felt ________. (relax)', answer: ['relaxed'], display: 'relaxed', explain: 'Miêu tả cảm xúc của người → relaxed.' },
        { root: 'relax', q: 'Yoga is a great way for ________. (relax)', answer: ['relaxation'], display: 'relaxation', explain: 'Sau giới từ "for" cần danh từ → relaxation.' },
        { root: 'tradition', q: 'Chung cake is a ________ food during Tet in Viet Nam. (tradition)', answer: ['traditional'], display: 'traditional', explain: 'Trước danh từ "food" cần tính từ → traditional.' },
        { root: 'tradition', q: '________, villagers gather at the communal house in spring. (tradition)', answer: ['traditionally'], display: 'traditionally', explain: 'Trạng từ đứng đầu câu → traditionally.' },
        { root: 'impress', q: 'The charity concert made a strong ________ on the audience. (impress)', answer: ['impression'], display: 'impression', explain: 'Sau "a strong" cần danh từ → impression.' },
        { root: 'impress', q: 'The students built an ________ robot for the fair. (impress)', answer: ['impressive'], display: 'impressive', explain: 'Trước danh từ "robot" → impressive.' },
        { root: 'impress', q: 'We were all ________ by her kindness. (impress)', answer: ['impressed'], display: 'impressed', explain: 'Sau "were all" chỉ cảm xúc → impressed.' },
        { root: 'prepare', q: 'Careful ________ helps volunteers run the campaign smoothly. (prepare)', answer: ['preparation'], display: 'preparation', explain: 'Sau tính từ "Careful" cần danh từ → preparation.' },
        { root: 'prepare', q: 'Don’t go camping ________; bring water and a map. (prepare)', answer: ['unprepared'], display: 'unprepared', explain: 'Ngữ cảnh phủ định → unprepared.' },
        { root: 'foreign', q: 'Many ________ love trying Vietnamese street food. (foreign)', answer: ['foreigners'], display: 'foreigners', explain: 'Sau "Many" cần danh từ số nhiều chỉ người → foreigners.' },
        { root: 'bone', q: 'Mom bought ________ fish so my little brother can eat safely. (bone)', answer: ['boneless'], display: 'boneless', explain: 'Trước "fish" mang nghĩa không xương → boneless.' },
        { root: 'taste', q: 'This noodle soup is really ________ and hot. (taste)', answer: ['tasty'], display: 'tasty', explain: 'Sau "is really" cần tính từ → tasty.' },
        { root: 'taste', q: 'Without salt or herbs, the broth tasted ________. (taste)', answer: ['tasteless'], display: 'tasteless', explain: 'Ngữ cảnh nhạt, không vị → tasteless.' },
        { root: 'vary', q: 'Our canteen serves a wide ________ of healthy lunches. (vary)', answer: ['variety'], display: 'variety', explain: 'Cụm "a wide variety of" → variety.' },
        { root: 'vary', q: 'Students from ________ schools joined the clean-up day. (vary)', answer: ['various'], display: 'various', explain: 'Trước danh từ số nhiều "schools" → various.' },
        { root: 'common', q: 'It is ________ to see snow in southern Viet Nam. (common)', answer: ['uncommon'], display: 'uncommon', explain: 'Hiếm gặp → uncommon.' },
        { root: 'common', q: 'Green tea is ________ drunk after meals here. (common)', answer: ['commonly'], display: 'commonly', explain: 'Trạng từ bổ nghĩa cho "is drunk" → commonly.' },
        { root: 'special', q: 'Com Lang Vong is a famous ________ of Ha Noi. (special)', answer: ['specialty', 'speciality'], display: 'specialty / speciality', explain: 'Danh từ chỉ đặc sản → specialty/speciality.' },
        { root: 'special', q: 'A nutrition ________ gave us advice on balanced diets. (special)', answer: ['specialist'], display: 'specialist', explain: 'Danh từ chỉ chuyên gia → specialist.' },
        { root: 'type', q: 'Pho is a ________ breakfast dish in Viet Nam. (type)', answer: ['typical'], display: 'typical', explain: 'Trước "breakfast dish" → typical.' },
        { root: 'busy', q: 'The workers were ________ packing books for rural children. (busy)', answer: ['busily'], display: 'busily', explain: 'Trạng từ bổ nghĩa → busily.' },
        { root: 'describe', q: 'Please write a short ________ of your favorite festival. (describe)', answer: ['description'], display: 'description', explain: 'Sau "a short" cần danh từ → description.' },
        { root: 'describe', q: 'She gave a very ________ account of the volunteer trip. (describe)', answer: ['descriptive'], display: 'descriptive', explain: 'Trước danh từ "account" → descriptive.' }
    ];

    const PASSAGES = [
        {
            cloze: {
                text: 'Joining community service helps students grow in many ways. First, you can (1) ________ old books, clothes, or toys for children in need. Second, working in a team teaches you how to share ideas and respect others. Last month, our class (2) ________ a book fair at school and raised enough money to buy dictionaries for a mountain village. Even a small (3) ________ can bring big smiles. Whenever you take (4) ________ in a local project, you also learn to manage time and stay confident.',
                blanks: [
                    { options: ['donate', 'borrow', 'waste', 'hide'], answer: 0 },
                    { options: ['organized', 'forgot', 'canceled', 'broke'], answer: 0 },
                    { options: ['donation', 'noise', 'argument', 'delay'], answer: 0 },
                    { options: ['part', 'place', 'care', 'turns'], answer: 0 }
                ]
            },
            reading: {
                title: 'Healthy Habits & Community Spirit (Units 1–6)',
                text: 'Many secondary students in Viet Nam balance schoolwork, hobbies, and volunteering. Minh plays badminton three times a week to stay fit and eats plenty of vegetables. On Sundays, he helps his club clean up the neighborhood park and tutor younger pupils. Teachers say students who join clubs and eat well usually concentrate better in class and feel less stressed before exams.',
                mcq: [
                    { q: 'Which statement is NOT true according to the passage?', options: ['Minh plays badminton three times a week.', 'Minh helps clean up the park on Sundays.', 'Minh never eats vegetables.', 'Joining clubs can help reduce stress.'], answer: 2 },
                    { q: 'What does the word "they" / "who" in the passage refer to?', options: ['Park visitors', 'Students who join clubs and eat well', 'Badminton coaches', 'School principals'], answer: 1 }
                ],
                tf: [
                    { text: 'Minh balances hobbies, health, and volunteering.', answer: true },
                    { text: 'Minh only tutors older university students.', answer: false },
                    { text: 'Teachers notice better concentration among active students.', answer: true },
                    { text: 'Volunteering makes Minh skip his schoolwork.', answer: false }
                ]
            }
        },
        {
            cloze: {
                text: 'Food and music are two bridges that connect cultures. In Viet Nam, street food is as (1) ________ as home cooking in many families. When visitors come (2) ________ Hue or Ha Noi, they often try local noodles and listen to traditional performances. You should (3) ________ fresh ingredients and cook with less oil for a healthier life. A (4) ________ meal shared with friends always makes a trip unforgettable.',
                blanks: [
                    { options: ['popular', 'empty', 'noisy', 'expensive'], answer: 0 },
                    { options: ['to', 'on', 'at', 'with'], answer: 0 },
                    { options: ['choose', 'throw', 'burn', 'lose'], answer: 0 },
                    { options: ['delicious', 'bitter', 'spoiled', 'raw'], answer: 0 }
                ]
            },
            reading: {
                title: 'A School Heritage & Music Day',
                text: 'Last Friday, Grade 7 students hosted a Heritage and Music Day covering Units 4 to 6. Visitors tasted traditional snacks, viewed photography exhibitions, and learned about historic temples. The event was not as crowded as a city festival, yet everyone enjoyed the friendly atmosphere. By the end of the afternoon, the school raised funds for library books.',
                mcq: [
                    { q: 'What is the passage mainly about?', options: ['A school Heritage and Music Day', 'How to build a museum', 'A football tournament', 'Buying a new laptop'], answer: 0 },
                    { q: 'What did the school use the raised funds for?', options: ['Library books', 'New buses', 'Uniforms for adults', 'Movie tickets'], answer: 0 }
                ],
                tf: [
                    { text: 'The event took place last Friday.', answer: true },
                    { text: 'There were no photography exhibitions.', answer: false },
                    { text: 'The atmosphere was friendly.', answer: true },
                    { text: 'The event was more crowded than a city festival.', answer: false }
                ]
            }
        }
    ];

    const SENTENCE_SETS = [
        {
            reorder: [
                { parts: ['We organized / a charity fair / at school / to raise money / for poor families.'], answer: 'We organized a charity fair at school to raise money for poor families.' },
                { parts: ['Our club / collected old books / last month / for children in need.'], answer: 'Our club collected old books last month for children in need.' }
            ],
            rewrite: [
                { prompt: 'Lan is kind, and she is also helpful. (both ... and)', answer: 'Lan is both kind and helpful.' },
                { prompt: 'My brother likes collecting stamps. (interested)', answer: 'My brother is interested in collecting stamps.' },
                { prompt: 'The school looks after homeless pets every year. (care)', answer: 'The school takes care of homeless pets every year.' },
                { prompt: 'Did you join the music club last term? (part)', answer: 'Did you take part in the music club last term?' }
            ]
        },
        {
            reorder: [
                { parts: ['This museum / is not / as old as / the temple / in our town.'], answer: 'This museum is not as old as the temple in our town.' },
                { parts: ['She / has / a lot of / paintings / in her room.'], answer: 'She has a lot of paintings in her room.' }
            ],
            rewrite: [
                { prompt: 'Pho is different from bun bo in flavor. (same)', answer: 'Pho does not have the same flavor as bun bo.' },
                { prompt: 'He spends two hours doing homework every evening. (takes)', answer: 'It takes him two hours to do homework every evening.' },
                { prompt: 'Let’s donate warm coats to children in the mountains. (why)', answer: 'Why don’t we donate warm coats to children in the mountains?' },
                { prompt: 'My hobby is different from yours. (like)', answer: 'My hobby is not like yours.' }
            ]
        }
    ];

    const CORE_MCQ = [
        { tag: 'Unit 1 - Pronunciation', q: 'Which word has the underlined part pronounced differently? (worked / helped / donated / washed)', options: ['worked', 'helped', 'donated', 'washed'], answer: 2, whyRight: 'donated phát âm /ɪd/, các từ còn lại /t/.', whyWrong: 'Nhớ quy tắc đuôi -ed.' },
        { tag: 'Unit 2 - Health', q: 'You should eat more fruit and vegetables to stay ________.', options: ['healthy', 'health', 'healthily', 'unhealthy'], answer: 0, whyRight: 'Sau "stay" cần tính từ healthy.', whyWrong: 'Không dùng trạng từ sau stay.' },
        { tag: 'Unit 3 - Community', q: 'We ________ old clothes to homeless people last Sunday.', options: ['donate', 'donated', 'are donating', 'will donate'], answer: 1, whyRight: 'Có "last Sunday" → quá khứ đơn donated.', whyWrong: 'Sai thì động từ.' },
        { tag: 'Unit 4 - Music & Arts', q: 'Classical music is not ________ pop music for some teenagers.', options: ['as exciting as', 'more exciting', 'exciting than', 'most exciting'], answer: 0, whyRight: 'So sánh không bằng: not as + adj + as.', whyWrong: 'Sai cấu trúc so sánh.' },
        { tag: 'Unit 5 - Food & Drink', q: 'How ________ apples do we need for this pie?', options: ['much', 'many', 'little', 'few'], answer: 1, whyRight: 'apples đếm được số nhiều → many.', whyWrong: 'much dùng cho không đếm được.' },
        { tag: 'Unit 6 - First University', q: 'The Temple of Literature is ________ in Ha Noi.', options: ['locate', 'located', 'locating', 'location'], answer: 1, whyRight: 'Bị động: is located.', whyWrong: 'Sai dạng động từ.' },
        { tag: 'Unit 2 - Speaking', q: 'A: "I have a sore throat." — B: "________"', options: ['You should drink warm water.', 'Yes, I’d love to.', 'That’s a great museum.', 'No, I don’t.'], answer: 0, whyRight: 'Lời khuyên sức khỏe phù hợp.', whyWrong: 'Không khớp ngữ cảnh.' },
        { tag: 'Unit 3 - Collocation', q: 'Our club often ________ litter along the beach.', options: ['picks up', 'turns off', 'looks for', 'gives up'], answer: 0, whyRight: 'pick up litter = nhặt rác.', whyWrong: 'Sai cụm động từ.' },
        { tag: 'Unit 5 - Quantifiers', q: 'There isn’t ________ milk left in the fridge.', options: ['some', 'any', 'many', 'few'], answer: 1, whyRight: 'Câu phủ định dùng any.', whyWrong: 'some thường dùng ở câu khẳng định.' },
        { tag: 'Unit 6 - Prepositions', q: 'Classes start ________ 7:00 a.m. every weekday.', options: ['in', 'on', 'at', 'of'], answer: 2, whyRight: 'Giờ cụ thể dùng at.', whyWrong: 'on cho ngày, in cho tháng/năm.' }
    ];

    const SIGNS = [
        { title: 'NO LITTERING — KEEP OUR SCHOOL GREEN', q: 'What does the sign mean?', options: ['Do not throw trash on the ground.', 'Bring pets to class.', 'Leave bicycles in the hall.', 'Close the library.'], answer: 0 },
        { title: 'DONATION BOX — BOOKS & UNIFORMS (UNTIL DEC 30)', q: 'What should students do?', options: ['Donate books or uniforms before Dec 30.', 'Buy snacks from the box.', 'Take books home for free.', 'Wait until next year.'], answer: 0 }
    ];

    function seededRandom(seed) {
        let s = seed % 2147483647;
        if (s <= 0) s += 2147483646;
        return () => {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    function pickWithSeed(arr, count, rand) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy.slice(0, Math.min(count, copy.length));
    }

    function buildExam(examNumber) {
        const rand = seededRandom(examNumber * 7919 + 104729);
        const mcq = CORE_MCQ.map((item, idx) => ({
            ...item,
            q: `[Đề ${examNumber}] ${item.q}`,
            id: `mcq-${idx}`
        }));
        const passageSet = PASSAGES[(examNumber - 1) % PASSAGES.length];
        const sentenceSet = SENTENCE_SETS[(examNumber - 1) % SENTENCE_SETS.length];
        const wordForms = pickWithSeed(WORD_FORM_POOL, 6, rand);
        const signs = SIGNS.map((s, idx) => ({ ...s, id: `sign-${idx}` }));

        return {
            examNumber,
            title: `Đề kiểm tra Tiếng Anh 7 #${String(examNumber).padStart(2, '0')}`,
            durationMinutes: 60,
            units: 'Global Success 7 — Units 1 to 6',
            mcq,
            signs,
            cloze: passageSet.cloze,
            reading: passageSet.reading,
            wordForms,
            reorder: sentenceSet.reorder,
            rewrite: sentenceSet.rewrite
        };
    }

    const ENGLISH_EXAMS_25 = Array.from({ length: 25 }, (_, i) => buildExam(i + 1));

    let activeEnglishExam = null;
    let engTimerId = null;
    let engSecondsLeft = 60 * 60;
    let engSubmitted = false;

    function formatClock(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function stopEngTimer() {
        if (engTimerId) {
            clearInterval(engTimerId);
            engTimerId = null;
        }
    }

    function startRandomEnglishExam() {
        stopEngTimer();
        engSubmitted = false;
        const idx = Math.floor(Math.random() * ENGLISH_EXAMS_25.length);
        activeEnglishExam = ENGLISH_EXAMS_25[idx];
        engSecondsLeft = activeEnglishExam.durationMinutes * 60;

        const timerContainer = document.getElementById('header-timer-container');
        const timerDisplay = document.getElementById('timer-display');
        if (timerContainer && timerDisplay) {
            timerContainer.classList.remove('hidden');
            timerContainer.classList.add('flex');
            timerDisplay.textContent = formatClock(engSecondsLeft);
        }

        engTimerId = setInterval(() => {
            if (engSubmitted) return;
            engSecondsLeft--;
            if (timerDisplay) timerDisplay.textContent = formatClock(Math.max(0, engSecondsLeft));
            if (engSecondsLeft <= 0) {
                stopEngTimer();
                gradeEnglishExam(true);
            }
        }, 1000);

        renderEnglishExamView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderEnglishExamView() {
        const exam = activeEnglishExam;
        if (!exam) return;

        document.getElementById('intro-view')?.classList.add('hidden');
        document.getElementById('result-view')?.classList.add('hidden');
        const examView = document.getElementById('exam-view');
        if (!examView) return;
        examView.classList.remove('hidden');

        const letters = ['A', 'B', 'C', 'D'];
        examView.innerHTML = `
            <div class="space-y-6 fade-in">
                <div class="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">${exam.units} • 60 phút</span>
                        <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">${exam.title}</h2>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        <button type="button" onclick="startRandomEnglishExam()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold">🎲 Đề ngẫu nhiên khác</button>
                        <button type="button" onclick="gradeEnglishExam(false)" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold">Nộp bài</button>
                    </div>
                </div>

                <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
                    <h3 class="font-extrabold text-slate-900">I. Multiple Choice (10 câu)</h3>
                    ${exam.mcq.map((q, i) => `
                        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                            <p class="text-sm font-semibold text-slate-900 mb-2">${i + 1}. ${q.q} <span class="text-xs text-indigo-600">[${q.tag}]</span></p>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                ${q.options.map((op, oi) => `
                                    <label class="flex items-center gap-2 text-sm cursor-pointer">
                                        <input type="radio" name="e-mcq-${i}" value="${oi}" class="accent-indigo-600">
                                        <span><strong>${letters[oi]}.</strong> ${op}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
                    <h3 class="font-extrabold text-slate-900">II. Signs & Notices</h3>
                    ${exam.signs.map((s, i) => `
                        <div class="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2">
                            <p class="text-xs font-extrabold tracking-wide text-amber-900">[${s.title}]</p>
                            <p class="text-sm font-semibold text-slate-900">${s.q}</p>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                ${s.options.map((op, oi) => `
                                    <label class="flex items-center gap-2 text-sm cursor-pointer">
                                        <input type="radio" name="e-sign-${i}" value="${oi}" class="accent-amber-600">
                                        <span><strong>${letters[oi]}.</strong> ${op}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
                    <h3 class="font-extrabold text-slate-900">III. Cloze Test</h3>
                    <p class="text-sm text-slate-700 leading-relaxed">${exam.cloze.text}</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        ${exam.cloze.blanks.map((b, i) => `
                            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                                <p class="text-xs font-bold text-slate-700 mb-1.5">Chỗ trống (${i + 1})</p>
                                <div class="flex flex-wrap gap-2">
                                    ${b.options.map((op, oi) => `
                                        <label class="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer">
                                            <input type="radio" name="e-cloze-${i}" value="${oi}" class="accent-indigo-600">
                                            <span>${letters[oi]}. ${op}</span>
                                        </label>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
                    <h3 class="font-extrabold text-slate-900">IV. Reading Comprehension</h3>
                    <p class="text-sm font-bold text-indigo-900">${exam.reading.title}</p>
                    <p class="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl">${exam.reading.text}</p>
                    ${exam.reading.mcq.map((q, i) => `
                        <div class="space-y-1.5">
                            <p class="text-sm font-semibold text-slate-900">${i + 1}. ${q.q}</p>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                ${q.options.map((op, oi) => `
                                    <label class="flex items-center gap-2 text-sm cursor-pointer">
                                        <input type="radio" name="e-rmcq-${i}" value="${oi}" class="accent-indigo-600">
                                        <span><strong>${letters[oi]}.</strong> ${op}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                    <div class="space-y-2 pt-2 border-t border-slate-100">
                        ${exam.reading.tf.map((t, i) => `
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50">
                                <span class="text-sm text-slate-800">${t.text}</span>
                                <div class="flex gap-3 shrink-0">
                                    <label class="text-xs font-bold"><input type="radio" name="e-rtf-${i}" value="true"> True</label>
                                    <label class="text-xs font-bold"><input type="radio" name="e-rtf-${i}" value="false"> False</label>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
                    <h3 class="font-extrabold text-slate-900">V. Word Form (Grade 7 Word List)</h3>
                    ${exam.wordForms.map((w, i) => `
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
                            <span class="text-sm font-medium text-slate-900">${i + 1}. ${w.q}</span>
                            <input type="text" id="e-wf-${i}" placeholder="Word form..." class="w-full sm:w-52 px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold">
                        </div>
                    `).join('')}
                </div>

                <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
                    <h3 class="font-extrabold text-slate-900">VI. Sentence Rearrangement & Rewrite</h3>
                    ${exam.reorder.map((r, i) => `
                        <div class="space-y-1">
                            <p class="text-xs font-bold text-slate-600">Sắp xếp ${i + 1}: ${r.parts.join(' / ')}</p>
                            <input type="text" id="e-re-${i}" placeholder="Viết câu hoàn chỉnh..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm">
                        </div>
                    `).join('')}
                    ${exam.rewrite.map((r, i) => `
                        <div class="space-y-1">
                            <p class="text-xs font-bold text-slate-600">Viết lại ${i + 1}: ${r.prompt}</p>
                            <input type="text" id="e-rw-${i}" placeholder="Viết lại câu..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm">
                        </div>
                    `).join('')}
                </div>

                <div class="flex justify-end pb-8">
                    <button type="button" onclick="gradeEnglishExam(false)" class="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-md">
                        ✅ Nộp bài ${exam.title}
                    </button>
                </div>
            </div>
        `;
    }

    function normEng(s) {
        return (s || '').toLowerCase().replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim();
    }

    function gradeEnglishExam(isTimeUp) {
        if (!activeEnglishExam || engSubmitted) return;
        engSubmitted = true;
        stopEngTimer();
        document.getElementById('header-timer-container')?.classList.add('hidden');

        const exam = activeEnglishExam;
        let correct = 0;
        let total = 0;

        exam.mcq.forEach((q, i) => {
            total++;
            const v = document.querySelector(`input[name="e-mcq-${i}"]:checked`)?.value;
            if (v !== undefined && Number(v) === q.answer) correct++;
        });
        exam.signs.forEach((s, i) => {
            total++;
            const v = document.querySelector(`input[name="e-sign-${i}"]:checked`)?.value;
            if (v !== undefined && Number(v) === s.answer) correct++;
        });
        exam.cloze.blanks.forEach((b, i) => {
            total++;
            const v = document.querySelector(`input[name="e-cloze-${i}"]:checked`)?.value;
            if (v !== undefined && Number(v) === b.answer) correct++;
        });
        exam.reading.mcq.forEach((q, i) => {
            total++;
            const v = document.querySelector(`input[name="e-rmcq-${i}"]:checked`)?.value;
            if (v !== undefined && Number(v) === q.answer) correct++;
        });
        exam.reading.tf.forEach((t, i) => {
            total++;
            const v = document.querySelector(`input[name="e-rtf-${i}"]:checked`)?.value;
            if (v !== undefined && (v === 'true') === t.answer) correct++;
        });

        const wfDetails = exam.wordForms.map((w, i) => {
            total++;
            const raw = (document.getElementById(`e-wf-${i}`)?.value || '').trim();
            const ok = raw !== '' && w.answer.some(a => normEng(a) === normEng(raw));
            if (ok) correct++;
            return { ...w, raw, ok };
        });

        exam.reorder.forEach((r, i) => {
            total++;
            const raw = document.getElementById(`e-re-${i}`)?.value || '';
            if (normEng(raw) === normEng(r.answer)) correct++;
        });
        exam.rewrite.forEach((r, i) => {
            total++;
            const raw = document.getElementById(`e-rw-${i}`)?.value || '';
            if (normEng(raw) && normEng(raw).includes(normEng(r.answer).slice(0, 12))) correct++;
        });

        const score10 = Math.round((correct / total) * 1000) / 100;

        document.getElementById('exam-view')?.classList.add('hidden');
        const resView = document.getElementById('result-view');
        if (!resView) return;
        resView.classList.remove('hidden');

        resView.innerHTML = `
            <div class="space-y-6 fade-in">
                <div class="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-md">
                    <p class="text-xs font-bold uppercase opacity-90">${isTimeUp ? 'Hết giờ làm bài' : 'Đã nộp bài'} • ${exam.title}</p>
                    <h2 class="text-3xl font-extrabold mt-1">Điểm: ${score10.toFixed(2).replace('.', ',')} / 10</h2>
                    <p class="text-sm opacity-90 mt-1">Đúng ${correct} / ${total} mục • Thời gian: 60 phút</p>
                    <div class="flex flex-wrap gap-2.5 mt-5">
                        <button type="button" onclick="startRandomEnglishExam()" class="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm">🎲 Làm đề ngẫu nhiên khác (1/25)</button>
                        <button type="button" onclick="selectSubject('cong-nghe')" class="px-5 py-2.5 rounded-xl bg-white/20 text-white font-bold text-sm">← Về các môn khác</button>
                    </div>
                </div>

                <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
                    <h3 class="font-extrabold text-slate-900">Đáp án Word Form (Grade 7 Word List)</h3>
                    ${wfDetails.map((d, idx) => `
                        <div class="p-3 rounded-xl border ${d.ok ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'} text-sm">
                            <p class="font-semibold">${idx + 1}. ${d.q}</p>
                            <p class="text-xs mt-1">Bạn nhập: <strong>${d.raw || '(Trống)'}</strong> • Đáp án: <strong class="text-emerald-700">${d.display}</strong></p>
                            <p class="text-xs text-slate-600 mt-0.5">${d.explain}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderEnglishTestHub() {
        document.querySelectorAll('.subject-tab').forEach(btn => {
            if (btn.id === 'tab-tieng-anh-25') {
                btn.className = 'subject-tab shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 border bg-indigo-600 text-white border-indigo-600 shadow-sm';
            } else {
                btn.className = 'subject-tab shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 border bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200';
            }
        });

        stopEngTimer();
        document.getElementById('header-timer-container')?.classList.add('hidden');
        document.getElementById('exam-view')?.classList.add('hidden');
        document.getElementById('result-view')?.classList.add('hidden');

        const intro = document.getElementById('intro-view');
        if (!intro) return;
        intro.classList.remove('hidden');
        intro.innerHTML = `
            <div class="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div class="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 sm:p-8 text-white">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3">
                        <span>🎲 25 đề ngẫu nhiên</span>
                        <span>•</span>
                        <span>⏱️ 60 phút</span>
                        <span>•</span>
                        <span>Units 1–6</span>
                    </div>
                    <h2 class="text-2xl sm:text-3xl font-extrabold">📝 Đề kiểm tra Tiếng Anh 7 (25 đề)</h2>
                    <p class="text-white/90 mt-2 text-sm sm:text-base">Mỗi lần bấm kiểm tra, hệ thống chọn ngẫu nhiên 1 trong 25 đề (Word Form dùng từ vựng Grade 7 Word List).</p>
                </div>
                <div class="p-6 sm:p-8 space-y-5">
                    <ul class="space-y-2 text-sm text-slate-700">
                        <li>• Bao gồm: Trắc nghiệm, Biển báo/Thông báo, Điền đoạn văn, Đọc hiểu, <strong>Word Form (Grade 7)</strong>, Sắp xếp & Viết lại câu.</li>
                        <li>• Đồng hồ đếm ngược <strong>60:00</strong>, tự động nộp khi hết giờ.</li>
                    </ul>
                    <button type="button" onclick="startRandomEnglishExam()" class="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-md transition">
                        🎲 Bắt đầu kiểm tra (Random 1 / 25 đề — 60')
                    </button>
                </div>
            </div>
        `;
    }

    window.ENGLISH_EXAMS_25 = ENGLISH_EXAMS_25;
    window.renderEnglishTestHub = renderEnglishTestHub;
    window.startRandomEnglishExam = startRandomEnglishExam;
    window.gradeEnglishExam = gradeEnglishExam;
})();
