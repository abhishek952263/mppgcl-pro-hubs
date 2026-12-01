window.MPPGCL_SUBJECTS = window.MPPGCL_SUBJECTS || [];
window.MPPGCL_SUBJECTS.push(
{
  "id": "som",
  "name": "Strength of Materials — SOM (पदार्थों की सामर्थ्य)",
  "icon": "🏗️",
  "category": "tech",
  "weight": "Very High (11–14 Marks)",
  "topics": [
    {
      "id": "som_stress_strain",
      "title": "Simple Stress, Strain, Elastic Constants & Thermal Stress (प्रतिबल व विकृति)",
      "subtitle": "Mild Steel Curve • E, G, K, μ • Composite Bars • Resilience & Toughness",
      "diagram": "stress_strain",
      "darkMeme": "💀 Mild Steel (Ductile) टूटने से पहले Necking करके कम से कम Warning तो देता है, लेकिन Cast Iron (Brittle) बिना एक भी सिग्नल दिए सीधे टुकड़ों में टूट जाता है — बिल्कुल कुछ लोगों की तरह, जो कल तक 'हमेेशा साथ हूँ' बोलते हैं और अगले दिन सीधे Block!",
      "reelHook": "🚨 Exam Reality: एक फ्री (Unconstrained) छड़ को चाहे 500°C पर गरम कर दो, उसमें Thermal Stress = ZERO होगा! टेंशन (Stress) तभी आती है जब आपको फैलने (आज़ादी) से रोका जाए!",
      "def": "<b>Stress (प्रतिबल σ = P/A)</b> बाहरी भार के विरुद्ध पदार्थ के भीतर उत्पन्न आंतरिक प्रतिरोधी बल प्रति इकाई क्षेत्रफल है। <b>Strain (विकृति ε = ΔL/L)</b> लंबाई में परिवर्तन और मूल लंबाई का अनुपात है। <b>Hooke's Law (σ = E·ε)</b> केवल <b>Proportional Limit</b> तक ही मान्य है।",
      "points": [
        "<b>Mild Steel Stress-Strain Curve (6 मुख्य बिंदु):</b> O→A (Proportional Limit — Hooke's Law), B (Elastic Limit), C (Upper Yield), C' (Lower Yield — Design Base), E (Ultimate Stress σ_u), F (Fracture/Breaking Point — E से F तक Necking)।",
        "<b>Poisson's Ratio (μ = −Lateral Strain / Longitudinal Strain):</b> Engineering Materials = <b>0 से 0.5</b> (Cork = 0, Concrete = 0.1–0.2, Cast Iron = 0.25, Steel = 0.28–0.30, Rubber/Ideal Plastic = 0.5)।",
        "<b>Elastic Constants की संख्या:</b> Isotropic Material के लिए कुल <b>4 (E, G, K, μ)</b>, जिनमें केवल <b>2 स्वतंत्र (Independent)</b> होते हैं। (Orthotropic = 9, Anisotropic = 21)।",
        "<b>Thermal Stress:</b> यदि छड़ को फैलने से रोका जाए तो <b>σ_th = E·α·ΔT</b> (Compression)। यदि मुक्त रूप से फैलने दिया जाए तो <b>Thermal Stress = 0</b>।",
        "<b>Composite Bars (Parallel):</b> दोनों छड़ों में <b>Strain (ε₁ = ε₂)</b> समान होता है और कुल लोड P = P₁ + P₂। (Series में Stress/Load समान और ΔL जुड़ता है)।",
        "<b>Strain Energy गुण:</b> <b>Resilience</b> (Elastic limit तक ऊर्जा), <b>Proof Resilience</b> (अधिकतम Elastic ऊर्जा), <b>Modulus of Resilience = σ_y²/2E</b>, <b>Toughness</b> (Fracture तक कुल ऊर्जा — Impact झेलने की क्षमता)।"
      ],
      "examples": [
        "<b>Ductile (Mild Steel)</b> Tension में <b>45° Cup & Cone</b> (Shear से) और Torsion में <b>90°</b> पर टूटता है; <b>Brittle (Cast Iron)</b> Tension में <b>90°</b> पर और Torsion में <b>45° Helix</b> पर टूटता है!"
      ],
      "formulas": [
        "Uniform Bar Elongation: ΔL = (P · L) / (A · E)  |  Tapered Circular Bar: ΔL = (4 P L) / (π E d₁ d₂)",
        "Self-Weight Elongation: Bar = γL² / (2E) = WL / (2AE)  |  Conical Bar = γL² / (6E)  [Bar का 1/3!]",
        "Elastic Constants (100% Fixed): E = 2G(1 + μ)  |  E = 3K(1 − 2μ)  |  E = (9KG) / (3K + G)",
        "Suddenly Applied Load: σ_sudden = 2 × σ_gradual  (दोगुना प्रतिबल!)"
      ],
      "trick": "<b>E-G-K-μ कभी न भूलने की ट्रिक — '2G (+1), 3K (−2)':</b> E = <b>2G(1+μ)</b>, E = <b>3K(1−2μ)</b>, और दोनों को जोड़ो तो <b>E = 9KG/(3K+G)</b>! <br/><b>Self-Weight Ratio:</b> Uniform Bar = 1/2, Conical Bar = 1/6 (यानी Cone में Bar का ठीक <b>1/3</b> खिंचाव होता है)!",
      "examFacts": [
        "<b>True Stress</b> हमेशा <b>Engineering (Nominal) Stress</b> से अधिक होती है (Tension में, क्योंकि Area घटता है), जबकि <b>True Strain</b>, Engineering Strain से कम होती है।",
        "<b>Factor of Safety (FOS):</b> Ductile के लिए Yield Stress / Working Stress, और Brittle के लिए Ultimate Stress / Working Stress।",
        "<b>Suddenly Applied Load</b> से उत्पन्न तनाव व खिंचाव, धीरे लगाए गए (Gradual) लोड से ठीक <b>दोगुना (2×)</b> होता है।"
      ],
      "numericals": [
        {
          "q": "एक धातु के लिए E = 200 GPa और μ = 0.25 है। Shear Modulus (G) और Bulk Modulus (K) ज्ञात करें।",
          "given": "E = 200 GPa, μ = 0.25",
          "formula": "E = 2G(1 + μ)  ;  E = 3K(1 − 2μ)",
          "sol": "G = 200 / [2(1.25)] = 200 / 2.5 = 80 GPa.   K = 200 / [3(1 − 0.5)] = 200 / 1.5 = 133.33 GPa",
          "ans": "G = 80 GPa, K = 133.33 GPa"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र Hooke's Law की सीमा <b>Elastic Limit</b> टिक कर देते हैं — ग़लत! सटीक उत्तर हमेशा <b>Proportional Limit (Point A)</b> है।",
        "<b>Trap 2:</b> <b>Cast Iron</b> में Tensile Strength बहुत कम लेकिन <b>Compressive Strength बहुत ज़्यादा (~3–4 गुना)</b> होती है!"
      ],
      "mcqs": [
        {
          "q": "Hooke's Law कहाँ तक सटीक रूप से मान्य (Valid) होता है?",
          "opts": [
            "Elastic Limit तक",
            "Proportional Limit तक",
            "Upper Yield Point तक",
            "Ultimate Point तक"
          ],
          "ans": 1,
          "exp": "प्रतिबल-विकृति वक्र पर सीधी रेखा (σ ∝ ε) केवल Proportional Limit (बिंदु A) तक ही रहती है।"
        },
        {
          "q": "अचानक लगाए गए लोड (Suddenly Applied Load) से उत्पन्न प्रतिबल, धीरे लगाए गए लोड से कितना गुना होता है?",
          "opts": [
            "आधा (0.5×)",
            "बराबर (1×)",
            "दोगुना (2×)",
            "चार गुना (4×)"
          ],
          "ans": 2,
          "exp": "Suddenly Applied Load (ऊँचाई h = 0) में σ = 2P/A = 2 × σ_gradual होता है।"
        },
        {
          "q": "एक शंक्वाकार छड़ (Conical Bar) में अपने स्वयं के भार से खिंचाव, समान लंबाई की बेलनाकार छड़ का कितना होता है?",
          "opts": [
            "1/2",
            "1/3",
            "1/4",
            "1/6"
          ],
          "ans": 1,
          "exp": "Uniform Bar = γL²/2E और Conical Bar = γL²/6E, इसलिए अनुपात = (1/6)/(1/2) = 1/3।"
        }
      ]
    },
    {
      "id": "som_sfd_bmd",
      "title": "Shear Force (SFD) & Bending Moment Diagrams (BMD)",
      "subtitle": "Point of Contraflexure • Standard Beams • Differential Relations • Pure Bending",
      "diagram": "sfd_bmd",
      "darkMeme": "💀 Point of Contraflexure पर Bending Moment अचानक अपना साइन (+ से −) बदल लेता है — बिल्कुल उस दोस्त की तरह जो कल तक तुम्हारे साथ बैठकर बॉस की बुराई करता था और आज बॉस के सामने तुम्हारी ही चुगली कर रहा है!",
      "reelHook": "🔥 1-2-4-8 का जादू: Cantilever Point = WL/1 | Cantilever UDL = wL²/2 | SSB Center Point = WL/4 | SSB UDL = wL²/8 — 4 नंबर याद करो, SOM के 2 सवाल मुफ़्त!",
      "def": "<b>Shear Force (V)</b> किसी सेक्शन के एक ओर लगे सभी अनुप्रस्थ बलों का योग है। <b>Bending Moment (M)</b> उस सेक्शन के परितः बलों के आघूर्णों का योग है।",
      "points": [
        "<b>अवकल संबंध (Differential Relations):</b> <b>dV/dx = −w</b> (SFD का ढलान = लोड तीव्रता) और <b>dM/dx = V</b> (BMD का ढलान = Shear Force)।",
        "जहाँ <b>Shear Force शून्य या चिह्न बदलता है</b>, वहाँ <b>Bending Moment अधिकतम (Max BM)</b> होता है।",
        "<b>Point of Contraflexure (Inflection):</b> वह बिंदु जहाँ <b>BM शून्य होकर अपना चिह्न (Hogging ↔ Sagging) बदलता है</b> — मुख्यतः <b>Overhanging Beam</b> में पाया जाता है।",
        "<b>Pure Bending (शुद्ध बंकन):</b> जब बीम के किसी हिस्से में <b>SF = 0</b> और <b>BM = Constant</b> हो (जैसे दो समान Point Loads वाले SSB के बीच का भाग)।",
        "<b>वक्र की घात (Degree Rule):</b> No Load → SF Constant (0°), BM Linear (1°) | UDL → SF Linear (1°), BM Parabolic (2°) | UVL → SF Parabolic (2°), BM Cubic (3°)।"
      ],
      "examples": [
        "यदि किसी बिंदु पर <b>Point Load</b> लगा हो तो SFD में अचानक सीधी छलांग (Sudden Jump) आती है; और यदि <b>External Couple/Moment</b> लगा हो तो BMD में अचानक छलांग आती है (SFD में कोई बदलाव नहीं!)।"
      ],
      "formulas": [
        "Cantilever + Point Load W at end: Max SF = W,  Max BM = W·L (Hogging)",
        "Cantilever + UDL (w/m): Max SF = w·L,  Max BM = wL² / 2",
        "Cantilever + UVL (0 at free end, w at fixed): Max SF = wL/2,  Max BM = wL² / 6",
        "SSB + Center Point Load W: Max SF = W/2,  Max BM = WL / 4 (Sagging)",
        "SSB + Full UDL (w/m): Max SF = wL/2,  Max BM = wL² / 8"
      ],
      "trick": "<b>Sagging vs Hogging चिह्न ट्रिक:</b> <b>Sagging = Smiling (😊 +ve BM)</b> (ऊपर Compression, नीचे Tension) | <b>Hogging = Sad (☹️ −ve BM)</b> (ऊपर Tension, नीचे Compression — जैसे Cantilever)!",
      "examFacts": [
        "<b>Simply Supported Beam</b> के दोनों सिरों पर Hinged/Roller सपोर्ट होने के कारण दोनों सिरों पर <b>BM = 0</b> होता है।",
        "<b>Fixed Beam</b> (दोनों सिरे जकड़े हुए) में Center Point Load पर Max BM = <b>WL/8</b> और Full UDL पर Support BM = <b>wL²/12</b> (केंद्र पर wL²/24) होता है।",
        "BMD के किन्हीं दो बिंदुओं के बीच BM का अंतर, उनके बीच <b>SFD के क्षेत्रफल</b> के बराबर होता है।"
      ],
      "numericals": [
        {
          "q": "6 m लंबी Simply Supported Beam पर 10 kN/m का पूरा UDL लगा है। Maximum Shear Force और Maximum Bending Moment ज्ञात करें।",
          "given": "L = 6 m, w = 10 kN/m",
          "formula": "Max SF = wL / 2  ;  Max BM = wL² / 8",
          "sol": "Max SF = (10 × 6) / 2 = 30 kN.   Max BM = (10 × 6²) / 8 = 360 / 8 = 45 kN·m",
          "ans": "Max SF = 30 kN, Max BM = 45 kN·m"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 'Point of Contraflexure' पर <b>Shear Force = 0</b> टिक कर देते हैं — ग़लत! वहाँ <b>Bending Moment = 0</b> (और चिह्न बदलता है) होता है!",
        "<b>Trap 2:</b> बीम पर Concentrated Couple लगाने पर SFD में कोई बदलाव नहीं होता, केवल <b>BMD में Sudden Jump</b> आता है!"
      ],
      "mcqs": [
        {
          "q": "जहाँ Shear Force अपना चिह्न बदलता है (शून्य होता है), वहाँ Bending Moment कैसा होता है?",
          "opts": [
            "शून्य",
            "न्यूनतम",
            "अधिकतम (Maximum)",
            "अनंत"
          ],
          "ans": 2,
          "exp": "चूँकि dM/dx = V, इसलिए V = 0 होने पर M अधिकतम होता है।"
        },
        {
          "q": "Pure Bending (शुद्ध बंकन) की स्थिति में बीम के अनुभाग में क्या होता है?",
          "opts": [
            "BM = 0, SF = Constant",
            "SF = 0, BM = Constant",
            "SF और BM दोनों शून्य",
            "SF अधिकतम, BM शून्य"
          ],
          "ans": 1,
          "exp": "Pure Bending में कोई Shear Force (SF = 0) नहीं होता और Bending Moment नियत (Constant) रहता है।"
        },
        {
          "q": "UVL (Uniformly Varying Load) के अंतर्गत BMD की आकृति कैसी होती है?",
          "opts": [
            "Linear",
            "Parabolic",
            "Cubic (3rd Degree)",
            "Rectangular"
          ],
          "ans": 2,
          "exp": "UVL के लिए Load = 1°, SFD = 2° (Parabolic), और BMD = 3° (Cubic) होता है।"
        }
      ]
    },
    {
      "id": "som_bending_shear",
      "title": "Bending Stresses & Shear Stress Distribution in Beams (बंकन व कर्तन प्रतिबल)",
      "subtitle": "Flexure Formula • Section Modulus • Rect/Circular/I-Section Shear Profile",
      "diagram": "sfd_bmd",
      "darkMeme": "💀 Neutral Axis (NA) पर Bending Stress ज़ीरो रहता है और सारी मार सबसे ऊपर-नीचे वाली बाहरी परतों को झेलनी पड़ती है — बिल्कुल ऑफिस की तरह, सारा लोड निचले कर्मचारियों पर और बीच वाले मैनेजर (NA) एकदम Stress-Free!",
      "reelHook": "⚡ Shear Stress में खेल उल्टा हो जाता है: Neutral Axis पर Bending = 0, लेकिन Shear Stress MAXIMUM होता है! (आयत में 1.5 τ_avg और वृत्त में 1.33 τ_avg)!",
      "def": "बीम के झुकने पर उत्पन्न अभिलंब प्रतिबल को <b>Bending Equation (M/I = σ/y = E/R)</b> से, और अनुप्रस्थ बल V से उत्पन्न कर्तन प्रतिबल को <b>τ = (V A ȳ) / (I b)</b> से ज्ञात किया जाता है।",
      "points": [
        "<b>Bending Stress Distribution:</b> ऊँचाई के साथ <b>Linear (रेखीय)</b> — Neutral Axis (y = 0) पर <b>σ = 0</b>, और सबसे ऊपर व नीचे की सतह (y_max) पर अधिकतम।",
        "<b>Section Modulus (Z = I / y_max):</b> बीम की बंकन सामर्थ्य (Strength) का सीधा माप (Z ज़्यादा = बीम ज़्यादा मज़बूत)।",
        "<b>Beam of Uniform Strength:</b> वह बीम जिसके प्रत्येक क्रॉस-सेक्शन पर अधिकतम Bending Stress समान रहता है (या तो चौड़ाई b या गहराई d बदलकर बनाई जाती है)।",
        "<b>Shear Stress Distribution (Parabolic):</b> बाहरी सतहों पर τ = 0, और केंद्र (Neutral Axis) पर अधिकतम:<br/>• <b>Rectangular Section:</b> <b>τ_max = (3/2) τ_avg = 1.5 τ_avg</b><br/>• <b>Circular Section:</b> <b>τ_max = (4/3) τ_avg = 1.33 τ_avg</b><br/>• <b>Triangular Section:</b> τ_max = 1.5 τ_avg (लेकिन यह <b>h/2 ऊँचाई पर</b> होता है, Neutral Axis h/3 पर नहीं!!)",
        "<b>I-Section Beam:</b> <b>Flanges</b> मुख्य रूप से Bending Moment (~85%) और बीच का <b>Web</b> Shear Force (~90%) झेलता है।"
      ],
      "examples": [
        "एक ही लकड़ी के तख्ते को चौड़ाई के बजाय <b>ऊँचाई (गहराई d) के बल खड़ा</b> करके रखने पर वह कई गुना ज़्यादा लोड झेलता है क्योंकि <b>Z = bd²/6</b> (गहराई के वर्ग पर निर्भर)!"
      ],
      "formulas": [
        "Bending Equation: M / I = σ / y = E / R  ⇒  σ_max = M / Z",
        "Section Modulus (Z): Rectangle = bd²/6 | Solid Circle = πd³/32 | Hollow Circle = π(D⁴−d⁴)/(32D)",
        "Shear Stress Formula: τ = (V · A · ȳ) / (I · b)",
        "Strongest Rectangular Beam cut from Circular Log (Dia D): d = √2 · b  (b = D/√3, d = √(2/3)D)"
      ],
      "trick": "<b>Shear Stress Max/Avg की ट्रिक — 'आयत 1.5, वृत्त 1.33, त्रिभुज का ट्रैप h/2!':</b> Rectangle = <b>3/2 (1.5)</b>, Circle = <b>4/3 (1.33)</b>, और Triangle में Max Shear NA पर नहीं बल्कि <b>h/2 (Mid-height)</b> पर होता है!",
      "examFacts": [
        "समान क्रॉस-सेक्शनल क्षेत्रफल के लिए बंकन सामर्थ्य का क्रम: <b>I-Section > Rectangular (d > b) > Square > Circular</b>।",
        "समान लंबाई और क्षेत्रफल के लिए <b>Square Beam (भुजा a)</b>, <b>Circular Beam (व्यास d)</b> की तुलना में अधिक मज़बूत होती है (लगभग 1.18 गुना)।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र हर सेक्शन में Max Shear Stress को Neutral Axis पर मान लेते हैं — <b>Triangular Section</b> में Max Shear Stress <b>h/2 (mid-height)</b> पर होता है, जबकि Neutral Axis आधार से h/3 पर होती है!",
        "<b>Trap 2:</b> <b>I-Section</b> में Bending Moment <b>Flanges</b> झेलते हैं और Shear Force <b>Web</b> झेलता है — उल्टा टिक मत करना!"
      ],
      "table": {
        "headers": [
          "क्रॉस-सेक्शन",
          "Section Modulus (Z)",
          "τ_max / τ_avg",
          "Max Shear का स्थान"
        ],
        "rows": [
          [
            "Rectangular (b×d)",
            "bd² / 6",
            "3/2 (1.50)",
            "Neutral Axis (d/2)"
          ],
          [
            "Solid Circular (d)",
            "πd³ / 32",
            "4/3 (1.33)",
            "Neutral Axis (Center)"
          ],
          [
            "Triangular (b×h)",
            "bh² / 24",
            "3/2 (1.50)",
            "Mid-Height (h/2 — Trap!)"
          ],
          [
            "I-Section",
            "अधिकतम (Best)",
            "Web में ~90% Shear",
            "Neutral Axis (Web)"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "एक वृत्ताकार (Circular) बीम में अधिकतम कर्तन प्रतिबल (τ_max) और औसत कर्तन प्रतिबल (τ_avg) का अनुपात कितना होता है?",
          "opts": [
            "3/2 (1.5)",
            "4/3 (1.33)",
            "9/8",
            "2.0"
          ],
          "ans": 1,
          "exp": "वृत्ताकार काट के लिए τ_max = (4/3) τ_avg और आयताकार काट के लिए (3/2) τ_avg होता है।"
        },
        {
          "q": "I-Section Beam में अधिकांश Shear Force किस भाग द्वारा वहन किया जाता है?",
          "opts": [
            "ऊपरी Flange",
            "निचला Flange",
            "Web (मध्य ऊर्ध्वाधर भाग)",
            "संपूर्ण क्षेत्रफल में बराबर"
          ],
          "ans": 2,
          "exp": "I-Section में Bending Moment मुख्यतः Flanges और Shear Force मुख्यतः Web झेलता है।"
        },
        {
          "q": "त्रिभुजाकार (Triangular) सेक्शन की बीम में अधिकतम Shear Stress कहाँ उत्पन्न होता है?",
          "opts": [
            "शीर्ष पर",
            "Neutral Axis (h/3) पर",
            "मध्य ऊँचाई (h/2) पर",
            "आधार पर"
          ],
          "ans": 2,
          "exp": "यह प्रसिद्ध एग्जाम ट्रैप है: त्रिभुज में τ_max = 1.5 τ_avg होता है और यह आधार से h/2 ऊँचाई पर बनता है।"
        }
      ]
    },
    {
      "id": "som_torsion_deflection",
      "title": "Torsion of Shafts & Deflection of Beams (मरोड़ व विक्षेपण)",
      "subtitle": "Solid vs Hollow Shaft • Series/Parallel Shafts • Standard Deflections (3-8-48-384)",
      "diagram": "sfd_bmd",
      "darkMeme": "💀 Hollow Shaft अंदर से खाली होकर भी Solid Shaft से ज़्यादा मज़बूत होती है — ठीक उन लोगों की तरह जो अंदर से पूरी तरह खाली (Dead Inside) हैं, लेकिन बाहर से दुनिया का पूरा प्रेशर (Torque) झेलकर मुस्कुरा रहे हैं!",
      "reelHook": "🎯 एक शाफ़्ट का व्यास सिर्फ़ दोगुना (2d) कर दो, तो उसकी Torque क्षमता 8 गुना (2³) और Stiffness 16 गुना (2⁴) बढ़ जाती है!",
      "def": "<b>Torsion Equation (T/J = τ/r = Gθ/L)</b> घूमने वाले शाफ़्टों में मरोड़ प्रतिबल व ट्विस्ट कोण बताता है। लोड के कारण बीम के नीचे झुकने की दूरी को <b>Deflection (δ)</b> और झुकाव कोण को <b>Slope (θ)</b> कहते हैं।",
      "points": [
        "<b>Torsion Stress Distribution:</b> शाफ़्ट के केंद्र (r = 0) पर τ = 0, और बाहरी सतह (r = d/2) पर अधिकतम (<b>τ_max = 16T / πd³</b>)।",
        "<b>Hollow vs Solid Shaft:</b> समान भार, लंबाई और धातु के लिए <b>Hollow Shaft</b>, Solid Shaft से अधिक मज़बूत (Stronger) और अधिक कड़ा (Stiffer) होता है।",
        "<b>Series vs Parallel Shafts:</b><br/>• <b>Series:</b> Torque समान (T₁ = T₂ = T), कुल Twist जुड़ता है (θ = θ₁ + θ₂)।<br/>• <b>Parallel:</b> Twist समान (θ₁ = θ₂), कुल Torque जुड़ता है (T = T₁ + T₂)।",
        "<b>Combined Bending & Torsion:</b> Equivalent Bending Moment <b>M_e = ½ [M + √(M² + T²)]</b> और Equivalent Torque <b>T_e = √(M² + T²)</b>।",
        "<b>Deflection Methods:</b> Double Integration, Macaulay's Method, Moment Area Method, Castigliano's Theorem।"
      ],
      "examples": [
        "गाड़ी की प्रोपेलर शाफ़्ट और पावर प्लांट की टरबाइन कपलिंग शाफ़्ट पर <b>Torsion + Bending</b> दोनों एक साथ लगते हैं।"
      ],
      "formulas": [
        "Torsion Equation: T / J = τ / r = G·θ / L  |  Solid J = πd⁴/32  |  Polar Section Modulus Z_p = πd³/16",
        "Power Transmitted: P = (2 π N T) / 60  (Watts)  |  Torsional Rigidity = G · J",
        "Standard Deflections (δ_max) & Slopes (θ_max):<br/>• Cantilever + End Point W: δ = WL³/(3EI), θ = WL²/(2EI)<br/>• Cantilever + UDL w: δ = wL⁴/(8EI), θ = wL³/(6EI)<br/>• SSB + Center Point W: δ = WL³/(48EI), θ = WL²/(16EI)<br/>• SSB + Full UDL w: δ = 5wL⁴/(384EI), θ = wL³/(24EI)"
      ],
      "trick": "<b>Deflection का गोल्डन कोड — '3, 8, 48, 384' और Slope का '2, 6, 16, 24':</b><br/>Cantilever Point (3, 2) | Cantilever UDL (8, 6) | SSB Point (48, 16) | SSB UDL (5/384, 24) — पूरी लिस्ट एक ही साँस में याद!",
      "examFacts": [
        "समान व्यास (d) के Solid Shaft और Hollow Shaft (d_i = d/2) की शक्ति का अनुपात: <b>Hollow = 15/16 (93.75%)</b> ताकत देता है, जबकि उसका वज़न 25% कम होता है!",
        "<b>Torsional Stiffness = T / θ = GJ / L</b>।",
        "<b>Maxwell's Reciprocal Theorem</b> केवल Linear Elastic Structures पर लागू होता है।"
      ],
      "numericals": [
        {
          "q": "एक सॉलिड शाफ़्ट 300 RPM पर घूमते हुए 1000 N·m का Torque ट्रांसमिट करता है। ट्रांसमिट की गई पावर (kW में) निकालें (π = 3.14)।",
          "given": "N = 300 RPM, T = 1000 N·m",
          "formula": "P = (2 π N T) / 60",
          "sol": "P = (2 × 3.14 × 300 × 1000) / 60 = 2 × 3.14 × 5 × 1000 = 31,400 W = 31.4 kW",
          "ans": "31.4 kW"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Z (Bending = πd³/32)</b> और <b>Z_p (Torsion = πd³/16)</b> को आपस में बदल देते हैं — याद रखो: Polar हमेशा दोगुना (<b>J = 2I</b>, <b>Z_p = 2Z</b>) होता है!",
        "<b>Trap 2:</b> <b>Torque क्षमता ∝ d³</b> होती है, जबकि <b>Torsional Stiffness ∝ d⁴</b> होती है!"
      ],
      "mcqs": [
        {
          "q": "एक सॉलिड शाफ़्ट का व्यास दोगुना (2d) करने पर उसकी Torque ट्रांसमिट करने की क्षमता कितनी गुनी बढ़ जाएगी?",
          "opts": [
            "2 गुनी",
            "4 गुनी",
            "8 गुनी",
            "16 गुनी"
          ],
          "ans": 2,
          "exp": "चूँकि T = (π/16) τ d³ ⇒ T ∝ d³, इसलिए व्यास 2 गुना करने पर क्षमता 2³ = 8 गुनी बढ़ जाती है।"
        },
        {
          "q": "Full UDL वाली Simply Supported Beam का मध्य में अधिकतम विक्षेपण (Max Deflection) कितना होता है?",
          "opts": [
            "WL³ / 48EI",
            "wL⁴ / 8EI",
            "5 wL⁴ / 384EI",
            "wL⁴ / 384EI"
          ],
          "ans": 2,
          "exp": "ट्रिक 3, 8, 48, 384: SSB + Full UDL के लिए δ_max = 5wL⁴ / (384EI)।"
        },
        {
          "q": "संयुक्त Bending (M) और Torsion (T) के अंतर्गत Equivalent Torque (T_e) का सूत्र क्या है?",
          "opts": [
            "M + T",
            "√(M² + T²)",
            "½[M + √(M² + T²)]",
            "M² + T²"
          ],
          "ans": 1,
          "exp": "Equivalent Torque T_e = √(M² + T²) और Equivalent Bending Moment M_e = ½[M + √(M² + T²)] होता है।"
        }
      ]
    },
    {
      "id": "som_principal_mohr",
      "title": "Principal Stresses, Mohr's Circle & Thin/Thick Cylinders",
      "subtitle": "Major/Minor Principal Stress • Hoop & Longitudinal Stress • Lame's Equation",
      "diagram": "mohr_circle",
      "darkMeme": "💀 Thin Cylinder में Hoop Stress हमेशा Longitudinal Stress का दोगुना होता है — इसलिए सिलेंडर फटने पर हमेशा लंबाई में चीर कर फटता है! मतलब कमज़ोर नस पर दोगुना प्रेशर पड़े तो धमाका वहीं से होता है!",
      "reelHook": "⚡ Mohr's Circle की 3 सबसे बड़ी शॉर्टकट बातें: Radius = τ_max | Pure Shear = Center (0,0) | Hydrostatic (σx=σy, τ=0) = सिर्फ़ एक बिंदु (Point)!",
      "def": "<b>Principal Planes</b> वे तल हैं जिन पर Shear Stress <b>शून्य (τ = 0)</b> होता है और Normal Stress अधिकतम/न्यूनतम (σ₁, σ₂) होता है। <b>Thin Cylinder (t < d/20)</b> में दीवार की मोटाई पर प्रतिबल एकसमान माना जाता है।",
      "points": [
        "<b>Mohr's Circle गुण:</b> केंद्र C = ((σx+σy)/2, 0), त्रिज्या <b>R = τ_max = (σ₁ − σ₂)/2</b>। वास्तविक कोण θ, मोहर वृत्त में <b>2θ</b> दिखता है।",
        "<b>Maximum Shear Stress Plane:</b> Principal Plane से ठीक <b>45°</b> (Mohr Circle में 90°) पर होता है।",
        "<b>Uniaxial Tension (केवल σ_x):</b> अधिकतम Shear Stress 45° के तल पर <b>σ_x / 2</b> होता है।",
        "<b>Thin Cylinder (t < d/20):</b> <b>Hoop Stress σ_h = pd/2t</b> और <b>Longitudinal Stress σ_l = pd/4t</b>। (अनुपात σ_h : σ_l = <b>2 : 1</b>)।",
        "<b>Thin Spherical Shell:</b> सभी दिशाओं में <b>σ = pd / 4t</b> (सिलेंडर से आधी मोटाई लगती है!)।",
        "<b>Thick Cylinder (t > d/20):</b> <b>Lame's Equation</b> उपयोग होता है — Radial Stress अंदर (−p) से बाहर (0), और Hoop Stress अंदर की सतह पर अधिकतम (Tensile) होता है।"
      ],
      "examples": [
        "LPG सिलेंडर, बॉयलर ड्रम व कंप्रेस्ड एयर टैंक में <b>Thin Cylinder</b> और तोप की नली (Gun Barrel) व हाई प्रेशर हाइड्रोलिक प्रेस में <b>Thick Cylinder (Lame's Theory)</b> लगता है।"
      ],
      "formulas": [
        "Principal Stresses: σ₁,₂ = (σx + σy)/2 ± √[ ((σx − σy)/2)² + τ_xy² ]",
        "In-plane Max Shear: τ_max = (σ₁ − σ₂) / 2 = R  |  Absolute Max Shear = Max of |σ₁−σ₂|/2, |σ₁|/2, |σ₂|/2",
        "Thin Cylinder: σ_h = pd / (2t)  |  σ_l = pd / (4t)  |  Max Shear in Wall = pd / (8t) [in-plane] & pd / (4t) [absolute]",
        "Volumetric Strain: Cylinder ε_v = (pd / 4tE)(5 − 4μ)  |  Sphere ε_v = (3pd / 4tE)(1 − μ)"
      ],
      "trick": "<b>Cylinder vs Sphere की 1-सेकंड ट्रिक:</b> <b>Hoop = 2</b> (pd/2t), <b>Long = 4</b> (pd/4t), <b>Sphere = 4</b> (pd/4t)! और Volumetric Strain में Cylinder = <b>(5 − 4μ)</b>!",
      "examFacts": [
        "<b>Compound Thick Cylinder (Shrink Fitting)</b> इसलिए बनाई जाती है ताकि अंदरूनी दीवार पर शुरुआती Compressive Hoop Stress आ जाए और अधिक आंतरिक दाब झेला जा सके।",
        "<b>Wire Winding of Thin Cylinder</b> करने से Hoop Stress घट जाता है और सिलेंडर की क्षमता बढ़ जाती है।"
      ],
      "numericals": [
        {
          "q": "एक Thin Cylinder का व्यास d = 800 mm, मोटाई t = 8 mm और आंतरिक दाब p = 2 MPa है। Hoop Stress (σ_h) और Longitudinal Stress (σ_l) ज्ञात करें।",
          "given": "d = 800 mm, t = 8 mm, p = 2 MPa",
          "formula": "σ_h = pd / (2t) ;  σ_l = pd / (4t)",
          "sol": "σ_h = (2 × 800) / (2 × 8) = 100 MPa.   σ_l = σ_h / 2 = 50 MPa",
          "ans": "σ_h = 100 MPa, σ_l = 50 MPa"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र Thin Cylinder में <b>Volumetric Strain</b> का कारक (5−4μ) की जगह (4−5μ) टिक कर देते हैं — याद रखो: पहले बड़ा नंबर <b>5 − 4μ</b>!",
        "<b>Trap 2:</b> यदि σ₁ = +80 और σ₂ = +40 MPa हों, तो In-plane τ_max = (80−40)/2 = 20 MPa होगा, लेकिन <b>Absolute Max Shear (σ₃=0 सहित)</b> = 80/2 = <b>40 MPa</b> होगा!"
      ],
      "mcqs": [
        {
          "q": "Hydrostatic Stress State (σx = σy = σ, τ = 0) के लिए Mohr's Circle की आकृति कैसी होती है?",
          "opts": [
            "बड़ा वृत्त",
            "एक बिंदु (Point of Zero Radius)",
            "सीधी रेखा",
            "दीर्घवृत्त"
          ],
          "ans": 1,
          "exp": "जब σ₁ = σ₂ = σ हो, तो Radius R = (σ₁ − σ₂)/2 = 0 हो जाती है, अतः मोहर वृत्त एक बिंदु बनता है।"
        },
        {
          "q": "Thick Cylinder के डिज़ाइन में किस समीकरण का उपयोग किया जाता है?",
          "opts": [
            "Euler's Equation",
            "Lame's Equation",
            "Bernoulli's Equation",
            "Clapeyron's Equation"
          ],
          "ans": 1,
          "exp": "मोटे सिलेंडर (t > d/20) में Radial व Hoop Stress निकालने हेतु Lame's Equations उपयोग होती हैं।"
        },
        {
          "q": "Thin Cylinder में Volumetric Strain का सूत्र क्या है?",
          "opts": [
            "(pd/2tE)(5−4μ)",
            "(pd/4tE)(5−4μ)",
            "(pd/4tE)(4−5μ)",
            "(3pd/4tE)(1−μ)"
          ],
          "ans": 1,
          "exp": "ε_v = 2ε_h + ε_l = (pd/4tE)(5 − 4μ)।"
        }
      ]
    },
    {
      "id": "som_columns",
      "title": "Columns, Struts, Euler Buckling & Rankine Formula (स्तंभ)",
      "subtitle": "4 End Conditions • Slenderness Ratio • Core/Kernel of Section",
      "diagram": "columns",
      "darkMeme": "💀 एक Column पर ज़्यादा प्रेशर पड़े तो वो सीधा टूटता नहीं, पहले टेढ़ा होकर झुक (Buckle) जाता है — बिल्कुल इंसान की तरह, ज़िम्मेदारियों के बोझ तले टूटने से पहले कमर झुक जाती है! बस दोनों सिरे Fixed (सपोर्ट) हों तो ताकत 4 गुना बढ़ जाती है!",
      "reelHook": "🔥 End Conditions की ताकत का अनुपात रट लो: Fixed-Free (¼) : Hinged-Hinged (1) : Fixed-Hinged (2) : Both-Fixed (4) — यानी Both Fixed, Fixed-Free से 16 गुना ज़्यादा मज़बूत!",
      "def": "<b>Column (स्तंभ)</b> एक ऊर्ध्वाधर संपीड़न अवयव है (जबकि <b>Strut</b> किसी भी कोण पर लगा संपीड़न अवयव है)। Short Columns <b>Crushing</b> से और Long Columns <b>Buckling (बकलिंग)</b> से विफल होते हैं।",
      "points": [
        "<b>Slenderness Ratio (λ = L_e / k_min):</b> Effective Length और Minimum Radius of Gyration (k_min = √(I_min/A)) का अनुपात। (Mild Steel के लिए Euler λ > 80 पर मान्य)।",
        "<b>4 End Conditions (रट लो!):</b><br/>1) Both Ends Hinged: <b>L_e = L</b> (P = π²EI / L²)<br/>2) One Fixed, Other Free: <b>L_e = 2L</b> (P = π²EI / 4L²)<br/>3) One Fixed, Other Hinged: <b>L_e = L / √2</b> (P = 2π²EI / L²)<br/>4) Both Ends Fixed: <b>L_e = L / 2</b> (P = 4π²EI / L²)",
        "<b>Rankine-Gordon Formula:</b> Short, Medium और Long <b>तीनों स्तंभों</b> के लिए मान्य (1/P_R = 1/P_c + 1/P_E)।",
        "<b>Middle-Third Rule (No Tension in Column):</b> आयताकार स्तंभ (b×d) में बिना Tension के लोड लगाने का क्षेत्र (Core/Kernel) <b>Rhombus (समचतुर्भुज)</b> होता है (e ≤ b/6) और वृत्ताकार स्तंभ (व्यास d) के लिए <b>d/4 व्यास का वृत्त (e ≤ d/8)</b> होता है!"
      ],
      "examples": [
        "ब्रिज के पिलर और इंजन की <b>Connecting Rod</b> (Buckling के लिए) स्तंभ सिद्धांत पर डिज़ाइन होती हैं।"
      ],
      "formulas": [
        "Euler's Crippling Load: P_E = (π² · E · I_min) / L_e²",
        "Slenderness Ratio: λ = L_e / k_min  |  Critical Stress σ_cr = π² E / λ²",
        "Rankine's Load: P_R = (σ_c · A) / (1 + a · λ²)  [जहाँ Rankine Constant a = σ_c / (π² E)]",
        "Middle-Third / Core Eccentricity: Rectangle e ≤ d/6 ;  Solid Circle e ≤ d/8"
      ],
      "trick": "<b>Core (No Tension) Eccentricity ट्रिक — 'Rect 6, Circle 8':</b> आयत में <b>d/6</b> (Middle Third), और वृत्त में <b>d/8</b> (Middle Quarter — व्यास d/4)! (हर JE पेपर का फेवरेट ट्रैप!)",
      "examFacts": [
        "स्तंभ हमेशा उस अक्ष के परितः झुकता (Buckle) है जिसके परितः <b>Moment of Inertia न्यूनतम (I_min)</b> हो।",
        "Euler के सूत्र में स्तंभ का क्रशिंग प्रतिबल (σ_c) शामिल नहीं होता, इसलिए यह Short Columns के लिए बहुत अधिक (असुरक्षित) लोड बताता है।"
      ],
      "numericals": [
        {
          "q": "एक Fixed-Free (Cantilever) स्तंभ का Euler Buckling Load 25 kN है। यदि इसके दोनों सिरे Fixed कर दिए जाएँ, तो नया Buckling Load क्या होगा?",
          "given": "P_fixed-free = 25 kN (L_e1 = 2L);  Both Fixed के लिए L_e2 = L/2",
          "formula": "P_E ∝ 1 / L_e²",
          "sol": "P₂ / P₁ = (2L)² / (L/2)² = 4 / (1/4) = 16  ⇒  P₂ = 16 × 25 = 400 kN",
          "ans": "400 kN"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र Circle के Core का <b>व्यास (d/4)</b> और <b>अधिकतम Eccentricity (d/8)</b> में कंफ्यूज़ हो जाते हैं — ध्यान दें: त्रिज्या/Eccentricity = <b>d/8</b> और पूरा व्यास = <b>d/4</b>!",
        "<b>Trap 2:</b> Euler Load में हमेशा <b>I_min</b> लेना है, I_max नहीं!"
      ],
      "mcqs": [
        {
          "q": "Both Ends Fixed स्तंभ की बकलिंग सामर्थ्य, Fixed-Free स्तंभ की तुलना में कितनी गुनी होती है?",
          "opts": [
            "4 गुनी",
            "8 गुनी",
            "16 गुनी",
            "2 गुनी"
          ],
          "ans": 2,
          "exp": "Fixed-Free = (1/4) P₀ और Both Fixed = 4 P₀, इसलिए अनुपात = 4 / (1/4) = 16 गुना।"
        },
        {
          "q": "वृत्ताकार स्तंभ (व्यास d) में बिना Tension उत्पन्न हुए लोड की अधिकतम Eccentricity (e) कितनी हो सकती है?",
          "opts": [
            "d / 4",
            "d / 6",
            "d / 8",
            "d / 3"
          ],
          "ans": 2,
          "exp": "ठोस वृत्त के लिए अधिकतम Eccentricity e = d/8 और Core का व्यास = d/4 होता है।"
        },
        {
          "q": "Rankine's Constant (a) का सूत्र क्या है?",
          "opts": [
            "π²E / σ_c",
            "σ_c / (π²E)",
            "σ_c · E / π²",
            "E / σ_c"
          ],
          "ans": 1,
          "exp": "Rankine Constant a = σ_c / (π² E) होता है (विमाहीन राशि)।"
        }
      ]
    }
  ]
},
{
  "id": "tom",
  "name": "Theory of Machines — TOM (मशीनों के सिद्धांत)",
  "icon": "⚙️",
  "category": "tech",
  "weight": "Very High (10–13 Marks)",
  "topics": [
    {
      "id": "tom_kinematics",
      "title": "Kinematic Links, Pairs, DOF, Grashof's Law & Inversions",
      "subtitle": "Lower/Higher Pairs • Kutzbach • 4-Bar, Single & Double Slider • Coriolis Acc.",
      "diagram": "grashof",
      "darkMeme": "💀 Degree of Freedom F = 0 मतलब Structure (जकड़ा हुआ), F = 1 मतलब Constrained Mechanism (कंट्रोल में), और F = 2 मतलब अनियंत्रित! बिल्कुल जीवन जैसा — आज़ादी (DOF) ज़्यादा हुई तो इंसान भटक जाता है और शून्य हुई तो डिप्रेशन!",
      "reelHook": "🔥 Coriolis Acceleration (2·ω·v) का पक्का सवाल: यह केवल तभी आता है जब कोई स्लाइडर एक 'घूमती हुई कड़ी (Rotating Link)' पर खिसक रहा हो — जैसे Crank & Slotted Lever Quick Return!",
      "def": "<b>Kinematic Link</b> मशीन का वह दृढ़ (या द्रव/लचीला) भाग है जो सापेक्ष गति करता है। कम से कम 4 लिंक्स (1 फिक्स) से <b>Mechanism</b> बनता है। किसी लिंक को बारी-बारी से फिक्स करके अलग-अलग मैकेनिज़्म बनाना <b>Inversion</b> कहलाता है।",
      "points": [
        "<b>Lower Pair (Surface Contact):</b> Sliding, Turning, Screw, Cylindrical, Spherical, Planar (6 प्रकार)। <b>Higher Pair (Point/Line Contact):</b> Cam-Follower, Gears, Belt-Pulley, Ball Bearing।",
        "<b>Kutzbach Criterion (Planar DOF):</b> <b>F = 3(L − 1) − 2J − H</b>। (Ternary Joint = 2 Binary Joints, Quaternary = 3 Binary Joints)।",
        "<b>Grashof's Law (4-Bar):</b> <b>s + l ≤ p + q</b>। <b>S-Fixed</b> → Double Crank (Coupling Rod of Locomotive); <b>Adjacent Fixed</b> → Crank-Rocker (Beam Engine); <b>Opposite Fixed</b> → Double Rocker (Watt's Indicator)।",
        "<b>Single Slider Crank (4 Inversions):</b><br/>• Cylinder Fixed → Reciprocating Engine / Compressor<br/>• Crank Fixed → <b>Whitworth Quick Return</b> & Gnome Rotary Engine<br/>• Connecting Rod Fixed → <b>Crank & Slotted Lever Quick Return</b> (Shaper) & Oscillating Cylinder<br/>• Slider Fixed → <b>Pendulum / Bull / Hand Pump</b>",
        "<b>Double Slider Crank (3 Inversions):</b> Slotted Plate Fixed → <b>Elliptical Trammel</b>; One Slider Fixed → <b>Scotch Yoke</b> (SHM बनाता है); Connecting Link Fixed → <b>Oldham's Coupling</b> (Parallel Offset Shafts)।",
        "<b>Coriolis Acceleration:</b> a_c = <b>2 · ω · v</b> (दिशा: वेग v को ω की दिशा में 90° घुमाने पर)।"
      ],
      "examples": [
        "गाड़ी की स्टीयरिंग में <b>Ackermann Steering</b> (केवल Turning Pairs — ज़्यादा प्रयुक्त) और <b>Davis Steering</b> (Sliding Pairs — सैद्धांतिक रूप से सटीक) उपयोग होती है।"
      ],
      "formulas": [
        "Kutzbach DOF: F = 3(L − 1) − 2J − H  |  Grubler (F=1, H=0): 3L − 2J − 4 = 0",
        "Grashof's Law: s + l ≤ p + q",
        "Number of Instantaneous Centres (I-Centres): N = n(n − 1) / 2  (Aronhold-Kennedy Theorem: 3 I-centres एक सीधी रेखा में!)",
        "Coriolis Acceleration: a_c = 2 · ω · v",
        "Hooke's Joint (Universal Joint): Max Speed Ratio = 1 / cos α  |  Min = cos α"
      ],
      "trick": "<b>Single Slider Inversions ट्रिक — 'Cy-En, Cr-Wh, Co-Sl, Sl-Ha':</b> <b>Cy</b>linder=<b>En</b>gine | <b>Cr</b>ank=<b>Wh</b>itworth | <b>Co</b>nnecting Rod=<b>Sl</b>otted Lever | <b>Sl</b>ider=<b>Ha</b>nd Pump!",
      "examFacts": [
        "<b>Oldham's Coupling</b> दो <b>समानांतर लेकिन थोड़े हटे हुए (Parallel Offset)</b> शाफ़्टों को, और <b>Hooke's Joint (Universal Joint)</b> दो <b>प्रतिच्छेदी (Intersecting)</b> शाफ़्टों को जोड़ता है।",
        "<b>Pantograph</b> का उपयोग आकृति को बड़ा या छोटा (Enlarge/Reduce) करने में होता है (केवल Turning Pairs)।",
        "<b>Peaucellier Mechanism</b> और <b>Hart Mechanism</b> Exact Straight Line बनाने वाले मैकेनिज़्म हैं (Watt's Approximate है)।"
      ],
      "numericals": [
        {
          "q": "एक 6-लिंक Planar Mechanism में 7 Binary Joints और 0 Higher Pairs हैं। इसकी Degree of Freedom (F) और Instantaneous Centres (N) ज्ञात करें।",
          "given": "L = 6, J = 7, H = 0",
          "formula": "F = 3(L − 1) − 2J − H  ;  N = L(L − 1) / 2",
          "sol": "F = 3(6 − 1) − 2(7) − 0 = 15 − 14 = 1 (Constrained Mechanism).   N = 6 × 5 / 2 = 15 I-Centres",
          "ans": "F = 1 और N = 15 I-Centres"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Whitworth</b> और <b>Crank & Slotted Lever</b> में फिक्स लिंक उल्टा कर देते हैं — याद रखो: <b>Crank Fixed = Whitworth</b>, और <b>Connecting Rod Fixed = Crank & Slotted Lever</b>!",
        "<b>Trap 2:</b> <b>Davis Steering</b> में Sliding Pairs होते हैं (ज़्यादा घिसाव), जबकि <b>Ackermann</b> में केवल Turning Pairs होते हैं (इसीलिए कारों में Ackermann लगता है)!"
      ],
      "mcqs": [
        {
          "q": "Crank and Slotted Lever Quick Return Mechanism में किस लिंक को फिक्स किया जाता है?",
          "opts": [
            "Crank",
            "Connecting Rod",
            "Slider",
            "Cylinder"
          ],
          "ans": 1,
          "exp": "Single Slider Crank में Connecting Rod फिक्स करने पर Crank & Slotted Lever और Crank फिक्स करने पर Whitworth मिलता है।"
        },
        {
          "q": "Coriolis Component of Acceleration का परिमाण कितना होता है?",
          "opts": [
            "ω² r",
            "ω v",
            "2 ω v",
            "v² / r"
          ],
          "ans": 2,
          "exp": "जब कोई कण वेग v से घूमती हुई कड़ी (ω) पर खिसकता है, तो Coriolis त्वरण a_c = 2ωv उत्पन्न होता है।"
        },
        {
          "q": "दो प्रतिच्छेदी (Intersecting) शाफ़्टों को जोड़ने के लिए किस कपलिंग का उपयोग होता है?",
          "opts": [
            "Oldham's Coupling",
            "Hooke's (Universal) Joint",
            "Muff Coupling",
            "Flange Coupling"
          ],
          "ans": 1,
          "exp": "Intersecting Shafts = Hooke's Joint, और Parallel Offset Shafts = Oldham's Coupling।"
        }
      ]
    },
    {
      "id": "tom_cams_vibrations",
      "title": "Cams, Followers & Mechanical Vibrations (कैम व यांत्रिक कंपन)",
      "subtitle": "Cycloidal Cam (High Speed) • Resonance • Critical/Whirling Speed • Damping",
      "diagram": "joints_springs",
      "darkMeme": "💀 जब बाहरी प्रेशर की फ़्रीक्वेंसी आपकी अंदरूनी बर्दाश्त करने की फ़्रीक्वेंसी (Natural Frequency) से मैच कर जाए, तो सिस्टम में <b>Resonance (अनुनाद)</b> होकर पूरा पुल टूट जाता है — इसी वजह से एग्जाम से एक रात पहले दिमाग का Amplitude अनंत (∞) हो जाता है!",
      "reelHook": "🎯 High Speed Cams के लिए सबसे बेस्ट Follower Motion = CYCLOIDAL MOTION (क्योंकि इसमें Jerk शून्य/सीमित रहता है और झटका नहीं लगता)!",
      "def": "<b>Cam & Follower</b> (Higher Pair) घूर्णी गति को वांछित Reciprocating/Oscillating गति में बदलते हैं। <b>Vibration</b> किसी पिंड का अपनी माध्य स्थिति के इर्द-गिर्द दोलन है।",
      "points": [
        "<b>Cam Nomenclature:</b> <b>Base Circle</b> (सबसे छोटा वृत्त — Cam का आकार इसी से तय होता है), <b>Pitch Point</b> (जहाँ <b>Pressure Angle अधिकतम</b> होता है — मान < 30° होना चाहिए ताकि जाम न हो), <b>Prime Circle</b>।",
        "<b>Follower Motion:</b> Low Speed → Uniform Velocity; Medium Speed → <b>SHM / Parabolic</b>; <b>Very High Speed → Cycloidal Motion</b> (Zero sudden Jerk)।",
        "<b>Natural Frequency (ω_n):</b> <b>ω_n = √(k / m) = √(g / δ)</b> (जहाँ δ = Static Deflection)।",
        "<b>Damping Ratio (ζ = c / c_c):</b> <b>ζ < 1 (Underdamped — दोलन होते हैं)</b>, <b>ζ = 1 (Critically Damped — बिना दोलन के सबसे तेज़ शांत)</b>, <b>ζ > 1 (Overdamped — बहुत धीमा)</b>।",
        "<b>Resonance:</b> जब ω = ω_n हो, तो Amplitude बहुत अधिक (Undamped में ∞) हो जाता है।",
        "<b>Critical / Whirling Speed of Shaft (N_c):</b> वह गति जिस पर शाफ़्ट में भारी बंकन कंपन होता है — यह शाफ़्ट की Natural Transverse Frequency के बराबर होती है: <b>N_c = 30 / (π √(δ/g)) ≈ 30 / √δ</b> (लगभग)!"
      ],
      "examples": [
        "IC इंजन के Inlet व Exhaust Valves को ठीक समय पर खोलने-बंद करने के लिए <b>Camshaft</b> उपयोग होती है। कार के शॉक एब्जॉर्बर में <b>Damping</b> होती है ताकि गाड़ी उछलती न रहे।"
      ],
      "formulas": [
        "Natural Frequency: f_n = (1 / 2π) √(k / m) = (1 / 2π) √(g / δ) ≈ 0.4985 / √δ  (Hz)",
        "Critical Damping Coefficient: c_c = 2 √(k · m) = 2 m ω_n  |  Damping Ratio: ζ = c / c_c",
        "Damped Natural Frequency: ω_d = ω_n √(1 − ζ²)",
        "Logarithmic Decrement: δ_log = ln(x₁ / x₂) = (2π ζ) / √(1 − ζ²)",
        "Vibration Isolation (Transmissibility < 1): तभी संभव है जब <b>ω / ω_n > √2 (1.414)</b> हो!"
      ],
      "trick": "<b>Vibration Isolation का जादुई नंबर — '√2 (1.414)':</b> मशीन के नीचे रबर पैड (Isolator) तभी काम करेगा जब Frequency Ratio <b>(ω / ω_n) > √2</b> हो! (उससे कम पर वाइब्रेशन और बढ़ जाएगा!)",
      "examFacts": [
        "<b>Dunkerley's Method</b> का उपयोग कई लोड वाली शाफ़्ट की <b>Critical (Whirling) Speed</b> निकालने के लिए किया जाता है (1/f² = 1/f₁² + 1/f₂² + ... )।",
        "<b>Offset Follower</b> का उपयोग Cam द्वारा Follower पर लगने वाले <b>Side Thrust (Pressure Angle)</b> को कम करने के लिए किया जाता है।",
        "<b>Torsional Vibration</b> में <b>Node</b> वह बिंदु है जहाँ कंपन का आयाम (Amplitude) सदैव <b>शून्य</b> होता है।"
      ],
      "numericals": [
        {
          "q": "एक स्प्रिंग-मास सिस्टम में स्प्रिंग की स्टिफ़नेस k = 4000 N/m और द्रव्यमान m = 10 kg है। इसकी Natural Angular Frequency (ω_n) और Critical Damping (c_c) ज्ञात करें।",
          "given": "k = 4000 N/m, m = 10 kg",
          "formula": "ω_n = √(k / m)  ;  c_c = 2 m ω_n",
          "sol": "ω_n = √(4000 / 10) = √400 = 20 rad/s.   c_c = 2 × 10 × 20 = 400 N·s/m",
          "ans": "ω_n = 20 rad/s और c_c = 400 N·s/m"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Base Circle</b> और <b>Pitch Circle</b> में उलझ जाते हैं — याद रखो: Cam का आकार हमेशा <b>Base Circle</b> से तय होता है और अधिकतम Pressure Angle <b>Pitch Point</b> पर होता है!",
        "<b>Trap 2:</b> <b>Critically Damped (ζ = 1)</b> सिस्टम में कोई दोलन (Oscillation) नहीं होता — यह सबसे तेज़ी से शून्य स्थिति पर लौटता है!"
      ],
      "mcqs": [
        {
          "q": "बहुत उच्च गति (High Speed) के Cams के लिए सबसे उपयुक्त Follower Motion कौन-सा है?",
          "opts": [
            "Uniform Velocity",
            "SHM",
            "Parabolic",
            "Cycloidal Motion"
          ],
          "ans": 3,
          "exp": "Cycloidal Motion में Jerk सीमित व स्मूद रहता है (शुरू व अंत में कोई झटका नहीं), इसलिए High Speed Cams के लिए सर्वश्रेष्ठ है।"
        },
        {
          "q": "मशीन में Vibration Isolation प्रभावी होने के लिए Frequency Ratio (ω / ω_n) का मान कितना होना चाहिए?",
          "opts": [
            "< 1",
            "= 1",
            "> √2 (1.414)",
            "= 0.5"
          ],
          "ans": 2,
          "exp": "Transmissibility T < 1 केवल तभी होती है जब ω / ω_n > √2 हो।"
        },
        {
          "q": "Critically Damped System के लिए Damping Ratio (ζ) का मान कितना होता है?",
          "opts": [
            "0",
            "< 1",
            "1",
            "> 1"
          ],
          "ans": 2,
          "exp": "ζ < 1 (Underdamped), ζ = 1 (Critically Damped), ζ > 1 (Overdamped)।"
        }
      ]
    },
    {
      "id": "tom_flywheel_gov",
      "title": "Flywheel & Governors — Watt, Porter, Proell & Hartnell",
      "subtitle": "Turning Moment • Fluctuation of Energy • Sensitiveness • Hunting • Isochronism",
      "diagram": "flywheel_governor",
      "darkMeme": "💀 Isochronous Governor की Sensitiveness अनंत (∞) होती है, पर वो व्यावहारिक जीवन में बेकार (Hunting करने वाला) होता है — बिल्कुल उन लोगों की तरह जो हर छोटी बात पर Over-sensitive होकर पैनिक करने लगते हैं!",
      "reelHook": "⚡ Flywheel = एक चक्र के अंदर (Within Cycle) ऊर्जा का बैंक | Governor = बाहरी लोड बदलने पर ईंधन कंट्रोल करके Mean Speed स्थिर रखना! दोनों का अंतर हर साल पूछा जाता है!",
      "def": "<b>Flywheel</b> इंजन के एक ही चक्र के भीतर अतिरिक्त ऊर्जा संचित कर और कमी होने पर वापस देकर गति के उतार-चढ़ाव को सीमित करता है। <b>Governor</b> बाहरी लोड बदलने पर ईंधन/भाप की सप्लाई नियंत्रित कर औसत गति स्थिर रखता है।",
      "points": [
        "<b>Flywheel:</b> <b>ΔE = I · ω² · Cs</b>। 4-Stroke इंजन में 1-Cylinder की तुलना में Multi-Cylinder इंजन को <b>छोटा Flywheel</b> चाहिए क्योंकि Torque ज़्यादा एकसमान होता है।",
        "<b>Governors के प्रकार:</b><br/>• <b>Watt Governor:</b> सबसे सरल Pendulum प्रकार — केवल कम गति (60–80 RPM) पर प्रभावी (h = 895/N²)।<br/>• <b>Porter Governor:</b> स्लीव पर भारी Dead Weight (M) ⇒ उच्च गति पर काम करता है।<br/>• <b>Proell Governor:</b> बॉल को निचली कड़ी के विस्तार पर लगाया जाता है ⇒ Porter से कम गति पर ही काम करता है।<br/>• <b>Hartnell / Hartung:</b> Spring-Controlled Governor — आधुनिक उच्च गति इंजनों के लिए सर्वोत्तम।",
        "<b>Stability (स्थिरता):</b> प्रत्येक गति के लिए स्लीव की एक निश्चित स्थिति हो (बढ़ती स्पीड के साथ बॉल की त्रिज्या बढ़े)।",
        "<b>Isochronism (समकालिकता):</b> सभी स्लीव स्थितियों पर समान गति (N₁ = N₂) ⇒ <b>Sensitiveness = ∞</b> (व्यावहारिक नहीं)।",
        "<b>Hunting:</b> अत्यधिक संवेदनशीलता के कारण इंजन की स्पीड का लगातार ऊपर-नीचे झूलना।"
      ],
      "examples": [
        "Punching Press मशीन में भारी <b>Flywheel</b> लगता है क्योंकि पंचिंग के क्षण में अचानक बहुत ज़्यादा ऊर्जा चाहिए होती है, बाकी समय मोटर फ्लाईव्हील को चार्ज करती है।"
      ],
      "formulas": [
        "Max Fluctuation of Energy: ΔE = E_max − E_min = I · ω² · Cs = 2 · E_mean · Cs",
        "Coefficient of Fluctuation of Speed: Cs = (N_max − N_min) / N_mean  |  Steadiness = 1 / Cs",
        "Watt Governor Height: h = g / ω² = 895 / N² (m)  [द्रव्यमान m से स्वतंत्र!]",
        "Porter Governor (Equal Arms): N² = (895 / h) × [ (m + M) / m ]",
        "Sensitiveness of Governor = N_mean / (N_max − N_min)  [कुछ किताबों में उल्टा भी लिखते हैं, विकल्प ध्यान से देखें!]"
      ],
      "trick": "<b>Watt Governor का मज़ेदार तथ्य:</b> h = 895/N² में <b>बॉल का द्रव्यमान (m) गायब है!</b> यानी बॉल 1 kg की हो या 10 kg की, Watt Governor की ऊँचाई सिर्फ़ Speed (N) पर निर्भर करती है!",
      "examFacts": [
        "<b>Effort of Governor:</b> गति में 1% बदलाव के लिए स्लीव पर लगने वाला औसत बल। <b>Power of Governor:</b> Effort × Lift of Sleeve।",
        "<b>Proell Governor</b> में समान ऊँचाई और भार के लिए गति, Porter Governor से <b>कम</b> होती है।",
        "Punching Press में फ्लाईव्हील लगाने से मोटर की क्षमता (Size) काफी <b>कम</b> हो जाती है।"
      ],
      "numericals": [
        {
          "q": "एक Watt Governor 100 RPM पर घूम रहा है। इसकी ऊँचाई (h) सेंटीमीटर में ज्ञात करें।",
          "given": "N = 100 RPM",
          "formula": "h = 895 / N² (मीटर में)",
          "sol": "h = 895 / (100)² = 895 / 10000 = 0.0895 m = 8.95 cm",
          "ans": "8.95 cm (0.0895 m)"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र समझते हैं कि <b>Flywheel</b> इंजन की औसत गति (Mean Speed) नियंत्रित करता है — ग़लत! Mean Speed <b>Governor</b> नियंत्रित करता है, Flywheel केवल एक चक्र के अंदर की Fluctuation कम करता है।",
        "<b>Trap 2:</b> <b>Watt Governor</b> की ऊँचाई बॉल के वज़न (m) पर निर्भर <b>नहीं</b> करती!"
      ],
      "mcqs": [
        {
          "q": "Watt Governor की ऊँचाई (h) किस पर निर्भर करती है?",
          "opts": [
            "केवल बॉल के द्रव्यमान पर",
            "केवल घूर्णन गति (Speed N) पर",
            "बॉल के द्रव्यमान और गति दोनों पर",
            "स्लीव के भार पर"
          ],
          "ans": 1,
          "exp": "h = 895/N² केवल स्पीड N पर निर्भर करती है, बॉल के द्रव्यमान पर नहीं।"
        },
        {
          "q": "निम्न में से कौन-सा एक Spring-Controlled Governor है?",
          "opts": [
            "Watt",
            "Porter",
            "Proell",
            "Hartnell"
          ],
          "ans": 3,
          "exp": "Hartnell, Hartung और Pickering स्प्रिंग-नियंत्रित गवर्नर हैं।"
        },
        {
          "q": "जब कोई गवर्नर बहुत अधिक संवेदनशील (Too Sensitive) हो जाता है, तो कौन-सा दोष उत्पन्न होता है?",
          "opts": [
            "Isochronism",
            "Hunting (हंटिंग)",
            "Stability",
            "Creep"
          ],
          "ans": 1,
          "exp": "अत्यधिक संवेदनशीलता से स्पीड लगातार ऊपर-नीचे दोलन करने लगती है, जिसे Hunting कहते हैं।"
        }
      ]
    },
    {
      "id": "tom_gears",
      "title": "Gears, Law of Gearing, Interference & Gear Trains (गियर)",
      "subtitle": "Involute vs Cycloidal • Module • Min Teeth (18) • Herringbone • Epicyclic",
      "diagram": "gears",
      "darkMeme": "💀 Interference तब होता है जब बड़े गियर का सिरा छोटे पिनियन के रूट को काट देता है — बिल्कुल ओवर-स्मार्ट रिश्तेदारों की तरह जो बिना बुलाए आपकी पर्सनल लाइफ़ के रूट में घुसकर सब खराब कर देते हैं! इलाज: कम से कम 18 दाँत (बाउंड्री) रखो!",
      "reelHook": "🔥 गियर शाफ़्ट ट्रिक — 'SHP - BI - WN': Spur/Helical = Parallel | Bevel = Intersecting | Worm/Spiral = Non-parallel Non-intersecting! और Herringbone = Zero Axial Thrust!",
      "def": "<b>Gear</b> एक Positive Drive है जो दांतों की मेशिंग द्वारा बिना फिसलन के निश्चित वेग अनुपात (Constant Velocity Ratio) पर पावर ट्रांसमिट करती है।",
      "points": [
        "<b>Law of Gearing:</b> दो दाँतों के संपर्क बिंदु पर उभयनिष्ठ अभिलंब (Common Normal) हमेशा <b>Pitch Point</b> से होकर गुज़रना चाहिए।",
        "<b>Involute vs Cycloidal Profile:</b><br/>• <b>Involute:</b> Pressure Angle (φ = 20° / 14.5°) हमेशा <b>Constant</b>, Center Distance थोड़ा बदलने पर भी Velocity Ratio नहीं बदलता, बनाना सस्ता, पर <b>Interference होता है</b>।<br/>• <b>Cycloidal:</b> <b>कोई Interference नहीं</b>, कम घिसाव, पर Pressure Angle बदलता है और Exact Center Distance चाहिए (घड़ियों में)।",
        "<b>Interference रोकने के उपाय:</b> 1) दाँतों की न्यूनतम संख्या रखें (<b>20° Full Depth = 18</b>, 20° Stub = 14, 14.5° = 32), 2) Pressure Angle बढ़ाएँ (14.5° → 20°), 3) Stub Teeth (छोटा Addendum) रखें, 4) Undercutting।",
        "<b>गियर के प्रकार:</b> <b>Spur</b> (Straight teeth, शोर ज़्यादा), <b>Helical</b> (झुके दाँत, शांत व High Speed, पर Axial Thrust आता है), <b>Herringbone / Double Helical</b> (<b>Axial Thrust = 0!</b>), <b>Bevel</b> (Intersecting), <b>Mitre Gear</b> (90° पर दो बराबर Bevel Gears), <b>Worm Gear</b> (अत्यधिक Speed Reduction, Self-locking)।",
        "<b>Gear Trains:</b> Simple (Idler गियर से Speed Ratio नहीं बदलता, केवल दिशा बदलती है!), Compound, <b>Reverted</b> (Co-axial Input & Output — घड़ी व लेथ Back Gear), <b>Epicyclic / Planetary</b> (कम जगह में बहुत उच्च Speed Ratio — ऑटोमोबाइल Differential)।"
      ],
      "examples": [
        "<b>Rack and Pinion</b> घूर्णी गति को रेखीय गति में बदलता है (कार की स्टीयरिंग व ड्रिल मशीन फीड) — Rack एक अनंत त्रिज्या वाला गियर है जिसके दाँत बिल्कुल सीधे होते हैं।"
      ],
      "formulas": [
        "Module: m = D / T (mm)  |  Circular Pitch: p_c = π · m  |  p_c × P_d = π",
        "Velocity Ratio: N₁ / N₂ = T₂ / T₁ = D₂ / D₁",
        "Center Distance (External): C = m(T₁ + T₂) / 2  |  (Internal): C = m(T₂ − T₁) / 2",
        "Standard 20° Full Depth: Addendum = 1m | Dedendum = 1.25m | Clearance = 0.25m | Working Depth = 2m",
        "Min Teeth on Pinion (Rack के साथ): T_min = 2 A_w / sin²φ  (20° पर 18)"
      ],
      "trick": "<b>दो पक्के एग्जाम तथ्य:</b> <b>Mitre Gear</b> = दो एक समान Bevel Gears जो ठीक <b>90°</b> पर लगे हों (VR = 1) | <b>Simple Gear Train</b> में बीच के <b>Idler Gears</b> स्पीड अनुपात को बिल्कुल नहीं बदलते!",
      "examFacts": [
        "दो गियर तभी सही मेश करेंगे जब उनका <b>Module (m)</b> और <b>Pressure Angle (φ)</b> बिल्कुल समान हो।",
        "<b>Contact Ratio</b> (संपर्क में दाँतों की औसत संख्या) हमेशा <b>1 से अधिक</b> (सामान्यतः 1.4 – 1.6) होनी चाहिए।",
        "<b>Lewis Equation</b> का उपयोग गियर के दाँत की <b>Beam Strength (Bending)</b> और <b>Buckingham Equation</b> का <b>Dynamic/Wear Load</b> निकालने में होता है।"
      ],
      "numericals": [
        {
          "q": "दो बाहरी मेशिंग Spur Gears के दाँत T₁ = 25 और T₂ = 75 हैं तथा Module m = 4 mm है। Center Distance (C) और यदि N₁ = 1200 RPM हो तो N₂ निकालें।",
          "given": "T₁ = 25, T₂ = 75, m = 4 mm, N₁ = 1200 RPM",
          "formula": "C = m(T₁ + T₂) / 2  ;  N₂ = N₁ × (T₁ / T₂)",
          "sol": "C = 4 × (25 + 75) / 2 = 4 × 50 = 200 mm.   N₂ = 1200 × (25 / 75) = 400 RPM",
          "ans": "C = 200 mm और N₂ = 400 RPM"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> <b>Cycloidal Gears</b> में Interference <b>कभी नहीं होता</b> — Interference केवल Involute Gears की समस्या है!",
        "<b>Trap 2:</b> <b>Simple Gear Train</b> में 5 Idler Gears लगा देने से भी Output RPM नहीं बदलता — केवल घूमने की दिशा (Odd Idlers = Same direction, Even = Opposite) बदलती है!"
      ],
      "mcqs": [
        {
          "q": "निम्न में से किस गियर में Interference की समस्या बिल्कुल नहीं होती?",
          "opts": [
            "Involute Gear",
            "Cycloidal Gear",
            "Stub Gear",
            "Helical Gear"
          ],
          "ans": 1,
          "exp": "Cycloidal Tooth Profile की ज्यामिति ऐसी होती है कि इसमें कभी Interference नहीं होता।"
        },
        {
          "q": "90° के कोण पर जुड़े दो समान आकार के Bevel Gears (Velocity Ratio = 1) को क्या कहते हैं?",
          "opts": [
            "Worm Gear",
            "Herringbone Gear",
            "Mitre Gear",
            "Spiral Gear"
          ],
          "ans": 2,
          "exp": "समान दाँतों वाले दो Bevel Gears जब 90° पर मेश करते हैं तो उन्हें Mitre Gears कहते हैं।"
        },
        {
          "q": "दो गियर के सही मेश होने के लिए कौन-से दो पैरामीटर अनिवार्य रूप से समान होने चाहिए?",
          "opts": [
            "व्यास और दाँत",
            "Module और Pressure Angle",
            "केवल चौड़ाई",
            "केवल RPM"
          ],
          "ans": 1,
          "exp": "सही मेशिंग के लिए दोनों गियर का Module (या Circular Pitch) और Pressure Angle (φ) समान होना अनिवार्य है।"
        }
      ]
    },
    {
      "id": "tom_belts_clutches_brakes",
      "title": "Belts, Clutches, Brakes, Balancing & Gyroscope (बेल्ट, क्लच व संतुलन)",
      "subtitle": "Creep & Slip • Max Power (Tc=T/3) • Uniform Pressure vs Wear • Gyroscopic Couple",
      "diagram": "belt_clutch",
      "darkMeme": "💀 Belt Creep इसलिए होता है क्योंकि एक तरफ़ ज़्यादा टेंशन (Tight Side) और दूसरी तरफ़ कम टेंशन (Slack Side) से बेल्ट लगातार खिंचती-सिकुड़ती रहती है — बिल्कुल महीने की 1 तारीख़ (सैलरी) और 28 तारीख़ (खाली जेब) के बीच इंसान की हालत!",
      "reelHook": "🔥 Gyroscope का पक्का सवाल: जब हवाई जहाज़ (Propeller Clockwise फ्रंट से) बाईं (Left) ओर मुड़ता है, तो उसका Nose ऊपर उठता है और Tail नीचे झुकती है!",
      "def": "<b>Belt Drive</b> घर्षण द्वारा पावर ट्रांसमिट करती है। <b>Clutch</b> ड्राइविंग व ड्रिवेन शाफ़्ट को जोड़ता-अलग करता है। <b>Balancing</b> घूमते/आगे-पीछे चलते पुर्जों के असंतुलित जड़त्व बलों को समाप्त करती है।",
      "points": [
        "<b>Belt Drive:</b> Open Belt (समान दिशा), Crossed Belt (विपरीत दिशा, अधिक Angle of Contact θ)। <b>Crowning of Pulley</b> बेल्ट को पुली के बीच में टिकाए रखती है। <b>Creep</b> (इलास्टिक खिंचाव के कारण — कभी 0 नहीं हो सकता) vs <b>Slip</b> (कम घर्षण के कारण)।",
        "<b>V-Belt:</b> छोटी दूरी व उच्च पावर हेतु (μ_eff = μ / sin β; Groove Angle 32°–38°)।",
        "<b>Clutches:</b> <b>Single Plate</b> (कार, n = 2), <b>Multi-Plate</b> (बाइक, n = n₁ + n₂ − 1), <b>Cone Clutch</b> (Semi-cone angle 12.5°, कम अक्षीय बल में ज़्यादा टॉर्क), <b>Centrifugal Clutch</b> (स्कूटी — स्पीड बढ़ने पर ऑटो-एंगेज)।",
        "<b>Uniform Pressure vs Uniform Wear:</b> नए क्लच के लिए <b>Uniform Pressure</b>, और पुराने/व्यावहारिक क्लच के लिए <b>Uniform Wear Theory</b> (सुरक्षित, कम टॉर्क क्षमता देती है)।",
        "<b>Balancing:</b> Rotating Mass को 1 प्लेन में 1 मास से, और अलग-अलग प्लेन में कम से कम <b>2 Balancing Masses</b> से संतुलित करते हैं। Reciprocating Mass को केवल <b>आंशिक (Partially: 2/3 भाग)</b> ही संतुलित किया जा सकता है (Hammer Blow व Swaying Couple से बचने हेतु)।",
        "<b>Gyroscopic Couple:</b> <b>C = I · ω · ω_p</b> (जहाँ ω = Spin Speed, ω_p = Precession Speed)।"
      ],
      "examples": [
        "<b>Prony Brake & Rope Brake</b> Absorption Dynamometers हैं (सारी पावर ऊष्मा में नष्ट), जबकि <b>Epicyclic & Torsion Dynamometer</b> Transmission प्रकार के हैं।"
      ],
      "formulas": [
        "Belt Tension Ratio: T₁ / T₂ = e^(μ θ)  [V-Belt: e^(μ θ / sin β)]",
        "Power of Belt: P = (T₁ − T₂) · v  |  Max Power Condition: T_c = T_max / 3  ⇒  v = √(T_max / 3m)",
        "Single Plate Clutch Torque: T = n · μ · W · R_m  [n = 2; Wear R_m = (R₁+R₂)/2]",
        "Gyroscopic Couple: C = I · ω · ω_p  (N·m)"
      ],
      "trick": "<b>Clutch Theory ट्रिक — 'NP - OW':</b> <b>N</b>ew = Uniform <b>P</b>ressure | <b>O</b>ld = Uniform <b>W</b>ear! <br/><b>Self-Locking Brake:</b> जब ब्रेक लगाने के लिए आवश्यक बल (F) <b>शून्य या ऋणात्मक (≤ 0)</b> हो जाए!",
      "examFacts": [
        "Flat Belt की तुलना में <b>V-Belt</b> में Centrifugal Tension होने के बावजूद अधिक स्लिप-मुक्त पावर मिलती है क्योंकि बेल्ट ग्रूव के साइड में फँसती है (तली को नहीं छूती!)।",
        "<b>Ship (जहाज़) में Rolling</b> के दौरान कोई Gyroscopic Couple उत्पन्न <b>नहीं होता</b> (क्योंकि रोटर अक्ष और रोलिंग अक्ष समानांतर होते हैं!) — यह केवल Steering और Pitching में आता है!",
        "<b>Initial Tension (T₀)</b> बेल्ट में = (T₁ + T₂)/2 (Centrifugal सहित: (T₁ + T₂ + 2T_c)/2)।"
      ],
      "numericals": [
        {
          "q": "एक बेल्ट ड्राइव में Tight Side तनाव T₁ = 1800 N, Slack Side तनाव T₂ = 600 N और बेल्ट की चाल v = 20 m/s है। ट्रांसमिट की गई पावर निकालें।",
          "given": "T₁ = 1800 N, T₂ = 600 N, v = 20 m/s",
          "formula": "P = (T₁ − T₂) × v",
          "sol": "P = (1800 − 600) × 20 = 1200 × 20 = 24,000 W = 24 kW",
          "ans": "24 kW"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 'जहाज़ के <b>Rolling</b> में Gyroscopic Effect' पर कोई दिशा टिक कर देते हैं — ग़लत! <b>Rolling में Gyroscopic Couple = ZERO</b> होता है!",
        "<b>Trap 2:</b> <b>Multi-Plate Clutch</b> में सक्रिय घर्षण सतहों की संख्या n = n₁ + n₂ नहीं, बल्कि <b>n = n₁ + n₂ − 1</b> होती है!"
      ],
      "mcqs": [
        {
          "q": "जहाज़ (Ship) की किस गति के दौरान Gyroscopic Effect शून्य होता है?",
          "opts": [
            "Steering",
            "Pitching",
            "Rolling",
            "तीनों में"
          ],
          "ans": 2,
          "exp": "Rolling में जहाज़ का अक्ष और रोटर का स्पिन अक्ष समानांतर (θ = 0°) रहते हैं, इसलिए कोई Gyroscopic Couple नहीं बनता।"
        },
        {
          "q": "बेल्ट ड्राइव में अधिकतम पावर ट्रांसमिशन के लिए Centrifugal Tension (T_c) कितना होना चाहिए?",
          "opts": [
            "T_max / 2",
            "T_max / 3",
            "T_max / 4",
            "2 T_max / 3"
          ],
          "ans": 1,
          "exp": "अधिकतम पावर के लिए T_c = T_max / 3 और T₁ = (2/3) T_max होता है।"
        },
        {
          "q": "दोपहिया वाहनों (Motorcycles) में किस प्रकार का क्लच उपयोग होता है?",
          "opts": [
            "Single Plate Dry Clutch",
            "Multi-Plate Wet Clutch",
            "Cone Clutch",
            "Dog Clutch"
          ],
          "ans": 1,
          "exp": "जगह कम होने के कारण बाइक में Multi-Plate Wet Clutch (तेल में डूबा हुआ) उपयोग किया जाता है।"
        }
      ]
    }
  ]
},
{
  "id": "dom",
  "name": "Design of Machine Elements — DOM (मशीन अभिकल्पन)",
  "icon": "🔩",
  "category": "tech",
  "weight": "Medium-High (7–10 Marks)",
  "topics": [
    {
      "id": "dom_failure_fatigue",
      "title": "Theories of Failure, Stress Concentration & Fatigue (विफलता सिद्धांत)",
      "subtitle": "Rankine, Tresca, Von-Mises • S-N Curve • Endurance Limit • Goodman & Soderberg",
      "diagram": "mohr_circle",
      "darkMeme": "💀 Fatigue Failure में धातु अपनी Yield Strength से बहुत कम लोड पर भी टूट जाती है क्योंकि लोड बार-बार (Cyclic) लगता है — बिल्कुल छोटी-छोटी रोज़ की किचकिच से इंसान के टूटने जैसा! एक बड़ा झटका सह लेते हैं, पर रोज़ का थोड़ा-थोड़ा Stress तोड़ देता है!",
      "reelHook": "🔥 3 Theories रट लो, 2 नंबर पक्के: Rankine = Brittle (Square) | Tresca = Ductile सबसे Safe (Hexagon) | Von-Mises = Ductile सबसे Accurate (Ellipse)!",
      "def": "जब किसी मशीन पुर्जे पर एक साथ कई प्रतिबल लगें, तो उसकी सुरक्षित सीमा तय करने हेतु <b>Theories of Failure</b> उपयोग होती हैं। बार-बार बदलने वाले (Cyclic) लोड के कारण समय से पहले टूटना <b>Fatigue Failure</b> कहलाता है।",
      "points": [
        "<b>1. Max Principal Stress Theory (Rankine):</b> केवल <b>Brittle Materials (Cast Iron)</b> हेतु। 2D ग्राफ़ = <b>Square</b>।",
        "<b>2. Max Shear Stress Theory (Guest / Tresca):</b> <b>Ductile Materials</b> के लिए सबसे सुरक्षित (Conservative)। 2D ग्राफ़ = <b>Hexagon</b> (τ_y = 0.5 σ_y)।",
        "<b>3. Max Distortion Energy Theory (Von-Mises / Hencky):</b> <b>Ductile Materials</b> के लिए <b>सबसे सटीक (Most Accurate)</b>। 2D ग्राफ़ = <b>Ellipse</b> (τ_y = 0.577 σ_y)।",
        "<b>4. Max Principal Strain (St. Venant)</b> व <b>5. Total Strain Energy (Haigh / Beltrami)</b>।",
        "<b>Stress Concentration (K_t):</b> अचानक आकार बदलने (छेद, खाँचा, तीखा कोना) पर प्रतिबल का बढ़ना। चौड़ी प्लेट में गोल छेद के लिए <b>K_t = 3</b>, और दीर्घवृत्ताकार छेद के लिए <b>K_t = 1 + 2(a/b)</b>। बचाव: Fillets, Under-cutting, Relief Holes।",
        "<b>Fatigue & S-N Curve:</b> <b>Endurance Limit (σ_e)</b> = वह प्रतिबल जिस पर Ferrous धातु <b>10⁶ चक्रों (अनंत)</b> तक नहीं टूटती (≈ 0.5 σ_u)। Aluminium जैसी Non-Ferrous धातुओं में स्पष्ट Endurance Limit नहीं होती।",
        "<b>Soderberg vs Goodman vs Gerber:</b> <b>Soderberg</b> (σ_y उपयोग — सबसे सुरक्षित/Conservative), <b>Goodman</b> (σ_u उपयोग — Brittle व Ductile दोनों), <b>Gerber</b> (Parabolic — सबसे सटीक पर कम सुरक्षित)।"
      ],
      "examples": [
        "हवाई जहाज़ की खिड़कियाँ चौकोर न बनाकर <b>गोल (Rounded Corners)</b> बनाई जाती हैं ताकि कोनों पर Stress Concentration से दरार (Fatigue Crack) न पड़े!"
      ],
      "formulas": [
        "Tresca (Pure Shear): τ_y = 0.5 · σ_y  |  Von-Mises (Pure Shear): τ_y = 0.577 · σ_y",
        "Stress Concentration Factor: K_t = σ_max / σ_nominal  (Circular hole: K_t = 3)",
        "Notch Sensitivity: q = (K_f − 1) / (K_t − 1)  (मान 0 से 1 के बीच)",
        "Soderberg Line: (σ_m / σ_y) + (σ_a / σ_e) = 1 / FOS  |  Goodman: σ_y की जगह σ_u"
      ],
      "trick": "<b>Hydrostatic Pressure का ट्रैप:</b> Hydrostatic Loading (σ₁ = σ₂ = σ₃) में <b>Tresca</b> और <b>Von-Mises</b> के अनुसार धातु <b>कभी Yield (विफल) नहीं होती</b>!",
      "examFacts": [
        "<b>Shot Peening</b> (सतह पर छोटी गोलियों की बौछार) सतह पर Compressive Residual Stress डालकर <b>Fatigue Life (Endurance Limit) बढ़ा देती है</b>!",
        "सतह जितनी चिकनी (Mirror Finish) होगी, Endurance Limit उतनी अधिक होगी।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 'सबसे सुरक्षित (Conservative)' और 'सबसे सटीक (Most Accurate)' में कंफ्यूज़ होते हैं: Ductile के लिए <b>Tresca = सबसे सुरक्षित</b>, <b>Von-Mises = सबसे सटीक</b>!",
        "<b>Trap 2:</b> <b>Soderberg</b> ही एकमात्र सीधी रेखा है जो <b>Yield Strength (σ_y)</b> से जुड़ती है — Goodman व Gerber दोनों Ultimate Strength (σ_u) से जुड़ते हैं!"
      ],
      "table": {
        "headers": [
          "सिद्धांत (Theory)",
          "पदार्थ (Material)",
          "2D ग्राफ़",
          "Pure Shear में τ_y"
        ],
        "rows": [
          [
            "Rankine (Max Principal)",
            "Brittle (Cast Iron)",
            "Square",
            "1.0 σ_y"
          ],
          [
            "Guest / Tresca (Max Shear)",
            "Ductile (Most Safe)",
            "Hexagon",
            "0.50 σ_y"
          ],
          [
            "Von-Mises (Distortion Energy)",
            "Ductile (Most Accurate)",
            "Ellipse",
            "0.577 σ_y"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "Distortion Energy Theory (Von-Mises) के अनुसार Pure Shear में Yield Strength (τ_y) कितनी होती है?",
          "opts": [
            "0.50 σ_y",
            "0.577 σ_y",
            "0.707 σ_y",
            "1.0 σ_y"
          ],
          "ans": 1,
          "exp": "Von-Mises के अनुसार τ_y = σ_y / √3 = 0.577 σ_y (जबकि Tresca में 0.50 σ_y)।"
        },
        {
          "q": "एक चौड़ी प्लेट के केंद्र में छोटे वृत्ताकार छेद (Circular Hole) के कारण Stress Concentration Factor (K_t) कितना होता है?",
          "opts": [
            "1",
            "2",
            "3",
            "4"
          ],
          "ans": 2,
          "exp": "K_t = 1 + 2(a/b); वृत्त के लिए a = b ⇒ K_t = 1 + 2 = 3।"
        },
        {
          "q": "Shot Peening प्रक्रिया का उपयोग धातु के किस गुण को बढ़ाने के लिए किया जाता है?",
          "opts": [
            "Ductility",
            "Fatigue Strength (Endurance Limit)",
            "Thermal Conductivity",
            "Machinability"
          ],
          "ans": 1,
          "exp": "Shot Peening सतह पर Compressive Residual Stress बनाकर Fatigue Crack शुरू होने से रोकती है।"
        }
      ]
    },
    {
      "id": "dom_joints_keys_couplings",
      "title": "Riveted, Welded, Bolted, Cotter/Knuckle Joints, Keys & Couplings",
      "subtitle": "Unwin's Formula • Fillet Weld (0.707s) • Uniform Strength Bolt • Woodruff Key",
      "diagram": "joints_springs",
      "darkMeme": "💀 Knuckle Joint सिर्फ़ Tension (खिंचाव) झेल सकता है, थोड़ा-सा Compression आते ही मुड़ जाता है — और Sunk Key को शाफ़्ट से कमज़ोर बनाया जाता है ताकि ओवरलोड होने पर बलिदान (Safety Fuse की तरह) पहले Key दे, महँगी शाफ़्ट बच जाए!",
      "reelHook": "🎯 Direct Exam Points: Unwin's Formula d = 6√t | Fillet Weld Throat = 0.707 s | Caulking & Fullering = बॉयलर रिवेट को Leak-Proof बनाने हेतु!",
      "def": "मशीन के भागों को जोड़ने हेतु <b>Permanent Joints</b> (Riveted, Welded) और <b>Temporary Joints</b> (Bolted, Cotter, Knuckle, Keys, Couplings) उपयोग किए जाते हैं।",
      "points": [
        "<b>Riveted Joints:</b> Lap (प्लेटें ऊपर-नीचे) व Butt (आमने-सामने + Cover Plate)। 3 विफलताएँ: Tearing, Shearing, Crushing। <b>Caulking & Fullering</b> से जोड़ को Leak-Proof बनाया जाता है।",
        "<b>Welded Joints:</b> <b>Butt Weld</b> Tension/Compression में और <b>Fillet Weld</b> न्यूनतम काट <b>Throat (t = 0.707·s)</b> पर Shear में डिज़ाइन होता है।",
        "<b>Bolted Joints:</b> <b>Bolt of Uniform Strength</b> (शैंक को पतला या बीच से खोखला करना) का उपयोग <b>Shock / Impact Load</b> झेलने की ऊर्जा क्षमता बढ़ाने के लिए होता है।",
        "<b>Cotter vs Knuckle Joint:</b> <b>Cotter Joint</b> अक्षीय <b>Tension और Compression दोनों</b> झेलता है (Taper 1:24 से 1:30); <b>Knuckle Joint</b> केवल <b>Tension</b> झेलता है (थोड़ा कोणीय घुमाव संभव)।",
        "<b>Keys (चाबी):</b> शाफ़्ट व हब का सापेक्ष घूर्णन रोकती है (Shear व Crushing झेलती है)। <b>Sunk Key:</b> w = d/4, t = d/6। <b>Woodruff Key</b> (अर्धचंद्राकार — Tapered Shafts व ऑटोमोबाइल में)। <b>Feather Key</b> (अक्षीय सरकने की आज़ादी देती है)।",
        "<b>Couplings:</b> <b>Rigid</b> (Muff/Sleeve, Flange Coupling — Co-axial Shafts) और <b>Flexible</b> (Bushed-Pin Flange, Oldham's, Universal Joint)।"
      ],
      "examples": [
        "कनेक्टिंग रॉड के Big-End बोल्ट <b>Bolts of Uniform Strength</b> बनाए जाते हैं ताकि इंजन के झटकों (Shock Loads) में न टूटें।"
      ],
      "formulas": [
        "Unwin's Formula (Rivet Dia): d = 6 · √t  (mm, जब t > 8 mm हो)",
        "Tearing Efficiency: η_t = (p − d) / p  |  Overall Efficiency = Min(P_t, P_s, P_c) / P_solid",
        "Fillet Weld Throat Thickness: t = 0.707 · s  |  Parallel Fillet Strength: P = 0.707 · s · l · τ",
        "Square Key (Shear & Crushing बराबर होने पर): σ_c = 2 · τ"
      ],
      "trick": "<b>3 चाबियों (Keys) की स्मार्ट ट्रिक:</b> <b>Sunk Key</b> = जनरल (w=d/4, t=d/6) | <b>Woodruff</b> = अर्धचंद्राकार (Auto/Tapered) | <b>Feather Key</b> = जो गियर को शाफ़्ट पर आगे-पीछे सरकने दे!",
      "examFacts": [
        "<b>Lozenge (Diamond) Riveted Joint</b> सबसे अधिक दक्षता (Highest Efficiency) वाला रिवेट जोड़ है जो पुलों (Bridges) में उपयोग होता है।",
        "<b>Protected Flange Coupling</b> में बोल्ट के सिरों को फ्लैंज के उभार से ढक दिया जाता है ताकि ऑपरेटर के कपड़े न फँसें।",
        "एक Key को हमेशा शाफ़्ट की तुलना में थोड़े <b>नरम/कमज़ोर पदार्थ</b> का बनाया जाता है ताकि ओवरलोड पर Key टूट जाए और महँगा गियर/शाफ़्ट सुरक्षित रहे।"
      ],
      "numericals": [
        {
          "q": "25 mm मोटी स्टील प्लेटों के लिए Unwin's Formula से Rivet का व्यास (d) निकालें।",
          "given": "t = 25 mm",
          "formula": "d = 6 · √t",
          "sol": "d = 6 × √25 = 6 × 5 = 30 mm",
          "ans": "30 mm"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र समझते हैं कि <b>Bolt of Uniform Strength</b> की Static Strength ज़्यादा होती है — ग़लत! यह मुख्यतः <b>Shock / Impact Energy Absorption</b> बढ़ाता है!",
        "<b>Trap 2:</b> <b>Knuckle Joint</b> को Compression में उपयोग नहीं किया जा सकता (केवल Tension हेतु)!"
      ],
      "mcqs": [
        {
          "q": "बॉयलर के Riveted Joints को भाप-रोधी (Leak-Proof) बनाने के लिए किस प्रक्रिया का उपयोग किया जाता है?",
          "opts": [
            "Knurling",
            "Caulking और Fullering",
            "Peening",
            "Honing"
          ],
          "ans": 1,
          "exp": "Caulking और Fullering द्वारा प्लेटों के किनारों को दबाकर जोड़ को पूरी तरह Leak-Proof बनाया जाता है।"
        },
        {
          "q": "Tapered Shafts और ऑटोमोबाइल में किस अर्धचंद्राकार (Semicircular) Key का उपयोग होता है?",
          "opts": [
            "Gib-Head Key",
            "Sunk Key",
            "Woodruff Key",
            "Saddle Key"
          ],
          "ans": 2,
          "exp": "Woodruff Key अर्धचंद्राकार डिस्क जैसी होती है जो Tapered Shaft में खुद को आसानी से एडजस्ट कर लेती है।"
        },
        {
          "q": "Fillet Weld की विफलता सामान्यतः किस तल पर और किस प्रतिबल से होती है?",
          "opts": [
            "Leg पर Tension से",
            "Throat (0.707 s) पर Shear से",
            "Root पर Compression से",
            "Bending से"
          ],
          "ans": 1,
          "exp": "Fillet Weld का न्यूनतम क्षेत्रफल 45° पर Throat (t = 0.707 s) होता है और यह Shear में फेल होता है।"
        }
      ]
    },
    {
      "id": "dom_springs",
      "title": "Helical & Leaf Springs (हेलिकल व पत्ती स्प्रिंग)",
      "subtitle": "Spring Index (C) • Wahl Factor (K) • Cutting Springs • Series/Parallel • Nipping",
      "diagram": "joints_springs",
      "darkMeme": "💀 Helical Spring को बीच से 2 टुकड़ों में काट दो तो वह कमज़ोर नहीं होती, बल्कि हर टुकड़े की Stiffness दोगुनी (2k) हो जाती है! मतलब टूटने के बाद भी इंसान पहले से दोगुना सख़्त (Stiff) बन जाता है!",
      "reelHook": "🔥 Spring का सबसे ज़्यादा रिपीट होने वाला सवाल: 1) Close-Coiled तार में मुख्य प्रतिबल = Torsional Shear | 2) काटकर n बराबर टुकड़े करो ⇒ हर टुकड़े की स्टिफ़नेस = n·k!",
      "def": "<b>Spring</b> एक लचीला मशीन अवयव है जो झटके की ऊर्जा (Strain Energy) सोखता है। Close-Coiled Helical Spring में तार मुख्य रूप से <b>Torsional Shear Stress</b> और Leaf Spring में पत्तियाँ <b>Bending Stress</b> झेलती हैं।",
      "points": [
        "<b>Spring Index (C = D / d):</b> कॉइल का औसत व्यास (D) ÷ तार का व्यास (d)। मानक सीमा: <b>4 से 12</b> (C < 4 पर बनाना कठिन, C > 12 पर बकलिंग का खतरा)।",
        "<b>Wahl Stress Factor (K):</b> Direct Shear + Curvature Stress दोनों का संयुक्त कारक: K = (4C−1)/(4C−4) + 0.615/C।",
        "<b>Close-Coiled vs Open-Coiled:</b> Close-Coiled (Helix Angle < 10°) में केवल <b>Torsion</b>; Open-Coiled (Helix Angle > 10°) में <b>Torsion + Bending दोनों</b>।",
        "<b>Leaf Spring (Semi-Elliptic):</b> यह <b>Beam of Uniform Strength</b> की तरह काम करती है। <b>Nipping</b> (पत्तियों के बीच शुरुआती गैप रखकर बोल्ट कसना) से सभी पत्तियों पर प्रतिबल समान (Equalize) हो जाता है।"
      ],
      "examples": [
        "बाइक का सस्पेंशन <b>Close-Coiled Helical Spring</b> और ट्रक/बस की कमानी <b>Multi-Leaf Spring</b> होती है।"
      ],
      "formulas": [
        "Max Shear Stress: τ = K · (8 W D) / (π d³) = K · (8 W C) / (π d²)",
        "Deflection: δ = (8 W D³ n) / (G d⁴) = (8 W C³ n) / (G d)",
        "Stiffness (Spring Rate): k = W / δ = (G d⁴) / (8 D³ n)  ⇒  <b>k ∝ 1 / n</b>",
        "Series Springs: 1/k_eq = 1/k₁ + 1/k₂  |  Parallel Springs: k_eq = k₁ + k₂"
      ],
      "trick": "<b>Spring को काटकर Parallel जोड़ने की 2-सेकंड ट्रिक:</b> यदि k स्टिफ़नेस वाली स्प्रिंग को <b>m बराबर टुकड़ों</b> में काटकर सभी को <b>Parallel</b> जोड़ दें, तो नई स्टिफ़नेस सीधे <b>m² · k</b> हो जाएगी! (जैसे 2 टुकड़े + Parallel = 2²k = <b>4k</b>!)",
      "examFacts": [
        "यदि किसी स्प्रिंग के तार का व्यास d दोगुना (2d) कर दिया जाए (बाकी सब समान), तो उसकी Stiffness <b>16 गुना (2⁴)</b> बढ़ जाती है!",
        "<b>Concentric (Nested) Springs</b> में दोनों स्प्रिंग की हेलिक्स दिशा <b>विपरीत (Opposite Hand)</b> रखी जाती है ताकि वे आपस में फँसें (Lock) नहीं।"
      ],
      "numericals": [
        {
          "q": "एक Helical Spring की Stiffness k = 30 N/mm है। इसे 2 बराबर भागों में काटकर दोनों को Parallel में जोड़ा गया। परिणामी Stiffness ज्ञात करें।",
          "given": "k = 30 N/mm, m = 2 बराबर टुकड़े",
          "formula": "प्रत्येक टुकड़ा = m·k ;  Parallel में कुल k_eq = m² · k",
          "sol": "प्रत्येक टुकड़ा = 2 × 30 = 60 N/mm.  Parallel में k_eq = 60 + 60 = 120 N/mm (अर्थात् 2² × 30 = 120)",
          "ans": "120 N/mm"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र स्प्रिंग के Series/Parallel को Electrical Resistors जैसा मान लेते हैं — ग़लत! स्प्रिंग में <b>Parallel = k₁ + k₂</b> (बढ़ती है) और <b>Series = k₁k₂/(k₁+k₂)</b> (घटती है)!",
        "<b>Trap 2:</b> <b>Leaf Spring</b> में मुख्य प्रतिबल Shear नहीं, बल्कि <b>Bending Stress</b> होता है!"
      ],
      "mcqs": [
        {
          "q": "Leaf Spring में 'Nipping' क्यों की जाती है?",
          "opts": [
            "वज़न कम करने के लिए",
            "सभी पत्तियों में प्रतिबल समान (Equalize Stress) करने के लिए",
            "घर्षण बढ़ाने के लिए",
            "जंग रोकने के लिए"
          ],
          "ans": 1,
          "exp": "Nipping में Master Leaf पर शुरुआती Compressive Stress डालकर सभी पत्तियों पर अंतिम Bending Stress समान किया जाता है।"
        },
        {
          "q": "Close-Coiled Helical Spring का Spring Index (C) क्या होता है?",
          "opts": [
            "d / D",
            "D / d",
            "D × d",
            "L / d"
          ],
          "ans": 1,
          "exp": "Spring Index C = Mean Coil Diameter (D) / Wire Diameter (d) (सामान्यतः 4 से 12)।"
        },
        {
          "q": "दो समान स्प्रिंग (प्रत्येक k) को Series में जोड़ने पर तुल्य Stiffness कितनी होगी?",
          "opts": [
            "2k",
            "k",
            "k / 2",
            "4k"
          ],
          "ans": 2,
          "exp": "Series में 1/k_eq = 1/k + 1/k = 2/k ⇒ k_eq = k/2।"
        }
      ]
    },
    {
      "id": "dom_bearings",
      "title": "Journal & Rolling Contact Bearings (जर्नल व रोलिंग बेयरिंग्स)",
      "subtitle": "Hydrodynamic Lubrication • Sommerfeld No. • Ball vs Roller • L10 Bearing Life",
      "diagram": "bearings",
      "darkMeme": "💀 Ball Bearing पर लोड आधा कर दो तो उसकी लाइफ 8 गुना बढ़ जाती है, और लोड दोगुना कर दो तो लाइफ 1/8 रह जाती है — यानी Overthinking (लोड) आधा करते ही तुम्हारी ज़िंदगी की शांति 8 गुना बढ़ जाएगी!",
      "reelHook": "🎯 100% Fixed Numerical Trick: Ball Bearing के लिए Exponent k = 3 और Roller Bearing के लिए k = 10/3 (3.33)! Rating Life L₁₀ मतलब 90% बेयरिंग सुरक्षित!",
      "def": "<b>Bearing</b> घूमने वाली शाफ़्ट को सहारा देती है और घर्षण कम करती है। मुख्यतः दो प्रकार हैं: <b>Sliding Contact (Journal)</b> और <b>Rolling Contact (Anti-friction: Ball & Roller)</b>।",
      "points": [
        "<b>Hydrodynamic Journal Bearing:</b> शाफ़्ट के घूमने से अपने आप तेल की दाब फिल्म (Wedge Action) बन जाती है — बाहरी पंप की ज़रूरत नहीं। Power Plant के <b>Steam Turbines व Generators</b> में यही उपयोग होती है।",
        "<b>Hydrostatic Bearing:</b> बाहरी पंप द्वारा दबाव से तेल भेजा जाता है — शून्य स्पीड पर भी जीरो घर्षण।",
        "<b>Rolling Contact (Anti-Friction) Bearing:</b> <b>Ball Bearing</b> (Point Contact — हल्का लोड, उच्च स्पीड, k = 3) और <b>Roller Bearing</b> (Line Contact — भारी लोड, k = 10/3)।",
        "<b>Thrust Bearing:</b> शाफ़्ट के अक्ष के समानांतर <b>Axial Load</b> सहने हेतु। <b>Tapered Roller Bearing:</b> भारी Radial और Axial दोनों लोड एक साथ झेलती है।",
        "<b>Rating Life (L₁₀):</b> वह जीवनकाल जिसे किसी बैच के <b>90% बेयरिंग</b> बिना थकान (Spalling/Pitting) के पूरा कर लेते हैं (अर्थात् केवल 10% फेल)। <b>Median Life (L₅₀) = 5 × L₁₀</b>।"
      ],
      "examples": [
        "<b>Babbitt Metal</b> (Tin/Lead alloy) Journal Bearing की लाइनिंग में उपयोग होता है क्योंकि इसकी <b>Embeddability</b> (धूल के कणों को सोखकर शाफ़्ट को खरोंच से बचाना) शानदार होती है।"
      ],
      "formulas": [
        "Bearing Life: L₁₀ = (C / P)^k  (Million Revolutions)  [Ball: k = 3  |  Roller: k = 10/3]",
        "Life in Hours: L_h = (L₁₀ × 10⁶) / (60 · N)",
        "Sommerfeld Number: S = (r / c)² · (μ N / p)  [Dimensionless]",
        "Petroff's Equation (Lightly Loaded Concentric Journal): f = 2π² · (r / c) · (μ N / p)"
      ],
      "trick": "<b>L₁₀ और L₅₀ का रिश्ता:</b> <b>L₁₀ = 90% Reliability</b> (10% fail) और <b>Average/Median Life L₅₀ = 5 × L₁₀</b>! <br/>और Ball Bearing में लोड आधा ⇒ लाइफ <b>2³ = 8 गुना</b>!",
      "examFacts": [
        "<b>McKee's Curve (f vs ZN/p):</b> बाएँ हिस्से में Boundary/Thin Film Lubrication और दाएँ (सीधी रेखा) हिस्से में <b>Hydrodynamic (Thick Film) Lubrication</b> होता है।",
        "<b>Bearing Modulus (K):</b> वह न्यूनतम ZN/p मान जिस पर घर्षण न्यूनतम होता है — सुरक्षित संचालन के लिए <b>ZN/p ≥ 3K</b> रखा जाता है।",
        "<b>Self-Aligning Ball Bearing</b> शाफ़्ट के हल्के Misalignment (झुकाव) को आसानी से सह लेती है।"
      ],
      "numericals": [
        {
          "q": "एक Ball Bearing की Dynamic Load Capacity C = 30 kN है और उस पर Equivalent Load P = 10 kN कार्य कर रहा है। इसकी Rating Life (L₁₀) निकालें।",
          "given": "C = 30 kN, P = 10 kN, Ball Bearing ⇒ k = 3",
          "formula": "L₁₀ = (C / P)³ Million Revolutions",
          "sol": "L₁₀ = (30 / 10)³ = 3³ = 27 Million Revolutions",
          "ans": "27 Million Revolutions"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>L₁₀</b> को 10% Reliability मान लेते हैं — ग़लत! L₁₀ का अर्थ 10% Failure अर्थात् <b>90% Reliability</b> है!",
        "<b>Trap 2:</b> <b>Anti-Friction Bearing</b> का अर्थ Journal Bearing नहीं, बल्कि <b>Rolling Contact (Ball/Roller) Bearing</b> होता है (कम Starting Friction के कारण)!"
      ],
      "mcqs": [
        {
          "q": "Rolling Contact Bearings की Rating Life (L₁₀) का अर्थ कितने प्रतिशत बेयरिंग का सुरक्षित चलना है?",
          "opts": [
            "10%",
            "50%",
            "90%",
            "99%"
          ],
          "ans": 2,
          "exp": "L₁₀ वह जीवनकाल है जिसे समूह के 90% बेयरिंग बिना विफलता (केवल 10% फेल) के पार कर लेते हैं।"
        },
        {
          "q": "Steam Turbine के भारी और तेज़ घूमने वाले रोटर में किस प्रकार का बेयरिंग उपयोग किया जाता है?",
          "opts": [
            "Ball Bearing",
            "Needle Bearing",
            "Hydrodynamic Journal Bearing",
            "Thrust Ball Bearing"
          ],
          "ans": 2,
          "exp": "उच्च गति व भारी लोड पर तेल की फिल्म वाली Hydrodynamic Journal Bearing का जीवनकाल लगभग अनंत होता है।"
        },
        {
          "q": "Roller Bearing के लिए Load-Life समीकरण में घातांक (k) का मान कितना होता है?",
          "opts": [
            "2",
            "3",
            "10/3 (3.33)",
            "4"
          ],
          "ans": 2,
          "exp": "Ball Bearing (Point Contact) के लिए k = 3, और Roller Bearing (Line Contact) के लिए k = 10/3 होता है।"
        }
      ]
    }
  ]
},
{
  "id": "eng_mechanics",
  "name": "Engineering Mechanics (इंजीनियरिंग यांत्रिकी)",
  "icon": "⚖️",
  "category": "tech",
  "weight": "Medium (5–7 Marks)",
  "topics": [
    {
      "id": "em_statics_trusses",
      "title": "Laws of Forces, Equilibrium, Lami's Theorem & Trusses (बल व ट्रस)",
      "subtitle": "Parallelogram Law • Varignon's Theorem • Couple • Perfect Truss (m = 2j − 3)",
      "diagram": "columns",
      "darkMeme": "💀 Perfect Truss का नियम है m = 2j − 3 — अगर एक भी Member कम हुआ (Deficient Truss) तो पूरा पुल गिर जाएगा! बिल्कुल तैयारी की तरह, अगर एक भी ज़रूरी Subject छोड़ दिया तो Cutoff के पास जाकर बैलेंस बिगड़ जाता है!",
      "reelHook": "🔥 3 सीधे 1-लाइनर: Lami's Theorem = ठीक 3 Coplanar Concurrent Forces | Couple = Resultant Force Zero (केवल Pure Rotation) | Perfect Truss = m = 2j − 3!",
      "def": "<b>Statics</b> विश्राम अवस्था में स्थित पिंडों पर लगने वाले बलों के संतुलन का अध्ययन है। 2D संतुलन के 3 समीकरण हैं: <b>ΣF_x = 0, ΣF_y = 0, ΣM = 0</b>।",
      "points": [
        "<b>Parallelogram Law of Forces:</b> दो बलों P व Q (कोण θ) का परिणामी <b>R = √(P² + Q² + 2PQ cos θ)</b>। (θ=0° पर Max R = P+Q; θ=180° पर Min R = |P−Q|; θ=90° पर R = √(P²+Q²))।",
        "<b>Lami's Theorem:</b> यदि एक ही बिंदु पर लगने वाले <b>3 समतलीय बल (Coplanar Concurrent)</b> संतुलन में हों, तो प्रत्येक बल अपने विपरीत कोण के sin के समानुपाती होता है।",
        "<b>Varignon's Theorem (Principle of Moments):</b> किसी बिंदु के परितः अनेक बलों के आघूर्णों का योग उनके परिणामी बल के आघूर्ण के बराबर होता है।",
        "<b>Couple (बल-युग्म):</b> दो बराबर, समानांतर व विपरीत बल (दूरी d) — कुल बल <b>F = 0</b>, Moment M = F·d (Free Vector, केवल Pure Rotation करता है; इसे किसी एकल बल से संतुलित नहीं किया जा सकता!)।",
        "<b>Trusses (कैंची ढाँचा):</b> <b>Perfect Truss: m = 2j − 3</b> (j = joints, m = members)। <b>Deficient: m < 2j − 3</b> (गिर जाएगा)। <b>Redundant: m > 2j − 3</b>। Truss के सदस्य केवल Axial Tension या Compression झेलते हैं (Zero Bending)।"
      ],
      "examples": [
        "रेलवे के लोहे के पुल और छत के शेड <b>Perfect Triangular Truss</b> से बनाए जाते हैं क्योंकि त्रिभुज सबसे मज़बूत ज्यामितीय आकृति है।"
      ],
      "formulas": [
        "Resultant of 2 Forces: R = √(P² + Q² + 2 P Q cos θ)  |  tan α = (Q sin θ) / (P + Q cos θ)",
        "Lami's Theorem: P / sin α = Q / sin β = R / sin γ",
        "Perfect Plane Truss: m = 2j − 3  (Space 3D Truss: m = 3j − 6)",
        "Two Equal Forces (P = Q) at angle θ: R = 2 P cos(θ / 2)  [θ = 120° पर R = P!]"
      ],
      "trick": "<b>दो बराबर बलों का जादुई कोण — 120°:</b> यदि दो बराबर बल P और P के बीच का कोण <b>120°</b> हो, तो उनका परिणामी भी ठीक <b>P के बराबर (R = P)</b> होता है! (एग्ज़ाम में बिना पेन उठाए सीधे टिक करो!)",
      "examFacts": [
        "<b>Principle of Transmissibility</b> केवल <b>Rigid Bodies (दृढ़ पिंडों)</b> के बाहरी प्रभावों के लिए लागू होता है (Deformable पिंडों के अंदरूनी प्रतिबलों के लिए नहीं)।",
        "यदि किसी Truss के किसी अनलोडेड Joint पर 3 सदस्य मिलें और उनमें से 2 एक सीधी रेखा में हों, तो तीसरे सदस्य में बल हमेशा <b>शून्य (Zero-Force Member)</b> होता है।"
      ],
      "numericals": [
        {
          "q": "दो समान बल (प्रत्येक 50 N) एक बिंदु पर 120° के कोण पर कार्य कर रहे हैं। उनका परिणामी बल (Resultant R) निकालें।",
          "given": "P = Q = 50 N, θ = 120° (cos 120° = −0.5)",
          "formula": "R = 2 P cos(θ / 2)",
          "sol": "R = 2 × 50 × cos(60°) = 100 × 0.5 = 50 N",
          "ans": "50 N"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> <b>Couple</b> को कभी भी किसी एकल बल (Single Force) से संतुलित नहीं किया जा सकता — इसे संतुलित करने के लिए बराबर व विपरीत <b>Couple</b> ही चाहिए!",
        "<b>Trap 2:</b> <b>Method of Sections</b> का उपयोग तब करते हैं जब ट्रस के किसी <b>एक या दो विशेष सदस्यों</b> में बल निकालना हो (Method of Joints पूरे ट्रस के लिए)!"
      ],
      "mcqs": [
        {
          "q": "दो बराबर बलों (प्रत्येक P) के बीच कितना कोण होने पर उनका परिणामी भी P के बराबर होगा?",
          "opts": [
            "60°",
            "90°",
            "120°",
            "180°"
          ],
          "ans": 2,
          "exp": "R = 2P cos(θ/2) = P ⇒ cos(θ/2) = 1/2 ⇒ θ/2 = 60° ⇒ θ = 120°।"
        },
        {
          "q": "एक समतल (2D) Perfect Truss में सदस्यों की संख्या (m) और जोड़ों की संख्या (j) का संबंध क्या है?",
          "opts": [
            "m = 2j − 3",
            "m = 3j − 6",
            "m = 2j + 3",
            "m = j − 2"
          ],
          "ans": 0,
          "exp": "2D Perfect Truss के लिए m = 2j − 3 और 3D Space Truss के लिए m = 3j − 6 होता है।"
        },
        {
          "q": "एक बल-युग्म (Couple) उत्पन्न करता है —",
          "opts": [
            "केवल रेखीय गति (Translation)",
            "केवल शुद्ध घूर्णन (Pure Rotation)",
            "दोनों",
            "कोई गति नहीं"
          ],
          "ans": 1,
          "exp": "Couple के दोनों बलों का योग शून्य होता है, इसलिए यह केवल शुद्ध घूर्णन (Pure Rotation) उत्पन्न करता है।"
        }
      ]
    },
    {
      "id": "em_friction_machines",
      "title": "Friction & Simple Lifting Machines (घर्षण व सरल भारोत्तोलक मशीनें)",
      "subtitle": "Coulomb Laws • Angle of Repose • MA, VR, Efficiency • Self-Locking (<50%)",
      "diagram": "joints_springs",
      "darkMeme": "💀 Self-Locking Machine (जैसे Screw Jack) की Efficiency हमेशा 50% से कम होती है — मतलब अगर सिस्टम को सुरक्षित (Self-Locking) रखना है तो आधी से ज़्यादा एनर्जी घर्षण में कुर्बान करनी ही पड़ेगी! Life में Safety और Speed एक साथ नहीं मिलती!",
      "reelHook": "🚨 Exam Trap: Dry Friction कभी भी 'संपर्क के क्षेत्रफल (Area of Contact)' पर निर्भर नहीं करता — चौड़ा टायर हो या पतला, घर्षण केवल μ और Normal Reaction (N) पर निर्भर है!",
      "def": "<b>Friction</b> संपर्क में रखी दो सतहों के बीच सापेक्ष गति का विरोध करने वाला बल है। <b>Simple Lifting Machine</b> वह युक्ति है जो कम प्रयास (Effort P) लगाकर भारी भार (Load W) उठाती है।",
      "points": [
        "<b>Coulomb's Laws of Dry Friction:</b> 1) F हमेशा गति के विपरीत दिशा में लगता है, 2) Limiting Friction <b>F = μ · N</b>, 3) यह <b>Area of Contact से स्वतंत्र</b> होता है, 4) <b>Static Friction > Kinetic/Dynamic > Rolling Friction</b>।",
        "<b>Angle of Friction (φ):</b> tan φ = μ। <b>Angle of Repose (α):</b> नत तल का वह अधिकतम कोण जिस पर वस्तु अपने आप फिसलना शुरू करे — सदैव <b>α = φ</b>!",
        "<b>Lifting Machines शब्दावली:</b><br/>• <b>Mechanical Advantage (MA) = W / P</b><br/>• <b>Velocity Ratio (VR) = Effort की दूरी / Load की दूरी</b> (घर्षण से स्वतंत्र!)<br/>• <b>Efficiency (η) = MA / VR</b> (Ideal Machine में η = 100%, MA = VR)।",
        "<b>Reversible vs Self-Locking Machine:</b> यदि Effort हटाने पर लोड अपने आप नीचे गिर जाए तो <b>Reversible (η ≥ 50%)</b>; यदि लोड वहीं रुका रहे तो <b>Self-Locking / Non-Reversible (η < 50%)</b>।",
        "<b>Law of Machine:</b> <b>P = m·W + C</b> (जहाँ C = Friction Effort)। <b>Max MA = 1/m</b> और <b>Max Efficiency = 1 / (m · VR)</b>।"
      ],
      "examples": [
        "कार का टायर बदलते समय उपयोग होने वाला <b>Screw Jack</b> हमेशा <b>Self-Locking (η < 50%)</b> बनाया जाता है ताकि हाथ हटाते ही कार नीचे न गिर जाए!"
      ],
      "formulas": [
        "Limiting Friction: F_max = μ · N  |  μ = tan φ = tan(Angle of Repose)",
        "Efficiency of Lifting Machine: η = MA / VR = (W / P) / VR",
        "Law of Machine: P = m · W + C  |  Max Efficiency: η_max = 1 / (m · VR)",
        "Max Efficiency of Screw Jack: η_max = (1 − sin φ) / (1 + sin φ)",
        "VR of Simple Screw Jack = (2 π R) / p  |  VR of Simple Wheel & Axle = D / d"
      ],
      "trick": "<b>Reversible बनाम Self-Locking की 50% सीमा:</b> <b>η ≥ 50%</b> = Reversible (लोड गिर जाएगा) | <b>η < 50%</b> = <b>Self-Locking</b> (सुरक्षित रुका रहेगा)!",
      "examFacts": [
        "<b>Velocity Ratio (VR)</b> मशीन की ज्यामिति पर निर्भर करता है — घर्षण बदलने से <b>VR कभी नहीं बदलता</b>, केवल MA और Efficiency बदलते हैं!",
        "किसी क्षैतिज सतह पर वस्तु को धकेलने (Push) की तुलना में <b>खींचना (Pull) आसान</b> होता है क्योंकि खींचने से Normal Reaction (N) घटता है, जिससे घर्षण कम हो जाता है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 'संपर्क क्षेत्रफल दोगुना करने पर घर्षण बल क्या होगा?' में 'दोगुना' टिक करते हैं — ग़लत! सही उत्तर: <b>कोई बदलाव नहीं (Unchanged)</b>!",
        "<b>Trap 2:</b> घर्षण बढ़ने से <b>Velocity Ratio (VR) पर कोई असर नहीं पड़ता</b> — केवल MA और Efficiency घटती है!"
      ],
      "table": {
        "headers": [
          "मशीन प्रकार",
          "Condition (दक्षता η)",
          "Effort हटाने पर लोड"
        ],
        "rows": [
          [
            "Ideal Machine",
            "η = 100% (MA = VR)",
            "कोई घर्षण नहीं"
          ],
          [
            "Reversible Machine",
            "η ≥ 50%",
            "लोड अपने आप नीचे उतरता है"
          ],
          [
            "Self-Locking Machine",
            "η < 50% (जैसे Screw Jack)",
            "लोड वहीं अटका (Safe) रहता है"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "सूखे घर्षण का बल (Force of Dry Friction) निम्न में से किस पर निर्भर नहीं करता?",
          "opts": [
            "Normal Reaction (N)",
            "सतह के खुरदरेपन (μ)",
            "संपर्क सतह के क्षेत्रफल (Area of Contact)",
            "पदार्थ की प्रकृति"
          ],
          "ans": 2,
          "exp": "Coulomb के नियम के अनुसार घर्षण बल F = μN केवल μ और N पर निर्भर करता है, Area of Contact से स्वतंत्र होता है।"
        },
        {
          "q": "एक Self-Locking Lifting Machine की दक्षता (Efficiency) हमेशा कितनी होती है?",
          "opts": [
            "50% से अधिक",
            "50% से कम (< 50%)",
            "ठीक 75%",
            "100%"
          ],
          "ans": 1,
          "exp": "Self-Locking (Non-Reversible) मशीन के लिए दक्षता सदैव 50% से कम होती है।"
        },
        {
          "q": "नत तल पर Angle of Repose (α) किसके बराबर होता है?",
          "opts": [
            "90° − φ",
            "Angle of Friction (φ)",
            "2φ",
            "tan φ"
          ],
          "ans": 1,
          "exp": "जब नत तल का कोण α = φ (Angle of Friction) होता है, तो वस्तु ठीक फिसलने की स्थिति में आ जाती है।"
        }
      ]
    },
    {
      "id": "em_centroid_moi_dynamics",
      "title": "Centroid, Moment of Inertia & Dynamics (केंद्रक, MOI व गति)",
      "subtitle": "Parallel & Perpendicular Axis • Standard MOI • Projectile (45°) • Collision (e)",
      "diagram": "sfd_bmd",
      "darkMeme": "💀 किसी पिंड के Centre of Gravity (CG) से गुजरने वाले अक्ष के परितः Moment of Inertia हमेशा MINIMUM होता है — यानी जब तक तुम अपने असली केंद्र (Core Focus) पर टिके रहोगे, ज़िंदगी घुमाना सबसे आसान होगा!",
      "reelHook": "🎯 एक ही बार में सारे MOI हर (Denominator) रट लो: Rectangle = 12 (Base 3) | Triangle = 36 (Base 12) | Circle = 64 (Polar 32)! और Projectile Max Range = 45°!",
      "def": "<b>Centroid</b> समतल आकृति का ज्यामितीय केंद्र है और <b>Moment of Inertia (I)</b> घूर्णन/बंकन के प्रति जड़त्व का माप है। <b>Dynamics</b> बलों के प्रभाव में गतिशील पिंडों का अध्ययन है।",
      "points": [
        "<b>Parallel Axis Theorem:</b> <b>I_AB = I_G + A·h²</b> (हमेशा CG से गुजरने वाले अक्ष के परितः I न्यूनतम होता है)।",
        "<b>Perpendicular Axis Theorem:</b> <b>I_zz = I_xx + I_yy</b> (केवल 2D समतल लैमिना के लिए)।",
        "<b>Standard Centroids (आधार से):</b> Triangle = <b>h/3</b>, Semicircle = <b>4r/(3π)</b>, Solid Cone = <b>h/4</b>, Hollow Cone = <b>h/3</b>, Solid Hemisphere = <b>3r/8</b>, Hollow Hemisphere = <b>r/2</b>।",
        "<b>Projectile Motion:</b> पथ <b>Parabolic</b> होता है। अधिकतम क्षैतिज परास (Max Range) <b>θ = 45°</b> पर (R_max = u²/g)। उच्चतम बिंदु पर ऊर्ध्वाधर वेग 0 और क्षैतिज वेग u cos θ (न्यूनतम वेग) होता है।",
        "<b>Collision & Coefficient of Restitution (e):</b> <b>e = (v₂ − v₁)/(u₁ − u₂)</b>। Perfectly Elastic: <b>e = 1</b> (KE व Momentum दोनों संरक्षित); Perfectly Plastic/Inelastic: <b>e = 0</b> (केवल Momentum संरक्षित, KE में हानि)।",
        "<b>D'Alembert's Principle:</b> F − m·a = 0 (गतिकी की समस्या को स्थैतिकी में बदलना)।"
      ],
      "examples": [
        "दो प्रक्षेपण कोण <b>θ और (90° − θ)</b> (जैसे 30° और 60°) पर समान वेग से पत्थर फेंकने पर <b>समान क्षैतिज दूरी (Same Range)</b> प्राप्त होती है!"
      ],
      "formulas": [
        "Rectangle: I_G = bd³/12, I_base = bd³/3  |  Triangle: I_G = bh³/36, I_base = bh³/12",
        "Circle: I_G = πd⁴/64, Polar J = πd⁴/32  |  Radius of Gyration: k = √(I / A)",
        "Projectile: Time of Flight T = (2u sin θ)/g | Max Height H = (u² sin²θ)/(2g) | Range R = (u² sin 2θ)/g",
        "Work-Energy Theorem: Net Work = ΔKE = ½ m(v² − u²)  |  Impulse = F · Δt = m(v − u)"
      ],
      "trick": "<b>3D Centroid रटने की देसी ट्रिक — 'Cone 4, Hemi 3/8':</b> Solid Cone = <b>h/4</b> (Hollow = h/3) | Solid Hemisphere = <b>3r/8</b> (Hollow = r/2) | Semicircle = <b>4r/3π</b>!",
      "examFacts": [
        "समान त्रिज्या (r) वाले <b>Solid Sphere (2/5 mr²)</b>, <b>Solid Cylinder (1/2 mr²)</b> और <b>Hollow Ring (mr²)</b> को ढलान पर लुढ़काने पर <b>Solid Sphere सबसे पहले नीचे पहुँचेगा</b> (क्योंकि इसका I सबसे कम है)!",
        "<b>Impulse</b> और <b>Momentum</b> दोनों की इकाई समान (N·s या kg·m/s) होती है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Solid Cone (h/4)</b> और <b>Triangle (h/3)</b> का Centroid आपस में मिला देते हैं — 2D Triangle = h/3, 3D Solid Cone = <b>h/4</b>!",
        "<b>Trap 2:</b> Inelastic Collision में <b>Linear Momentum हमेशा संरक्षित रहता है</b>, केवल Kinetic Energy नष्ट होती है!"
      ],
      "table": {
        "headers": [
          "आकृति (2D / 3D)",
          "Centroid (आधार से)",
          "Moment of Inertia (Centroidal)"
        ],
        "rows": [
          [
            "Rectangle (b × d)",
            "d / 2",
            "b d³ / 12"
          ],
          [
            "Triangle (b × h)",
            "h / 3",
            "b h³ / 36"
          ],
          [
            "Circle (Dia d)",
            "Center (d/2)",
            "π d⁴ / 64  (Polar = πd⁴/32)"
          ],
          [
            "Semicircle (Rad r)",
            "4r / (3π)",
            "0.11 r⁴"
          ],
          [
            "Solid Cone / Hemisphere",
            "h/4  |  3r/8",
            "Mass MOI: (3/10)mr² | (2/5)mr²"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "एक ठोस शंकु (Solid Cone, ऊँचाई h) का गुरुत्व केंद्र (CG) उसके आधार से कितनी ऊँचाई पर होता है?",
          "opts": [
            "h / 2",
            "h / 3",
            "h / 4",
            "3h / 8"
          ],
          "ans": 2,
          "exp": "Solid Cone का CG आधार से h/4 पर और Hollow Cone का h/3 पर होता है।"
        },
        {
          "q": "प्रक्षेप्य गति (Projectile Motion) में अधिकतम क्षैतिज दूरी (Max Range) किस कोण पर प्राप्त होती है?",
          "opts": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "ans": 1,
          "exp": "R = (u² sin 2θ)/g अधिकतम तब होगा जब sin 2θ = 1 ⇒ 2θ = 90° ⇒ θ = 45°।"
        },
        {
          "q": "किसी नत तल पर एक साथ लुढ़काए जाने पर Solid Sphere, Solid Cylinder और Hollow Ring में से सबसे पहले नीचे कौन पहुँचेगा?",
          "opts": [
            "Hollow Ring",
            "Solid Cylinder",
            "Solid Sphere",
            "तीनों एक साथ"
          ],
          "ans": 2,
          "exp": "Solid Sphere का Mass Moment of Inertia (2/5 mr²) सबसे कम होने के कारण इसका रेखीय त्वरण सबसे अधिक होता है।"
        }
      ]
    }
  ]
}
);
