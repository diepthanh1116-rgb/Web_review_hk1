// ============================================================
// ENGLISH 7 - 25 RANDOM PRACTICE TESTS (PAPER-STYLE FORMAT)
// Duration: 60 minutes | Global Success Units 1 - 6
// ============================================================
(function () {
    const WORD_FORM_POOL = [
        { root: 'compose', q: 'The famous ________ spent three years writing this symphony. (compose)', answer: ['composer'], display: 'composer', explain: 'Sau "famous" cần danh từ chỉ người → composer.' },
        { root: 'compose', q: 'She loves to ________ folk songs in her free time. (compose)', answer: ['compose'], display: 'compose', explain: 'Sau "to" cần động từ nguyên mẫu → compose.' },
        { root: 'compose', q: 'That piano ________ won first prize at the school festival. (compose)', answer: ['composition'], display: 'composition', explain: 'Danh từ chỉ tác phẩm → composition.' },
        { root: 'perform', q: 'The students gave a brilliant ________ on Teachers’ Day. (perform)', answer: ['performance'], display: 'performance', explain: 'Sau "a brilliant" cần danh từ → performance.' },
        { root: 'perform', q: 'Every ________ on stage wore traditional costumes. (perform)', answer: ['performer'], display: 'performer', explain: 'Danh từ chỉ người biểu diễn → performer.' },
        { root: 'photography', q: 'My brother joined the school ________ club last month. (photography)', answer: ['photography'], display: 'photography', explain: 'Danh từ ghép photography club → photography.' },
        { root: 'photography', q: 'A professional ________ took pictures at our charity fair. (photography)', answer: ['photographer'], display: 'photographer', explain: 'Người chụp ảnh → photographer.' },
        { root: 'photography', q: 'She has a ________ memory and remembers every detail. (photography)', answer: ['photographic'], display: 'photographic', explain: 'Tính từ trước memory → photographic.' },
        { root: 'origin', q: 'Historians are studying the ________ of water puppetry. (origin)', answer: ['origin'], display: 'origin', explain: 'Sau "the" và trước "of" → origin.' },
        { root: 'origin', q: 'This is the ________ painting, not a copy. (origin)', answer: ['original'], display: 'original', explain: 'Tính từ trước painting → original.' },
        { root: 'origin', q: '________, this dish came from northern Viet Nam. (origin)', answer: ['originally'], display: 'originally', explain: 'Trạng từ đầu câu → originally.' },
        { root: 'art', q: 'The young ________ painted a mural for the community center. (art)', answer: ['artist'], display: 'artist', explain: 'Danh từ chỉ người → artist.' },
        { root: 'art', q: 'Making pottery requires patience and ________ skill. (art)', answer: ['artistic'], display: 'artistic', explain: 'Tính từ trước skill → artistic.' },
        { root: 'music', q: 'He dreams of becoming a classical ________. (music)', answer: ['musician'], display: 'musician', explain: 'Danh từ chỉ người → musician.' },
        { root: 'music', q: 'We watched a lively ________ theater show last weekend. (music)', answer: ['musical'], display: 'musical', explain: 'Tính từ trước theater → musical.' },
        { root: 'science', q: 'Marie Curie was a world-famous ________. (science)', answer: ['scientist'], display: 'scientist', explain: 'Danh từ chỉ người → scientist.' },
        { root: 'science', q: 'We need ________ evidence to support our project. (science)', answer: ['scientific'], display: 'scientific', explain: 'Tính từ trước evidence → scientific.' },
        { root: 'relax', q: 'Listening to acoustic guitar is very ________ after school. (relax)', answer: ['relaxing'], display: 'relaxing', explain: 'Tính từ -ing chỉ trải nghiệm → relaxing.' },
        { root: 'relax', q: 'After finishing the exam, everyone felt ________. (relax)', answer: ['relaxed'], display: 'relaxed', explain: 'Tính từ -ed chỉ cảm xúc → relaxed.' },
        { root: 'tradition', q: 'Chung cake is a ________ food during Tet in Viet Nam. (tradition)', answer: ['traditional'], display: 'traditional', explain: 'Tính từ trước food → traditional.' },
        { root: 'impress', q: 'The charity concert made a strong ________ on the audience. (impress)', answer: ['impression'], display: 'impression', explain: 'Danh từ sau "a strong" → impression.' },
        { root: 'impress', q: 'We were all ________ by her kindness. (impress)', answer: ['impressed'], display: 'impressed', explain: 'Tính từ chỉ cảm xúc → impressed.' },
        { root: 'prepare', q: 'Careful ________ helps volunteers run the campaign smoothly. (prepare)', answer: ['preparation'], display: 'preparation', explain: 'Danh từ sau "Careful" → preparation.' },
        { root: 'foreign', q: 'Many ________ love trying Vietnamese street food. (foreign)', answer: ['foreigners'], display: 'foreigners', explain: 'Danh từ số nhiều chỉ người → foreigners.' },
        { root: 'bone', q: 'Mom bought ________ fish so my little brother can eat safely. (bone)', answer: ['boneless'], display: 'boneless', explain: 'Tính từ nghĩa không xương → boneless.' },
        { root: 'taste', q: 'This noodle soup is really ________ and hot. (taste)', answer: ['tasty'], display: 'tasty', explain: 'Tính từ sau "is really" → tasty.' },
        { root: 'vary', q: 'Our canteen serves a wide ________ of healthy lunches. (vary)', answer: ['variety'], display: 'variety', explain: 'Cụm a wide variety of → variety.' },
        { root: 'common', q: 'Green tea is ________ drunk after meals here. (common)', answer: ['commonly'], display: 'commonly', explain: 'Trạng từ bổ nghĩa cho "is drunk" → commonly.' },
        { root: 'special', q: 'Com Lang Vong is a famous ________ of Ha Noi. (special)', answer: ['specialty', 'speciality'], display: 'specialty / speciality', explain: 'Danh từ chỉ đặc sản → specialty/speciality.' },
        { root: 'type', q: 'Pho is a ________ breakfast dish in Viet Nam. (type)', answer: ['typical'], display: 'typical', explain: 'Tính từ trước breakfast dish → typical.' },
        { root: 'busy', q: 'The workers were ________ packing books for rural children. (busy)', answer: ['busily'], display: 'busily', explain: 'Trạng từ bổ nghĩa → busily.' },
        { root: 'describe', q: 'She gave a very ________ account of the volunteer trip. (describe)', answer: ['descriptive'], display: 'descriptive', explain: 'Tính từ trước account → descriptive.' }
    ];

    const PASSAGES = [
        {
            cloze: {
                text: 'Participating in community service can have a positive impact (1) ________ both personal growth and social development. When students volunteer their time (2) ________ others, they often gain confidence and discover new abilities. Last month, our class (3) ________ a charity fair at school to raise money for books. Even a small (4) ________ can help disadvantaged children stay in school.',
                blanks: [
                    { options: ['on', 'in', 'with', 'for'], answer: 0 },
                    { options: ['to help', 'help', 'helping', 'helped'], answer: 0 },
                    { options: ['organized', 'organize', 'organizing', 'organizes'], answer: 0 },
                    { options: ['donation', 'noise', 'mistake', 'lesson'], answer: 0 }
                ]
            },
            reading: {
                title: 'CHARITY PROGRAMS FOR STUDENTS',
                text: 'Many charities create programs to help children from poor families get a better education. Charity organizers usually work with schools, local authorities, and volunteers to identify children who need help the most. These programs often raise money to provide scholarships, textbooks, school uniforms, and learning materials. Some programs also offer extra classes and after-school activities.',
                mcq: [
                    { q: 'Which statement is NOT true according to the text?', options: ['Charity programs may provide school uniforms.', 'Volunteers can help identify children in need.', 'Some programs offer extra classes.', 'Charities mainly focus on wealthy families.'], answer: 3 },
                    { q: 'What does "These programs" refer to?', options: ['Poor families', 'Educational charity programs', 'School uniforms', 'Local authorities'], answer: 1 }
                ],
                tf: [
                    { text: 'Charities often provide scholarships and textbooks.', answer: true },
                    { text: 'Charity organizers always work completely alone.', answer: false },
                    { text: 'After-school activities are offered by some programs.', answer: true },
                    { text: 'The passage mentions helping children’s education.', answer: true }
                ]
            }
        },
        {
            cloze: {
                text: 'Food and arts are as (1) ________ as history in Grade 7 lessons. In Viet Nam, street food is (2) ________ from fast food in many ways, yet visitors love trying both. When you visit (3) ________ museum, remember to follow the rules and (4) ________ care of public property.',
                blanks: [
                    { options: ['important', 'importance', 'importantly', 'import'], answer: 0 },
                    { options: ['different', 'same', 'like', 'as'], answer: 0 },
                    { options: ['a', 'an', 'many', 'few'], answer: 0 },
                    { options: ['take', 'make', 'do', 'give'], answer: 0 }
                ]
            },
            reading: {
                title: 'MUSIC, ARTS & HERITAGE WEEK',
                text: 'Last week, our school held a Music, Arts and Heritage Week covering Units 1 to 6. Students performed folk songs, displayed photography, and cooked traditional dishes. The hall was not as crowded as a stadium, so everyone could enjoy the exhibition comfortably.',
                mcq: [
                    { q: 'What did students NOT do in the passage?', options: ['Performed folk songs', 'Displayed photography', 'Cooked traditional dishes', 'Built a new highway'], answer: 3 },
                    { q: 'Why could everyone enjoy the exhibition comfortably?', options: ['It was not as crowded as a stadium.', 'It lasted for three months.', 'Tickets were expensive.', 'There were no visitors.'], answer: 0 }
                ],
                tf: [
                    { text: 'The event covered Units 1 to 6.', answer: true },
                    { text: 'No traditional dishes were cooked.', answer: false },
                    { text: 'Students displayed photography.', answer: true },
                    { text: 'The hall was more crowded than a stadium.', answer: false }
                ]
            }
        }
    ];

    const SENTENCE_SETS = [
        {
            reorder: [
                'participated in the event. / We organized a charity fair / at school to raise money / for poor families, and many students and teachers',
                'and used the money / Our environmental club / from selling them / to support a charity program. / recycled hundreds of plastic bottles'
            ],
            rewrite: [
                { prompt: 'Nick is very kind, and he is also patient. (use "both")', answer: 'Nick is both kind and patient.' },
                { prompt: 'Tom likes collecting newspapers. (interested)', answer: 'Tom is interested in collecting newspapers.' },
                { prompt: 'Care for Animals takes care of homeless dogs every year. (after)', answer: 'Care for Animals looks after homeless dogs every year.' },
                { prompt: 'Did teenagers join in the club last month? (take)', answer: 'Did teenagers take part in the club last month?' }
            ]
        },
        {
            reorder: [
                'as old as / This museum / is not / the ancient temple / in our town.',
                'with friends / on weekends. / We often / listen to music / and share snacks'
            ],
            rewrite: [
                { prompt: 'My hobby is different from yours. (like)', answer: 'My hobby is not like yours.' },
                { prompt: 'Why don’t we collect old books for children? (how about)', answer: 'How about collecting old books for children?' },
                { prompt: 'She spends two hours painting every Sunday. (takes)', answer: 'It takes her two hours to paint every Sunday.' },
                { prompt: 'Pho is not the same as bun bo in taste. (different)', answer: 'Pho is different from bun bo in taste.' }
            ]
        }
    ];

    const CORE_MCQ = [
        { tag: 'Pronunciation', q: 'Which word has the underlined part pronounced differently? (donated / helped / picked / washed)', options: ['donated', 'helped', 'picked', 'washed'], answer: 0 },
        { tag: 'Stress', q: 'Which word has a different stress pattern from that of the others?', options: ['orphanage', 'recycle', 'enjoyment', 'volunteer'], answer: 3 },
        { tag: 'Unit 3', q: 'Many people ________ money to help the earthquake victims.', options: ['donate', 'donated', 'collect', 'picked up'], answer: 1 },
        { tag: 'Unit 3', q: 'The group collected clothes and sent them ________ homeless people.', options: ['for', 'to', 'with', 'through'], answer: 1 },
        { tag: 'Unit 1–2', q: 'We are ________ of our volunteer team for helping poor people.', options: ['tired', 'proud', 'famous', 'fond'], answer: 1 },
        { tag: 'Unit 4', q: 'Classical music is not ________ pop music for some students.', options: ['as exciting as', 'more exciting', 'exciting than', 'most exciting'], answer: 0 },
        { tag: 'Unit 5', q: 'How ________ apples do we need for this pie?', options: ['much', 'many', 'little', 'few'], answer: 1 },
        { tag: 'Speaking', q: 'Speaker 1: "Would you like to join our clean-up campaign?" — Speaker 2: "________"', options: ['I joined last month.', 'Yes, I’d love to.', 'Yes, I clean up every day.', 'Yes, please.'], answer: 1 }
    ];

    const SIGNS = [
        {
            boxTitle: 'SIGN',
            body: 'DO NOT LITTER IN THIS AREA — KEEP OUR SCHOOL CLEAN',
            q: '15. What does the sign mean?',
            options: ['Keep the area clean.', 'Leave waste in one place.', 'Don’t litter in this area.', 'Inform about recycling rules.'],
            answer: 2
        },
        {
            boxTitle: 'NOTICE — CHARITY DONATION FOR DISADVANTAGED CHILDREN',
            body: 'Students to donate: old books, clothes, and school supplies | Duration: 1st–15th July | Collection points: School library and main gate',
            q: '16. What does the notice mean?',
            options: ['Collect books from the library.', 'Submit donations only on 15th July.', 'Leave donated items at collection points before 15th July.', 'Buy brand-new supplies.'],
            answer: 2
        }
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
        return {
            examNumber,
            schoolHeader: 'FOREIGN LANGUAGE DEPARTMENT — PRACTICE TEST (GRADE 7)',
            title: `TEST ${String(examNumber).padStart(2, '0')} — GLOBAL SUCCESS (UNITS 1–6)`,
            durationMinutes: 60,
            mcq: CORE_MCQ,
            signs: SIGNS,
            cloze: PASSAGES[(examNumber - 1) % PASSAGES.length].cloze,
            reading: PASSAGES[(examNumber - 1) % PASSAGES.length].reading,
            wordForms: pickWithSeed(WORD_FORM_POOL, 5, rand),
            sentences: SENTENCE_SETS[(examNumber - 1) % SENTENCE_SETS.length]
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

    function startRandomEnglishExam(specificIndex = null) {
        stopEngTimer();
        engSubmitted = false;
        const idx = (typeof specificIndex === 'number' && specificIndex >= 0 && specificIndex < 25)
            ? specificIndex
            : Math.floor(Math.random() * ENGLISH_EXAMS_25.length);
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
                <!-- Thanh điều khiển random -->
                <div class="flex flex-wrap items-center justify-between gap-2 bg-indigo-50 border border-indigo-200 rounded-2xl px-4 py-3">
                    <div class="text-xs sm:text-sm font-bold text-indigo-900">
                        Đang làm: ${exam.title} (Random 1/25 • 60 phút)
                    </div>
                    <div class="flex flex-wrap gap-2">
                        <button type="button" onclick="startRandomEnglishExam()" class="px-3.5 py-1.5 rounded-xl bg-white border border-indigo-300 hover:bg-indigo-100 text-indigo-900 text-xs sm:text-sm font-bold">
                            🎲 Bốc đề khác (1–25)
                        </button>
                        <button type="button" onclick="gradeEnglishExam(false)" class="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold">
                            Nộp bài
                        </button>
                    </div>
                </div>

                <!-- Khung tờ đề giống file Đề tiếng anh.pdf -->
                <article class="bg-white border-2 border-slate-800 rounded-lg p-5 sm:p-8 shadow-sm font-serif text-slate-900 space-y-6">
                    <div class="border-b-2 border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                            <p class="text-xs uppercase tracking-wider font-bold text-slate-600">${exam.schoolHeader}</p>
                            <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">${exam.title}</h2>
                        </div>
                        <div class="text-xs font-bold text-slate-700 border border-slate-800 px-3 py-1.5 self-start sm:self-auto">
                            Time: 60 minutes
                        </div>
                    </div>

                    <!-- I. MCQ -->
                    <section class="space-y-3">
                        <h3 class="font-bold text-sm sm:text-base">I. Choose the word/phrase/sentence (A, B, C or D) that best fits the space.</h3>
                        ${exam.mcq.map((q, i) => `
                            <div class="pl-1">
                                <p class="text-sm font-medium">${i + 1}. ${q.q}</p>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 mt-1 pl-4 text-sm">
                                    ${q.options.map((op, oi) => `
                                        <label class="inline-flex items-center gap-1.5 cursor-pointer">
                                            <input type="radio" name="e-mcq-${i}" value="${oi}">
                                            <span><strong>${letters[oi]}.</strong> ${op}</span>
                                        </label>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </section>

                    <!-- II. Signs & Notices -->
                    <section class="space-y-3">
                        <h3 class="font-bold text-sm sm:text-base">II. Look at the sign and/or the notice. Choose the best answer (A, B, C or D).</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${exam.signs.map((s, i) => `
                                <div class="border border-slate-800 p-3.5 space-y-2">
                                    <div class="border border-dashed border-slate-600 p-2.5 text-center bg-slate-50">
                                        <p class="text-xs font-extrabold tracking-widest">${s.boxTitle}</p>
                                        <p class="text-xs mt-1">${s.body}</p>
                                    </div>
                                    <p class="text-sm font-semibold">${s.q}</p>
                                    <div class="space-y-1 text-xs sm:text-sm">
                                        ${s.options.map((op, oi) => `
                                            <label class="flex items-start gap-1.5 cursor-pointer">
                                                <input type="radio" name="e-sign-${i}" value="${oi}" class="mt-1">
                                                <span><strong>${letters[oi]}.</strong> ${op}</span>
                                            </label>
                                        `).join('')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- III. Cloze -->
                    <section class="space-y-3">
                        <h3 class="font-bold text-sm sm:text-base">III. Choose the word (A, B, C or D) that best fits each space in the passage.</h3>
                        <p class="text-sm leading-relaxed border border-slate-300 p-3.5 bg-slate-50/60">${exam.cloze.text}</p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                            ${exam.cloze.blanks.map((b, i) => `
                                <div class="border border-slate-300 p-2.5">
                                    <p class="font-bold text-xs mb-1">Space (${i + 1})</p>
                                    <div class="flex flex-wrap gap-2.5">
                                        ${b.options.map((op, oi) => `
                                            <label class="inline-flex items-center gap-1 cursor-pointer">
                                                <input type="radio" name="e-cloze-${i}" value="${oi}">
                                                <span>${letters[oi]}. ${op}</span>
                                            </label>
                                        `).join('')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- IV. Reading -->
                    <section class="space-y-3">
                        <h3 class="font-bold text-sm sm:text-base">IV. Read the following passage. Choose A, B, C or D and decide True or False.</h3>
                        <div class="border border-slate-800 p-3.5 bg-slate-50/60">
                            <p class="text-xs font-extrabold uppercase tracking-wide mb-1">${exam.reading.title}</p>
                            <p class="text-sm leading-relaxed">${exam.reading.text}</p>
                        </div>
                        ${exam.reading.mcq.map((q, i) => `
                            <div>
                                <p class="text-sm font-medium">${i + 1}. ${q.q}</p>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-4 mt-1 text-sm">
                                    ${q.options.map((op, oi) => `
                                        <label class="inline-flex items-center gap-1.5 cursor-pointer">
                                            <input type="radio" name="e-rmcq-${i}" value="${oi}">
                                            <span><strong>${letters[oi]}.</strong> ${op}</span>
                                        </label>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                        <div class="border-t border-slate-300 pt-2 space-y-1.5 text-sm">
                            ${exam.reading.tf.map((t, i) => `
                                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                    <span>• ${t.text}</span>
                                    <span class="shrink-0 space-x-3 font-bold">
                                        <label><input type="radio" name="e-rtf-${i}" value="true"> True</label>
                                        <label><input type="radio" name="e-rtf-${i}" value="false"> False</label>
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- V. Word Form (Grade 7 Word List) -->
                    <section class="space-y-2.5">
                        <h3 class="font-bold text-sm sm:text-base">V. Use the correct form of the word given in each sentence.</h3>
                        ${exam.wordForms.map((w, i) => `
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-dotted border-slate-400 pb-2">
                                <span class="text-sm">${i + 1}. ${w.q}</span>
                                <input type="text" id="e-wf-${i}" placeholder="answer..." class="w-full sm:w-48 px-2.5 py-1 border border-slate-700 text-sm font-semibold">
                            </div>
                        `).join('')}
                    </section>

                    <!-- VI. Rearrange & Rewrite -->
                    <section class="space-y-3">
                        <h3 class="font-bold text-sm sm:text-base">VI. Rearrange the given phrases & Rewrite each sentence.</h3>
                        ${exam.sentences.reorder.map((line, i) => `
                            <div class="space-y-1 text-sm">
                                <p class="font-medium">${i + 1}. ${line}</p>
                                <input type="text" id="e-re-${i}" placeholder="→ ..." class="w-full px-2.5 py-1.5 border border-slate-700 text-sm">
                            </div>
                        `).join('')}
                        ${exam.sentences.rewrite.map((r, i) => `
                            <div class="space-y-1 text-sm">
                                <p class="font-medium">${i + 3}. ${r.prompt}</p>
                                <input type="text" id="e-rw-${i}" placeholder="→ ..." class="w-full px-2.5 py-1.5 border border-slate-700 text-sm">
                            </div>
                        `).join('')}
                    </section>

                    <div class="pt-4 border-t-2 border-slate-800 flex justify-between items-center font-sans">
                        <span class="text-xs font-bold text-slate-600">— THE END —</span>
                        <button type="button" onclick="gradeEnglishExam(false)" class="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold">
                            Nộp bài & Chấm điểm
                        </button>
                    </div>
                </article>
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

        exam.sentences.reorder.forEach((_, i) => {
            total++;
            if ((document.getElementById(`e-re-${i}`)?.value || '').trim().length > 5) correct++;
        });
        exam.sentences.rewrite.forEach((r, i) => {
            total++;
            const raw = document.getElementById(`e-rw-${i}`)?.value || '';
            if (normEng(raw) && normEng(raw).includes(normEng(r.answer).slice(0, 10))) correct++;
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
                    <p class="text-sm opacity-90 mt-1">Đúng ${correct} / ${total} mục • 60 phút</p>
                    <div class="flex flex-wrap gap-2.5 mt-5">
                        <button type="button" onclick="startRandomEnglishExam()" class="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm">🎲 Bốc đề ngẫu nhiên khác</button>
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
                        <span>Format tờ đề</span>
                    </div>
                    <h2 class="text-2xl sm:text-3xl font-extrabold">📝 Đề kiểm tra Tiếng Anh 7 (25 đề)</h2>
                    <p class="text-white/90 mt-2 text-sm sm:text-base">Bấm thi sẽ bốc ngẫu nhiên 1 trong 25 đề, hiển thị dạng tờ đề (I–VI, khung SIGN/NOTICE, Word Form, Rewrite)[cite: 2, 4, 5].</p>
                </div>
                <div class="p-6 sm:p-8">
                    <button type="button" onclick="startRandomEnglishExam()" class="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-md transition">
                        🎲 Bắt đầu thi (Random 1 / 25 đề)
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