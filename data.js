window.ML_MODELS_GUIDE = [
  {
    id: "project1",
    tab_label: "Project 1 · Regression",
    badge: "Project 1 · 7 Regression Models",
    title_en: "How Each Model Predicts Diabetes Progression",
    title_ar: "إزاي كل موديل بيتوقع تطوّر مرض السكري",
    desc_en: "Goal: predict a continuous number (disease_progression, ~25 to 346) showing how much worse a patient's diabetes will be one year later. Lower RMSE = smaller mistakes = better model!",
    desc_ar: "الهدف إننا نتوقع رقم مستمر (من حوالي 25 لـ 346) يقولنا السكر هيسوء قد إيه بعد سنة. كل ما الـ RMSE (متوسط الغلط) يقل، كل ما الموديل يكون أشطر!",
    metric_label_en: "R² / Lower RMSE is better (ranked best to worst)",
    metric_label_ar: "الترتيب من الأشطر للأضعف (حسب أقل غلط Test RMSE)",
    models: [
      {
        id: "svr",
        icon: "🎯",
        short_name: "SVR",
        name_en: "Support Vector Regressor (SVR)",
        name_ar: "نموذج SVR (الأنبوبة السحرية)",
        is_winner: true,
        is_baseline: false,
        bar_pct: 100,
        score_short: "RMSE 52.36",
        score_badge: "RMSE: 52.36 | R²: 0.4825 | MAE: 41.71",
        analogy_en: "Imagine drawing the smoothest possible highway through dots on a map, wrapped inside a safety lane of width epsilon. You don't care about tiny bumps inside the lane — you only care about keeping the big outliers close!",
        analogy_ar: "تخيل إنك بترسم أنعم طريق ممكن وسط شوية نقط، وحوالين الطريق ده فيه حارة أمان عرضها epsilon. لو النقطة جوه الحارة عادي مش فارق معاك، إنما لو بره الحارة بتحاول تشد الطريق ناحيتها عشان تقلل الغلطة الكبيرة!",
        steps_en: [
          "StandardScaler puts all numeric features (age, BMI, blood tests) on the same scale so distance math is fair.",
          "The RBF kernel secretly lifts the 10 patient features into a smoother curved space where patterns are easier to trace.",
          "SVR builds a 'tube' (width = epsilon) around its curve and ignores tiny errors inside the tube.",
          "Patients that sit outside or right on the edge of the tube become 'Support Vectors' — they alone anchor the final curve.",
          "For a new patient, SVR plugs their scaled numbers into that smooth curve and outputs their 1-year score."
        ],
        steps_ar: [
          "أول حاجة الـ StandardScaler بيخلي كل الأرقام (السن، الوزن، التحاليل) على نفس الميزان عشان الحسابات تبقى عادلة.",
          "الـ RBF kernel بيرسم منحنى ناعم بدل خط مستقيم عشان يقدر يلقط العلاقات المعقدة بين التحاليل والسكر.",
          "بيعمل أنبوبة أمان حوالين المنحنى (عرضها epsilon)، وأي غلطة صغيرة جوه الأنبوبة بيطنشها عادي.",
          "المرضى اللي بره الأنبوبة أو على حرفها هما بس اللي بيتحكموا في شكل المنحنى، ودول اسمهم Support Vectors.",
          "لما يجيله مريض جديد، بيحط أرقامه جوه المنحنى ده ويطلعلك التوقع بتاعه بعد سنة."
        ],
        params: [
          ["C = 10", "Penalty for points outside the tube. Tested [0.1, 1, 10, 100]; 10 hits the sweet spot between flexible and smooth.", "قوة العقوبة على النقط اللي بره الأنبوبة. جربنا [0.1, 1, 10, 100] وطلع 10 أحسن توازن."],
          ["epsilon = 0.5", "Half-width of the no-penalty tube. Tested [0.01, 0.1, 0.5]; 0.5 ignores tiny noise nicely.", "عرض حارة السماح اللي مش بيتعاقب عليها. 0.5 خلت الموديل يطنش الضوضاء الصغيرة."],
          ["kernel = 'rbf'", "Default smooth bell-curve kernel — great for small tabular datasets with nonlinear patterns.", "الافتراضي RBF، ممتاز للبيانات الصغيرة عشان بيقدر يعمل منحنيات ناعمة."]
        ],
        pros_en: "Wins Project 1! Handles small datasets (442 patients) really well and resists overfitting when properly tuned and scaled.",
        pros_ar: "كسب المشروع الأول! ممتاز جداً مع البيانات الصغيرة (442 مريض) ومش بيحفظ الداتا لما يتظبط صح.",
        cons_en: "Needs feature scaling, hard to interpret directly like a linear formula, and gets slow on huge datasets (100k+ rows).",
        cons_ar: "لازم تعمله scaling، صعب تشرحه كمعادلة بسيطة، وبيبقى بطيء لو الداتا ضخمة أوي."
      },
      {
        id: "gb",
        icon: "🚀",
        short_name: "Gradient Boosting",
        name_en: "Gradient Boosting Regressor",
        name_ar: "التعزيز المتدرج (فريق بيصلّح ورا بعضه)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 95,
        score_short: "RMSE 53.21",
        score_badge: "RMSE: 53.21 | R²: 0.4657 | MAE: 43.75",
        analogy_en: "Like a team of tutors correcting an exam one after another: Tutor #1 guesses the score, Tutor #2 studies ONLY the mistakes #1 made and nudges the guess closer, Tutor #3 fixes what's still wrong — step by step!",
        analogy_ar: "زي فريق مدرسين بيصلحوا امتحان ورا بعض: المدرس الأول يخمّن الدرجة، التاني يشوف الغلطة اللي الأول غلط فيها بس ويصلحها شوية، والتالت يصلّح الباقي… خطوة بخطوة لحد ما الغلط يصغر!",
        steps_en: [
          "Starts with a simple baseline guess (the average disease progression of all training patients).",
          "Calculates the residual (error = actual − guess) for every single training patient.",
          "Trains a tiny decision tree to predict those remaining errors — not the original target.",
          "Adds a small fraction (learning_rate = 0.05) of that tree's fix to the running prediction so it doesn't overshoot.",
          "Repeats this cycle 50 times (n_estimators = 50) to build one accurate combined model."
        ],
        steps_ar: [
          "بيبدأ بتخمين بسيط خالص وهو متوسط السكر بتاع كل المرضى.",
          "بيحسب الغلط (الفرق بين الحقيقي والتخمين) لكل مريض.",
          "بيدرّب شجرة صغيرة تتعلم توقع 'الغلط ده' مش الرقم الأصلي.",
          "بيضيف حتة صغيرة بس من تصليح الشجرة (learning_rate = 0.05) عشان مايعديش الحقيقة.",
          "بيكرر اللعبة دي 50 مرة ورا بعض، وفي الآخر يجمع كل التصليحات مع بعض."
        ],
        params: [
          ["learning_rate = 0.05", "Size of each tree's correction step. Small rate = careful learning. Tested [0.01, 0.05, 0.1].", "حجم خطوة التصليح بتاعة كل شجرة. 0.05 يعني خطوات هادية ومحسوبة."],
          ["n_estimators = 50", "Total sequential trees built. Tested [50, 100, 200]; 50 stopped overfitting early!", "عدد الأشجار اللي بتصلّح ورا بعض. 50 طلعت أحسن عشان مايحفظش الداتا زيادة."]
        ],
        pros_en: "Second place overall! Super strong on real-world tabular data and catches tricky feature interactions automatically.",
        pros_ar: "تاني أحسن موديل! قوي جداً في جداول الداتا وبيفهم التداخلات المعقدة بين الأعمدة لوحده.",
        cons_en: "If you add too many trees or too high a learning rate, it memorizes noise. Harder to parallelize than Random Forest.",
        cons_ar: "لو زودت الأشجار أو سرعة التعلّم زيادة، بيحفظ الضوضاء. وكمان أبطأ في التوازي من الغابة العشوائية."
      },
      {
        id: "rf",
        icon: "🌲",
        short_name: "Random Forest",
        name_en: "Random Forest Regressor",
        name_ar: "الغابة العشوائية (لجنة 200 دكتور)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 92,
        score_short: "RMSE 53.68",
        score_badge: "RMSE: 53.68 | R²: 0.4560 | MAE: 43.48",
        analogy_en: "Instead of trusting 1 doctor who might have a bad day, you ask 200 independent doctors — each saw a slightly different subset of patients and blood tests — and take the average of all 200 opinions!",
        analogy_ar: "بدل ما تعتمد على دكتور واحد ممكن يغلط، بتسأل 200 دكتور مختلفين — كل واحد شاف شوية مرضى وتحاليل مختلفين — وفي الآخر تاخد متوسط رأيهم كلهم!",
        steps_en: [
          "Creates 200 bootstrap samples (random copies of training patients, drawn with replacement).",
          "Trains one Decision Tree (max depth 5) on each sample independently.",
          "At each split inside a tree, only considers a random subset of features so the 200 trees stay diverse.",
          "To predict a new patient, asks ALL 200 trees for their guess.",
          "Returns the simple average of all 200 numbers — canceling out individual tree mistakes."
        ],
        steps_ar: [
          "بيعمل 200 نسخة عشوائية من بيانات المرضى (بطريقة السحب مع الإرجاع).",
          "بيدرّب شجرة قرار واحدة (عمقها أقصاه 5) على كل نسخة لوحدها.",
          "في كل سؤال جوه الشجرة بيختار شوية أعمدة عشوائيين بس عشان الأشجار ماتبقاش كلها نسخة من بعض.",
          "لما يجيله مريض جديد بيسأل الـ 200 شجرة كلهم.",
          "وبياخد متوسط الـ 200 رقم، فغلطات الشجر الفردية بتضيع وسط الجماعة."
        ],
        params: [
          ["n_estimators = 200", "200 trees in the forest. Tested [50, 100, 200]; more trees = steadier average.", "200 شجرة في الغابة. كل ما يزيد العدد المتوسط بيبقى أهدى وأدق."],
          ["max_depth = 5", "Caps each tree at 5 levels of questions so it doesn't memorize single patients.", "أقصى عمق للشجرة 5 أسئلة، عشان ماتحفظش كل مريض لوحده."]
        ],
        pros_en: "Very reliable, beats a single Decision Tree easily, handles nonlinear data, and doesn't strictly require scaling.",
        pros_ar: "موثوق جداً وأحسن بكتير من شجرة واحدة، وبيتعامل مع العلاقات المعقدة ومش محتاج scaling بالضرورة.",
        cons_en: "Cannot extrapolate beyond the max/min values seen in training, and takes more memory/time than Linear Regression.",
        cons_ar: "مايقدرش يتوقع رقم أعلى من أكبر رقم أو أقل من أصغر رقم شافه في التدريب، وأتقل من الخطي."
      },
      {
        id: "lr",
        icon: "📏",
        short_name: "Linear Regression",
        name_en: "OLS Linear Regression",
        name_ar: "الانحدار الخطي (أبسط معادلة)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 91,
        score_short: "RMSE 53.85",
        score_badge: "RMSE: 53.85 | R²: 0.4526 | CV RMSE: 56.06",
        analogy_en: "Like calculating a weighted GPA score: each feature gets a fixed importance weight (e.g., +25 for BMI, +22 for blood fats, -10 for good HDL cholesterol), add them up with a starting number, and that's your guess!",
        analogy_ar: "زي ما بتحسب المجموع الكلي بمواد ليها أوزان: كل تحليل ليه وزن ثابت (مثلاً BMI يزوّد كتير، والـ HDL الكوليسترول الكويس ينقص)، تجمعهم كلهم مع رقم بداية ويطلعلك التوقع!",
        steps_en: [
          "Assumes disease_progression ≈ b + w₁·age + w₂·bmi + w₃·bp + ... + w₁₀·s6.",
          "Uses Ordinary Least Squares (OLS) math to pick the exact weights that minimize the total squared error across all 353 training patients.",
          "No guessing loop needed — Python solves it directly in milliseconds.",
          "On a new patient, simply multiplies each scaled input by its learned weight and sums them up."
        ],
        steps_ar: [
          "بيفترض إن السكر ≈ رقم ثابت + (وزن×السن) + (وزن×BMI) + (وزن×الضغط) + باقي التحاليل.",
          "بيحسب الأوزان بالرياضيات مباشرة بحيث مجموع مربع الغلطات يبقى أقل ما يمكن.",
          "مش محتاج لفات تدريب طويلة، بيتحسب في أجزاء من الثانية.",
          "مع أي مريض جديد بيضرب كل رقم في وزنه ويجمعهم على طول."
        ],
        params: [
          ["No tuning grid", "Closed-form math formula — actually scored the BEST CV RMSE (56.06) on training folds!", "معادلة رياضية مباشرة من غير إعدادات تظبطها، والمفاجأة إنه جاب أحسن CV RMSE (56.06)!"]
        ],
        pros_en: "Super fast, transparent, zero magic black-box — doctors can read exact weights to see what pushes risk up or down.",
        pros_ar: "سريع جداً وشفاف تماماً — الدكتور يقدر يشوف وزن كل تحليل ويعرف إيه اللي بيعلي الخطورة وإيه اللي بيقللها.",
        cons_en: "Can only draw straight planes — misses curved relationships unless you create interaction features yourself.",
        cons_ar: "بيرسم خطوط ومستويات مستقيمة بس، فبيفوته العلاقات المنحنية المعقدة."
      },
      {
        id: "dt",
        icon: "🌳",
        short_name: "Decision Tree",
        name_en: "Decision Tree Regressor",
        name_ar: "شجرة القرار (لعبة الأسئلة)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 84,
        score_short: "RMSE 55.63",
        score_badge: "RMSE: 55.63 | R²: 0.4159 | MAE: 45.18",
        analogy_en: "Just like the '20 Questions' game: 'Is BMI > 27?' → Yes → 'Is blood fat (s5) > 4.8?' → Yes → predict 230! Each box (leaf) gives the average of the training patients who landed there.",
        analogy_ar: "زي لعبة 'عشرين سؤال' بالظبط: 'هل الـ BMI أكبر من 27؟' ← آه ← 'هل دهون الدم عالية؟' ← آه ← يبقى التوقع 230! كل ورقة في الآخر بتدي متوسط المرضى اللي وقعوا فيها.",
        steps_en: [
          "Looks at every feature and every split threshold to find the ONE yes/no question that splits patients into the most similar groups.",
          "Splits the group into Left (True) and Right (False) branches.",
          "Keeps splitting until reaching max_depth = 3 levels or a group has too few patients (min_samples_leaf = 5).",
          "Predicts by simply walking a new patient down the flowchart and returning that final leaf's average."
        ],
        steps_ar: [
          "بيجرب كل الأعمدة وكل الأرقام عشان يلاقي أحسن سؤال (آه/لأ) يقسم المرضى لمجموعتين متشابهين.",
          "بيقسمهم فرع يمين وفرع شمال.",
          "بيفضل يسأل لحد عمق 3 مستويات بس أو لما المجموعة تبقى فيها أقل من 5 مرضى.",
          "مع أي مريض جديد بيمشي ورا الأسئلة لحد ما يوصل للورقة الأخيرة ويرجع متوسطها."
        ],
        params: [
          ["max_depth = 3", "Only 3 levels of questions deep (at most 8 final boxes). Tested [3, 5, 10, None].", "أقصاه 3 أسئلة ورا بعض (يعني أقصاه 8 نتايج)، عشان مايحفظش الداتا."],
          ["min_samples_leaf = 5", "Every final answer box must contain at least 5 patients so guesses stay stable.", "كل ورقة أخيرة لازم يكون فيها 5 مرضى على الأقل عشان المتوسط مايتأثرش بحالة شاذة."]
        ],
        pros_en: "Easiest model on earth to draw and explain as a visual flowchart. Captures nonlinear rules naturally.",
        pros_ar: "أسهل موديل في الدنيا يتشرح ويتقرى كرسمة أسئلة وأجوبة واضحة.",
        cons_en: "Very unstable — changing just a few training rows can change the whole tree. Usually outperformed by forests.",
        cons_ar: "حساس جداً؛ لو شيلت صفين بس من الداتا الشجرة كلها ممكن تتغير. عشان كده الغابة بتكسبه."
      },
      {
        id: "knn",
        icon: "👥",
        short_name: "KNN",
        name_en: "K-Nearest Neighbors Regressor (KNN)",
        name_ar: "أقرب الجيران (اسأل اللي شبهك)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 82,
        score_short: "RMSE 55.97",
        score_badge: "RMSE: 55.97 | R²: 0.4087 | MAE: 45.80",
        analogy_en: "You want to guess your 1-year diabetes score? Look at the 15 past patients whose age, BMI, BP, and blood tests look MOST similar to yours — then take the average of what happened to them!",
        analogy_ar: "عايز تعرف سكرك بعد سنة هيبقى إيه؟ دور على أكتر 15 مريض فاتوا أرقامهم شبهك جداً (السن، الوزن، التحاليل)، وخد متوسط اللي حصل لهم!",
        steps_en: [
          "During 'training', KNN actually memorizes all 353 scaled training patients — zero formula fitting!",
          "When a new patient arrives, calculates Euclidean distance between them and EVERY training patient.",
          "Picks the K = 15 closest patients (smallest distances).",
          "Outputs the average disease_progression of those 15 neighbors."
        ],
        steps_ar: [
          "وقت 'التدريب' مش بيحسب معادلة أصلاً! ده بيخزّن الـ 353 مريض زي ما هما.",
          "أول ما يجي مريض جديد بيحسب المسافة بينه وبين كل المرضى المتخزنين.",
          "بيختار أقرب 15 مريض ليه في الأرقام.",
          "وبيرجع متوسط تطوّر المرض عند الـ 15 جار دول."
        ],
        params: [
          ["n_neighbors = 15", "Tested [3, 5, 7, 10, 15]. Averaging 15 neighbors smoothed out individual patient noise!", "جربنا [3, 5, 7, 10, 15] وطلع 15 أحسن عشان المتوسط بيبقى هادي ومش متأثر بشخص واحد."]
        ],
        pros_en: "Super intuitive, zero training time, automatically adapts to weird curved neighborhoods.",
        pros_ar: "مفهوم جداً، تدريب في ثانية، ومابيفرضش أي شكل معين على الداتا.",
        cons_en: "Gets slow and less accurate when you have many columns ('curse of dimensionality'), and breaks without scaling.",
        cons_ar: "بيبقى بطيء وأضعف لو الأعمدة كتير، وبيبوظ تماماً لو ماعملتش scaling."
      },
      {
        id: "dummy",
        icon: "📏",
        short_name: "Dummy Baseline",
        name_en: "Dummy Regressor (Baseline)",
        name_ar: "الموديل الساذج (خط الأساس)",
        is_winner: false,
        is_baseline: true,
        bar_pct: 25,
        score_short: "RMSE 73.22",
        score_badge: "RMSE: 73.22 | R²: -0.0120 | MAE: 64.01",
        analogy_en: "Like a lazy fortune-teller who never reads your blood tests and just shouts '~153!' to EVERY patient who walks in.",
        analogy_ar: "زي واحد كسلان مابيبصش على التحاليل أصلاً وأي مريض يدخل عليه يقوله 'حوالي 153!' وخلاص.",
        steps_en: [
          "Computes the single average disease_progression of the 353 training patients (~153.7).",
          "Ignores ALL 10 patient features completely.",
          "Returns that exact same average for every future patient."
        ],
        steps_ar: [
          "بيحسب متوسط السكر بتاع مرضى التدريب كلهم (حوالي 153.7).",
          "بيتجاهل كل التحاليل والسن والوزن تماماً.",
          "ويرجع نفس الرقم ده لأي مريض في الدنيا!"
        ],
        params: [
          ["strategy = 'mean'", "Always predicts the training average. Every real model MUST beat RMSE 73.22 and R² ~0!", "بيرجع المتوسط دايماً. الفكرة إن أي موديل حقيقي لازم يغلبه، لو ماغلبوش يبقى فيه مشكلة!"]
        ],
        pros_en: "Gives us an honest sanity-check floor to prove our real models actually learned something useful.",
        pros_ar: "بيدينا معيار نقارن بيه عشان نثبت إن باقي الموديلات اتعلمت فعلاً مش بتخمّن وخلاص.",
        cons_en: "Completely useless for actual predictions (negative R² = slightly worse than the test average).",
        cons_ar: "ملوش أي فايدة في التوقع الحقيقي."
      }
    ]
  },
  {
    id: "project2",
    tab_label: "Project 2 · Classification",
    badge: "Project 2 · 7 Classification Models",
    title_en: "How Each Model Diagnoses Breast Cancer",
    title_ar: "إزاي كل موديل بيشخّص سرطان الثدي",
    desc_en: "Goal: classify each biopsy (30 cell measurements) as 0 = Malignant (cancer) or 1 = Benign (not cancer). In medicine, catching real cancers (high Recall) and Macro F1 matter enormously!",
    desc_ar: "الهدف إننا نصنّف كل عينة (من 30 قياس للخلية) لـ 0 = خبيث (سرطان) أو 1 = حميد (سليم). في الطب، إنك ماتضيعش حالة سرطان حقيقية أهم من أي حاجة، فعشان كده بنركز على الـ Recall وF1!",
    metric_label_en: "Macro F1-Score (higher is better, 1.0 = perfect)",
    metric_label_ar: "الترتيب الفعلي (حسب Macro F1 — الأعلى أحسن)",
    models: [
      {
        id: "lr",
        icon: "⚖️",
        short_name: "Logistic Regression",
        name_en: "Logistic Regression",
        name_ar: "الانحدار اللوجستي (الميزان الاحتمالي)",
        is_winner: true,
        is_baseline: false,
        bar_pct: 100,
        score_short: "F1 0.9812",
        score_badge: "Accuracy: 98.25% | Macro F1: 0.9812",
        analogy_en: "Think of a careful judge adding up evidence scores on a scale (big cell size adds risk points, smooth round edges add safety points), then feeding that total into an S-shaped dial that outputs a percentage from 0% to 100% chance of being Benign!",
        analogy_ar: "تخيل قاضي بيحط الأدلة على ميزان (الخلية الكبيرة تزوّد نقط الخطر، الحواف الناعمة تزوّد نقط الأمان)، وفي الآخر يحوّل المجموع ده لنسبة مئوية من 0% لـ 100% تقولك إحتمال الورم يكون حميد!",
        steps_en: [
          "Multiplies each of the 30 scaled cell features by a learned weight and sums them into a single risk score.",
          "Passes that score through the Sigmoid S-curve: 1 / (1 + e^(-score)), squashing it smoothly between 0 and 1.",
          "That output IS the estimated probability of Benign (1). For example: 0.99 = 99% Benign.",
          "If probability ≥ 0.5, predicts Benign (1); if < 0.5, predicts Malignant (0)."
        ],
        steps_ar: [
          "بيضرب كل قياس من الـ 30 في وزنه ويجمعهم في رقم واحد بيعبّر عن النتيجة.",
          "بيدخل الرقم ده في منحنى S اسمه Sigmoid عشان يطلعه كاحتمال بين 0 و1.",
          "الناتج ده هو نسبة إن الورم يكون حميد (مثلاً 0.99 يعني 99% حميد).",
          "لو النسبة 50% أو أكتر يقول حميد (1)، ولو أقل يقول خبيث (0)."
        ],
        params: [
          ["random_state = 42", "Reproducible solver initialization. Makes only 2 mistakes out of 114 unseen biopsies!", "بيثبت العشوائية. غلط مرتين بس من أصل 114 عينة ماشافهاش قبل كده!"],
          ["Name secret", "Even though it says 'Regression', it is a CLASSIFICATION model!", "سر الاسم: رغم إن اسمه Regression بس ده موديل تصنيف مش توقع أرقام!"]
        ],
        pros_en: "Wins Project 2! Blazing fast, gives true calibrated probabilities, and simple enough for doctors to audit feature weights.",
        pros_ar: "كسب المشروع التاني! سريع جداً، بيطلع احتمالات مظبوطة، وسهل الدكاترة يراجعوا أوزانه.",
        cons_en: "Assumes the boundary between classes is a flat hyperplane — can struggle on deeply tangled nonlinear data.",
        cons_ar: "بيفترض إن الحد الفاصل بين الفئتين مستوي/خطي، فممكن يتعب لو البيانات متشابكة أوي."
      },
      {
        id: "svc",
        icon: "🛡️",
        short_name: "SVM (SVC)",
        name_en: "Support Vector Classifier (SVC)",
        name_ar: "ماكينة المتجهات الداعمة (أوسع شارع فاصل)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 100,
        score_short: "F1 0.9812",
        score_badge: "Accuracy: 98.25% | Macro F1: 0.9812",
        analogy_en: "Imagine separating red balls (Malignant) and green balls (Benign) on a floor by drawing the WIDEST possible street between them so neither side sits dangerously close to the curb!",
        analogy_ar: "تخيل إن عندك كور حمرا (خبيث) وكور خضرا (حميد) على الأرض، وعايز ترسم بينهم أوسع شارع ممكن بحيث مفيش ولا كورة تبقى لازقة في الرصيف!",
        steps_en: [
          "Uses the RBF kernel to separate the 30 scaled cell features cleanly.",
          "Finds the boundary that maximizes the empty 'street width' (margin) between Malignant and Benign cases.",
          "Only the closest tricky biopsies right along the street edge ('support vectors') decide where the line goes.",
          "Because we set probability=True, it also calibrates probabilities using internal cross-validation (Platt scaling)."
        ],
        steps_ar: [
          "بيستخدم الـ RBF kernel عشان يقدر يفصل بين الـ 30 خاصية بذكاء.",
          "بيدوّر على أوسع شارع فاصل بين العينات الخبيثة والحميدة.",
          "العينات القريبة بس من الحرف (Support Vectors) هي اللي بتحدد مكان الخط ده.",
          "عشان حطينا probability=True، بيعمل معايرة داخلية عشان يقدر يطلع نسب احتمالات."
        ],
        params: [
          ["probability = True", "Extra step that enables predict_proba() so our app can show % confidence!", "من غيرها لو ناديت predict_proba() هيرمي خطأ! خلّتنا نعرض نسبة الثقة في التطبيق."],
          ["random_state = 42", "Reproducible internal probability calibration.", "تثبيت العشوائية لحساب الاحتمالات بنفس النتيجة كل مرة."]
        ],
        pros_en: "Tied for #1 accuracy (98.25%)! Exceptional in high-dimensional medical data where clear margins exist.",
        pros_ar: "متعادل في المركز الأول (98.25%)! شاطر جداً لما يكون فيه فاصل واضح بين الفئتين.",
        cons_en: "Needs scaling, slightly slower with probability=True, and harder to explain than Logistic Regression.",
        cons_ar: "لازم scaling، أبطأ شوية مع probability=True، وأصعب في الشرح من اللوجستي."
      },
      {
        id: "knn",
        icon: "👥",
        short_name: "KNN (Tuned)",
        name_en: "K-Nearest Neighbors Classifier",
        name_ar: "أقرب 3 جيران (تصويت الأغلبية)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 99,
        score_short: "F1 0.9810",
        score_badge: "Accuracy: 98.25% | Prec: 98.65% | Rec: 97.62%",
        analogy_en: "A new biopsy arrives — you pull out the 3 past biopsies from the archive that look MOST identical to it and let those 3 vote: 2 Benign vs 1 Malignant → Benign wins!",
        analogy_ar: "جت عينة جديدة — بتطلع أكتر 3 عينات في الأرشيف شبهها بالظبط وتخليهم يصوّتوا: 2 حميد مقابل 1 خبيث ← يبقى النتيجة حميد!",
        steps_en: [
          "Stores all 455 scaled training biopsies in memory.",
          "Computes distance from the new biopsy to every stored biopsy across all 30 scaled features.",
          "Picks the K = 3 closest neighbors.",
          "Uses majority vote (weights='uniform': every neighbor gets 1 equal vote)."
        ],
        steps_ar: [
          "بيخزّن الـ 455 عينة تدريب زي ما هما.",
          "بيحسب المسافة بين العينة الجديدة وكل عينة متخزنة عبر الـ 30 قياس.",
          "بيختار أقرب 3 عينات ليها.",
          "بياخد تصويت الأغلبية بالتساوي (كل جار ليه صوت واحد)."
        ],
        params: [
          ["n_neighbors = 3", "Odd number prevents tie votes! Tested [3, 5, 7, 9, 11].", "رقم فردي عشان مفيش تعادل في التصويت! جربنا من 3 لـ 11 وطلع 3 الأشطر."],
          ["weights = 'uniform'", "All 3 neighbors have equal voice (tested vs 'distance').", "الـ 3 جيران صوتهم متساوي، مش الأقرب صوته أعلى."]
        ],
        pros_en: "Also hits 98.25% accuracy (and highest Precision: 98.65%!). Zero math assumptions.",
        pros_ar: "جاب برضه 98.25% وأعلى Precision (98.65%)! ومابيفترضش معادلة معينة.",
        cons_en: "Slightly lower Recall than Logistic Regression (catches 1 fewer subtle case), and sensitive to scaling.",
        cons_ar: "الـ Recall أقل حاجة بسيطة، وحساس جداً للـ scaling."
      },
      {
        id: "rf",
        icon: "🌲",
        short_name: "Random Forest",
        name_en: "Random Forest Classifier",
        name_ar: "الغابة العشوائية (تصويت 100 شجرة)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 94,
        score_short: "F1 0.9526",
        score_badge: "Accuracy: 95.61% | Macro F1: 0.9526",
        analogy_en: "100 independent doctors each check a random subset of cell clues (radius, texture, concavity…) and vote Benign or Malignant. The majority wins!",
        analogy_ar: "100 دكتور مستقل كل واحد يبص على شوية مؤشرات عشوائية (الحجم، الخشونة، التعرّج…) ويصوّت حميد أو خبيث، والأغلبية تكسب!",
        steps_en: [
          "Draws 100 random training subsets (with replacement).",
          "Trains one decision tree on each subset using random subsets of the 30 features at each split.",
          "Every tree votes Benign (1) or Malignant (0) for a new biopsy.",
          "Majority vote wins; the fraction of Benign votes gives P(Benign)."
        ],
        steps_ar: [
          "بياخد 100 عينة عشوائية من الداتا.",
          "بيدرّب شجرة قرار على كل عينة باستخدام مجموعة عشوائية من الأعمدة.",
          "كل شجرة بتصوّت حميد (1) أو خبيث (0).",
          "الأغلبية بتكسب، ونسبة اللي صوّتوا حميد هي نسبة الثقة."
        ],
        params: [
          ["n_estimators = 100", "Default 100 trees voting together.", "100 شجرة افتراضياً بيصوّتوا مع بعض."],
          ["random_state = 42", "Reproducible forest every time you run it.", "بيثبت العشوائية عشان النتيجة تبقى ثابتة."]
        ],
        pros_en: "No scaling needed, very robust against weird outlier features, beats a single tree by +3.5% accuracy!",
        pros_ar: "مش محتاج scaling، ثابت ومش بيتأثر بسهولة بالقيم الشاذة، وأعلى من الشجرة الواحدة بـ 3.5%!",
        cons_en: "Slightly behind linear/margin models (LR & SVC) on this very clean 30-feature dataset.",
        cons_ar: "أقل شوية من اللوجستي وSVC في الداتا دي عشان الفاصل بين الفئتين فيها خطي وواضح."
      },
      {
        id: "gb",
        icon: "🚀",
        short_name: "Gradient Boosting",
        name_en: "Gradient Boosting Classifier",
        name_ar: "التعزيز المتدرج (شجر بيصلح لبعضه)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 94,
        score_short: "F1 0.9521",
        score_badge: "Accuracy: 95.61% | Macro F1: 0.9521",
        analogy_en: "A relay team of tiny decision trees where each new tree focuses extra hard on the tricky biopsies that the earlier trees got wrong.",
        analogy_ar: "فريق تتابع من الأشجار الصغيرة، كل شجرة جديدة بتركّز أكتر على العينات الصعبة اللي الشجر اللي قبلها غلطوا فيها.",
        steps_en: [
          "Starts with the base log-odds of Benign vs Malignant across training data.",
          "Finds which biopsies have the biggest prediction errors so far.",
          "Trains a shallow tree to correct those exact tough cases.",
          "Stacks all trees together and converts the final score into a probability with the Sigmoid function."
        ],
        steps_ar: [
          "بيبدأ بنسبة أساسية بين الحميد والخبيث.",
          "بيشوف أنهي عينات الموديل لسه بيغلط فيها جامد.",
          "بيدرّب شجرة صغيرة تصلح الغلط في العينات الصعبة دي بالذات.",
          "بيجمع كل الأشجار ويطلع في الآخر احتمال من 0% لـ 100%."
        ],
        params: [
          ["random_state = 42", "Default 100 trees, learning_rate=0.1, max_depth=3.", "الإعدادات الافتراضية: 100 شجرة، معدل تعلّم 0.1، عمق 3."]
        ],
        pros_en: "Matches Random Forest at 95.61% with sharp Precision (96.05%).",
        pros_ar: "متعادل مع الغابة العشوائية عند 95.61% وبـ Precision عالي (96.05%).",
        cons_en: "Slightly heavier to tune and can overfit small datasets if not regularized.",
        cons_ar: "تظبيطه أدق شوية وممكن يحفظ الداتا الصغيرة لو سبته براحته."
      },
      {
        id: "dt",
        icon: "🌳",
        short_name: "Decision Tree",
        name_en: "Decision Tree Classifier (Tuned)",
        name_ar: "شجرة القرار الواحدة",
        is_winner: false,
        is_baseline: false,
        bar_pct: 87,
        score_short: "F1 0.9164",
        score_badge: "Accuracy: 92.11% | Macro F1: 0.9164",
        analogy_en: "A single medical checklist: 'Is worst radius > 16.8?' → 'Is concave points > 0.05?' → Verdict! Simple and fast, but only one perspective.",
        analogy_ar: "زي ورقة أسئلة واحدة عند الدكتور: 'هل أكبر نصف قطر > 16.8؟' ← 'هل الحواف متعرجة > 0.05؟' ← القرار! بسيطة بس رأي واحد بس.",
        steps_en: [
          "Evaluates every feature split using Gini impurity (how 'pure' each group becomes).",
          "Splits biopsies into left/right nodes so Benign and Malignant separate cleanly.",
          "Stops when depth reaches 5 or fewer than 5 biopsies remain (min_samples_split=5).",
          "Predicts whichever class is more common inside the final leaf."
        ],
        steps_ar: [
          "بيختار أحسن سؤال يخلي كل مجموعة نقية على قد ما يقدر (يعني كلها حميد أو كلها خبيث).",
          "بيقسم العينات يمين وشمال.",
          "بيوقف عند عمق 5 أو لما يتبقى أقل من 5 عينات.",
          "والنتيجة هي الفئة الأغلب في الورقة الأخيرة."
        ],
        params: [
          ["max_depth = 5", "Tested [3, 5, 10, None]; capped at 5 to avoid memorizing noisy biopsies.", "أقصاه 5 مستويات عشان مايحفظش الداتا."],
          ["min_samples_split = 5", "Needs at least 5 biopsies before splitting a node further.", "لازم 5 عينات على الأقل عشان يقسم العقدة لفرعين."]
        ],
        pros_en: "Super readable rules you can literally print on paper and follow by hand.",
        pros_ar: "قواعده واضحة جداً وتقدر تكتبها على ورقة وتمشي وراها بعينك.",
        cons_en: "Lowest real model score here (92.11%) because one tree alone is noisy compared to ensembles.",
        cons_ar: "أقل موديل حقيقي في النتيجة (92.11%) لأن رأي شجرة واحدة أضعف من 100 شجرة."
      },
      {
        id: "dummy",
        icon: "📏",
        short_name: "Dummy Baseline",
        name_en: "Dummy Classifier (Baseline)",
        name_ar: "الموديل الساذج (بيقول حميد للكل!)",
        is_winner: false,
        is_baseline: true,
        bar_pct: 37,
        score_short: "F1 0.3871",
        score_badge: "Accuracy: 63.16% | Macro F1: 0.3871",
        analogy_en: "A stamp machine that stamps 'BENIGN (Not Cancer)' on EVERY single biopsy without even looking under the microscope! It misses 100% of real cancers!",
        analogy_ar: "زي ختم أوتوماتيك بيختم 'حميد' على كل التحاليل من غير ما يبص تحت الميكروسكوب أصلاً! بيفوّت 100% من حالات السرطان الحقيقية!",
        steps_en: [
          "Counts class frequencies in training: ~63% Benign (1), ~37% Malignant (0).",
          "Picks the majority class (Benign).",
          "Guesses 'Benign' for every single patient — forever!"
        ],
        steps_ar: [
          "بيعد كام واحد حميد (~63%) وكام واحد خبيث (~37%).",
          "بيختار الأغلب (حميد).",
          "وبيقول 'حميد' لكل الناس من غير أي تفكير!"
        ],
        params: [
          ["strategy = 'most_frequent'", "Proves WHY accuracy alone is dangerous: 63% accuracy sounds 'okay' yet catches 0 cancers (F1 = 0.39)!", "بيثبتلك ليه الـ Accuracy لوحدها خداعة: 63% شكلها 'ماشي حالها' بس الحقيقة إنه ماسابش ولا سرطان إلا وفوّته!"]
        ],
        pros_en: "Essential reality check so we always compare against naive guessing.",
        pros_ar: "اختبار واقع مهم عشان نضمن إن موديلاتنا أذكى من التخمين الأعمى.",
        cons_en: "Dangerous if mistaken for a real model — 0% malignant recall!",
        cons_ar: "كارثة طبية لو اعتبرته موديل حقيقي!"
      }
    ]
  },
  {
    id: "project3",
    tab_label: "Project 3 · Images",
    badge: "Project 3 · 3 Image Classification Models",
    title_en: "How Each Model Reads Hand-Sign Photos (0–9)",
    title_ar: "إزاي كل موديل بيفهم صور أرقام لغة الإشارة",
    desc_en: "Goal: take a hand photo, turn it into 32×32 grayscale (1,024 pixel numbers), scale to 0–1 + StandardScaler, and predict which digit (0–9) the person is signing. Random guessing = 10%!",
    desc_ar: "الهدف إننا ناخد صورة إيد، نحولها 32×32 أبيض وأسود (1,024 رقم بكسل)، ونخلي الموديل يخمن الرقم من 0 لـ 9. التخمين العشوائي بيجيب 10% بس!",
    metric_label_en: "Accuracy across all 10 digits (higher is better)",
    metric_label_ar: "الترتيب الفعلي (الدقة عبر الـ 10 أرقام — الأعلى أحسن)",
    models: [
      {
        id: "svc",
        icon: "🏆",
        short_name: "SVC (Tuned)",
        name_en: "Support Vector Classifier (RBF Kernel)",
        name_ar: "نموذج SVC بنواة RBF (بطل الصور!)",
        is_winner: true,
        is_baseline: false,
        bar_pct: 100,
        score_short: "Acc 82.0%",
        score_badge: "Accuracy: 82.00% | Macro F1: 0.8187",
        analogy_en: "Imagine comparing a new hand photo against 'prototype silhouettes' from training inside a flexible curved space — SVC measures smooth shape similarity across all 1,024 pixels together instead of checking one pixel at a time!",
        analogy_ar: "تخيل إنه بيقارن صورة الإيد الجديدة بصور نموذجية في مخه جوه مساحة منحنية مرنة — بيقيس تشابه الشكل الكلي للـ 1,024 بكسل مع بعض، مش بكسل لوحده!",
        steps_en: [
          "Takes the flattened, scaled 1,024-pixel vector representing the 32×32 grayscale hand photo.",
          "Uses the RBF kernel to measure smooth similarity between the new photo and key 'support vector' photos.",
          "Builds 1-vs-1 curved boundaries separating every pair of digits (e.g., 3 vs 5, 7 vs 8, 6 vs 9).",
          "Combines those pairwise votes to output the winning digit 0–9."
        ],
        steps_ar: [
          "بياخد الـ 1,024 رقم بتوع الصورة الـ 32×32 بعد ما يتوحد مقياسهم.",
          "بيستخدم الـ RBF kernel عشان يقيس قد إيه الصورة شبه صور 'Support Vectors' المهمة في التدريب.",
          "بيرسم حدود منحنية تفصل كل رقمين عن بعض (مثلاً 3 ضد 5، أو 7 ضد 8).",
          "بيجمع أصوات كل المقارنات ويطلع أكتر رقم كسب من 0 لـ 9."
        ],
        params: [
          ["C = 10", "Tested [1, 10]. C=10 pushed SVC to fit subtle finger angles better — jumping to 82%!", "جربنا [1, 10]، وقيمة 10 خلّته يلقط زوايا الصوابع الدقيقة ويوصل 82%!"],
          ["gamma = 'scale'", "Smart automatic width for RBF similarity curves based on feature count and variance.", "عرض أوتوماتيك ذكي لمنحنيات التشابه محسوب من عدد البكسلات وتنوعها."],
          ["cv = 3", "3-fold cross-validation keeps tuning fast on 1,024 pixel features.", "3 طيّات عشان التظبيط يبقى سريع مع صور فيها 1,024 ميزة."]
        ],
        pros_en: "Crushes Project 3! Best classical ML model for small 32×32 image datasets (82% = 8× better than random!).",
        pros_ar: "ساحق في المشروع التالت! أقوى موديل كلاسيكي للصور الصغيرة (82% يعني أكتر من 8 أضعاف التخمين العشوائي!).",
        cons_en: "Still weaker than deep-learning CNNs (which spot shifted/rotated hands). Notice in our test cases it confused a tricky 7 with 8.",
        cons_ar: "أضعف من الشبكات العصبية (CNNs) لو الإيد اتحركت أو لفت، وعشان كده اتلخبط في صورة صعبة بين 7 و8."
      },
      {
        id: "rf",
        icon: "🌲",
        short_name: "Random Forest",
        name_en: "Random Forest Classifier",
        name_ar: "الغابة العشوائية (100 شجرة بكسلات)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 91,
        score_short: "Acc 75.0%",
        score_badge: "Accuracy: 75.00% | Macro F1: 0.7494",
        analogy_en: "100 detectives each peek at a few specific pixel spots ('Is the top-middle bright? Is the bottom-left dark?') and vote on which digit matches best!",
        analogy_ar: "100 مخبر، كل واحد يبص على شوية بكسلات معينة ('هل النص فوق منور؟ هل تحت شمال غامق؟') ويصوّت الرقم ده يطلع إيه!",
        steps_en: [
          "Trains 100 diverse decision trees on random subsets of the 1,200 training hand photos.",
          "Each tree checks individual pixel brightness thresholds (e.g., pixel #412 > 0.3?).",
          "For a new photo, all 100 trees cast one vote for digit 0–9.",
          "Digit with the most votes wins (and vote share gives a confidence bar chart in our app!)."
        ],
        steps_ar: [
          "بيدرّب 100 شجرة قرار مختلفة على نسخ عشوائية من الـ 1,200 صورة تدريب.",
          "كل شجرة بتسأل أسئلة على درجة إضاءة بكسلات محددة.",
          "مع الصورة الجديدة كل شجرة بتصوّت لرقم من 0 لـ 9.",
          "الرقم صاحب أعلى تصويت بيكسب، ونسبة الأصوات بنعرضها في التطبيق كرسم بياني للثقة!"
        ],
        params: [
          ["n_estimators = 100", "100 trees voting across 1,024 pixel features.", "100 شجرة بيصوّتوا على 1,024 بكسل."],
          ["random_state = 42", "Fixes randomness so accuracy reproduces cleanly at 75.0%.", "بيثبت النتيجة عند 75.0% في كل تشغيل."]
        ],
        pros_en: "Solid runner-up (75%), gives easy probability breakdowns, and trains fast on CPU.",
        pros_ar: "مركز تاني محترم (75%)، بيطلع نسب ثقة لكل رقم، وتدريبه سريع.",
        cons_en: "Because trees check ONE pixel coordinate at a time, shifting the hand left/right confuses them easily.",
        cons_ar: "عشان بيبص على مكان كل بكسل لوحده، لو الإيد اتزاحت يمين أو شمال شوية بيتلخبط."
      },
      {
        id: "lr",
        icon: "🧾",
        short_name: "Logistic Regression",
        name_en: "Multiclass Logistic Regression",
        name_ar: "الانحدار اللوجستي (10 قوالب شفافة)",
        is_winner: false,
        is_baseline: false,
        bar_pct: 84,
        score_short: "Acc 68.7%",
        score_badge: "Accuracy: 68.67% | Macro F1: 0.6891",
        analogy_en: "Creates 10 'average ghost templates' — one for digit 0, one for 1, …, one for 9. When a new photo comes in, it overlaps it on all 10 templates and picks whichever lights up brightest!",
        analogy_ar: "بيعمل زي 10 'قوالب شفافة' (واحد للصفر، واحد للواحد… لحد 9). لما تجيله صورة جديدة بيحطها فوق كل قالب ويشوف أكتر قالب منطبق عليها!",
        steps_en: [
          "Learns 10 separate weight grids (each is 32×32 = 1,024 pixel weights, one per digit).",
          "Multiplies a new photo by each digit's template to compute 10 matching scores.",
          "Uses Softmax to convert those 10 scores into percentages adding up to 100%.",
          "Outputs the digit with the highest percentage."
        ],
        steps_ar: [
          "بيتعلم 10 قوالب أوزان (كل قالب 32×32 = 1,024 وزن، واحد لكل رقم).",
          "بيضرب الصورة الجديدة في كل قالب عشان يطلع 10 درجات تشابه.",
          "بيحوّل الدرجات دي لنسب مئوية مجموعها 100% (بطريقة Softmax).",
          "وبيختار الرقم صاحب أعلى نسبة."
        ],
        params: [
          ["max_iter = 500", "Raised from default 100 so optimization actually finishes converging on 1,024 pixels!", "رفعناه من 100 (الافتراضي) لـ 500 عشان الموديل يلحق يخلص تعلّم مع 1,024 بكسل!"],
          ["random_state = 42", "Reproducible baseline: 68.67% across 10 digits.", "تثبيت النتيجة عند 68.67%."]
        ],
        pros_en: "Fastest image model to train and predict, clean linear baseline (nearly 7× better than random!).",
        pros_ar: "أسرع موديل في التدريب والتوقع، وخط أساس ممتاز (حوالي 7 أضعاف التخمين العشوائي!).",
        cons_en: "Only one rigid template per digit — struggles when people sign the same digit at different angles or lighting.",
        cons_ar: "عنده قالب واحد جامد لكل رقم، فبيتعب لو ناس مختلفة صوّروا نفس الرقم بزوايا أو إضاءة مختلفة."
      }
    ]
  }
];
