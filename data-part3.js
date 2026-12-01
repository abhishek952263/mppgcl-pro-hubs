window.MPPGCL_SUBJECTS = window.MPPGCL_SUBJECTS || [];
window.MPPGCL_SUBJECTS.push(
{
  "id": "ic_rac_ht",
  "name": "IC Engines, Compressors, RAC & Heat Transfer (आईसी इंजन, प्रशीतन व ऊष्मा)",
  "icon": "❄️",
  "category": "tech",
  "weight": "Very High (10–14 Marks)",
  "topics": [
    {
      "id": "ic_4stroke_knocking",
      "title": "IC Engines — 2-Stroke/4-Stroke, Knocking, Octane & Cetane",
      "subtitle": "SI vs CI Engine • Detonation • Ignition Delay • Morse & Willan's Test",
      "diagram": "ic_engine",
      "darkMeme": "💀 Petrol (SI) में जो चीज़ Knocking रोकती है, वही Diesel (CI) में Knocking बढ़ा देती है — बिल्कुल दो अलग मिज़ाज के लोगों जैसा, एक को आपकी ज़्यादा केयर पसंद है और दूसरे को वही चीज़ ओवर-पज़ेसिव लगती है!",
      "reelHook": "🔥 100% Fixed Question: Petrol Engine = Quantity Governing (Throttle Valve) | Diesel Engine = Quality Governing (Fuel Injector) | Stoichiometric A/F Ratio ≈ 14.7 : 1!",
      "def": "<b>Internal Combustion (IC) Engine</b> में ईंधन का दहन सिलेंडर के अंदर होता है। <b>SI Engine (Petrol)</b> स्पार्क प्लग व <b>Otto Cycle</b> पर, तथा <b>CI Engine (Diesel)</b> उच्च संपीड़न दाब व <b>Diesel/Dual Cycle</b> पर कार्य करता है।",
      "points": [
        "<b>4-Stroke Engine:</b> 4 पिस्टन स्ट्रोक्स = <b>2 क्रैंक चक्कर (720°)</b> में 1 पावर स्ट्रोक। Poppet Valves (Camshaft द्वारा, क्रैंक की आधी गति N/2 पर चलते हैं!), उच्च Thermal Efficiency।",
        "<b>2-Stroke Engine:</b> 2 स्ट्रोक्स = <b>1 क्रैंक चक्कर (360°)</b> में 1 पावर स्ट्रोक। Valves की जगह <b>Ports</b> (Inlet, Transfer, Exhaust) व <b>Scavenging</b> (ताज़ी हवा से धुआँ निकालना); हल्का फ्लाईव्हील, पर तेल व ईंधन की खपत अधिक।",
        "<b>Knocking in SI (Petrol — End Charge Auto-ignition):</b> रोकने के उपाय — Compression Ratio <b>घटाएँ</b>, <b>High Octane Fuel (TEL)</b>, Spark Plug केंद्र में, Engine Speed बढ़ाएँ, Inlet Temp कम रखें।",
        "<b>Knocking in CI (Diesel — Long Ignition Delay):</b> रोकने के उपाय — Compression Ratio <b>बढ़ाएँ</b>, <b>High Cetane Fuel</b>, Supercharging करें, Intake Air गरम करें।",
        "<b>ईंधन रेटिंग:</b> <b>Octane Number (Petrol)</b> = Iso-octane (100) + n-Heptane (0)। <b>Cetane Number (Diesel)</b> = n-Cetane (100) + α-methylnaphthalene (0)।",
        "<b>Friction Power (FP) परीक्षण:</b> <b>Morse Test</b> (केवल Multi-Cylinder Engines — SI/CI दोनों), <b>Willan's Line Method</b> (केवल CI / Diesel Engines), Motoring Test।"
      ],
      "examples": [
        "बाइक में 4-स्ट्रोक SI इंजन (r = 8–10), और ट्रक/बड़े जेनरेटर में Turbocharged 4-स्ट्रोक CI इंजन (r = 16–20) लगता है।"
      ],
      "formulas": [
        "Indicated Power: IP = (P_mi · L · A · N · k) / (60 × n)  [4-Stroke: n = 2 ; 2-Stroke: n = 1]",
        "Brake Power: BP = (2 π N T) / 60  |  Friction Power: FP = IP − BP",
        "Mechanical Efficiency: η_mech = BP / IP  |  Thermal Efficiency: η_bth = BP / (m_f × CV)",
        "Volumetric Efficiency: η_vol = Actual Air Sucked / Swept Volume  (Supercharging से > 100% हो सकती है!)"
      ],
      "trick": "<b>SI बनाम CI Knocking की उल्टी ट्रिक:</b> Petrol में <b>High Octane + Low r + Fast Speed</b> = No Knock! Diesel में ठीक उल्टा → <b>High Cetane + High r + Hot Air</b> = No Knock! <br/><b>Governing:</b> SI = Quan<b>t</b>ity (<b>T</b>hrottle), CI = Qua<b>l</b>ity (Fue<b>l</b>)!",
      "examFacts": [
        "4-Stroke इंजन में <b>Camshaft की गति</b> हमेशा <b>Crankshaft की आधी (N/2)</b> होती है।",
        "<b>Carburetor</b> केवल Petrol (SI) इंजन में हवा-पेट्रोल मिलाने हेतु लगता है; Diesel (CI) में <b>Fuel Injector</b> केवल शुद्ध हवा के संपीड़न के बाद डीजल छिड़कता है।",
        "<b>Supercharging / Turbocharging</b> से Petrol इंजन में Knocking का खतरा <b>बढ़ता है</b>, जबकि Diesel इंजन में Knocking <b>घटती है</b>!"
      ],
      "numericals": [
        {
          "q": "एक 4-सिलेंडर इंजन की Indicated Power (IP) = 60 kW और Friction Power (FP) = 12 kW है। Brake Power और Mechanical Efficiency ज्ञात करें।",
          "given": "IP = 60 kW, FP = 12 kW",
          "formula": "BP = IP − FP  ;  η_mech = (BP / IP) × 100",
          "sol": "BP = 60 − 12 = 48 kW.   η_mech = (48 / 60) × 100 = 80%",
          "ans": "BP = 48 kW और η_mech = 80%"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Willan's Line Method</b> को Petrol इंजन पर लगा देते हैं — ग़लत! यह केवल <b>Diesel (CI) Engine</b> के लिए है, और <b>Morse Test</b> केवल Multi-Cylinder के लिए!",
        "<b>Trap 2:</b> <b>2-Stroke</b> इंजन में 4-Stroke की तुलना में दोगुने पावर स्ट्रोक होते हैं, लेकिन व्यावहारिक पावर दोगुनी नहीं (~1.6–1.7 गुना) होती क्योंकि Scavenging लॉस होता है।"
      ],
      "table": {
        "headers": [
          "गुण (Parameter)",
          "SI Engine (Petrol)",
          "CI Engine (Diesel)"
        ],
        "rows": [
          [
            "Cycle & Compression Ratio",
            "Otto Cycle (r = 6 – 10)",
            "Diesel/Dual (r = 14 – 22)"
          ],
          [
            "Fuel Quality Rating",
            "Octane No. (85 – 95)",
            "Cetane No. (45 – 55)"
          ],
          [
            "Governing Method",
            "Quantity (Throttle Valve)",
            "Quality (Fuel Injection)"
          ],
          [
            "Supercharging का असर",
            "Knocking बढ़ती है",
            "Knocking घटती है (बेहतरीन!)"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "4-Stroke IC इंजन में Camshaft की गति, Crankshaft की गति (N) की कितनी होती है?",
          "opts": [
            "2N",
            "N",
            "N / 2",
            "N / 4"
          ],
          "ans": 2,
          "exp": "प्रत्येक 2 क्रैंक चक्कर (720°) में एक वॉल्व केवल 1 बार खुलता है, इसलिए Camshaft = N/2।"
        },
        {
          "q": "Willan's Line Method का उपयोग किस प्रकार के इंजन की Friction Power ज्ञात करने में होता है?",
          "opts": [
            "केवल Petrol (SI) Engine",
            "केवल Diesel (CI) Engine",
            "Gas Turbine",
            "Steam Engine"
          ],
          "ans": 1,
          "exp": "Willan's Line Method (Fuel Consumption vs BP ग्राफ़) केवल CI (Diesel) इंजन के लिए मान्य है।"
        },
        {
          "q": "Diesel इंजन में Knocking कम करने के लिए कौन-सा उपाय सबसे प्रभावी है?",
          "opts": [
            "Compression Ratio घटाना",
            "High Cetane ईंधन व Supercharging",
            "Intake Air को बहुत ठंडा करना",
            "Octane Number बढ़ाना"
          ],
          "ans": 1,
          "exp": "High Cetane Fuel व Supercharging से Ignition Delay कम होता है, जिससे डीजल Knocking रुकती है।"
        }
      ]
    },
    {
      "id": "ic_compressors",
      "title": "Air Compressors — Reciprocating, Centrifugal & Axial (एयर कंप्रेसर)",
      "subtitle": "Isothermal vs Adiabatic Work • Intercooling • Clearance • Surging & Choking",
      "diagram": "pumps",
      "darkMeme": "💀 Compressor में कम से कम काम (Minimum Work) तभी लगता है जब तापमान स्थिर (Isothermal) रखा जाए — बिल्कुल पढ़ाई या झगड़े में दिमाग ठंडा (Isothermal) रखने जैसा! गरम (Adiabatic) हुए तो दोगुनी ऊर्जा बर्बाद होगी!",
      "reelHook": "🎯 Rotary Compressor के 2 सबसे बड़े खतरे: 1) Surging (कम फ्लो पर हवा का उल्टा बहना व भारी कंपन), 2) Choking (उच्च फ्लो पर Mach = 1 होकर प्रवाह रुक जाना)!",
      "def": "<b>Air Compressor</b> बाहरी यांत्रिक कार्य लेकर हवा का दाब बढ़ाता है। यह <b>Positive Displacement</b> (Reciprocating, Roots Blower, Vane) या <b>Dynamic / Rotary</b> (Centrifugal, Axial Flow) प्रकार का होता है।",
      "points": [
        "<b>Minimum Compression Work:</b> <b>Isothermal (PV = C)</b> में सबसे कम कार्य लगता है, <b>Adiabatic (PV^γ = C)</b> में सबसे अधिक, और Polytropic (PVⁿ = C) बीच में होता है।",
        "<b>Multi-Stage Compression + Perfect Intercooling:</b> हवा को चरणों में दबाकर बीच में ठंडा करने से 1) <b>Work Input घटता है</b> (Isothermal के करीब), 2) <b>Volumetric Efficiency बढ़ती है</b>, 3) समान्य दाब अनुपात मिलता है।",
        "<b>Optimum Intermediate Pressure (2-Stage):</b> <b>P_i = √(P₁ · P₂)</b> (प्रत्येक स्टेज का Pressure Ratio बराबर)।",
        "<b>Clearance Volume (V_c) का असर:</b> Clearance बढ़ने पर <b>Volumetric Efficiency घटती है</b>, लेकिन <b>प्रति kg हवा का Work Input नहीं बदलता!</b>",
        "<b>Rotary Compressors:</b><br/>• <b>Roots Blower:</b> Constant Volume Compression (बाहरी संपीड़न), कम दाब (1–2 bar), कम दक्षता।<br/>• <b>Centrifugal Compressor:</b> Radial Flow, Pressure Ratio ~4:1 प्रति स्टेज।<br/>• <b>Axial Flow Compressor:</b> Jet Engines / Gas Turbines में — High Mass Flow, छोटा फ्रंटल एरिया, Pressure Ratio ~1.2:1 प्रति स्टेज (कई स्टेज लगते हैं)।"
      ],
      "examples": [
        "टायर में हवा भरने वाली दुकान पर <b>Reciprocating Compressor</b>, और लड़ाकू जेट इंजन के आगे <b>Multi-Stage Axial Flow Compressor</b> लगा होता है।"
      ],
      "formulas": [
        "Optimum Intercooler Pressure (2-Stage): P_i = √(P₁ · P₂)",
        "N-Stage Equal Pressure Ratio: r_stage = (P_out / P_in)^(1/N)",
        "Volumetric Efficiency (with Clearance C = V_c / V_s): η_vol = 1 + C − C · (P₂ / P₁)^(1/n)",
        "Isothermal Efficiency: η_iso = Isothermal Work / Actual Indicated Work"
      ],
      "trick": "<b>कंप्रेसर का क्लासिक ट्रैप:</b> Clearance Volume (C) बढ़ने से <b>η_vol घटती है</b>, लेकिन <b>Work Done per kg of Air पर कोई असर नहीं पड़ता (Unchanged)!</b>",
      "examFacts": [
        "<b>Free Air Delivered (FAD):</b> कंप्रेसर द्वारा दी गई हवा का वह आयतन जिसे मानक वायुमंडलीय दाब व तापमान (NTP) पर मापा जाए।",
        "<b>Surging</b> (अस्थिर बैक-फ्लो और तेज़ कंपन) Centrifugal व Axial दोनों Dynamic Compressors में <b>Low Mass Flow</b> पर होती है।",
        "<b>Stalling</b> (ब्लेड से हवा का Separation) Axial Flow Compressor में होता है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र समझते हैं कि Clearance Volume बढ़ने से प्रति kg काम बढ़ जाएगा — ग़लत! Clearance की हवा वापस फैलकर उतना ही काम लौटा देती है, इसलिए <b>Work/kg अपरिवर्तित</b> रहता है (केवल Volumetric Efficiency घटती है)!",
        "<b>Trap 2:</b> <b>Roots Blower</b> में <b>Isentropic/Internal Compression नहीं होता</b> — इसमें पूरा Compression Constant Volume पर बैक-फ्लो से होता है!"
      ],
      "table": {
        "headers": [
          "Compressor Type",
          "Flow / Pressure",
          "मुख्य अनुप्रयोग (Application)"
        ],
        "rows": [
          [
            "Reciprocating",
            "Low Flow, Very High Pressure",
            "वर्कशॉप, एयर ब्रेक, टायर स्टेशन"
          ],
          [
            "Roots Blower",
            "High Flow, Low Pressure (< 2 bar)",
            "2-Stroke Scavenging, Supercharging"
          ],
          [
            "Centrifugal",
            "Medium-High Flow, PR ~4:1/stage",
            "टर्बोचार्जर, प्रोसेस इंडस्ट्री"
          ],
          [
            "Axial Flow",
            "Very High Flow, PR ~1.2:1/stage",
            "जेट इंजन, बड़े गैस टरबाइन प्लांट"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "2-Stage Air Compressor में न्यूनतम कार्य के लिए Intermediate Pressure (P_i) कितना होना चाहिए?",
          "opts": [
            "(P₁ + P₂) / 2",
            "√(P₁ · P₂)",
            "P₂ / P₁",
            "(P₁ · P₂)²"
          ],
          "ans": 1,
          "exp": "Perfect Intercooling में P_i = √(P₁·P₂) होने पर दोनों स्टेज का Pressure Ratio व Work बराबर होता है।"
        },
        {
          "q": "Reciprocating Compressor में Clearance Volume बढ़ाने पर प्रति kg हवा के कार्य (Work/kg) पर क्या प्रभाव पड़ता है?",
          "opts": [
            "बढ़ता है",
            "घटता है",
            "अपरिवर्तित (Unchanged) रहता है",
            "शून्य हो जाता है"
          ],
          "ans": 2,
          "exp": "Clearance बढ़ने से केवल Volumetric Efficiency घटती है; प्रति kg हवा पर किया गया शुद्ध कार्य नहीं बदलता।"
        },
        {
          "q": "हवाई जहाज़ के जेट इंजन और बड़े गैस टरबाइन में किस कंप्रेसर का उपयोग होता है?",
          "opts": [
            "Reciprocating",
            "Roots Blower",
            "Axial Flow Compressor",
            "Vane Compressor"
          ],
          "ans": 2,
          "exp": "Axial Flow Compressor का फ्रंटल एरिया कम होता है और यह बहुत अधिक Mass Flow व उच्च दक्षता देता है।"
        }
      ]
    },
    {
      "id": "rac_vcr_var",
      "title": "Refrigeration — VCR Cycle, VAR Cycle, Air Ref. & Refrigerants",
      "subtitle": "1 TR (3.5 kW) • Subcooling/Superheating • LiBr vs NH₃ • Eco Refrigerants",
      "diagram": "vcr_cycle",
      "darkMeme": "💀 VCR Cycle में Subcooling करने से Refrigeration Effect बढ़ता है और COP हमेशा बढ़ता है, जबकि Superheating से Compressor Work भी बढ़ जाता है — मतलब ओवर-रिएक्ट (Superheat) मत करो, थोड़ा कूल (Subcool) रहो तभी लाइफ़ का COP बढ़ेगा!",
      "reelHook": "🚨 Exam Trap: Ammonia-Water VAR में NH₃ Refrigerant है, लेकिन LiBr-Water VAR में WATER (पानी) Refrigerant है! 80% छात्र LiBr टिक करके नेगेटिव मार्किंग ले लेते हैं!",
      "def": "<b>Refrigeration</b> किसी स्थान का तापमान वातावरण से कम बनाए रखने की कला है। घरेलू फ्रिज व AC <b>Vapour Compression (VCR)</b> चक्र पर, और वेस्ट-हीट प्लांट्स <b>Vapour Absorption (VAR)</b> चक्र पर चलते हैं।",
      "points": [
        "<b>1 Ton of Refrigeration (1 TR):</b> 0°C पर 1 टन (1000 kg) बर्फ़ को 24 घंटे में पिघलाने की शीतलन दर = <b>3.5 kW = 210 kJ/min = 50 kcal/min</b>।",
        "<b>VCR Cycle (4 मुख्य अंग):</b> 1) Compressor (Isentropic), 2) Condenser (P=C Heat Rej.), 3) <b>Expansion Valve / Capillary Tube (Isenthalpic Throttling h₃ = h₄ — Irreversible!)</b>, 4) Evaporator (P=C Cooling)।",
        "<b>Subcooling (Under-cooling):</b> कंडेंसर के बाद द्रव को और ठंडा करना ⇒ <b>COP हमेशा बढ़ता है!</b>",
        "<b>VAR Cycle (Low Grade Heat / Waste Heat से चलता है):</b> Compressor की जगह Absorber + Liquid Pump + Generator।<br/>• <b>NH₃–Water:</b> <b>NH₃ = Refrigerant</b>, Water = Absorbent (0°C से नीचे बर्फ़ प्लांट हेतु)।<br/>• <b>LiBr–Water:</b> <b>Water = Refrigerant</b>, LiBr = Absorbent (केवल > 0°C AC हेतु)।",
        "<b>Electrolux Refrigerator (3-Fluid System):</b> कोई पंप/कंप्रेसर नहीं (No Moving Parts — बिल्कुल शांत!)। <b>NH₃</b> (Refrigerant) + <b>Water</b> (Absorbent) + <b>Hydrogen</b> (आंशिक दाब घटाकर वाष्पीकरण तेज़ करता है!)।",
        "<b>Bell-Coleman Cycle (Air Refrigeration):</b> <b>Reversed Brayton Cycle</b> — हवाई जहाज़ (Aircraft) में उपयोग होता है (हवा हल्की और लीक होने पर सुरक्षित है)।"
      ],
      "examples": [
        "आधुनिक फ्रिज व कार AC में ओज़ोन परत को बचाने हेतु R-12 (CFC) बंद करके <b>R-134a (Zero ODP)</b> और <b>R-600a (Isobutane)</b> उपयोग किया जाता है।"
      ],
      "formulas": [
        "1 TR = 3.517 kW ≈ 3.5 kW = 210 kJ/min",
        "COP of VCR = (h₁ − h₄) / (h₂ − h₁)  |  Power Required (kW) = (3.5 × TR) / COP",
        "Max COP of VAR System = [ T_e / (T_c − T_e) ] × [ (T_g − T_c) / T_g ]",
        "Bell-Coleman (Air) COP = 1 / [ r_p^((γ−1)/γ) − 1 ]",
        "Refrigerant Naming (R-mnp): R-(C−1)(H+1)(F)  [जैसे R-12 = CCl₂F₂; R-22 = CHClF₂]"
      ],
      "trick": "<b>Refrigerant पहचानने की ट्रिक:</b><br/>• <b>R-717 = Ammonia (NH₃)</b> (700 + Molecular Weight 17 = 717!)<br/>• <b>R-718 = Water (H₂O)</b> (700 + 18 = 718!)<br/>• <b>R-744 = CO₂</b> (700 + 44 = 744!) — Inorganic के लिए सीधे 700 + MW जोड़ दो!",
      "examFacts": [
        "<b>CFCs (जैसे R-11, R-12)</b> में मौजूद <b>Chlorine (Cl)</b> परमाणु ओज़ोन परत (O₃) को नष्ट करते हैं।",
        "<b>R-134a</b> (HFC) का Ozone Depletion Potential (ODP) <b>शून्य (Zero)</b> होता है।",
        "VCR में <b>Evaporator Temp बढ़ाने</b> या <b>Condenser Temp घटाने</b> पर COP बढ़ता है।"
      ],
      "numericals": [
        {
          "q": "एक 4 TR क्षमता के रेफ्रिजरेटर का COP = 3.5 है। इसे चलाने हेतु आवश्यक कंप्रेसर पावर (kW में) निकालें।",
          "given": "Capacity = 4 TR = 4 × 3.5 = 14 kW,  COP = 3.5",
          "formula": "Power = (3.5 × TR) / COP",
          "sol": "Power = 14 / 3.5 = 4 kW",
          "ans": "4 kW"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> <b>Electrolux Refrigerator</b> में <b>Hydrogen (H₂)</b> गैस कूलिंग नहीं करती, बल्कि Evaporator में NH₃ का <b>Partial Pressure घटाकर</b> वाष्पीकरण की दर बढ़ाती है!",
        "<b>Trap 2:</b> <b>Expansion Valve</b> (Throttling) लगाने से Entropy बढ़ती है (Irreversible) — अगर इसकी जगह Expansion Turbine लगा दें तो COP बढ़ेगा, पर लागत ज़्यादा होने से नहीं लगाते।"
      ],
      "mcqs": [
        {
          "q": "R-717 किस रेफ्रिजरेंट का रासायनिक कोड है?",
          "opts": [
            "पानी (H₂O)",
            "अमोनिया (NH₃)",
            "CO₂",
            "R-134a"
          ],
          "ans": 1,
          "exp": "Inorganic Refrigerant कोड = 700 + Molecular Weight; NH₃ का MW = 17 ⇒ 700 + 17 = R-717।"
        },
        {
          "q": "LiBr–Water Vapour Absorption System में Refrigerant कौन-सा पदार्थ होता है?",
          "opts": [
            "Lithium Bromide",
            "Water (पानी)",
            "Ammonia",
            "Hydrogen"
          ],
          "ans": 1,
          "exp": "LiBr-Water सिस्टम में Water Refrigerant और Lithium Bromide Absorbent होता है।"
        },
        {
          "q": "हवाई जहाज़ (Aircraft) में प्रयुक्त Bell-Coleman Cycle किस चक्र का उल्टा रूप है?",
          "opts": [
            "Otto Cycle",
            "Rankine Cycle",
            "Brayton (Joule) Cycle",
            "Diesel Cycle"
          ],
          "ans": 2,
          "exp": "Air Refrigeration (Bell-Coleman Cycle) असल में Reversed Brayton Cycle है।"
        }
      ]
    },
    {
      "id": "rac_psychrometry",
      "title": "Psychrometry & Air Conditioning (साइक्रोमेट्री व वातानुकूलन)",
      "subtitle": "DBT, WBT, DPT • Relative/Specific Humidity • SHF • Summer/Winter AC",
      "diagram": "vcr_cycle",
      "darkMeme": "💀 Desert Cooler (हवा कूलर) मई की सूखी लू में AC को भी टक्कर देता है, लेकिन अगस्त की उमस (High Humidity) में बस चिपचिपा पसीना देता है — क्योंकि Saturated Air (100% RH) पर DBT = WBT = DPT हो जाता है और कूलिंग रुक जाती है!",
      "reelHook": "🔥 1-Second Exam Checklist: Summer AC = Cooling + Dehumidification | Winter AC = Heating + Humidification | Desert Cooler = Constant WBT (Evaporative Cooling)!",
      "def": "<b>Psychrometry</b> शुष्क वायु और जलवाष्प के मिश्रण (Moist Air) के गुणों का विज्ञान है। इसका उपयोग एयर कंडीशनिंग (AC) और कूलिंग टावर के डिज़ाइन में होता है।",
      "points": [
        "<b>3 प्रमुख तापमान:</b> <b>DBT</b> (सामान्य थर्मामीटर), <b>WBT</b> (गीले कपड़े वाला थर्मामीटर), <b>DPT</b> (जिस तापमान पर पहली ओस की बूँद बने)।",
        "<b>संबंध:</b> Unsaturated Air में <b>DBT > WBT > DPT</b>; Saturated Air (100% RH) में <b>DBT = WBT = DPT</b> (Wet Bulb Depression = 0)।",
        "<b>Specific Humidity (ω):</b> प्रति kg सूखी हवा में जलवाष्प का द्रव्यमान (kg/kg of dry air)। <b>Relative Humidity (RH):</b> P_v / P_vs।",
        "<b>Sensible Heating / Cooling:</b> केवल तापमान बदलता है — <b>ω और DPT नियत (Constant)</b> रहते हैं (Psychrometric Chart पर क्षैतिज रेखा)।",
        "<b>Cooling & Dehumidification (Summer AC):</b> हवा को उसके <b>Dew Point Temp (DPT) से नीचे</b> वाली कूलिंग कॉइल से गुजारा जाता है ⇒ तापमान व नमी दोनों घटते हैं।",
        "<b>Evaporative Cooling (Desert Cooler):</b> <b>Constant WBT & Constant Enthalpy</b> रेखा पर चलता है (DBT घटता है, ω व RH बढ़ती है)।"
      ],
      "examples": [
        "मानव आराम (Human Comfort) की आदर्श स्थिति: <b>22°C–25°C तापमान</b> और <b>40%–60% Relative Humidity</b>। <b>Sling Psychrometer</b> एक साथ DBT और WBT मापता है।"
      ],
      "formulas": [
        "Specific Humidity: ω = 0.622 · P_v / (P_b − P_v)  |  Relative Humidity: φ = P_v / P_vs",
        "Sensible Heat Factor: SHF = SH / (SH + LH)",
        "Bypass Factor (Cooling Coil): BPF = (T_out − T_coil) / (T_in − T_coil)  |  Coil Efficiency = 1 − BPF",
        "Wet Bulb Depression = DBT − WBT  |  Dew Point Depression = DBT − DPT"
      ],
      "trick": "<b>Psychrometric Chart की दिशाएँ (आँख बंद करके टिक करो!):</b> दाएँ (→) = Sensible Heating | बाएँ (←) = Sensible Cooling | ऊपर (↑) = Humidification | नीचे (↓) = Dehumidification | नीचे-बाएँ (↙) = <b>Summer AC</b> | ऊपर-दाएँ (↗) = <b>Winter AC</b>!",
      "examFacts": [
        "<b>Chemical Dehumidification</b> (Silica Gel द्वारा नमी सोखना) में हवा का <b>DBT बढ़ता है</b> और WBT लगभग नियत रहता है (क्योंकि गुप्त ऊष्मा संवेदी ऊष्मा में बदल जाती है!)।",
        "Sensible Heating करने पर हवा की <b>Specific Humidity (ω) नियत</b> रहती है, लेकिन <b>Relative Humidity (RH) घटती है</b>!"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र समझते हैं कि हवा को गरम (Sensible Heating) करने से ω घटती है — ग़लत! <b>ω नियत रहती है</b>, केवल <b>Relative Humidity (RH) घटती है</b>!",
        "<b>Trap 2:</b> <b>Cooling & Dehumidification</b> के लिए कॉइल का तापमान (ADP) हवा के <b>DPT से कम</b> होना अनिवार्य है!"
      ],
      "mcqs": [
        {
          "q": "Sensible Heating (केवल हवा को गरम करना) के दौरान Relative Humidity (RH) और Specific Humidity (ω) पर क्या प्रभाव पड़ता है?",
          "opts": [
            "दोनों बढ़ते हैं",
            "ω नियत रहती है, RH घटती है",
            "ω घटती है, RH बढ़ती है",
            "दोनों नियत रहते हैं"
          ],
          "ans": 1,
          "exp": "पानी की मात्रा न बदलने से ω व DPT स्थिर रहते हैं, पर तापमान बढ़ने से P_vs बढ़ जाता है जिससे RH (= P_v/P_vs) घटती है।"
        },
        {
          "q": "Saturated Air (100% RH) के लिए Wet Bulb Depression (DBT − WBT) का मान कितना होता है?",
          "opts": [
            "अधिकतम",
            "शून्य (Zero)",
            "100°C",
            "अनंत"
          ],
          "ans": 1,
          "exp": "100% संतृप्त हवा में DBT = WBT = DPT होता है, अतः अंतर शून्य होता है।"
        },
        {
          "q": "गर्मियों के एयर कंडीशनिंग (Summer AC) में कौन-सा साइक्रोमेट्रिक प्रक्रम होता है?",
          "opts": [
            "Sensible Cooling",
            "Cooling and Dehumidification",
            "Heating and Humidification",
            "Evaporative Cooling"
          ],
          "ans": 1,
          "exp": "Summer AC में तापमान और आर्द्रता (पसीने की नमी) दोनों कम किए जाते हैं (Cooling & Dehumidification)।"
        }
      ]
    },
    {
      "id": "ht_modes_exchangers",
      "title": "Heat Transfer — Conduction, Convection, Radiation & Heat Exchangers",
      "subtitle": "Fourier, Newton, Stefan-Boltzmann • Critical Radius • Fins • LMTD & NTU",
      "diagram": "condenser",
      "darkMeme": "💀 Critical Radius (r_c = k/h) से कम त्रिज्या वाले बिजली के तार पर Insulation चढ़ाओ तो गर्मी रुकती नहीं, बल्कि और तेज़ी से बाहर निकलती है — मतलब कभी-कभी किसी समस्या पर पर्दा डालने (Insulation) से वह छिपती नहीं, और ज़्यादा फैल जाती है!",
      "reelHook": "🔥 4 Dimensionless Numbers 100% Fixed: Nusselt (hL/k) = Convection | Biot (hL_c/k < 0.1) = Lumped Analysis | Prandtl (μCp/k) = Fluid Property | Grashof = Free Convection!",
      "def": "तापमान के अंतर के कारण ऊष्मा का संचरण 3 विधियों से होता है: <b>Conduction (ठोसों में)</b>, <b>Convection (तरल प्रवाह से)</b> और <b>Radiation (निर्वात में भी, विद्युत-चुंबकीय तरंगों से)</b>।",
      "points": [
        "<b>Conduction (Fourier's Law):</b> Q = −k A (dT/dx)। Thermal Conductivity (k) क्रम: <b>Diamond > Silver > Copper > Aluminium > Steel > Water > Air</b>। धातुओं में T बढ़ने पर k घटती है (लगभग), गैसों में बढ़ती है।",
        "<b>Critical Radius of Insulation:</b> वह त्रिज्या जिस पर Heat Loss अधिकतम हो: <b>Cylinder/Pipe: r_c = k / h</b> ; <b>Sphere: r_c = 2k / h</b>।",
        "<b>Fins (Extended Surfaces):</b> जब बाहर <b>h कम हो (जैसे हवा)</b> तब Fins सबसे प्रभावी होते हैं (Effectiveness ε > 2 होनी चाहिए)।",
        "<b>Convection (Newton's Law):</b> Q = h A ΔT। <b>Forced Convection</b> = f(Re, Pr); <b>Free/Natural Convection</b> = f(Gr, Pr)।",
        "<b>Radiation:</b> <b>Stefan-Boltzmann Law:</b> E_b = σ T⁴ (σ = 5.67×10⁻⁸ W/m²K⁴)। <b>Kirchhoff's Law:</b> ε = α। <b>Wien's Law:</b> λ_max · T = 2898 μm·K। <b>Shape Factor:</b> F₁₁ + F₁₂ + ... = 1; Flat/Convex सतह के लिए F₁₁ = 0।",
        "<b>Heat Exchangers:</b> समान तापमानों पर <b>Counter-Flow</b> का LMTD व दक्षता <b>Parallel-Flow से अधिक</b> होती है। Phase Change (Boiler/Condenser) में दोनों का LMTD बराबर होता है!"
      ],
      "examples": [
        "बाइक के इंजन सिलेंडर पर बने लोहे के पंख <b>Fins</b> हैं, और थर्मस की अंदरूनी चमकदार चाँदी जैसी परत <b>Radiation</b> से ऊष्मा हानि रोकती है (ε ≈ 0)।"
      ],
      "formulas": [
        "Thermal Resistance: Wall = L/(kA) | Convection = 1/(hA) | Cylinder = ln(r₂/r₁)/(2πkL)",
        "Critical Radius: Cylinder r_c = k / h  |  Sphere r_c = 2k / h",
        "Thermal Diffusivity: α = k / (ρ · Cp)  (m²/s — ऊष्मा कितनी तेज़ी से फैलती है)",
        "LMTD = (θ₁ − θ₂) / ln(θ₁ / θ₂)  |  यदि θ₁ = θ₂ (Balanced Counter-Flow) तो LMTD = θ₁ = θ₂",
        "Prandtl Number: Pr = ν / α = (μ Cp) / k  (Liquid Metals के लिए Pr << 1, Oils के लिए Pr >> 1)"
      ],
      "trick": "<b>Biot vs Nusselt का महान अंतर (Exam Trap!):</b> दोनों का सूत्र <b>hL/k</b> दिखता है, पर <b>Biot Number में k_solid</b> (ठोस का) और <b>Nusselt Number में k_fluid</b> (तरल का) होता है!",
      "examFacts": [
        "<b>Lumped Capacitance Method</b> (अंदर तापमान एकसमान मानना) केवल तभी मान्य है जब <b>Biot Number (Bi) < 0.1</b> हो।",
        "<b>Radiation Shield</b> (N समान शील्ड्स) लगाने से Radiation Heat Transfer <b>1 / (N + 1)</b> गुना रह जाता है (1 शील्ड लगाने पर आधा = 50% कम)!",
        "<b>Black Body</b> सबसे अच्छी अवशोषक (α = 1) और सबसे अच्छी उत्सर्जक (ε = 1) दोनों होती है।"
      ],
      "numericals": [
        {
          "q": "एक स्टीम पाइप पर लगे इंसुलेशन की k = 0.16 W/m·K है और बाहर हवा का h = 8 W/m²·K है। Critical Radius (r_c) ज्ञात करें।",
          "given": "k = 0.16 W/m·K, h = 8 W/m²·K (Cylinder)",
          "formula": "r_c = k / h",
          "sol": "r_c = 0.16 / 8 = 0.02 m = 20 mm (2 cm)",
          "ans": "20 mm (2 cm)"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र Boiler/Condenser (जहाँ एक तरल का तापमान नियत रहता है) में Counter-Flow को ज़्यादा LMTD वाला टिक कर देते हैं — ग़लत! Phase Change में <b>Parallel और Counter-Flow दोनों का LMTD बराबर</b> होता है!",
        "<b>Trap 2:</b> <b>Biot Number</b> में <b>k_solid</b> और <b>Nusselt Number</b> में <b>k_fluid</b> होता है — भूलना मत!"
      ],
      "mcqs": [
        {
          "q": "दो समानांतर प्लेटों के बीच 1 समान Radiation Shield रखने से ऊष्मा अंतरण (Heat Transfer) कितना रह जाता है?",
          "opts": [
            "1/4",
            "1/2 (आधा)",
            "1/3",
            "कोई बदलाव नहीं"
          ],
          "ans": 1,
          "exp": "N शील्ड्स के लिए ऊष्मा अंतरण = 1/(N+1) गुना; N = 1 पर 1/2 (50% कमी)।"
        },
        {
          "q": "Lumped System Analysis के लिए Biot Number (Bi) का मान कितना होना चाहिए?",
          "opts": [
            "Bi > 10",
            "Bi = 1",
            "Bi < 0.1",
            "Bi > 1"
          ],
          "ans": 2,
          "exp": "Bi < 0.1 का अर्थ है कि ठोस के अंदर का चालन प्रतिरोध नगण्य है और पूरा पिंड एकसमान तापमान पर है।"
        },
        {
          "q": "उच्चतम Thermal Conductivity (k) किस पदार्थ की होती है?",
          "opts": [
            "Copper",
            "Silver",
            "Diamond (हीरा)",
            "Aluminium"
          ],
          "ans": 2,
          "exp": "Diamond (गैर-धातु होते हुए भी k ≈ 2300 W/m·K) की ऊष्मीय चालकता सर्वाधिक है (धातुओं में Silver > Copper > Gold > Al)।"
        }
      ]
    }
  ]
},
{
  "id": "production_mat",
  "name": "Production, Material Science, Metrology & Industrial (उत्पादन व पदार्थ विज्ञान)",
  "icon": "🔧",
  "category": "tech",
  "weight": "Very High (11–14 Marks)",
  "topics": [
    {
      "id": "prod_iron_carbon",
      "title": "Material Science, Crystal Structure, Fe-C Diagram & Heat Treatment",
      "subtitle": "BCC/FCC/HCP • Eutectoid (0.8%/727°C) • Annealing, Normalizing, Tempering, Alloys",
      "diagram": "iron_carbon",
      "darkMeme": "💀 Hardening (तेज़ Quenching) से स्टील Martensite बनकर बेहद कठोर तो हो जाती है, पर इतनी भंगुर (Brittle) हो जाती है कि एक झटके में चूर-चूर! इसलिए Tempering (थोड़ा नरम होना) ज़रूरी है — ज़िंदगी में भी ज़्यादा सख़्त बने रहोगे तो एक दिन टूट जाओगे!",
      "reelHook": "🔥 3 जादुई बिंदु (Fe-C Diagram): Eutectoid = 0.8% C, 727°C (Pearlite) | Eutectic = 4.3% C, 1147°C (Ledeburite) | Cementite = 6.67% C (सबसे कठोर)!",
      "def": "<b>Material Science</b> धातुओं की आंतरिक क्रिस्टल संरचना और यांत्रिक गुणों का संबंध बताती है। <b>Fe-Fe₃C Diagram</b> स्टील (< 2% C) व कास्ट आयरन (2–6.67% C) के फेज़ दर्शाता है।",
      "points": [
        "<b>Crystal Structures:</b><br/>• <b>BCC (APF = 0.68, CN = 8, Atoms = 2):</b> α-Iron (Ferrite), δ-Iron, Cr, W, Mo (मज़बूत पर कम Ductile)।<br/>• <b>FCC (APF = 0.74, CN = 12, Atoms = 4):</b> γ-Iron (Austenite), Cu, Al, Ni, Au, Ag (सबसे अधिक Ductile!)।<br/>• <b>HCP (APF = 0.74, CN = 12, Atoms = 6):</b> Mg, Zn, Ti, Cd (कम Ductile/Brittle)।",
        "<b>Fe-C Diagram की 3 अभिक्रियाएँ:</b><br/>• <b>Peritectic (1495°C, 0.18% C):</b> Liquid + δ → Austenite<br/>• <b>Eutectic (1147°C, 4.3% C):</b> Liquid → <b>Ledeburite</b> (Austenite + Cementite)<br/>• <b>Eutectoid (727°C, 0.8% C):</b> Austenite → <b>Pearlite</b> (Ferrite + Cementite)",
        "<b>Heat Treatment (Cooling Rate के अनुसार):</b><br/>• <b>Annealing (Furnace Cooling):</b> सबसे नरम, Internal Stress खत्म, Coarse Pearlite।<br/>• <b>Normalizing (Still Air Cooling):</b> Fine Pearlite, बेहतर मज़बूती व Grain Refinement।<br/>• <b>Hardening (Water/Brine Quenching):</b> <b>Martensite</b> (BCT संरचना — सबसे कठोर व भंगुर)।<br/>• <b>Tempering (Reheat < 727°C):</b> भंगुरता घटाकर <b>Toughness बढ़ाना</b>।",
        "<b>Surface/Case Hardening:</b> Carburizing, <b>Nitriding</b> (500°C पर NH₃ गैस — <b>बिना Quenching के सबसे कठोर सतह!</b>), Cyaniding, Induction/Flame Hardening।",
        "<b>प्रमुख मिश्रधातुएँ (Alloys):</b> Brass (Cu+Zn), Bronze (Cu+Sn), Gunmetal (Cu+Sn+Zn), <b>18-4-1 HSS</b> (18% W, 4% Cr, 1% V), <b>18-8 Stainless Steel</b> (18% Cr, 8% Ni), <b>Invar</b> (36% Ni — शून्य प्रसार), <b>Monel</b> (Ni+Cu)।"
      ],
      "examples": [
        "<b>Grey Cast Iron</b> (Flake Graphite) में उच्च <b>Damping Capacity</b> होती है (मशीन बेड), जबकि <b>Spheroidal/Nodular Cast Iron</b> में गोलाकार ग्रेफ़ाइट (Mg मिलाकर) होने से यह Ductile होता है।"
      ],
      "formulas": [
        "Atomic Packing Factor: SC = 0.52 | BCC = 0.68 | FCC = 0.74 | HCP = 0.74",
        "Curie Point of Iron (चुंबकीय → अचुंबकीय): 768°C (A₂ तापमान)",
        "Gibbs Phase Rule (Constant Pressure): P + F = C + 1"
      ],
      "trick": "<b>Brass vs Bronze — 'Bra-Z, Bro-T':</b> Bra<b>ss</b> (Z नहीं) = Cu + <b>Z</b>inc | Bro<b>nze</b> (Z है) = Cu + <b>T</b>in! <br/><b>HSS 18-4-1:</b> 18 <b>W</b> (Tungsten — लाल गरम पर कठोरता) + 4 <b>Cr</b> + 1 <b>V</b>!",
      "examFacts": [
        "<b>TTT Diagram (Time-Temp-Transformation)</b> या S-Curve समतापीय रूपांतरण दर्शाता है; <b>Austempering</b> से <b>Bainite</b> और <b>Martempering</b> से बिना दरार के Martensite बनता है।",
        "<b>Spheroidizing Annealing</b> का उपयोग High Carbon Steel की <b>Machinability</b> बढ़ाने में होता है।",
        "<b>Stainless Steel</b> में जंगरोधी गुण मुख्य रूप से <b>Chromium (> 12%)</b> के कारण होता है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Nitriding</b> में Quenching टिक कर देते हैं — ग़लत! Nitriding में Quenching की कोई ज़रूरत नहीं होती, इसलिए कोई Distortion नहीं होता!",
        "<b>Trap 2:</b> <b>Austenite (γ-Iron)</b> कमरे के तापमान पर <b>अचुंबकीय (Non-magnetic)</b> और FCC होता है, जबकि Ferrite (α-Iron) चुंबकीय और BCC होता है!"
      ],
      "table": {
        "headers": [
          "प्रमुख धातु/मिश्रधातु",
          "संघटन (Composition)",
          "मुख्य उपयोग"
        ],
        "rows": [
          [
            "Brass / Muntz Metal",
            "Cu + Zn (60% Cu, 40% Zn)",
            "वाल्व, रेडिएटर, कारतूस"
          ],
          [
            "Bronze / Gunmetal",
            "Cu + Sn (+ 2% Zn in Gunmetal)",
            "बेयरिंग बुश, बॉयलर फिटिंग्स"
          ],
          [
            "18-4-1 HSS",
            "18% W, 4% Cr, 1% V",
            "हाई स्पीड कटिंग टूल्स"
          ],
          [
            "Invar",
            "64% Fe + 36% Ni",
            "मापन टेप, पेंडुलम (Zero Expansion)"
          ],
          [
            "Babbitt Metal",
            "Tin/Lead + Antimony + Copper",
            "Journal Bearing लाइनिंग"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "Iron-Carbon Diagram में Eutectoid अभिक्रिया (Austenite → Pearlite) किस बिंदु पर होती है?",
          "opts": [
            "4.3% C, 1147°C",
            "0.8% C, 727°C",
            "2.0% C, 910°C",
            "0.18% C, 1495°C"
          ],
          "ans": 1,
          "exp": "0.8% C और 727°C पर Eutectoid अभिक्रिया द्वारा Pearlite बनता है।"
        },
        {
          "q": "बिना Quenching किए स्टील की सतह को सर्वाधिक कठोर बनाने की Case Hardening विधि कौन-सी है?",
          "opts": [
            "Carburizing",
            "Nitriding",
            "Flame Hardening",
            "Normalizing"
          ],
          "ans": 1,
          "exp": "Nitriding (500–550°C पर NH₃ गैस) में Quenching नहीं करनी पड़ती और सबसे कठोर केस मिलता है।"
        },
        {
          "q": "Stainless Steel को जंगरोधी (Corrosion Resistant) बनाने वाला मुख्य तत्व कौन-सा है?",
          "opts": [
            "Nickel",
            "Carbon",
            "Chromium",
            "Tungsten"
          ],
          "ans": 2,
          "exp": "Chromium (> 12%) सतह पर Chromium Oxide की अदृश्य सुरक्षा परत बनाकर जंग रोकता है।"
        }
      ]
    },
    {
      "id": "prod_casting",
      "title": "Metal Casting — Patterns, Moulding Sand, Gating, Special Castings & Defects",
      "subtitle": "Allowances (Shake = −ve) • Chvorinov's Rule • Centrifugal & Investment • Defects",
      "diagram": "welding_casting",
      "darkMeme": "💀 Pattern के सभी Allowances पॉज़िटिव (+) होते हैं सिवाय एक <b>Shake (Rapping) Allowance</b> के जो Negative (−) होता है — बिल्कुल हर ग्रुप के उस एक नेगेटिव दोस्त की तरह जो हर प्लान में पहले 'नहीं हो पाएगा भाई' बोलता है!",
      "reelHook": "🎯 Casting के 4 Fixed MCQs: Negative Allowance = Shake | Core Support = Chaplets | Hollow Pipes बिना Core = True Centrifugal | Turbine Blades = Investment (Lost-Wax) Casting!",
      "def": "<b>Metal Casting</b> में पिघली धातु को साँचे (Mould Cavity) में ढालकर ठोस उत्पाद बनाया जाता है। जटिल आकृतियाँ व बड़े इंजन ब्लॉक बनाने की यह सर्वोत्तम विधि है।",
      "points": [
        "<b>5 Pattern Allowances:</b> 1) <b>Shrinkage</b> (सिकुड़न — Pattern Maker's Shrinkage Rule द्वारा), 2) <b>Draft/Taper</b> (साँचे से आसानी से निकालने हेतु), 3) <b>Machining</b>, 4) <b>Shake / Rapping (एकमात्र Negative Allowance!)</b>, 5) <b>Distortion/Camber</b> (U/V आकार हेतु)।",
        "<b>Moulding Sand गुण:</b> <b>Permeability</b> (गैस बाहर निकलने की क्षमता — कम होने पर Blow Holes), <b>Refractoriness</b> (उच्च ताप सहना), <b>Collapsibility</b> (ठोस होते समय सिकुड़न की जगह देना — कम होने पर Hot Tears), <b>Green Strength</b>।",
        "<b>Gating System:</b> Pouring Basin → <b>Tapered Sprue</b> (Air Aspiration रोकने हेतु) → Sprue Base Well → Runner → Gate → Cavity → <b>Riser</b> (Shrinkage की पूर्ति हेतु)।",
        "<b>Chills & Chaplets:</b> <b>Chills</b> (मोटे हिस्से को जल्दी ठंडा कर Directional Solidification करना); <b>Chaplets</b> (साँचे में Core को सहारा देना)।",
        "<b>Special Castings:</b> <b>True Centrifugal</b> (बिना Core के खोखले पाइप — Cast Iron pipes), <b>Investment / Lost-Wax</b> (गहने, गैस टरबाइन ब्लेड्स — उत्कृष्ट फिनिश), <b>Die Casting</b> (Al, Zn, Mg के तेज़ उत्पादन हेतु; Hot Chamber = कम गलनांक Zn/Pb, Cold Chamber = Al/Brass), <b>Shell Moulding</b> (Thermosetting Phenolic Resin)।"
      ],
      "examples": [
        "<b>Cupola Furnace</b> का उपयोग मुख्यतः <b>Cast Iron</b> पिघलाने के लिए किया जाता है (ईंधन = Coke, Flux = Limestone CaCO₃)।"
      ],
      "formulas": [
        "Chvorinov's Rule (Solidification Time): t_s = k · (V / A)²  [Riser का (V/A) Casting से बड़ा होना चाहिए!]",
        "Optimal Riser Shape: Sphere (आदर्श), व्यावहारिक = Cylinder (Side Riser: H = D, Top Riser: H = D/2)"
      ],
      "trick": "<b>Casting Defects का 3-सेकंड मैच:</b> गैस फँसी ⇒ <b>Blow Holes</b> (कम Permeability) | धातु कम गरम ⇒ <b>Cold Shut / Misrun</b> | सिकुड़न में रुकावट ⇒ <b>Hot Tears</b> | मोल्ड हल्का खिसका ⇒ <b>Shift</b>!",
      "examFacts": [
        "<b>Green Sand</b> का अर्थ हरा रंग नहीं, बल्कि <b>नमी युक्त (4–8% पानी वाली)</b> बालू है।",
        "<b>Pattern</b> के बीच से ऊर्ध्वाधर तल को <b>Parting Line</b>, ऊपरी बॉक्स को <b>Cope</b> और निचले बॉक्स को <b>Drag</b> कहते हैं।",
        "<b>Die Casting</b> का उपयोग Ferrous Metals (स्टील/कास्ट आयरन) के लिए नहीं किया जाता क्योंकि उनका गलनांक बहुत अधिक होता है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Sprue</b> को सीधा बेलनाकार मान लेते हैं — ग़लत! Sprue हमेशा <b>नीचे की ओर पतला (Tapered/Parabolic)</b> बनाया जाता है ताकि हवा अंदर न खिंचे (No Aspiration Effect)!",
        "<b>Trap 2:</b> <b>Hot Chamber Die Casting</b> में Aluminium नहीं ढाला जाता (Al लोहे के प्लंजर से क्रिया करता है) — Aluminium के लिए <b>Cold Chamber Die Casting</b> लगता है!"
      ],
      "table": {
        "headers": [
          "Special Casting",
          "खास पहचान / उपयोग (Exam Keyword)"
        ],
        "rows": [
          [
            "True Centrifugal",
            "बिना Core के सममित खोखले पाइप (CI Pipes)"
          ],
          [
            "Investment (Lost-Wax)",
            "जटिल आकार, गैस टरबाइन ब्लेड्स, सर्जिकल व गहने"
          ],
          [
            "Cold Chamber Die",
            "Aluminium व Brass के बड़े पैमाने के पार्ट्स"
          ],
          [
            "Shell Moulding",
            "Phenolic Resin + बारीक रेत (उच्च सटीकता)"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "Sprue को नीचे की ओर पतला (Tapered) क्यों बनाया जाता है?",
          "opts": [
            "धातु बचाने के लिए",
            "Air Aspiration Effect रोकने के लिए",
            "तापमान घटाने के लिए",
            "Core को सहारा देने के लिए"
          ],
          "ans": 1,
          "exp": "नीचे गिरती धातु का वेग बढ़ता है जिससे क्षेत्रफल घटता है; Tapered Sprue वैक्यूम और हवा के खिंचाव (Aspiration) को रोकता है।"
        },
        {
          "q": "बिना Core का उपयोग किए खोखले पाइप (Hollow Pipes) बनाने के लिए कौन-सी कास्टिंग उपयोग होती है?",
          "opts": [
            "Die Casting",
            "Investment Casting",
            "True Centrifugal Casting",
            "Slush Casting"
          ],
          "ans": 2,
          "exp": "True Centrifugal Casting में घूमते साँचे के अपकेंद्रीय बल से धातु दीवारों पर चिपकती है और बीच में अपने आप खोखला छेद बनता है।"
        },
        {
          "q": "Cupola Furnace में मुख्य रूप से किस धातु को पिघलाया जाता है?",
          "opts": [
            "Aluminium",
            "Cast Iron",
            "Copper",
            "Stainless Steel"
          ],
          "ans": 1,
          "exp": "Cupola Furnace सबसे किफ़ायती भट्ठी है जिसका उपयोग मुख्यतः Cast Iron पिघलाने में होता है।"
        }
      ]
    },
    {
      "id": "prod_welding_forming",
      "title": "Welding Processes, Gas Flames & Metal Forming (वेल्डिंग व फ़ॉर्मिंग)",
      "subtitle": "3 Flames • DCEN/DCEP • TIG/MIG/SAW/Thermit • Soldering/Brazing • Forging/Rolling/Extrusion",
      "diagram": "welding_casting",
      "darkMeme": "💀 Brazing और Soldering में Base Metal कभी नहीं पिघलता, सिर्फ़ बीच का Filler Metal पिघलकर दोनों को जोड़ देता है — बिल्कुल उस एक समझदार दोस्त की तरह जो खुद पिघलकर (मेहनत करके) दो झगड़ते हुए कपल का पैचअप कराता है!",
      "reelHook": "🔥 Sheet Metal का सबसे बड़ा ट्रैप: Blanking में Clearance हमेशा PUNCH पर दिया जाता है (Die = Blank Size), जबकि Punching/Piercing में Clearance हमेशा DIE पर दिया जाता है (Punch = Hole Size)!",
      "def": "<b>Welding</b> दो धातुओं को स्थायी रूप से जोड़ने की, और <b>Metal Forming</b> (Forging, Rolling, Extrusion, Drawing) बिना चिप काटे प्लास्टिक विरूपण द्वारा धातु को आकार देने की प्रक्रियाएँ हैं।",
      "points": [
        "<b>Oxy-Acetylene Flames (3 प्रकार):</b><br/>• <b>Neutral (O₂:C₂H₂ = 1:1, 3200°C):</b> Mild Steel, Cast Iron, Al, Cu।<br/>• <b>Carburizing / Reducing (अधिक C₂H₂, 3 Zones):</b> High Carbon Steel, Monel, Stellite।<br/>• <b>Oxidizing (अधिक O₂, सबसे गरम 3300°C):</b> केवल <b>Brass व Bronze</b>।",
        "<b>DC Arc Polarity:</b> <b>DCEN (Straight):</b> Electrode (−), Work (+) ⇒ 2/3 ऊष्मा Workpiece पर (मोटी प्लेट, गहरी Penetration)। <b>DCEP (Reverse):</b> Electrode (+) ⇒ पतली शीट व Al/Mg (ऑक्साइड परत तोड़ने हेतु)।",
        "<b>प्रमुख वेल्डिंग:</b> <b>TIG</b> (Non-consumable Tungsten, पतली Al/SS शीट), <b>MIG</b> (Consumable Wire, तेज़), <b>SAW</b> (दानेदार फ्लक्स के नीचे ढका आर्क — मोटी प्लेटें), <b>Thermit</b> (Al + Fe₂O₃ — रेल पटरी), <b>Spot/Seam Resistance</b> (H = I²Rt — कार शीट बॉडी), <b>Friction / Ultrasonic</b> (Solid-State — बिना पिघलाए)।",
        "<b>Soldering (< 450°C, Pb-Sn) vs Brazing (> 450°C, Cu-Zn Spelter):</b> दोनों में Base Metal नहीं पिघलता और धातु <b>Capillary Action</b> से जोड़ में भरती है।",
        "<b>Hot Working vs Cold Working:</b> Recrystallization Temp से ऊपर = <b>Hot Working</b> (कोई Strain Hardening नहीं, बड़ा विरूपण, खराब फिनिश); नीचे = <b>Cold Working</b> (Strain Hardening ↑, मज़बूती ↑, Ductility ↓, बेहतरीन फिनिश)।",
        "<b>Forming प्रक्रियाएँ:</b> <b>Extrusion</b> (टूथपेस्ट की तरह डाई से दबाना — केवल Compressive Stress, जटिल Cross-section), <b>Wire Drawing</b> (Tensile Stress से तार पतला करना), <b>Deep Drawing</b> (कप/बर्तन बनाना), <b>Coining & Embossing</b>।"
      ],
      "examples": [
        "रेल की पटरी = <b>Thermit Welding</b> | साइकिल का रिम = <b>Seam Welding</b> | LPG सिलेंडर की शीट = <b>Deep Drawing + SAW</b>।"
      ],
      "formulas": [
        "Resistance Welding Heat: H = I² · R · t (Joules)",
        "Arc Welding Power Source: <b>Drooping Characteristics (Constant Current)</b>",
        "Rolling Max Draft (बिना फिसले): Δh_max = μ² · R  (जहाँ R = Roll Radius)",
        "Punching / Blanking Shear Force: F = π · d · t · τ_u  (Perimeter × Thickness × Shear Strength)"
      ],
      "trick": "<b>Blanking बनाम Punching Clearance की 1-सेकंड ट्रिक:</b> जो टुकड़ा तुम्हारे <b>काम का (Useful)</b> है, उसका आकार Exact रखो और <b>Clearance दूसरे पर</b> दो!<br/>• <b>Blanking</b> (कटा टुकड़ा काम का = Die Exact) ⇒ <b>Clearance on Punch</b>!<br/>• <b>Punching</b> (छेद काम का = Punch Exact) ⇒ <b>Clearance on Die</b>!",
      "examFacts": [
        "<b>Gas Welding</b> में ऑक्सीजन सिलेंडर का रंग <b>काला (Black)</b> और एसिटिलीन सिलेंडर का रंग <b>मैरून (Maroon)</b> होता है (Acetylene पर Left-hand Thread होती है ताकि गलती से मिक्स न हो!)।",
        "<b>Fullering</b> (क्रॉस-सेक्शन घटाकर लंबाई बढ़ाना) और <b>Upsetting</b> (लंबाई घटाकर व्यास बढ़ाना — जैसे बोल्ट का सिर) Forging के मुख्य ऑपरेशंस हैं।",
        "<b>Springback</b> (मोड़ने के बाद शीट का थोड़ा वापस खुलना) Cold Bending का दोष है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Acetylene Cylinder</b> में भी Right-Hand Thread मान लेते हैं — ग़लत! सुरक्षा के लिए एसिटिलीन पर <b>Left-Hand Thread</b> होती है!",
        "<b>Trap 2:</b> <b>Extrusion</b> में धातु पर केवल <b>Triaxial Compressive Stress</b> लगता है (इसलिए Brittle धातु भी Extrude हो सकती है), जबकि Wire Drawing में Tensile + Compressive लगता है!"
      ],
      "mcqs": [
        {
          "q": "Blanking ऑपरेशन में Clearance किस पर प्रदान किया जाता है?",
          "opts": [
            "Die पर",
            "Punch पर",
            "दोनों पर आधा-आधा",
            "कोई Clearance नहीं"
          ],
          "ans": 1,
          "exp": "Blanking में Die का आकार सटीक (Blank के बराबर) रखा जाता है और Clearance Punch पर दिया जाता है।"
        },
        {
          "q": "TIG (GTAW) वेल्डिंग में किस प्रकार के इलेक्ट्रोड का उपयोग होता है?",
          "opts": [
            "Consumable Mild Steel",
            "Non-Consumable Tungsten",
            "Consumable Copper",
            "Carbon Rod"
          ],
          "ans": 1,
          "exp": "TIG (Tungsten Inert Gas) में Non-Consumable Tungsten इलेक्ट्रोड और Argon/Helium गैस लगती है।"
        },
        {
          "q": "Brazing और Soldering को अलग करने वाली तापमान सीमा (Temperature Limit) कितनी है?",
          "opts": [
            "250°C",
            "450°C",
            "727°C",
            "1000°C"
          ],
          "ans": 1,
          "exp": "Filler Metal का गलनांक 450°C से नीचे हो तो Soldering, और 450°C से ऊपर (लेकिन Base Metal के गलनांक से नीचे) हो तो Brazing।"
        }
      ]
    },
    {
      "id": "prod_machining",
      "title": "Metal Cutting, Machine Tools & Non-Traditional Machining (मशीनिंग)",
      "subtitle": "Rake Angle • Taylor's Tool Life • Lathe, Shaper, Milling, Grinding • EDM/ECM/USM",
      "diagram": "gears",
      "darkMeme": "💀 Tool Life पर सबसे ज़्यादा असर Cutting Speed (V) का पड़ता है — स्पीड थोड़ी बढ़ाई नहीं कि टूल जलकर राख! बिल्कुल रफ़्तार से सिलेबस भगाने जैसा: बिना समझे तेज़ भागे तो एग्ज़ाम हॉल में दिमाग की Tool Life ख़त्म!",
      "reelHook": "🎯 Non-Traditional Machining के 4 Fixed Questions: EDM = Spark Erosion (Conductive) | ECM = Electrolysis (Zero Tool Wear!) | USM = Brittle/Glass (Abrasive Slurry) | LBM = Micro Holes!",
      "def": "<b>Machining</b> में कटिंग टूल द्वारा अतिरिक्त धातु को चिप्स के रूप में हटाकर सटीक आकार दिया जाता है। कठोर या जटिल धातुओं के लिए <b>Non-Traditional Machining (NTM)</b> उपयोग होती है।",
      "points": [
        "<b>Single Point Tool & Rake Angle:</b> <b>Positive Rake</b> (नरम/Ductile धातु — कम बल), <b>Negative Rake</b> (अत्यंत कठोर/Brittle धातु व Carbide Tools — टूल टिप मज़बूत!), <b>Nose Radius</b> बढ़ाने से Surface Finish सुधरती है।",
        "<b>3 Chips:</b> Continuous (Ductile, High V, High Rake), Discontinuous (Brittle/Cast Iron, Low V), Continuous with BUE (Medium V, High Friction)।",
        "<b>Lathe Machine:</b> <b>3-Jaw Chuck</b> (Self-centering — गोल जॉब), <b>4-Jaw Chuck</b> (Independent — अनियमित जॉब), <b>Lead Screw</b> में <b>Acme Thread (29°)</b>, <b>Half-Nut</b> केवल Threading में लगता है।",
        "<b>Shaper vs Planer:</b> Shaper में <b>Tool</b> चलता है (छोटा जॉब, Quick Return); Planer में <b>Workpiece/Table</b> चलता है (बड़ा जॉब)।",
        "<b>Milling:</b> <b>Up Milling</b> (विपरीत दिशा, चिप 0 → Max, जॉब को ऊपर खींचती है), <b>Down/Climb Milling</b> (समान दिशा, Max → 0, बेहतर फिनिश, Backlash Eliminator चाहिए)। <b>Straddle Milling</b> = 2 साइड कटर से समानांतर सतहें।",
        "<b>Grinding & Superfinishing:</b> <b>Loading</b> (नरम धातु छिद्रों में फँसना), <b>Glazing</b> (दाने चिकने होकर चमकना), <b>Dressing</b> (पुनः तेज़ करना), <b>Truing</b> (सही गोल आकार देना)। <b>Honing</b> (अंदरूनी सिलेंडर बोर की क्रॉस-हैच फिनिश), <b>Lapping</b> (सर्वोच्च सपाट फिनिश)।",
        "<b>Non-Traditional Machining:</b> <b>EDM</b> (Spark Erosion + Dielectric Kerosene — केवल Conductive धातु), <b>ECM</b> (Faraday's Law — <b>Zero Tool Wear</b>, High MRR, Conductive), <b>USM</b> (Ultrasonic + Abrasive — केवल <b>Brittle / Glass / Ceramic</b> के लिए सर्वश्रेष्ठ!)।"
      ],
      "examples": [
        "इंजन सिलेंडर के अंदरूनी बोर को चिकना करने (और तेल रुकने लायक क्रॉस-हैच बनाने) के लिए <b>Honing</b> की जाती है।"
      ],
      "formulas": [
        "Cutting Speed: V = (π · D · N) / 1000  (m/min, जब D mm में हो)",
        "Taylor's Tool Life Equation: V · T^n = C  (HSS: n=0.1–0.15 | Carbide: n=0.25–0.4 | Ceramic: n=0.5–0.7)",
        "Merchant's Circle Relation: 2φ + β − α = 90°  |  Chip Ratio r = t / t_c (< 1)",
        "Tool Life Sensitivity Order: Cutting Velocity (V) > Feed (f) > Depth of Cut (d)"
      ],
      "trick": "<b>NTM (Modern Machining) का 1-लाइन कोड:</b> <b>ECM = Zero Tool Wear</b> (Electrolysis) | <b>EDM = Spark</b> (Dielectric) | <b>USM = Glass/Brittle</b> (Non-conductive भी काटता है!)!",
      "examFacts": [
        "<b>Crater Wear</b> टूल के <b>Rake Face</b> पर (उच्च तापमान/Diffusion से) और <b>Flank Wear</b> टूल के <b>Flank Face</b> पर (घर्षण/Abrasion से) होता है।",
        "<b>Cutting Fluids</b> का कार्य ठंडा करना और लुब्रिकेशन है; Cast Iron की मशीनिंग <b>सूखी (Dry)</b> की जाती है (या कंप्रेस्ड एयर से) क्योंकि ग्रेफ़ाइट खुद लुब्रिकेंट है।",
        "<b>Broaching</b> में एक ही पास (Single Pass) में Roughing व Finishing दोनों एक साथ हो जाती हैं (Keyway काटने हेतु)।"
      ],
      "numericals": [
        {
          "q": "Taylor's Equation V·T^0.5 = C के अनुसार यदि Cutting Speed को आधा (Half) कर दिया जाए, तो Tool Life कितनी गुनी हो जाएगी?",
          "given": "n = 0.5, V₂ = V₁ / 2",
          "formula": "V₁ · T₁^n = V₂ · T₂^n  ⇒  (T₂ / T₁)^0.5 = V₁ / V₂ = 2",
          "sol": "दोनों पक्षों का वर्ग करने पर: T₂ / T₁ = 2² = 4 (Tool Life 4 गुनी हो जाएगी!)",
          "ans": "4 गुनी (4 times)"
        },
        {
          "q": "50 mm व्यास के जॉब को लेथ पर 600 RPM पर टर्न किया जा रहा है। Cutting Speed (m/min में) ज्ञात करें (π = 3.14)।",
          "given": "D = 50 mm, N = 600 RPM",
          "formula": "V = (π · D · N) / 1000",
          "sol": "V = (3.14 × 50 × 600) / 1000 = 3.14 × 30 = 94.2 m/min",
          "ans": "94.2 m/min"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>USM (Ultrasonic Machining)</b> को Ductile धातुओं के लिए बेस्ट समझ लेते हैं — ग़लत! USM केवल <b>Hard & Brittle (Glass, Quartz, Ceramic)</b> के लिए बेस्ट है (Ductile धातु में यह काम नहीं करता)!",
        "<b>Trap 2:</b> लेथ के <b>Lead Screw</b> में Square नहीं, बल्कि <b>Acme Thread (29°)</b> होती है ताकि Half-Nut आसानी से जुड़-अलग हो सके!"
      ],
      "mcqs": [
        {
          "q": "किस Non-Traditional Machining प्रक्रिया में Tool Wear लगभग शून्य (Zero Tool Wear) होता है?",
          "opts": [
            "EDM",
            "ECM (Electrochemical Machining)",
            "USM",
            "AJM"
          ],
          "ans": 1,
          "exp": "ECM में टूल और जॉब के बीच कोई भौतिक संपर्क या स्पार्क नहीं होता (केवल Faraday Electrolysis), इसलिए Tool Wear लगभग शून्य होता है।"
        },
        {
          "q": "लेथ मशीन के Lead Screw पर किस प्रकार की चूड़ी (Thread) कटी होती है?",
          "opts": [
            "V-Thread (60°)",
            "Acme Thread (29°)",
            "Buttress Thread",
            "Knuckle Thread"
          ],
          "ans": 1,
          "exp": "Acme Thread (29° कोण) की मदद से Half-Nut को बिना अटके आसानी से Engage/Disengage किया जा सकता है।"
        },
        {
          "q": "काँच (Glass) और सिरेमिक जैसे कठोर व भंगुर (Brittle) अचालक पदार्थों में छेद करने की सर्वोत्तम विधि कौन-सी है?",
          "opts": [
            "EDM",
            "ECM",
            "USM (Ultrasonic Machining)",
            "Plasma Arc"
          ],
          "ans": 2,
          "exp": "EDM और ECM के लिए धातु का सुचालक (Conductive) होना ज़रूरी है; काँच जैसे Brittle अचालक के लिए USM सर्वोत्तम है।"
        }
      ]
    },
    {
      "id": "prod_metrology",
      "title": "Limits, Fits, Tolerances & Metrology (सहिष्णुता एवं मापन यंत्र)",
      "subtitle": "Clearance/Transition/Interference • Taylor's Gauge • Vernier/Micrometer • Sine Bar",
      "diagram": "limits_fits",
      "darkMeme": "💀 Interference Fit में Shaft हमेशा Hole से बड़ा होता है, यानी ज़बरदस्ती Press करके फिट करना पड़ता है — ठीक वैसे ही जैसे कुछ लोगों को अपनी लाइफ़ में ज़बरदस्ती फिट करने की कोशिश में दोनों तरफ़ Stress बढ़ जाता है! इसलिए Clearance Fit रखो, सुकून मिलेगा!",
      "reelHook": "🔥 Hole Basis (H) के साथ Shaft अक्षर रट लो: a–h = Clearance Fit | j, k, m, n = Transition Fit | p–z = Interference Fit! और GO Gauge = Maximum Metal Limit!",
      "def": "<b>Metrology</b> सटीक मापन का विज्ञान है। <b>Limits, Fits & Tolerances</b> बड़े पैमाने पर बने पुर्जों की <b>Interchangeability (परस्पर विनिमेयता)</b> सुनिश्चित करते हैं।",
      "points": [
        "<b>Tolerance:</b> Upper Limit − Lower Limit। <b>Allowance:</b> दो जुड़ने वाले पुर्जों के बीच जानबूझकर रखा गया अंतर (<b>Min Hole − Max Shaft</b>; +ve = Clearance, −ve = Interference)।",
        "<b>3 Fits (Hole Basis System — H का Lower Deviation = 0):</b><br/>• <b>Clearance Fit (Shaft a–h):</b> Hole हमेशा Shaft से बड़ा (आसान घुमाव)।<br/>• <b>Transition Fit (Shaft j, k, m, n):</b> कभी Clearance, कभी Interference (Push Fit)।<br/>• <b>Interference Fit (Shaft p–z):</b> Shaft हमेशा Hole से बड़ा (Shrink / Press Fit)।",
        "<b>Taylor's Principle of Gauge Design:</b> <b>GO Gauge</b> को <b>Maximum Metal Limit (MML)</b> पर (Hole का छोटा साइज, Shaft का बड़ा साइज) और <b>NO-GO Gauge</b> को <b>Minimum Metal Limit</b> पर बनाया जाता है।",
        "<b>प्रमुख मापन यंत्र:</b> <b>Vernier Caliper</b> (LC = 0.02 mm), <b>Micrometer</b> (LC = 0.01 mm, Ratchet Stop एकसमान दबाव हेतु), <b>Vernier Bevel Protractor</b> (LC = 5 minutes), <b>Sine Bar</b> (कोण मापन, max 45° तक), <b>Slip Gauges</b> (Wringing द्वारा जुड़ते हैं), <b>Optical Flat</b> (Light Interference द्वारा Flatness), <b>Talysurf / Profilometer</b> (Surface Roughness Ra)।"
      ],
      "examples": [
        "<b>Plug Gauge</b> से अंदरूनी छेद (Hole) और <b>Ring / Snap Gauge</b> से बाहरी शाफ़्ट (Shaft) की तेज़ गो/नो-गो जाँच होती है।"
      ],
      "formulas": [
        "Tolerance = Upper Limit − Lower Limit  |  Allowance = Min Hole − Max Shaft",
        "Vernier LC = 1 MSD − 1 VSD (0.02 mm)  |  Micrometer LC = Pitch / Divs = 0.5/50 = 0.01 mm",
        "Sine Bar: sin θ = (h₂ − h₁) / L  (L = दोनों रोलर्स के केंद्रों की दूरी; θ ≤ 45°)",
        "Standard Tolerance Unit: i = 0.45 ∛D + 0.001 D  (microns में, IT01 से IT16 तक कुल 18 ग्रेड!)"
      ],
      "trick": "<b>GO Gauge याद रखने का फ़ंडा:</b> <b>GO = MML (Maximum Metal)</b>! सोचो — Hole में ज़्यादा लोहा कब होगा जब छेद <b>छोटा</b> हो (Min Hole)! Shaft में ज़्यादा लोहा कब होगा जब शाफ़्ट <b>मोटा</b> हो (Max Shaft)!",
      "examFacts": [
        "<b>Hole Basis System</b> को Shaft Basis से ज़्यादा पसंद किया जाता है क्योंकि अलग-अलग साइज़ के Drill/Reamer खरीदना महँगा पड़ता है, जबकि Shaft को लेथ पर किसी भी साइज़ में टर्न किया जा सकता है।",
        "<b>Three-Wire Method</b> का उपयोग Screw Thread का <b>Effective (Pitch) Diameter</b> सटीक मापने में होता है।",
        "<b>Autocollimator</b> अत्यंत छोटे कोणीय विक्षेपण (Straightness/Flatness) मापने का प्रकाशीय यंत्र है।"
      ],
      "numericals": [
        {
          "q": "एक Hole का साइज 40 (+0.04 / 0.00) mm और Shaft का साइज 40 (−0.02 / −0.05) mm है। Maximum व Minimum Clearance तथा Allowance निकालें।",
          "given": "Hole: Max = 40.04, Min = 40.00 mm.  Shaft: Max = 39.98, Min = 39.95 mm",
          "formula": "Max Cl = Max Hole − Min Shaft ;  Min Cl (Allowance) = Min Hole − Max Shaft",
          "sol": "Max Cl = 40.04 − 39.95 = 0.09 mm.   Min Cl (Allowance) = 40.00 − 39.98 = +0.02 mm (Clearance Fit)",
          "ans": "Max Cl = 0.09 mm, Allowance = +0.02 mm"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Sine Bar</b> की अधिकतम सीमा 60° या 90° मान लेते हैं — ग़लत! सटीक मापन के लिए अधिकतम कोण <b>45°</b> है!",
        "<b>Trap 2:</b> <b>Tolerance</b> और <b>Allowance</b> अलग हैं: Tolerance एक ही पुर्जे की सीमा है, जबकि Allowance दो जुड़ने वाले पुर्जों (Hole & Shaft) का अंतर है!"
      ],
      "mcqs": [
        {
          "q": "Sine Bar का उपयोग अधिकतम कितने डिग्री तक के कोणों को सटीकता से मापने में किया जाता है?",
          "opts": [
            "30°",
            "45°",
            "60°",
            "90°"
          ],
          "ans": 1,
          "exp": "45° के बाद sin θ के मान में बदलाव बहुत कम होने से कोणीय त्रुटि बढ़ जाती है, इसलिए Sine Bar केवल 45° तक ही उपयोग होता है।"
        },
        {
          "q": "Screw Thread का Effective Diameter (Pitch Diameter) मापने की सबसे सटीक विधि कौन-सी है?",
          "opts": [
            "Vernier Caliper",
            "Three-Wire Method",
            "Sine Bar",
            "Feeler Gauge"
          ],
          "ans": 1,
          "exp": "Three-Wire Method (+ Micrometer) द्वारा स्क्रू थ्रेड का Effective/Pitch Diameter अत्यंत सटीकता से मापा जाता है।"
        },
        {
          "q": "H7–p6 किस प्रकार के Fit का उदाहरण है?",
          "opts": [
            "Clearance Fit",
            "Transition Fit",
            "Interference Fit",
            "Loose Running Fit"
          ],
          "ans": 2,
          "exp": "Hole H के साथ Shaft अक्षर p से z तक Interference Fit होते हैं।"
        }
      ]
    },
    {
      "id": "prod_industrial",
      "title": "Industrial Engineering — Break-Even, EOQ, ABC & PERT/CPM",
      "subtitle": "No Profit-No Loss • Wilson EOQ • Critical Path • Plant Maintenance",
      "diagram": "thermal_plant",
      "darkMeme": "💀 Break-Even Point (BEP) वह बिंदु है जहाँ न लाभ है न हानि (No Profit, No Loss) — बिल्कुल सरकारी नौकरी की तैयारी के बीच के 2 साल, जहाँ घर से पैसा आता नहीं पर उम्मीद ज़िंदा है! बस BEP पार करते ही सीधा Profit (JE Salary)!",
      "reelHook": "🔥 PERT बनाम CPM का 1-लाइन अंतर: PERT = Probabilistic (3 Time Estimates: t_o, t_m, t_p — नए R&D प्रोजेक्ट) | CPM = Deterministic (1 Time — निर्माण/प्लांट मेंटेनेंस)!",
      "def": "<b>Industrial Engineering</b> संयंत्र के संसाधनों (Man, Machine, Material, Money) के सर्वोत्तम उपयोग, उत्पादन नियंत्रण और रखरखाव (Maintenance) का विज्ञान है।",
      "points": [
        "<b>Break-Even Analysis:</b> <b>Break-Even Point (BEP)</b> वह उत्पादन मात्रा है जहाँ कुल आय = कुल लागत (Fixed Cost + Variable Cost) ⇒ Profit = 0।",
        "<b>EOQ (Economic Order Quantity — Wilson's Formula):</b> वह आदर्श ऑर्डर मात्रा जहाँ <b>Ordering Cost = Inventory Carrying (Holding) Cost</b> होती है (कुल लागत न्यूनतम)।",
        "<b>ABC Inventory Control (Pareto 80-20 Rule):</b> <b>A-Items</b> (~10% संख्या, ~70% मूल्य — सबसे कड़ा कंट्रोल), <b>B-Items</b> (~20% संख्या, ~20% मूल्य), <b>C-Items</b> (~70% संख्या, ~10% मूल्य — ढीला कंट्रोल)।",
        "<b>PERT vs CPM:</b><br/>• <b>PERT:</b> Event-oriented, Probabilistic (3 समय: Optimistic t_o, Most Likely t_m, Pessimistic t_p — <b>Beta Distribution</b>)।<br/>• <b>CPM:</b> Activity-oriented, Deterministic (1 समय, Time-Cost Trade-off / Crashing)।<br/>• <b>Critical Path:</b> नेटवर्क का <b>सबसे लंबा पथ (Longest Path)</b> जिस पर <b>Slack / Float = ZERO</b> होता है!",
        "<b>Plant Maintenance (MPPGCL के लिए ज़रूरी!):</b> 1) <b>Breakdown</b> (खराब होने के बाद मरम्मत), 2) <b>Preventive</b> (समय-समय पर पहले से जांच/ऑयलिंग), 3) <b>Predictive / Condition-Based</b> (Vibration/Temp सेंसर से खराबी का पहले अनुमान — पावर प्लांट टरबाइन हेतु सर्वश्रेष्ठ!)।"
      ],
      "examples": [
        "MPPGCL थर्मल पावर प्लांट में वार्षिक ओवरहॉलिंग <b>CPM (Critical Path Method)</b> से प्लान की जाती है ताकि शटडाउन कम से कम दिनों का हो।"
      ],
      "formulas": [
        "Break-Even Quantity: Q_BEP = Fixed Cost (F) / (Selling Price s − Variable Cost v)",
        "EOQ (Wilson): Q* = √[ (2 · D · C_o) / C_h ]  [जहाँ D = Annual Demand, C_o = Ordering Cost, C_h = Holding Cost]",
        "PERT Expected Time: t_e = (t_o + 4 t_m + t_p) / 6  |  Standard Deviation σ = (t_p − t_o) / 6",
        "Margin of Safety = Actual Sales − Break-Even Sales"
      ],
      "trick": "<b>Critical Path का उल्टा नाम याद रखो:</b> नाम सुनने में 'छोटा' लगता है, लेकिन Critical Path हमेशा नेटवर्क का <b>सबसे लंबा समय लेने वाला पथ (Longest Path, Zero Float)</b> होता है!",
      "examFacts": [
        "<b>Work Study = Method Study + Work Measurement (Time Study)</b>। (F.W. Taylor = Scientific Management के जनक, Frank Gilbreth = Motion Study / Therbligs)।",
        "<b>Gantt Chart</b> का उपयोग उत्पादन शेड्यूलिंग (Production Scheduling) के लिए किया जाता है।",
        "<b>Dummy Activity</b> (डॉटेड तीर) PERT/CPM में केवल तार्किक संबंध दिखाती है — यह <b>कोई समय या संसाधन नहीं लेती</b>!"
      ],
      "numericals": [
        {
          "q": "एक कारखाने की Fixed Cost = ₹40,000, प्रति यूनिट Variable Cost = ₹60 और Selling Price = ₹100 है। Break-Even Quantity (BEP) निकालें।",
          "given": "F = ₹40,000, v = ₹60, s = ₹100",
          "formula": "Q_BEP = F / (s − v)",
          "sol": "Q_BEP = 40000 / (100 − 60) = 40000 / 40 = 1000 Units",
          "ans": "1000 Units"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र PERT में <b>t_e = (t_o + t_m + t_p)/3</b> कर देते हैं — ग़लत! बीच वाले Most Likely (t_m) को <b>4 से गुणा</b> करके 6 से भाग देना है: <b>(t_o + 4t_m + t_p)/6</b>!",
        "<b>Trap 2:</b> <b>ABC Analysis</b> वस्तु की संख्या या वज़न पर नहीं, बल्कि उसके <b>वार्षिक उपभोग मूल्य (Annual Usage Value = Demand × Unit Cost)</b> पर आधारित है!"
      ],
      "mcqs": [
        {
          "q": "PERT नेटवर्क में Expected Time (t_e) का सही सूत्र क्या है?",
          "opts": [
            "(t_o + t_m + t_p) / 3",
            "(t_o + 4t_m + t_p) / 6",
            "(t_o + 2t_m + t_p) / 4",
            "(t_p − t_o) / 6"
          ],
          "ans": 1,
          "exp": "Beta Distribution के अनुसार t_e = (t_o + 4t_m + t_p) / 6 और मानक विचलन σ = (t_p − t_o) / 6 होता है।"
        },
        {
          "q": "EOQ (Economic Order Quantity) बिंदु पर कौन-सी दो लागतें आपस में बराबर होती हैं?",
          "opts": [
            "Fixed और Variable Cost",
            "Ordering Cost और Inventory Carrying (Holding) Cost",
            "Selling और Purchase Cost",
            "Labour और Material Cost"
          ],
          "ans": 1,
          "exp": "EOQ वह मात्रा है जहाँ वार्षिक Ordering Cost और Holding Cost बराबर होकर कुल इन्वेंट्री लागत न्यूनतम होती है।"
        },
        {
          "q": "Critical Path पर स्थित गतिविधियों का Slack (Float) कितना होता है?",
          "opts": [
            "अधिकतम",
            "धनात्मक",
            "शून्य (Zero)",
            "ऋणात्मक"
          ],
          "ans": 2,
          "exp": "Critical Path सबसे लंबा पथ है और इस पर कोई अतिरिक्त समय (Float/Slack = 0) नहीं होता।"
        }
      ]
    }
  ]
},
{
  "id": "mp_gk_power",
  "name": "MP GK, MPPGCL Plants & Power Science (MP विशेष व विज्ञान)",
  "icon": "⚡",
  "category": "nontech",
  "weight": "High Non-Tech (10–12 Marks)",
  "topics": [
    {
      "id": "gk_mppgcl_plants",
      "title": "MPPGCL Profile, Thermal, Hydro & Solar Power Plants of MP",
      "subtitle": "HQ Jabalpur • Singaji, Satpura, Sanjay Gandhi, Amarkantak • Rewa Solar",
      "diagram": "mp_power_map",
      "darkMeme": "💀 MPPGCL का पेपर देने जा रहे हो और तुम्हें यही नहीं पता कि 'श्री सिंगाजी प्लांट खंडवा में है और हेडक्वार्टर शक्ति भवन जबलपुर में है', तो समझो तुम बिना टिकट ट्रेन में बैठकर TT को आँख दिखा रहे हो!",
      "reelHook": "🎯 MP की 4 थर्मल ट्रिक — 'सिं-खं, स-बै, सं-उ, अ-अ': सिंगाजी=खंडवा | सतपुड़ा=सारनी (बैतूल) | संजय गांधी=बिरसिंहपुर (उमरिया) | अमरकंटक=चचाई (अनूपपुर)!",
      "def": "<b>MPPGCL (Madhya Pradesh Power Generating Company Limited)</b> मध्य प्रदेश शासन की प्रमुख विद्युत उत्पादन कंपनी है (MPSEB के पुनर्गठन से निर्मित)। इसका मुख्यालय <b>शक्ति भवन, रामपुर, जबलपुर</b> में स्थित है।",
      "points": [
        "<b>1. श्री सिंगाजी ताप विद्युत परियोजना (SSTPP):</b> स्थान — <b>दोंगलिया (मूँदी), जिला खंडवा</b> (इंदिरा सागर जलाशय, नर्मदा नदी)। यह MPPGCL का सबसे बड़ा व आधुनिक <b>Supercritical (2×660 MW + 2×600 MW = 2520 MW)</b> प्लांट है।",
        "<b>2. सतपुड़ा ताप विद्युत गृह (STPS):</b> स्थान — <b>सारनी, जिला बैतूल</b> (स्थापना 1967, USA सहयोग, तवा/सतपुड़ा डैम, पाथाखेड़ा कोयला क्षेत्र)।",
        "<b>3. संजय गांधी ताप विद्युत गृह (SGTPS):</b> स्थान — <b>बिरसिंहपुर, जिला उमरिया</b> (जोहिला नदी, क्षमता 1340 MW)।",
        "<b>4. अमरकंटक ताप विद्युत गृह (ATPS):</b> स्थान — <b>चचाई, जिला अनूपपुर</b> (स्थापना 1965, सोन नदी, सोहागपुर कोयला क्षेत्र)।",
        "<b>MP के प्रमुख जल विद्युत (Hydro) संयंत्र:</b> <b>गांधी सागर</b> (मंदसौर, चंबल नदी — 1960, MP का पहला जल विद्युत केंद्र), <b>बाणसागर टोंस</b> (रीवा/सिरमौर, सोन नदी), <b>इंदिरा सागर</b> (1000 MW, खंडवा, नर्मदा), <b>ओंकारेश्वर</b> (520 MW, खंडवा, नर्मदा), <b>पेंच</b> (छिंदवाड़ा/सिवनी), <b>बरगी / रानी अवंतीबाई</b> (जबलपुर, नर्मदा), <b>राजघाट</b> (बेतवा)।",
        "<b>सौर व अन्य मेगा प्लांट्स:</b> <b>रीवा अल्ट्रा मेगा सोलर (गुढ़, रीवा — 750 MW)</b> (दिल्ली मेट्रो को बिजली), <b>ओंकारेश्वर फ्लोटिंग सोलर</b> (खंडवा — विश्व के बड़े तैरते सोलर प्लांट्स में), <b>विंध्याचल सुपर थर्मल (सिंगरौली — 4760 MW, NTPC — भारत का सबसे बड़ा!)</b>।"
      ],
      "examples": [
        "MP की 3 बिजली वितरण कंपनियाँ (DISCOMs): <b>पूर्व क्षेत्र (जबलपुर)</b>, <b>मध्य क्षेत्र (भोपाल)</b>, <b>पश्चिम क्षेत्र (इंदौर)</b>। ट्रांसमिशन कंपनी = <b>MPPTCL (जबलपुर)</b>।"
      ],
      "formulas": [
        "MPPGCL मुख्यालय: शक्ति भवन, जबलपुर | MP की ऊर्जा राजधानी: सिंगरौली (बैढ़न)",
        "MP का पहला ताप विद्युत गृह: चाँदनी ताप विद्युत गृह (नेपानगर, बुरहानपुर — 1953)",
        "MP का पहला जल विद्युत गृह: गांधी सागर (मंदसौर, चंबल नदी — 1960)"
      ],
      "trick": "<b>MPPGCL बनाम NTPC का सबसे बड़ा ट्रैप:</b> <b>विंध्याचल (सिंगरौली)</b> और <b>गाडरवारा / खरगोन</b> थर्मल प्लांट <b>NTPC</b> के हैं, MPPGCL के नहीं! MPPGCL के 4 मुख्य थर्मल = <b>सिंगाजी, सतपुड़ा, संजय गांधी, अमरकंटक</b>!",
      "examFacts": [
        "<b>चुटका परमाणु विद्युत परियोजना (Chutka Nuclear Power Plant)</b> मध्य प्रदेश के <b>मंडला जिले</b> में प्रस्तावित/निर्माणाधीन है।",
        "MP में सर्वाधिक पवन ऊर्जा (Wind Energy) संयंत्र <b>देवास (जामगोदरानी)</b> और मालवा क्षेत्र में हैं।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 'MPPGCL का मुख्यालय' में <b>भोपाल</b> टिक कर देते हैं — ग़लत! बिजली कंपनियों (MPPGCL & MPPTCL) का मुख्यालय <b>शक्ति भवन, जबलपुर</b> में है!",
        "<b>Trap 2:</b> <b>चाँदनी ताप विद्युत गृह (1953)</b> नेपानगर (बुरहानपुर) में अख़बारी कागज़ कारखाने हेतु बना MP का पहला थर्मल प्लांट था!"
      ],
      "table": {
        "headers": [
          "MPPGCL प्लांट",
          "स्थान व जिला",
          "नदी / जल स्रोत",
          "विशेष तथ्य"
        ],
        "rows": [
          [
            "श्री सिंगाजी (SSTPP)",
            "दोंगलिया, खंडवा",
            "इंदिरा सागर (नर्मदा)",
            "2520 MW (Supercritical 660 MW)"
          ],
          [
            "सतपुड़ा (STPS)",
            "सारनी, बैतूल",
            "तवा / सतपुड़ा डैम",
            "1967, USA के सहयोग से"
          ],
          [
            "संजय गांधी (SGTPS)",
            "बिरसिंहपुर, उमरिया",
            "जोहिला नदी",
            "1340 MW क्षमता"
          ],
          [
            "अमरकंटक (ATPS)",
            "चचाई, अनूपपुर",
            "सोन नदी",
            "1965, सोहागपुर कोयला"
          ],
          [
            "गांधी सागर (Hydro)",
            "मंदसौर",
            "चंबल नदी",
            "1960, MP का प्रथम Hydro"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "MPPGCL का मुख्यालय 'शक्ति भवन' किस शहर में स्थित है?",
          "opts": [
            "भोपाल",
            "इंदौर",
            "जबलपुर",
            "ग्वालियर"
          ],
          "ans": 2,
          "exp": "MPPGCL और MPPTCL दोनों का मुख्यालय शक्ति भवन, रामपुर, जबलपुर में है।"
        },
        {
          "q": "संजय गांधी ताप विद्युत गृह (SGTPS) मध्य प्रदेश के किस जिले में स्थित है?",
          "opts": [
            "बैतूल",
            "उमरिया (बिरसिंहपुर)",
            "खंडवा",
            "अनूपपुर"
          ],
          "ans": 1,
          "exp": "संजय गांधी थर्मल प्लांट बिरसिंहपुर, जिला उमरिया में जोहिला नदी के किनारे स्थित है।"
        },
        {
          "q": "मध्य प्रदेश का प्रथम ताप विद्युत गृह (First Thermal Power Plant, 1953) कौन-सा था?",
          "opts": [
            "सतपुड़ा",
            "चाँदनी (नेपानगर)",
            "अमरकंटक",
            "श्री सिंगाजी"
          ],
          "ans": 1,
          "exp": "चाँदनी ताप विद्युत गृह (1953, नेपानगर, बुरहानपुर) MP का पहला थर्मल प्लांट था।"
        }
      ]
    },
    {
      "id": "gk_mp_general",
      "title": "Madhya Pradesh Geography, Rivers, Parks, Culture & Polity",
      "subtitle": "State Symbols • Narmada/Mahi • Tiger Reserves • 3 UNESCO Sites • Dhoopgarh",
      "diagram": "mp_power_map",
      "darkMeme": "💀 MP को 'टाइगर स्टेट' और 'नदियों का मायका' कहा जाता है — और अगर तुम MP से होकर भी धूपगढ़ (1350 m) या माही नदी वाला सवाल गलत कर दो, तो जंगल के टाइगर से ज़्यादा दुख रिजल्ट वाले दिन होगा!",
      "reelHook": "🔥 3 UNESCO स्थल ट्रिक — 'ख-साँ-भी (86-89-03)': खजुराहो (1986) → साँची (1989) → भीमबेटका (2003)! और पश्चिम बहने वाली 3 नदियाँ = नर्मदा, माही, ताप्ती ('नमस्ते')!",
      "def": "मध्य प्रदेश का गठन <b>1 नवंबर 1956</b> (पुनर्गठन 1 नवंबर 2000) को हुआ। क्षेत्रफल (3,08,252 वर्ग किमी) की दृष्टि से यह राजस्थान के बाद भारत का <b>दूसरा सबसे बड़ा राज्य</b> है।",
      "points": [
        "<b>राजकीय प्रतीक:</b> पशु = <b>बारहसिंगा (ब्रेडरी)</b>, पक्षी = <b>दूधराज (शाहबुलबुल)</b>, वृक्ष = <b>बरगद</b>, पुष्प = <b>सफ़ेद लिली</b>, खेल = <b>मलखंब</b>, मछली = <b>महाशीर</b>, फसल = <b>सोयाबीन</b>, नृत्य = <b>राई</b>, नाट्य = <b>माच</b>।",
        "<b>प्रमुख नदियाँ:</b> <b>नर्मदा</b> (अमरकंटक से खंभात की खाड़ी, कुल 1312 km / MP में 1077 km — पश्चिम की ओर, रिफ़्ट वैली, एस्चुअरी बनाती है), <b>चंबल</b> (जानापाव पहाड़ी, इंदौर), <b>सोन</b> (अमरकंटक), <b>बेतवा</b> (कुमरा गाँव, रायसेन — 'MP की गंगा'), <b>माही</b> (धार — कर्क रेखा को 2 बार काटती है!), <b>ताप्ती</b> (मुलताई, बैतूल)।",
        "<b>राष्ट्रीय उद्यान व टाइगर रिज़र्व:</b> <b>कान्हा किसली</b> (मंडला — प्रथम व सबसे बड़ा, 1955), <b>बांधवगढ़</b> (उमरिया — सर्वाधिक बाघ घनत्व, 32 पहाड़ियों से घिरा), <b>कूनो</b> (श्योपुर — नामीबिया/अफ़्रीका चीता प्रोजेक्ट), <b>पन्ना</b> (हीरा + केन नदी), <b>पेंच</b> (मोगली लैंड), <b>सतपुड़ा, माधव, संजय, वन विहार (भोपाल)</b>।",
        "<b>3 UNESCO विश्व धरोहर:</b> खजुराहो (छतरपुर, चंदेल वंश, 1986), साँची स्तूप (रायसेन, अशोक, 1989), भीमबेटका शैलचित्र (रायसेन, 2003)।",
        "<b>खनिज व जलप्रपात:</b> हीरा = <b>पन्ना</b>, ताँबा = <b>मलाजखंड (बालाघाट)</b>, मैंगनीज़ = भरवेली (बालाघाट)। जलप्रपात = धुआँधार (भेड़ाघाट, जबलपुर), चचाई (बीहड़ नदी, रीवा), बहुती (सेलर नदी — MP का सबसे ऊँचा ~198 m)।"
      ],
      "examples": [
        "<b>धूपगढ़ (1350 m)</b> सतपुड़ा की महादेव पहाड़ी (पचमढ़ी, नर्मदापुरम) में स्थित मध्य प्रदेश की सबसे ऊँची चोटी है।"
      ],
      "formulas": [
        "MP विधानसभा = 230  |  लोकसभा = 29  |  राज्यसभा = 11  |  उच्च न्यायालय = जबलपुर (खंडपीठ: इंदौर, ग्वालियर)",
        "कर्क रेखा (Tropic of Cancer): MP के 14 जिलों से होकर गुज़रती है",
        "पड़ोसी राज्य (5): उत्तर प्रदेश, राजस्थान, गुजरात, महाराष्ट्र, छत्तीसगढ़"
      ],
      "trick": "<b>पड़ोसी 5 राज्य और कर्क रेखा 14 जिले!</b> और याद रखो: <b>नर्मदा और ताप्ती</b> डेल्टा नहीं, बल्कि <b>एस्चुअरी (ज्वारनदमुख)</b> बनाती हैं!",
      "examFacts": [
        "मध्य प्रदेश में <b>तानसेन समारोह (ग्वालियर)</b>, <b>खजुराहो नृत्य समारोह</b> और <b>कालिदास समारोह (उज्जैन)</b> प्रमुख सांस्कृतिक उत्सव हैं।",
        "<b>उज्जैन</b> (शिप्रा नदी के तट पर) में हर 12 वर्ष में <b>सिंहस्थ कुंभ</b> लगता है और यहाँ महाकालेश्वर ज्योतिर्लिंग है (दूसरा ज्योतिर्लिंग ओंकारेश्वर, खंडवा में)।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 'MP की गंगा' में नर्मदा टिक कर देते हैं — ध्यान दें: <b>प्रदूषण के आधार पर 'MP की गंगा' = बेतवा</b>, जबकि <b>पवित्रता के आधार पर 'MP की जीवनरेखा' = नर्मदा</b>!",
        "<b>Trap 2:</b> <b>साँची का स्तूप</b> और <b>भीमबेटका</b> भोपाल जिले में नहीं, बल्कि <b>रायसेन जिले</b> में स्थित हैं!"
      ],
      "mcqs": [
        {
          "q": "प्रसिद्ध 'साँची का स्तूप' (UNESCO धरोहर) मध्य प्रदेश के किस जिले में स्थित है?",
          "opts": [
            "भोपाल",
            "विदिशा",
            "रायसेन",
            "सीहोर"
          ],
          "ans": 2,
          "exp": "साँची का स्तूप और भीमबेटका की गुफाएँ दोनों रायसेन जिले में स्थित हैं।"
        },
        {
          "q": "मध्य प्रदेश का प्रसिद्ध ताँबा उत्पादक क्षेत्र 'मलाजखंड' किस जिले में स्थित है?",
          "opts": [
            "पन्ना",
            "बालाघाट",
            "सिंगरौली",
            "कटनी"
          ],
          "ans": 1,
          "exp": "मलाजखंड (ताँबा) और भरवेली (मैंगनीज़) दोनों बालाघाट जिले में स्थित हैं।"
        },
        {
          "q": "कौन-सी नदी कर्क रेखा (Tropic of Cancer) को दो बार काटती है?",
          "opts": [
            "नर्मदा",
            "ताप्ती",
            "माही",
            "चंबल"
          ],
          "ans": 2,
          "exp": "धार जिले से निकलने वाली माही नदी कर्क रेखा को दो बार काटती है।"
        }
      ]
    },
    {
      "id": "gk_power_science",
      "title": "Indian Power Sector Institutions, Units & Everyday Science",
      "subtitle": "NTPC, BHEL Bhopal, PGCIL • 50 Hz Grid • 1 kWh = 3.6 MJ • Instruments",
      "diagram": "thermal_plant",
      "darkMeme": "💀 भारत में बिजली की Frequency 50 Hz और 1 Unit = 1 kWh = 3.6 MJ होती है — ये नहीं याद तो घर का बिजली का बिल देखकर भी सिर्फ़ रोना ही आएगा, कैलकुलेट नहीं कर पाओगे!",
      "reelHook": "🔥 1 Metric HP = 735.5 Watts (Mechanical में यही पूछते हैं!) | 1 British HP = 746 Watts | Electricity Act = 2003!",
      "def": "MPPGCL के Non-Tech भाग में भारतीय विद्युत क्षेत्र के संस्थान, ऊर्जा नवीकरणीय लक्ष्य और सामान्य विज्ञान के मूल मात्रक व यंत्रों से सीधे प्रश्न पूछे जाते हैं।",
      "points": [
        "<b>भारतीय बिजली ग्रिड:</b> मानक आवृत्ति = <b>50 Hz</b> (±0.5 Hz बैंड), घरेलू सिंगल-फ़ेज़ सप्लाई = <b>230 V, 50 Hz AC</b>, थ्री-फ़ेज़ = <b>415 V</b>।",
        "<b>प्रमुख ऊर्जा संस्थान:</b> <b>NTPC</b> (1975, सबसे बड़ी थर्मल कंपनी), <b>BHEL</b> (भोपाल यूनिट — ब्रिटेन के सहयोग से, हैवी टरबाइन/ट्रांसफॉर्मर), <b>PGCIL</b> (Power Grid — नेशनल ग्रिड), <b>NHPC</b> (हाइड्रो), <b>NPCIL</b> (परमाणु), <b>CEA</b> (Central Electricity Authority)।",
        "<b>Electricity Act 2003:</b> इसके अंतर्गत राज्य बिजली बोर्डों का विभाजन Generation (MPPGCL), Transmission (MPPTCL) व Distribution (DISCOMs) में हुआ।",
        "<b>महत्वपूर्ण विज्ञान मात्रक व यंत्र:</b> <b>Pyrometer</b> (>1000°C भट्ठी ताप), <b>Tachometer</b> (शाफ़्ट RPM), <b>Anemometer</b> (हवा का वेग), <b>Hygrometer</b> (वायु आर्द्रता), <b>Hydrometer</b> (द्रव का आपेक्षिक घनत्व / Specific Gravity), <b>Barometer</b> (वायुमंडलीय दाब)।"
      ],
      "examples": [
        "अगर घर में 1000 W का हीटर 1 घंटे चलता है, तो ठीक <b>1 Unit (1 kWh = 3.6 × 10⁶ Joules)</b> बिजली खर्च होती है।"
      ],
      "formulas": [
        "1 Unit = 1 kWh = 3.6 MJ = 3.6 × 10⁶ Joules",
        "1 Metric HP = 735.5 Watts  |  1 British (Electrical) HP = 746 Watts",
        "1 Bar = 10⁵ Pa = 100 kPa  |  1 Calorie = 4.186 Joules",
        "Ohm's Law: V = I · R  |  Power P = V · I · cos φ  (AC में cos φ = Power Factor)"
      ],
      "trick": "<b>Hygrometer vs Hydrometer कभी मिक्स मत करना:</b> Hy<b>g</b>rometer = <b>G</b>as/हवा की नमी (Humidity) | Hy<b>d</b>rometer = <b>D</b>ensity (द्रव का घनत्व)!",
      "examFacts": [
        "<b>Solar Cell (Photovoltaic)</b> प्रकाश ऊर्जा को सीधे <b>DC विद्युत ऊर्जा</b> में बदलता है (अर्धचालक = Silicon)।",
        "<b>Transformer</b> केवल <b>AC (Alternating Current)</b> पर कार्य करता है (Faraday's Mutual Induction), DC पर इसकी वाइंडिंग जल जाएगी!",
        "<b>Superheater, Boiler, Condenser</b> आदि की जाँच के लिए <b>Ultrasonic Testing (NDT)</b> उपयोग होती है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Hydrometer</b> को आर्द्रता (Humidity) मापने वाला यंत्र मान लेते हैं — ग़लत! आर्द्रता = <b>Hygrometer</b>, द्रव घनत्व = <b>Hydrometer</b>!",
        "<b>Trap 2:</b> <b>Transformer</b> Frequency (50 Hz) को कभी नहीं बदलता — यह केवल Voltage और Current को बदलता है!"
      ],
      "mcqs": [
        {
          "q": "BHEL (भारत हेवी इलेक्ट्रिकल्स लिमिटेड) का मध्य प्रदेश में विशाल कारखाना कहाँ स्थित है?",
          "opts": [
            "इंदौर",
            "भोपाल",
            "जबलपुर",
            "रीवा"
          ],
          "ans": 1,
          "exp": "BHEL की भोपाल इकाई (ब्रिटेन के सहयोग से स्थापित) देश के सबसे बड़े भारी विद्युत उपकरण कारखानों में से एक है।"
        },
        {
          "q": "द्रवों का आपेक्षिक घनत्व (Specific Gravity) मापने के लिए किस यंत्र का उपयोग किया जाता है?",
          "opts": [
            "Hygrometer",
            "Hydrometer",
            "Anemometer",
            "Pyrometer"
          ],
          "ans": 1,
          "exp": "ट्रिक: Hydrometer = Density (द्रव घनत्व), Hygrometer = Humidity (हवा की नमी)।"
        },
        {
          "q": "1 Metric Horsepower (HP) कितने वॉट (Watts) के बराबर होता है?",
          "opts": [
            "735.5 W",
            "746 W",
            "1000 W",
            "550 W"
          ],
          "ans": 0,
          "exp": "1 Metric HP = 735.5 W (मैकेनिकल इंजीनियरिंग मानक) और 1 British HP = 746 W होता है।"
        }
      ]
    }
  ]
},
{
  "id": "reasoning_aptitude",
  "name": "Reasoning & Quantitative Aptitude (तर्कशक्ति व अंकगणित)",
  "icon": "🧠",
  "category": "nontech",
  "weight": "High Non-Tech (13–15 Marks)",
  "topics": [
    {
      "id": "ra_reasoning_core",
      "title": "Number Series, Coding-Decoding, Blood Relation & Direction",
      "subtitle": "EJOTY + Opposite Letters • Pythagoras Triplets • Family Tree Shortcut",
      "darkMeme": "💀 Blood Relation के सवालों में लिखा होता है: 'एक तस्वीर की तरफ़ इशारा करते हुए मोहन ने कहा — इसके मामा के पिता मेरी माँ के इकलौते ससुर हैं!' भाई, इतनी कॉम्प्लिकेटेड तो हमारी रिश्तेदारी भी नहीं होती — बस 3 लाइन का Family Tree बनाओ और 10 सेकंड में काम तमाम!",
      "reelHook": "🎯 Direction का जादुई शॉर्टकट: 1 Left Turn और 1 Right Turn आपस में कट जाते हैं! अगर सवाल में 4 बार Right मुड़ने को बोला है, तो आदमी घूमकर ठीक उसी दिशा में आ गया!",
      "def": "MPPGCL के 25 अंक के Non-Tech सेक्शन में <b>General Reasoning</b> सबसे आसान और 100% सटीक नंबर दिलाने वाला भाग है। सही पैटर्न और शॉर्टकट से 20 सेकंड में सवाल हल होता है।",
      "points": [
        "<b>Number Series के 5 प्रमुख पैटर्न:</b> 1) अंतर / Double Difference, 2) वर्ग/घन (±1, ±n), 3) Prime Numbers (2,3,5,7,11,13,17,19,23,29), 4) Multiply + Add (×2+1, ×3−2), 5) Alternate (दो मिक्स सीरीज़)।",
        "<b>Coding-Decoding (EJOTY = 5, 10, 15, 20, 25):</b> किसी भी अक्षर का Opposite निकालने हेतु <b>27 − Position</b> करें (जैसे G=7 ⇒ 27−7 = 20 = T)।",
        "<b>Direction Sense:</b> North (ऊपर), South (नीचे), East (दाएँ), West (बाएँ)। <b>Shadow Trick (सुबह सूरज East में ⇒ परछाई West में; शाम को सूरज West में ⇒ परछाई East में!)</b>।",
        "<b>Blood Relations:</b> पीढ़ी दर पीढ़ी चिह्न बनाएँ: Male (+), Female (−), पति-पत्नी (⇔), भाई-बहन (—)।"
      ],
      "examples": [
        "यदि सुबह के समय दो दोस्त आमने-सामने खड़े हैं और A की परछाई ठीक उसके <b>दाईं (Right)</b> ओर गिर रही है, तो चूँकि सुबह परछाई West में होती है ⇒ West उसके Right में है ⇒ A का मुँह <b>South (दक्षिण)</b> की ओर है!"
      ],
      "formulas": [
        "Opposite Letter = 27 − Letter Position",
        "Pythagoras Triplets (सीधे रट लो!): (3,4,5) | (5,12,13) | (6,8,10) | (7,24,25) | (8,15,17) | (9,12,15)",
        "1 Right = +90° Clockwise  |  1 Left = −90° Anti-Clockwise  |  4 Right = 0° (Same Direction)"
      ],
      "trick": "<b>Opposite Letters की देसी ट्रिक:</b> <b>A-Z</b> (Aaj), <b>B-Y</b> (Boy), <b>C-X</b> (Six), <b>D-W</b> (Doodh-Wala), <b>E-V</b> (Evening), <b>F-U</b> (Full), <b>G-T</b> (GT Road), <b>H-S</b> (High School), <b>I-R</b> (Indian Rail), <b>J-Q</b> (Jungle Queen), <b>K-P</b> (Kanpur), <b>L-O</b> (Love), <b>M-N</b> (Man)!",
      "examFacts": [
        "जब श्रृंखला की संख्याएँ बहुत तेज़ी से बढ़ें, तो सबसे पहले <b>गुणा (×) या वर्ग/घन</b> जाँचें; धीरे बढ़ें तो <b>Difference</b> निकालें।",
        "Analogy व Odd-One-Out में पहले <b>Prime → Square/Cube → Multiply → Digit Sum</b> क्रम में जाँचें।"
      ],
      "numericals": [
        {
          "q": "श्रृंखला में अगली संख्या क्या होगी: 4, 9, 19, 39, 79, ?",
          "given": "Series: 4, 9, 19, 39, 79, ?",
          "formula": "पैटर्न पहचानें (×2 + 1)",
          "sol": "4×2+1 = 9;  9×2+1 = 19;  19×2+1 = 39;  39×2+1 = 79;  79×2+1 = 159",
          "ans": "159"
        },
        {
          "q": "अमित उत्तर की ओर 5 km चला, फिर दाएँ मुड़कर 12 km पूर्व चला। वह प्रारंभिक बिंदु से कितनी न्यूनतम दूरी पर है?",
          "given": "x = 12 km (East), y = 5 km (North)",
          "formula": "d = √(x² + y²)  [Triplet: 5, 12, 13]",
          "sol": "d = √(5² + 12²) = √(25 + 144) = √169 = 13 km",
          "ans": "13 km (North-East)"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> Blood Relation में नाम (जैसे 'सोनू' या 'किरण') देखकर कभी भी Gender (लड़का/लड़की) मानकर मत चलना — जब तक प्रश्न में साफ न लिखा हो!",
        "<b>Trap 2:</b> संख्या <b>1 (One)</b> Prime Number <b>नहीं</b> है — सबसे छोटी अभाज्य संख्या <b>2</b> है!"
      ],
      "mcqs": [
        {
          "q": "यदि किसी कूट भाषा में MAN को 28 लिखा जाता है, तो PEN को क्या लिखा जाएगा?",
          "opts": [
            "32",
            "35",
            "38",
            "40"
          ],
          "ans": 1,
          "exp": "M(13)+A(1)+N(14) = 28। इसी प्रकार P(16)+E(5)+N(14) = 35।"
        },
        {
          "q": "श्रृंखला पूरी करें: 1, 8, 27, 64, 125, ?",
          "opts": [
            "196",
            "216",
            "225",
            "256"
          ],
          "ans": 1,
          "exp": "यह लगातार घन (Cubes) हैं: 1³, 2³, 3³, 4³, 5³, 6³ = 216।"
        },
        {
          "q": "एक व्यक्ति पूर्व (East) की ओर मुँह करके खड़ा है। वह 3 बार दाएँ (Right) और 1 बार बाएँ (Left) मुड़ता है। अब उसका मुँह किस दिशा में है?",
          "opts": [
            "पूर्व (East)",
            "पश्चिम (West)",
            "उत्तर (North)",
            "दक्षिण (South)"
          ],
          "ans": 1,
          "exp": "3R − 1L = 2R = 180° उल्टा! East का 180° उल्टा = West (पश्चिम)।"
        }
      ]
    },
    {
      "id": "ra_syllogism_clock",
      "title": "Syllogism, Ranking, Clock, Calendar & Dice (घड़ी, कैलेंडर व पासा)",
      "subtitle": "Venn Rules • Clock θ=|30H−5.5M| • Mirror 11:60 • Odd Days • Standard Dice",
      "darkMeme": "💀 Syllogism में लिखा होता है: 'सभी कुत्ते बिल्लियाँ हैं, कुछ बिल्लियाँ हाथी हैं!' अगर यहाँ अपना असली दिमाग (Common Sense) लगाया तो नंबर गया — कथन को ही भगवान मानकर Venn Diagram बनाओ!",
      "reelHook": "🔥 घड़ी की 2-सेकंड ट्रिक: Mirror Image = 11:60 से घटाओ | Water Image = 18:30 से घटाओ | सुइयों के बीच कोण = |30H − 5.5M|!",
      "def": "Syllogism (Venn Diagram), Ranking, Clock, Calendar और Dice से MPPGCL/SSC में हर बार 3–5 तेज़ और पक्के अंक वाले सवाल आते हैं।",
      "points": [
        "<b>Syllogism:</b> केवल दिए गए कथन को 100% सत्य मानें। <b>Either-Or की 3 शर्तें:</b> दोनों निष्कर्ष गलत हों, दोनों में समान तत्व हों, और एक Positive + एक Negative (Some + No या Some + Some Not) हो।",
        "<b>Ranking:</b> <b>Total = Left + Right − 1</b>। दो व्यक्तियों के बीच स्थान बदलकर नया स्थान पूछें तो सीधा अंतर जोड़ दें।",
        "<b>Clock (घड़ी):</b> 12 घंटे में दोनों सुइयाँ <b>11 बार 0° (मिलती हैं)</b>, <b>11 बार 180° (विपरीत)</b> और <b>22 बार 90° (समकोण)</b> बनाती हैं। (24 घंटे में दोगुना: 22, 22, 44!)।",
        "<b>Calendar:</b> सामान्य वर्ष (365 दिन) = <b>1 Odd Day</b>; लीप वर्ष (366 दिन) = <b>2 Odd Days</b>। शताब्दी वर्ष (1700, 1800, 1900) केवल <b>400 से विभाज्य</b> होने पर ही लीप वर्ष होते हैं (2000 लीप है, 1900 नहीं!)।",
        "<b>Dice (पासा):</b> <b>Standard Dice</b> में विपरीत फलकों का योग हमेशा <b>7</b> होता है (1↔6, 2↔5, 3↔4)। <b>One-Common Face Rule:</b> कॉमन अंक से Clockwise घूमकर विपरीत अंक लिख दें!"
      ],
      "examples": [
        "100 साल में <b>5 Odd Days</b>, 200 में <b>3</b>, 300 में <b>1</b>, और 400 साल में <b>0 Odd Days</b> होते हैं — इसलिए किसी भी शताब्दी का अंतिम दिन <b>मंगल, गुरु या शनिवार कभी नहीं हो सकता!</b>"
      ],
      "formulas": [
        "Clock Angle: θ = | 30·H − 5.5·M |  (यदि θ > 180°, तो 360° − θ लें)",
        "Clock Mirror Image = 11:60 − Given Time  |  Water Image = 18:30 − Given Time",
        "Ranking: Total = L + R − 1  |  Right = Total − Left + 1"
      ],
      "trick": "<b>कैलेंडर का अंतिम दिन (Century Last Day) ट्रिक — '5-3-1-0':</b> 100 yr = 5 (Fri), 200 yr = 3 (Wed), 300 yr = 1 (Mon), 400 yr = 0 (Sun)! यानी शताब्दी का आखिरी दिन सिर्फ़ <b>Fri, Wed, Mon, Sun</b> ही हो सकता है!",
      "examFacts": [
        "सामान्य वर्ष में <b>1 जनवरी और 31 दिसंबर</b> को हमेशा <b>एक ही दिन</b> होता है (लीप वर्ष में 31 दिसंबर को +1 दिन अगला होता है)।",
        "घड़ी की मिनट की सुई 1 मिनट में <b>6°</b> और घंटे की सुई 1 मिनट में <b>0.5°</b> घूमती है (सापेक्ष गति = 5.5°/मिनट)।"
      ],
      "numericals": [
        {
          "q": "घड़ी में 5 बजकर 10 मिनट (5:10) पर दोनों सुइयों के बीच का कोण (Angle) ज्ञात करें।",
          "given": "H = 5, M = 10",
          "formula": "θ = | 30·H − 5.5·M |",
          "sol": "θ = | 30×5 − 5.5×10 | = | 150 − 55 | = 95°",
          "ans": "95°"
        },
        {
          "q": "40 छात्रों की कक्षा में राहुल ऊपर से 15वें स्थान पर है। नीचे से उसका स्थान क्या होगा?",
          "given": "Total = 40, Top = 15",
          "formula": "Bottom = Total − Top + 1",
          "sol": "Bottom = 40 − 15 + 1 = 26वाँ स्थान",
          "ans": "26वाँ स्थान"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 12 घंटे में घड़ी की सुइयों के मिलने की संख्या <b>12 बार</b> टिक कर देते हैं — ग़लत! 11 और 1 के बीच केवल 12 बजे ही मिलती हैं, इसलिए 12 घंटे में <b>11 बार</b> (और 24 घंटे में 22 बार)!",
        "<b>Trap 2:</b> <b>1900</b> चार से विभाज्य है फिर भी <b>लीप वर्ष नहीं है</b> क्योंकि शताब्दी वर्ष को 400 से भाग जाना चाहिए!"
      ],
      "mcqs": [
        {
          "q": "24 घंटे (1 दिन) में घड़ी की दोनों सुइयाँ कितनी बार समकोण (90°) बनाती हैं?",
          "opts": [
            "22 बार",
            "24 बार",
            "44 बार",
            "48 बार"
          ],
          "ans": 2,
          "exp": "12 घंटे में 22 बार और 24 घंटे में 44 बार दोनों सुइयाँ 90° का कोण बनाती हैं।"
        },
        {
          "q": "यदि घड़ी में 7:25 बजे हैं, तो दर्पण (Mirror Image) में क्या समय दिखेगा?",
          "opts": [
            "4:35",
            "5:35",
            "4:25",
            "5:25"
          ],
          "ans": 0,
          "exp": "11:60 − 7:25 = 4:35।"
        },
        {
          "q": "किसी सामान्य वर्ष (Non-Leap Year) में यदि 1 जनवरी को सोमवार है, तो उसी वर्ष 31 दिसंबर को कौन-सा दिन होगा?",
          "opts": [
            "रविवार",
            "सोमवार",
            "मंगलवार",
            "बुधवार"
          ],
          "ans": 1,
          "exp": "सामान्य वर्ष का पहला दिन (1 Jan) और अंतिम दिन (31 Dec) सदैव समान (सोमवार) होता है।"
        }
      ]
    },
    {
      "id": "ra_percentage_ratio",
      "title": "Percentage, Profit-Loss, Ratio, Proportion & SI/CI (प्रतिशत व ब्याज)",
      "subtitle": "Fraction Table • Successive % • x²/100 Loss Rule • 2-Yr & 3-Yr CI-SI Shortcut",
      "darkMeme": "💀 किसी चीज़ का दाम पहले +20% बढ़ाओ और फिर −20% डिस्काउंट दे दो — ग्राहक खुश हो जाता है कि 'बड़ा ऑफर मिला', पर असल में दुकानदार/सिस्टम की गणित से −4% का फ़र्क़ आ जाता है! प्रतिशत की यही माया है!",
      "reelHook": "🔥 2 साल के CI − SI का 5-सेकंड फ़ॉर्मूला: Diff = P × (R/100)²! बिना चक्रवृद्धि ब्याज निकाले सीधे 1 लाइन में उत्तर!",
      "def": "प्रतिशत, अनुपात, लाभ-हानि और ब्याज के सवाल हर परीक्षा के अंकगणित भाग के 60% हिस्से को कवर करते हैं।",
      "points": [
        "<b>Fraction Table (स्पीड बूस्टर):</b> 1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%, 1/10=10%, 1/11=9.09%, 1/12=8.33%।",
        "<b>Profit & Loss:</b> Profit/Loss % हमेशा <b>CP (क्रय मूल्य)</b> पर, और Discount % हमेशा <b>MP (अंकित मूल्य)</b> पर निकलता है।",
        "<b>बेईमान दुकानदार (Dishonest Shopkeeper):</b> Profit % = [ (त्रुटि / गलत तोल) × 100 ] (जैसे 1000g की जगह 800g तोला ⇒ 200/800 × 100 = <b>25% लाभ</b>!)।",
        "<b>Ratio & Proportion:</b> यदि a : b :: c : d तो <b>a × d = b × c</b>। <b>Mean Proportional</b> (a, b) = <b>√(ab)</b>; <b>Third Proportional</b> (a, b) = <b>b² / a</b>।"
      ],
      "examples": [
        "यदि A की आय B से 25% (+1/4) अधिक है, तो B की आय A से 1/(4+1) = 1/5 = <b>20% कम</b> होगी — पेन उठाने की भी ज़रूरत नहीं!"
      ],
      "formulas": [
        "Successive % Change: Net % = x + y + (x · y / 100)",
        "समान SP पर एक पर +x% लाभ व दूसरे पर −x% हानि ⇒ हमेशा हानि = (x² / 100)%",
        "CP / MP Relation: CP / MP = (100 − Discount%) / (100 + Profit%)",
        "Simple Interest: SI = (P · R · T) / 100  |  2-Year CI − SI = P · (R / 100)²"
      ],
      "trick": "<b>CP और MP का ब्रह्मास्त्र अनुपात:</b> <b>CP : MP = (100 − D%) : (100 + P%)</b>! (जैसे 10% छूट देकर भी 20% लाभ चाहिए ⇒ CP:MP = 90 : 120 = 3 : 4 — 5 सेकंड में उत्तर!)",
      "examFacts": [
        "Compound Interest में यदि राशि T वर्षों में <b>k गुनी</b> होती है, तो 2T वर्षों में <b>k² गुनी</b> और 3T वर्षों में <b>k³ गुनी</b> हो जाएगी!",
        "Simple Interest में धन दोगुना होने पर R × T = 100 होता है।"
      ],
      "numericals": [
        {
          "q": "एक दुकानदार 1 kg (1000 g) की जगह 800 g के गलत बाट का उपयोग करता है। उसका वास्तविक लाभ प्रतिशत क्या है?",
          "given": "सही तोल = 1000 g, गलत तोल = 800 g ⇒ त्रुटि = 200 g",
          "formula": "Profit % = (त्रुटि / गलत तोल) × 100",
          "sol": "Profit % = (200 / 800) × 100 = (1/4) × 100 = 25%",
          "ans": "25%"
        },
        {
          "q": "₹8000 पर 5% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज (CI) और साधारण ब्याज (SI) का अंतर निकालें।",
          "given": "P = ₹8000, R = 5%, T = 2 वर्ष",
          "formula": "CI − SI = P × (R / 100)²",
          "sol": "अंतर = 8000 × (5/100)² = 8000 × (1/400) = ₹20",
          "ans": "₹20"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> बेईमान दुकानदार के सवाल में नीचे 1000 g नहीं, बल्कि हमेशा <b>जितना माल उसने वास्तव में दिया (800 g)</b> वही रखना है!",
        "<b>Trap 2:</b> जब दो वस्तुएँ <b>समान विक्रय मूल्य (Same SP)</b> पर (+x% और −x%) बिकें तो हमेशा हानि (x²/100)% होती है; पर यदि <b>समान क्रय मूल्य (Same CP)</b> हो, तो <b>No Profit No Loss (0%)</b> होता है!"
      ],
      "mcqs": [
        {
          "q": "दो घड़ियाँ प्रत्येक ₹990 में बेची गईं — एक पर 10% लाभ और दूसरी पर 10% हानि हुई। पूरे सौदे में क्या हुआ?",
          "opts": [
            "न लाभ न हानि",
            "1% लाभ",
            "1% हानि",
            "2% हानि"
          ],
          "ans": 2,
          "exp": "समान SP पर +x% और −x% ⇒ हमेशा हानि = x²/100 = 10²/100 = 1% हानि।"
        },
        {
          "q": "9 और 16 का मध्यानुपाती (Mean Proportional) क्या होगा?",
          "opts": [
            "12",
            "12.5",
            "14",
            "10"
          ],
          "ans": 0,
          "exp": "Mean Proportional = √(a·b) = √(9 × 16) = √144 = 12।"
        },
        {
          "q": "यदि किसी संख्या को पहले 10% बढ़ाया जाए और फिर 10% बढ़ाया जाए, तो कुल वृद्धि कितनी होगी?",
          "opts": [
            "20%",
            "21%",
            "19%",
            "22%"
          ],
          "ans": 1,
          "exp": "Net % = 10 + 10 + (10×10)/100 = 20 + 1 = 21%।"
        }
      ]
    },
    {
      "id": "ra_time_work_speed",
      "title": "Time & Work, Pipes-Cisterns, Speed-Distance-Train & Averages",
      "subtitle": "LCM Efficiency • MDH Formula • 5/18 & 18/5 • Relative Speed • Boats",
      "darkMeme": "💀 Time & Work के सवालों में 'A ने काम शुरू किया और 2 दिन बाद भाग गया, फिर B अकेला रोते-रोते पूरा करता है' — बिल्कुल हमारे कॉलेज प्रोजेक्ट्स की सच्ची कहानी! बस दिनों का LCM निकालो और 10 सेकंड में काम पूरा करो!",
      "reelHook": "🎯 Average Speed का सबसे बड़ा ट्रैप: A→B 40 km/h और वापस B→A 60 km/h की औसत चाल (40+60)/2 = 50 km/h नहीं होती — हमेशा 2xy/(x+y) = 48 km/h होती है!",
      "def": "<b>LCM Method</b> से Time & Work और Pipes & Cisterns के प्रश्न बिना भिन्न के तुरंत हल होते हैं। ट्रेन, नाव-धारा व औसत के लिए मानक शॉर्टकट फ़ॉर्मूले लगते हैं।",
      "points": [
        "<b>LCM Method (Time & Work):</b> Total Work = दिनों का LCM | Efficiency = Work ÷ दिन | समय = Work ÷ कुल Efficiency।",
        "<b>MDH Formula:</b> <b>(M₁ · D₁ · H₁) / W₁ = (M₂ · D₂ · H₂) / W₂</b>।",
        "<b>Pipes & Cisterns:</b> भरने वाला पाइप (+ Efficiency) और खाली करने वाला पाइप/छेद (− Efficiency)।",
        "<b>Speed & Trains:</b> <b>km/h → m/s (× 5/18)</b> | <b>m/s → km/h (× 18/5)</b>। खंभे/आदमी को पार करने में दूरी = ट्रेन की लंबाई (L); पुल/प्लेटफ़ॉर्म को पार करने में दूरी = <b>L_train + L_platform</b>।",
        "<b>Relative Speed:</b> विपरीत दिशा (Opposite) = <b>S₁ + S₂</b> | एक ही दिशा (Same) = <b>|S₁ − S₂|</b>।",
        "<b>Boat & Stream:</b> धारा के साथ (Downstream D) = B + S; धारा के विपरीत (Upstream U) = B − S ⇒ शांत जल में नाव <b>B = (D+U)/2</b>, धारा <b>S = (D−U)/2</b>।"
      ],
      "examples": [
        "क्रमागत (AP) संख्याओं का औसत हमेशा <b>बीच वाली संख्या</b> या <b>(पहली + आखिरी) / 2</b> होता है — जैसे 1 से 99 तक का औसत = (1+99)/2 = <b>50</b>!"
      ],
      "formulas": [
        "A व B मिलकर: Time = (A × B) / (A + B)  |  यदि A+B और A दिया हो तो B = (AB) / (A − B)",
        "MDH: (M₁ D₁ H₁) / W₁ = (M₂ D₂ H₂) / W₂",
        "Same Distance Average Speed = (2 · x · y) / (x + y)",
        "Boat Speed B = (D + U) / 2  |  Stream Speed S = (D − U) / 2"
      ],
      "trick": "<b>5/18 बनाम 18/5 का 1-सेकंड नियम:</b> छोटी इकाई (<b>m/s</b>) चाहिए ⇒ <b>छोटा 5 ऊपर (×5/18)</b>! बड़ी इकाई (<b>km/h</b>) चाहिए ⇒ <b>बड़ा 18 ऊपर (×18/5)</b>!",
      "examFacts": [
        "यदि किसी व्यक्ति की चाल <b>a : b</b> अनुपात में बदलती है, तो समान दूरी तय करने में समय ठीक उल्टे अनुपात <b>b : a</b> में बदलता है!",
        "यदि सभी संख्याओं में k जोड़ा/घटाया/गुणा किया जाए, तो उनका <b>Average भी ठीक k से जुड़/घट/गुणा</b> हो जाता है!"
      ],
      "numericals": [
        {
          "q": "200 m लंबी ट्रेन 90 km/h की चाल से चल रही है। यह 300 m लंबे प्लेटफ़ॉर्म को कितने सेकंड में पार करेगी?",
          "given": "कुल दूरी = 200 + 300 = 500 m;  चाल = 90 × (5/18) = 25 m/s",
          "formula": "Time = Total Distance / Speed",
          "sol": "Time = 500 / 25 = 20 सेकंड",
          "ans": "20 सेकंड"
        },
        {
          "q": "12 आदमी किसी काम को 15 दिन में करते हैं। उसी काम को 18 आदमी कितने दिन में पूरा करेंगे?",
          "given": "M₁ = 12, D₁ = 15, M₂ = 18",
          "formula": "M₁ · D₁ = M₂ · D₂",
          "sol": "12 × 15 = 18 × D₂  ⇒  D₂ = 180 / 18 = 10 दिन",
          "ans": "10 दिन"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> ट्रेन वाले सवाल में चाल <b>km/h</b> में और लंबाई <b>मीटर</b> में होती है — बिना <b>× 5/18</b> किए सीधे भाग मत दे देना!",
        "<b>Trap 2:</b> समान दूरी के लिए Average Speed हमेशा <b>2xy/(x+y)</b> होती है, (x+y)/2 नहीं!"
      ],
      "mcqs": [
        {
          "q": "एक कार जाने में 30 km/h और लौटने में 60 km/h से चलती है। पूरी यात्रा की औसत चाल क्या है?",
          "opts": [
            "45 km/h",
            "40 km/h",
            "42 km/h",
            "48 km/h"
          ],
          "ans": 1,
          "exp": "Average Speed = 2xy/(x+y) = (2×30×60)/(30+60) = 3600/90 = 40 km/h।"
        },
        {
          "q": "एक नाव धारा की दिशा में 14 km/h और धारा के विपरीत 6 km/h से चलती है। शांत जल में नाव की चाल क्या होगी?",
          "opts": [
            "8 km/h",
            "10 km/h",
            "4 km/h",
            "12 km/h"
          ],
          "ans": 1,
          "exp": "शांत जल में नाव B = (D + U)/2 = (14 + 6)/2 = 10 km/h (और धारा S = 4 km/h)।"
        },
        {
          "q": "पाइप A टंकी को 12 घंटे में भरता है और पाइप B उसे 24 घंटे में खाली करता है। दोनों एक साथ खोलने पर टंकी कितने घंटे में भरेगी?",
          "opts": [
            "8 घंटे",
            "16 घंटे",
            "24 घंटे",
            "36 घंटे"
          ],
          "ans": 2,
          "exp": "LCM = 24; A = +2, B = −1 ⇒ नेट = +1/घंटा ⇒ समय = 24 / 1 = 24 घंटे।"
        }
      ]
    }
  ]
}
);
