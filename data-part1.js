window.MPPGCL_SUBJECTS = window.MPPGCL_SUBJECTS || [];
window.MPPGCL_SUBJECTS.push(
{
  "id": "power_plant",
  "name": "Power Plant Engineering (पावर प्लांट इंजीनियरिंग)",
  "icon": "🏭",
  "category": "tech",
  "weight": "Very High (MPPGCL Core • 16–20 Marks)",
  "topics": [
    {
      "id": "pp_thermal",
      "title": "Thermal Power Plant & 4 Main Circuits (थर्मल पावर प्लांट के 4 परिपथ)",
      "subtitle": "Coal-Ash, Air-Flue Gas, Feed Water-Steam, ESP & Deaerator",
      "diagram": "thermal_plant",
      "darkMeme": "💀 Thermal Power Plant में 100% कोयला जलाकर सिर्फ़ 35% बिजली मिलती है और 50% Condenser में बर्बाद हो जाती है — बिल्कुल वैसे ही जैसे 4 साल की मेहनत और रातों की नींद बर्बाद करके आख़िर में रिश्तेदार पूछते हैं: 'बेटा, कोई सरकारी नौकरी लगी या अभी भी तैयारी चल रही है?'",
      "reelHook": "🔥 असली कड़वा सच: Coal Plant में जो धुआँ चिमनी से बाहर जाता है, उससे पहले ESP 99% Fly Ash पकड़ लेता है — काश ज़िंदगी में भी कोई ESP होता जो Toxic दोस्तों और Ex की यादों को फ़िल्टर कर देता!",
      "def": "<b>Thermal Power Plant (तापीय विद्युत संयंत्र)</b> वह संयंत्र है जहाँ कोयले (Coal) की रासायनिक ऊर्जा को जलाकर पहले उच्च दाब की भाप (Steam), फिर टरबाइन द्वारा यांत्रिक ऊर्जा और अंत में अल्टरनेटर द्वारा विद्युत ऊर्जा में बदला जाता है। यह <b>Rankine Cycle</b> पर कार्य करता है।",
      "points": [
        "<b>1. Coal & Ash Circuit:</b> Coal Storage → Coal Handling → <b>Pulverizer (Ball/Bowl Mill)</b> कोयले को 70% तक 200-mesh पाउडर बनाता है → Furnace → Bottom Ash & Fly Ash (ESP द्वारा संग्रहण)।",
        "<b>2. Air & Flue Gas Circuit:</b> Atmosphere → FD Fan → Air Preheater → Furnace → Superheater → Economizer → Air Preheater → <b>ESP (Electrostatic Precipitator)</b> → ID Fan → Chimney।",
        "<b>3. Feed Water & Steam Circuit:</b> Condenser → CEP (Condensate Extraction Pump) → LP Heaters → <b>Deaerator</b> → BFP (Boiler Feed Pump) → HP Heaters → Economizer → Boiler → Superheater → HP/IP/LP Turbine → Condenser।",
        "<b>4. Cooling Water Circuit:</b> Condenser का गरम पानी Cooling Tower में वाष्पीकरण द्वारा ठंडा होकर पुनः कंडेंसर में लौटता है (Make-up Water की ज़रूरत पड़ती है)।",
        "<b>Deaerator का कार्य:</b> Feed Water से घुली हुई <b>O₂ और CO₂ गैसें</b> निकालना ताकि बॉयलर ट्यूबों में जंग (Corrosion) व Pitting न हो।"
      ],
      "examples": [
        "MPPGCL के बड़े थर्मल प्लांट्स: <b>श्री सिंगाजी (खंडवा — 2520 MW)</b>, <b>सतपुड़ा (सारनी, बैतूल)</b>, <b>संजय गांधी (बिरसिंहपुर, उमरिया)</b> और <b>अमरकंटक (चचाई, अनूपपुर)</b>।",
        "<b>Pulverized Coal</b> तेज़ी से जलता है क्योंकि कोयले का Surface Area बहुत बढ़ जाता है और कम Excess Air लगती है।"
      ],
      "formulas": [
        "Overall Efficiency: η_overall = η_boiler × η_turbine × η_generator  (लगभग 32% – 38%)",
        "Thermal Efficiency: η_th = η_boiler × η_turbine",
        "Heat Rate = 3600 / η_overall  (kJ/kWh)  [कम Heat Rate = बेहतर प्लांट!]"
      ],
      "trick": "<b>Flue Gas के रास्ते का अचूक कोड — 'B-S-E-A-E-C':</b> <b>B</b>oiler → <b>S</b>uperheater → <b>E</b>conomizer → <b>A</b>ir Preheater → <b>E</b>SP → <b>C</b>himney! (इस क्रम से MPPGCL में सीधे 2 नंबर पक्के हैं!)",
      "examFacts": [
        "थर्मल पावर प्लांट में <b>अधिकतम ऊष्मा हानि (Maximum Heat Loss ~50–55%)</b> हमेशा <b>Condenser</b> में होती है (Chimney में नहीं!)।",
        "<b>ESP (Electrostatic Precipitator)</b> उच्च DC वोल्टेज (30–60 kV) की मदद से Flue Gas से <b>99% Fly Ash</b> हटाता है।",
        "<b>Boiler Feed Pump (BFP)</b> पूरे प्लांट में सबसे अधिक दाब (150–250 bar) पर पानी को बॉयलर में भेजता है।",
        "<b>Coal की गुणवत्ता:</b> भारत के पावर प्लांट्स में मुख्यतः <b>Bituminous / Sub-bituminous Coal</b> (अधिक Ash 35–45%) उपयोग होता है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र 'Maximum Heat Loss' में <b>Chimney</b> टिक कर देते हैं — ग़लत! असली उत्तर हमेशा <b>Condenser</b> है (~50% latent heat loss)।",
        "<b>Trap 2:</b> Flue Gas क्रम में छात्र Economizer को Superheater से पहले रख देते हैं — ग़लत! सबसे गरम गैस पहले <b>Superheater</b> में जाती है, फिर Economizer में।",
        "<b>Trap 3:</b> <b>Deaerator</b> पानी को साफ़ (filter) नहीं करता, बल्कि उसमें घुली <b>Dissolved O₂ & CO₂</b> निकालकर Corrosion रोकता है!"
      ],
      "table": {
        "headers": [
          "उपकरण (Equipment)",
          "स्थान (Location)",
          "मुख्य कार्य (Main Function)"
        ],
        "rows": [
          [
            "Superheater",
            "Furnace के ठीक बाद",
            "Saturated Steam को Superheated बनाना (T↑)"
          ],
          [
            "Economizer",
            "Superheater के बाद",
            "Flue Gas से Feed Water गरम करना (10–12% कोयला बचत)"
          ],
          [
            "Air Preheater",
            "Economizer के बाद",
            "Flue Gas से Combustion Air गरम करना"
          ],
          [
            "ESP",
            "Air Preheater व ID Fan के बीच",
            "Fly Ash को 99% तक रोकना"
          ],
          [
            "Deaerator",
            "LP व HP Heater के बीच",
            "Dissolved O₂ व CO₂ हटाकर Corrosion रोकना"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "Thermal Power Plant में Flue Gas के प्रवाह का सही क्रम क्या है?",
          "opts": [
            "Boiler → Economizer → Superheater → Air Preheater",
            "Boiler → Superheater → Economizer → Air Preheater",
            "Boiler → Air Preheater → Economizer → Superheater",
            "Boiler → ESP → Superheater → Economizer"
          ],
          "ans": 1,
          "exp": "B-S-E-A-E-C: Boiler → Superheater → Economizer → Air Preheater → ESP → Chimney।"
        },
        {
          "q": "तापीय विद्युत संयंत्र (Thermal Power Plant) में सर्वाधिक ऊष्मा की हानि कहाँ होती है?",
          "opts": [
            "Boiler Furnace में",
            "Chimney में",
            "Condenser में",
            "Steam Turbine में"
          ],
          "ans": 2,
          "exp": "Condenser में भाप की गुप्त ऊष्मा (Latent Heat) ठंडे पानी में चली जाती है, जिससे ~50% ऊर्जा नष्ट होती है।"
        },
        {
          "q": "Feed Water से घुली हुई ऑक्सीजन (Dissolved O₂) हटाने के लिए किसका उपयोग किया जाता है?",
          "opts": [
            "Economizer",
            "Deaerator",
            "Superheater",
            "ESP"
          ],
          "ans": 1,
          "exp": "Deaerator पानी को गरम कर घुली O₂ व CO₂ बाहर निकालता है ताकि बॉयलर में जंग (Corrosion) न लगे।"
        }
      ]
    },
    {
      "id": "pp_rankine",
      "title": "Rankine Cycle, Reheat & Regeneration (रैंकिन चक्र)",
      "subtitle": "Ideal Vapour Power Cycle • Efficiency • Work Ratio • Bleeding • SSC",
      "diagram": "rankine",
      "darkMeme": "💀 Rankine Cycle में Pump Work इतना छोटा (1%) होता है कि सब उसे नज़रअंदाज़ कर देते हैं — ठीक वैसे ही जैसे ग्रुप प्रोजेक्ट में उस बेचारे दोस्त को इग्नोर किया जाता है जिसने असली मेहनत की थी, और सारा क्रेडिट Turbine (Group Leader) ले जाता है!",
      "reelHook": "⚡ Reheating से टरबाइन की ज़िंदगी (Blade Life) बचती है क्योंकि नमी घटती है — लेकिन याद रखना, हर बार Reheat करने से Efficiency बढ़े यह ज़रूरी नहीं! यही पेपर का सबसे बड़ा Trap है।",
      "def": "<b>Rankine Cycle (रैंकिन चक्र)</b> सभी भाप विद्युत संयंत्रों (Steam Power Plants) का मानक आदर्श चक्र है। इसमें <b>2 Reversible Adiabatic (Isentropic)</b> और <b>2 Constant Pressure (Isobaric)</b> प्रक्रम होते हैं।",
      "points": [
        "<b>1–2 (Turbine):</b> Isentropic Expansion (s = C) → W_T = h₁ − h₂।",
        "<b>2–3 (Condenser):</b> Constant Pressure Heat Rejection → Q_out = h₂ − h₃।",
        "<b>3–4 (Feed Pump):</b> Isentropic Compression → W_P = h₄ − h₃ = v_f (P₁ − P₂)।",
        "<b>4–1 (Boiler):</b> Constant Pressure Heat Addition → Q_in = h₁ − h₄।",
        "<b>Reheating:</b> हाई प्रेशर टरबाइन से भाप निकालकर दोबारा गरम करना ⇒ <b>Dryness Fraction (x) बढ़ता है</b>, ब्लेड कटाव (Erosion) घटता है, और Work Output बढ़ता है।",
        "<b>Regeneration (Feed Water Heating / Bleeding):</b> टरबाइन से बीच में थोड़ी भाप निकालकर फीड वॉटर गरम करना ⇒ Mean Temp of Heat Addition बढ़ता है ⇒ <b>Thermal Efficiency बढ़ती है</b> (Carnot के करीब)।"
      ],
      "examples": [
        "MPPGCL के 500 MW / 660 MW यूनिट्स में <b>Reheat + 6 से 8 Regenerative Feed Heaters</b> एक साथ उपयोग होते हैं ताकि कोयले की खपत कम से कम रहे।"
      ],
      "formulas": [
        "W_net = W_T − W_P = (h₁ − h₂) − (h₄ − h₃)",
        "η_Rankine = W_net / Q_in = [(h₁ − h₂) − W_P] / (h₁ − h₄)",
        "Work Ratio (WR) = W_net / W_T  (Rankine में ~0.99, जबकि Gas Turbine में कम ~0.4)",
        "Specific Steam Consumption (SSC) = 3600 / W_net  (kg/kWh)",
        "Pump Work: W_P = v_f × (P_boiler − P_condenser)  [kJ/kg, जब P kPa में हो]"
      ],
      "trick": "<b>दक्षता (η) बढ़ाने का 3-अक्षर मंत्र — 'B↑ C↓ S↑':</b> <b>B</b>oiler Pressure बढ़ाओ, <b>C</b>ondenser Pressure घटाओ, <b>S</b>uperheat बढ़ाओ — तीनों से η बढ़ेगी! <br/>(सावधान: Boiler Pressure बढ़ाने से नमी बढ़ती है, इसलिए Reheat करना पड़ता है!)",
      "examFacts": [
        "Carnot Cycle को Steam Plant में इसलिए नहीं अपनाते क्योंकि गीली भाप को Compress करने में <b>Pump Work बहुत अधिक</b> लगता है और Compressor का आकार विशाल हो जाता है।",
        "<b>Regeneration</b> करने से <b>Efficiency हमेशा बढ़ती है</b>, लेकिन प्रति kg भाप <b>Net Work Output घटता है</b> (SSC बढ़ता है)।",
        "यदि अनंत (Infinite) Feed Water Heaters लगा दें, तो Regenerative Rankine की Efficiency <b>Carnot Cycle के बराबर</b> हो जाती है।"
      ],
      "numericals": [
        {
          "q": "एक Rankine Cycle में Turbine Work = 920 kJ/kg, Pump Work = 20 kJ/kg और Boiler Heat Input = 2700 kJ/kg है। Cycle Efficiency और SSC ज्ञात करें।",
          "given": "W_T = 920 kJ/kg, W_P = 20 kJ/kg, Q_in = 2700 kJ/kg",
          "formula": "W_net = W_T − W_P ;  η = (W_net / Q_in)×100 ;  SSC = 3600 / W_net",
          "sol": "W_net = 920 − 20 = 900 kJ/kg.  η = (900 / 2700)×100 = 33.33%.  SSC = 3600 / 900 = 4 kg/kWh",
          "ans": "η = 33.33% तथा SSC = 4 kg/kWh"
        },
        {
          "q": "Boiler Pressure 50 bar और Condenser Pressure 0.1 bar पर Feed Pump Work निकालें (v_f = 0.001 m³/kg)।",
          "given": "P₁ = 5000 kPa, P₂ = 10 kPa, v_f = 0.001 m³/kg",
          "formula": "W_P = v_f × (P₁ − P₂)",
          "sol": "W_P = 0.001 × (5000 − 10) = 4.99 kJ/kg ≈ 5 kJ/kg",
          "ans": "4.99 kJ/kg"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र समझते हैं कि <b>Regeneration</b> से Work Output बढ़ता है — ग़लत! Regeneration से <b>Efficiency बढ़ती है</b>, लेकिन <b>Work Output घटता है</b> (क्योंकि भाप पहले ही निकाल ली जाती है)।",
        "<b>Trap 2:</b> SSC निकालते समय <b>3600 / W_net</b> में W_net को <b>kJ/kg</b> में ही रखना है (J/kg में नहीं)!"
      ],
      "mcqs": [
        {
          "q": "Rankine Cycle में कौन-कौन से प्रक्रम (Processes) होते हैं?",
          "opts": [
            "2 Isothermal + 2 Isobaric",
            "2 Isentropic + 2 Isobaric",
            "2 Isentropic + 2 Isochoric",
            "2 Adiabatic + 2 Isothermal"
          ],
          "ans": 1,
          "exp": "Rankine Cycle में 2 Isentropic (Turbine & Pump) और 2 Constant Pressure (Boiler & Condenser) प्रक्रम होते हैं।"
        },
        {
          "q": "Steam Power Plant में Regeneration (Feed Water Heating) करने से क्या होता है?",
          "opts": [
            "Efficiency घटती है, Work बढ़ता है",
            "Efficiency बढ़ती है, लेकिन प्रति kg Work घटता है",
            "दोनों घटते हैं",
            "कोई बदलाव नहीं"
          ],
          "ans": 1,
          "exp": "Regeneration से Mean Temp of Heat Addition बढ़ता है जिससे η बढ़ती है, पर Bleeding के कारण प्रति kg Work घटता है।"
        },
        {
          "q": "यदि Rankine Cycle में W_net = 900 kJ/kg हो, तो Specific Steam Consumption (SSC) कितना होगा?",
          "opts": [
            "2 kg/kWh",
            "4 kg/kWh",
            "3.6 kg/kWh",
            "9 kg/kWh"
          ],
          "ans": 1,
          "exp": "SSC = 3600 / W_net = 3600 / 900 = 4 kg/kWh।"
        }
      ]
    },
    {
      "id": "pp_boilers",
      "title": "Steam Boilers, High-Pressure Boilers, Mountings & Accessories",
      "subtitle": "Fire-Tube vs Water-Tube • Benson, La-Mont, Loeffler • IBR Rules",
      "diagram": "boiler",
      "darkMeme": "💀 Fire-Tube Boiler में आग अंदर और पानी बाहर होता है, Water-Tube में पानी अंदर और आग बाहर — और हम बेरोज़गार इंजीनियर्स में 'अंदर भी आग (टेंशन) है और बाहर से भी समाज की आग है', यानी हम Supercritical Benson Boiler बन चुके हैं, बस Drum (सब्र) गायब है!",
      "reelHook": "🚨 Exam Reality: Benson Boiler में Steam Drum नहीं होता क्योंकि 221.2 bar के ऊपर पानी बिना उबले सीधे भाप बन जाता है — जैसे ज़्यादा प्रेशर पड़ने पर इंसान बिना रोए सीधे 'ठीक है भाई' बोल देता है!",
      "def": "<b>Steam Boiler</b> एक बंद दाब पात्र है जो ईंधन जलाकर पानी को उच्च दाब की भाप में बदलता है। <b>IBR (Indian Boiler Regulation)</b> के अनुसार इसका आयतन <b>22.75 लीटर</b> से अधिक होता है।",
      "points": [
        "<b>Fire-Tube Boiler (Low Pressure < 25 bar):</b> धुआँ ट्यूब के अंदर, पानी बाहर — <b>Cochran</b> (Vertical), <b>Lancashire</b> (2 Fire Tubes), <b>Cornish</b> (1 Fire Tube), <b>Locomotive</b>, <b>Scotch Marine</b>।",
        "<b>Water-Tube Boiler (High Pressure > 80 bar):</b> पानी ट्यूब के अंदर, आग बाहर — <b>Babcock & Wilcox</b> (Natural Circulation, 15° Inclined Tubes), <b>Stirling</b>, <b>La-Mont</b>, <b>Benson</b>, <b>Loeffler</b>, <b>Velox</b>।",
        "<b>High Pressure Forced Circulation Boilers:</b><br/>• <b>Benson:</b> Supercritical (>221.2 bar), Once-Through, <b>कोई Steam Drum नहीं</b> (हल्का, तेज़ स्टार्ट)।<br/>• <b>La-Mont:</b> Centrifugal Pump द्वारा Forced Circulation (130 bar)।<br/>• <b>Loeffler:</b> पहले से सुपरहीटेड भाप द्वारा पानी वाष्पित करना (नमक/Scale रोकने हेतु)।<br/>• <b>Velox:</b> Gas Turbine द्वारा Pressurized Combustion (Supersonic गैस वेग!)।",
        "<b>Boiler Mountings (सुरक्षा हेतु अनिवार्य — 7 मुख्य):</b> Safety Valve, Water Level Indicator (2 नग), Pressure Gauge, Fusible Plug, Blow-off Cock, Feed Check Valve, Steam Stop Valve।",
        "<b>Boiler Accessories (दक्षता हेतु वैकल्पिक):</b> Economizer, Superheater, Air Preheater, Feed Pump, Steam Injector, Steam Separator।"
      ],
      "examples": [
        "<b>Fusible Plug</b> (Gunmetal बॉडी + Tin/Lead का कम गलनांक वाला प्लग) बॉयलर में पानी का स्तर गिरने पर खुद पिघलकर आग बुझा देता है और बॉयलर फटने से बचाता है।"
      ],
      "formulas": [
        "Equivalent Evaporation: m_e = m_a · (h − h_f1) / 2257  (2257 kJ/kg = 100°C पर पानी की गुप्त ऊष्मा)",
        "Factor of Evaporation: F_e = (h − h_f1) / 2257  (हमेशा > 1)",
        "Boiler Efficiency: η_b = [m_a · (h − h_f1)] / (m_f · CV)"
      ],
      "trick": "<b>Fire-Tube रटने की देसी ट्रिक — 'Simple C-C-L-L':</b> <b>S</b>cotch Marine, <b>C</b>ochran, <b>C</b>ornish, <b>L</b>ancashire, <b>L</b>ocomotive — बाक़ी दुनिया के सभी बॉयलर <b>Water-Tube</b> हैं! <br/><b>Mounting vs Accessory:</b> जान बचाए = <b>Mounting</b> | कोयला/पैसा बचाए = <b>Accessory</b>!",
      "examFacts": [
        "<b>Lancashire Boiler</b> में 2 अंदरूनी फायर ट्यूब और <b>Cornish Boiler</b> में केवल 1 फायर ट्यूब होती है।",
        "<b>Feed Check Valve</b> एक Non-Return Valve (NRV) है जो पानी को केवल बॉयलर के अंदर जाने देता है, वापस नहीं आने देता।",
        "<b>Blow-off Cock</b> बॉयलर के सबसे निचले बिंदु पर लगा होता है — कीचड़/तलछट (Mud/Sludge) बाहर निकालने हेतु।",
        "<b>Dead Weight Safety Valve</b> केवल Stationary बॉयलर में और <b>Spring Loaded Safety Valve</b> (Ramsbottom) Locomotive (चलते) बॉयलर में लगता है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Steam Injector</b> या <b>Feed Pump</b> को Mounting समझ लेते हैं — ग़लत! ये दोनों <b>Accessories</b> हैं। (जबकि <b>Feed Check Valve</b> एक Mounting है!)",
        "<b>Trap 2:</b> <b>Babcock & Wilcox</b> एक Water-Tube बॉयलर है, लेकिन इसमें <b>Natural Circulation</b> होता है (Forced नहीं!)।",
        "<b>Trap 3:</b> <b>Cornish</b> में 1 और <b>Lancashire</b> में 2 Fire Tubes होती हैं — उल्टा मत करना!"
      ],
      "table": {
        "headers": [
          "High Pressure Boiler",
          "खास पहचान (Exam Keyword)",
          "Circulation"
        ],
        "rows": [
          [
            "Benson Boiler",
            "NO Steam Drum • Supercritical (>221.2 bar)",
            "Forced (Once-through)"
          ],
          [
            "La-Mont Boiler",
            "Centrifugal Pump • ~130 bar",
            "Forced Circulation"
          ],
          [
            "Loeffler Boiler",
            "Superheated steam से पानी उबालना (No Salt Scale)",
            "Forced Circulation"
          ],
          [
            "Velox Boiler",
            "Gas Turbine • Supersonic flue gas velocity",
            "Forced Circulation"
          ],
          [
            "Babcock & Wilcox",
            "15° झुकी हुई Water Tubes • Stationary",
            "Natural Circulation"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "निम्न में से किस बॉयलर में Steam Drum नहीं होता है?",
          "opts": [
            "La-Mont Boiler",
            "Benson Boiler",
            "Loeffler Boiler",
            "Stirling Boiler"
          ],
          "ans": 1,
          "exp": "Benson Boiler Supercritical (>221.2 bar) Once-Through बॉयलर है जिसमें Steam Drum नहीं होता।"
        },
        {
          "q": "निम्न में से कौन-सा Boiler Mounting का उदाहरण है?",
          "opts": [
            "Economizer",
            "Air Preheater",
            "Feed Check Valve",
            "Steam Injector"
          ],
          "ans": 2,
          "exp": "Feed Check Valve सुरक्षा के लिए अनिवार्य Mounting है, जबकि बाकी तीनों Accessories हैं।"
        },
        {
          "q": "Locomotive (रेल इंजन) बॉयलर में किस प्रकार का Safety Valve उपयोग होता है?",
          "opts": [
            "Dead Weight Safety Valve",
            "Lever Safety Valve",
            "Spring Loaded (Ramsbottom) Safety Valve",
            "High Steam Low Water Valve"
          ],
          "ans": 2,
          "exp": "चलते हुए बॉयलर (Locomotive/Marine) में झटकों के कारण Dead Weight काम नहीं करता, इसलिए Spring Loaded Safety Valve लगता है।"
        }
      ]
    },
    {
      "id": "pp_steam_turbines",
      "title": "Steam Turbines — Impulse, Reaction, Compounding & Governing",
      "subtitle": "De-Laval, Parsons (R=0.5) • Curtis & Rateau • Nozzle vs Throttle Governing",
      "diagram": "turbine_impulse_reaction",
      "darkMeme": "💀 Impulse Turbine (De-Laval) 30,000 RPM पर पागलों की तरह घूमती है और Compounding से उसकी स्पीड कंट्रोल करनी पड़ती है — ठीक वैसे ही जैसे मोटिवेशन वीडियो देखकर हम पहले दिन 18 घंटे पढ़ने का टाइमटेबल बनाते हैं, और दूसरे दिन Compounding (नींद) सब शांत कर देती है!",
      "reelHook": "⚔️ Impulse = सारा Pressure Drop सिर्फ़ Nozzle में (Moving blade में P=Const) | Reaction (Parsons) = 50% Fixed + 50% Moving! यानी जो सारा काम खुद करे वो Impulse, जो 50-50 बाँटे वो Parsons!",
      "def": "<b>Steam Turbine</b> उच्च दाब की भाप की तापीय ऊर्जा को नोज़ल/ब्लेड्स के माध्यम से गतिज ऊर्जा और फिर रोटर पर यांत्रिक घूर्णी कार्य में परिवर्तित करती है।",
      "points": [
        "<b>Impulse Turbine (De-Laval):</b> पूरा Pressure Drop केवल <b>Nozzle</b> में होता है; Moving Blades में दाब नियत (P = C) रहता है। <b>Degree of Reaction (R) = 0</b>।",
        "<b>Reaction Turbine (Parsons):</b> दाब गिरावट Fixed (Guide) और Moving Blades <b>दोनों</b> में होती है। Parsons के लिए <b>R = 0.5 (50% Reaction)</b> तथा ब्लेड सममित (Symmetrical: α = β₂, θ = φ) होते हैं।",
        "<b>Compounding (रोटर RPM घटाने हेतु):</b><br/>• <b>Velocity Compounding (Curtis):</b> 1 सेट Nozzle + 2–3 सेट Moving Blades (सस्ता, कम दक्षता)।<br/>• <b>Pressure Compounding (Rateau / Zoelly):</b> कई Pressure Stages — प्रत्येक में 1 Nozzle + 1 Moving Blade (अधिक दक्षता)।<br/>• <b>Pressure-Velocity Compounding:</b> दोनों का मिश्रण।",
        "<b>Steam Turbine Governing (स्पीड कंट्रोल):</b> <b>Throttle Governing</b> (छोटी टरबाइन, Part-load पर खराब), <b>Nozzle Control Governing</b> (मध्यम/बड़ी टरबाइन — Part-load पर उत्तम), <b>By-pass Governing</b> (अचानक Overload झेलने हेतु)।"
      ],
      "examples": [
        "बड़े 500 MW थर्मल प्लांट में HP Stage में <b>Impulse</b> और IP/LP Stages में <b>Reaction</b> ब्लेड्स उपयोग होते हैं।"
      ],
      "formulas": [
        "Degree of Reaction: R = Δh_moving / (Δh_fixed + Δh_moving)  [Impulse = 0 ; Parsons = 0.5]",
        "Optimum Blade Speed Ratio (ρ = u/V₁): Impulse = (cos α)/2  |  Parsons Reaction = cos α",
        "Max Blade Efficiency: Impulse = cos²α  |  Parsons Reaction = (2 cos²α) / (1 + cos²α)",
        "Reheat Factor (RF) = Cumulative Enthalpy Drop / Isentropic Enthalpy Drop  (हमेशा > 1, लगभग 1.02–1.06)"
      ],
      "trick": "<b>Compounding का 2-सेकंड कोड — 'Cu-Ve, Ra-Pre':</b> <b>Cu</b>rtis = <b>Ve</b>locity Compounding | <b>Ra</b>teau = <b>Pre</b>ssure Compounding! <br/>और <b>Reheat Factor हमेशा > 1</b> होता है!",
      "examFacts": [
        "<b>Critical Pressure Ratio (Steam Nozzle):</b> Saturated Steam के लिए <b>0.577</b> और Superheated Steam के लिए <b>0.546</b> होता है (इसी पर Maximum Discharge / Choked Flow मिलता है)।",
        "<b>Supersaturated (Metastable) Flow</b> में नोज़ल से भाप का Discharge बढ़ता है और Enthalpy Drop घटता है।",
        "<b>Bleeding</b> का उपयोग Feed Water Heating (Regeneration) के लिए होता है।"
      ],
      "numericals": [
        {
          "q": "एक Single-Stage Impulse Turbine का Nozzle Angle α = 20° (cos 20° = 0.94) है। इसकी Maximum Blade Efficiency और Optimum Speed Ratio निकालें।",
          "given": "α = 20°, cos 20° = 0.94",
          "formula": "ρ_opt = (cos α)/2  ;  η_max = cos²α",
          "sol": "ρ_opt = 0.94 / 2 = 0.47.  η_max = (0.94)² = 0.8836 = 88.36%",
          "ans": "ρ_opt = 0.47, η_max = 88.36%"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र Parsons Reaction के लिए R = 1 टिक कर देते हैं — ग़लत! Pure Reaction में R = 1 (Hero's Turbine), लेकिन <b>Parsons Reaction में R = 0.5 (50%)</b> होता है!",
        "<b>Trap 2:</b> <b>Reheat Factor</b> हमेशा <b>1 से बड़ा (> 1)</b> होता है, जबकि Stage Efficiency हमेशा 1 से छोटी होती है।"
      ],
      "mcqs": [
        {
          "q": "Parsons Steam Turbine के लिए Degree of Reaction (R) का मान कितना होता है?",
          "opts": [
            "0",
            "0.5",
            "0.75",
            "1.0"
          ],
          "ans": 1,
          "exp": "Parsons एक 50% Reaction Turbine है जिसमें आधा दाब ड्रॉप Fixed और आधा Moving ब्लेड्स में होता है (R = 0.5)।"
        },
        {
          "q": "Velocity Compounded Impulse Turbine का प्रसिद्ध उदाहरण कौन-सा है?",
          "opts": [
            "Rateau Turbine",
            "Curtis Turbine",
            "Parsons Turbine",
            "Kaplan Turbine"
          ],
          "ans": 1,
          "exp": "ट्रिक Cu-Ve, Ra-Pre: Curtis = Velocity Compounding और Rateau = Pressure Compounding।"
        },
        {
          "q": "Superheated Steam के लिए Nozzle में Critical Pressure Ratio (P₂/P₁) कितना होता है?",
          "opts": [
            "0.528",
            "0.546",
            "0.577",
            "0.680"
          ],
          "ans": 1,
          "exp": "Air = 0.528, Superheated Steam = 0.546, और Dry Saturated Steam = 0.577।"
        }
      ]
    },
    {
      "id": "pp_condensers",
      "title": "Condensers, Cooling Towers & Boiler Draught (कंडेंसर व ड्राफ्ट)",
      "subtitle": "Surface vs Jet Condenser • Vacuum Efficiency • FD, ID & Balanced Draught",
      "diagram": "condenser",
      "darkMeme": "💀 Surface Condenser में भाप और ठंडा पानी कभी आपस में मिक्स नहीं होते, बस दूर से Heat exchange करके अलग हो जाते हैं — बिल्कुल आजकल के Situationships की तरह, कोई Commitment (Mixing) नहीं, बस ऊर्जा (Heat) खींच ली!",
      "reelHook": "🔥 FD Fan ठंडी हवा धकेलता है (कम बिजली), ID Fan गरम धुआँ खींचता है (ज़्यादा बिजली) — इसलिए बड़े पावर प्लांट्स में Balanced Draught (FD + ID दोनों) लगता है!",
      "def": "<b>Steam Condenser</b> टरबाइन के निकास पर वैक्यूम (Vacuum) बनाकर भाप को शुद्ध पानी (Condensate) में बदलता है। <b>Boiler Draught</b> भट्ठी में हवा के प्रवाह और चिमनी से धुआँ निकालने हेतु बनाया गया दाब अंतर है।",
      "points": [
        "<b>Surface Condenser (Non-Mixing):</b> भाप और कूलिंग वॉटर नहीं मिलते — 100% शुद्ध Condensate दोबारा बॉयलर में जाता है। सभी बड़े थर्मल पावर प्लांट्स में यही उपयोग होता है।",
        "<b>Jet Condenser (Mixing Type):</b> भाप व ठंडा पानी सीधे मिलते हैं — सस्ता है लेकिन Condensate बॉयलर में सीधे उपयोग नहीं हो सकता।",
        "<b>Air Extraction:</b> कंडेंसर में हवा के रिसाव से वैक्यूम गिरता है — इसे <b>Edward Air Pump</b> या <b>Steam Jet Ejector</b> से बाहर निकाला जाता है।",
        "<b>Cooling Tower:</b> <b>Natural Draught (Hyperbolic)</b> — बड़े पावर प्लांट्स में; <b>Mechanical Draught (Forced/Induced)</b>। <b>Approach = Cold Water Temp − WBT</b>, <b>Range = Hot Water Temp − Cold Water Temp</b>।",
        "<b>Draught के प्रकार:</b> Natural (Chimney), Forced (FD Fan — भट्ठी में +ve दाब), Induced (ID Fan — चिमनी के पास, −ve दाब), <b>Balanced Draught (FD + ID दोनों — सर्वश्रेष्ठ!)</b>।"
      ],
      "examples": [
        "थर्मल पावर प्लांट के विशाल Hyperbolic Towers चिमनी नहीं, बल्कि <b>Natural Draught Cooling Towers</b> होते हैं।"
      ],
      "formulas": [
        "Vacuum Efficiency: η_v = Actual Vacuum / Ideal Vacuum = P_vac / (P_baro − P_sat)",
        "Condenser Efficiency: η_c = (t_wo − t_wi) / (t_s − t_wi)",
        "Cooling Tower Range = T_in − T_out  |  Approach = T_out − WBT  (Approach शून्य नहीं हो सकता!)",
        "Max Discharge through Chimney: H_g = H  ⇒  T_g / T_a = 2(m + 1) / m"
      ],
      "trick": "<b>FD vs ID Fan की 1-लाइन ट्रिक:</b> <b>F</b>D = <b>F</b>ront (ठंडी हवा, कम पावर, आग बाहर आने का खतरा) | <b>I</b>D = <b>I</b>nside से बाहर (गरम धुआँ, ज़्यादा पावर) | <b>Balanced = FD + ID</b> (भट्ठी में हल्का सा Negative Pressure)!",
      "examFacts": [
        "कंडेंसर में <b>Air Leakage (हवा का रिसाव)</b> होने से वैक्यूम घटता है, Heat Transfer कम होता है और Condensate का Under-cooling बढ़ता है।",
        "<b>Chimney (Natural Draught)</b> की Thermal Efficiency बहुत कम (<b>< 1%</b>) होती है, और इसमें कोई Moving Part नहीं होता।",
        "Cooling Tower में पानी को न्यूनतम <b>Wet Bulb Temperature (WBT)</b> तक ही ठंडा किया जा सकता है (उससे नीचे कभी नहीं)।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Range</b> और <b>Approach</b> में कंफ्यूज़ हो जाते हैं — याद रखो: <b>Range = पानी का अंतर (T_in − T_out)</b>, <b>Approach = पानी और हवा के WBT का अंतर (T_out − WBT)</b>।",
        "<b>Trap 2:</b> <b>ID Fan</b> हमेशा <b>FD Fan से ज़्यादा Power</b> लेता है क्योंकि उसे गरम (ज़्यादा आयतन वाली) फ्लू गैस खींचनी पड़ती है!"
      ],
      "table": {
        "headers": [
          "तुलना (Parameter)",
          "Forced Draught (FD)",
          "Induced Draught (ID)",
          "Balanced Draught"
        ],
        "rows": [
          [
            "स्थान (Position)",
            "Furnace के पहले",
            "Chimney के पहले",
            "दोनों जगह (FD + ID)"
          ],
          [
            "हवा/गैस का तापमान",
            "ठंडी वायु (कम आयतन)",
            "गरम धुआँ (अधिक आयतन)",
            "मिश्रित"
          ],
          [
            "आवश्यक पावर",
            "कम",
            "अधिक",
            "संतुलित"
          ],
          [
            "भट्ठी में दाब",
            "Positive (> atm)",
            "Negative (< atm)",
            "हल्का Negative (सबसे सुरक्षित)"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "Cooling Tower में पानी को सैद्धांतिक रूप से किस न्यूनतम तापमान तक ठंडा किया जा सकता है?",
          "opts": [
            "Dry Bulb Temp (DBT)",
            "Wet Bulb Temp (WBT)",
            "Dew Point Temp (DPT)",
            "0°C"
          ],
          "ans": 1,
          "exp": "Cooling Tower वाष्पीकरण (Evaporative Cooling) पर कार्य करता है, इसलिए पानी अधिकतम हवा के WBT तक ही ठंडा हो सकता है।"
        },
        {
          "q": "ID Fan को समान मात्रा में गैस संभालने के लिए FD Fan की तुलना में अधिक पावर क्यों लगती है?",
          "opts": [
            "क्योंकि ID Fan छोटा होता है",
            "क्योंकि गरम Flue Gas का Specific Volume अधिक होता है",
            "क्योंकि ID Fan उल्टा घूमता है",
            "क्योंकि धुआँ हल्का होता है"
          ],
          "ans": 1,
          "exp": "गरम फ्लू गैस का आयतन (Volume) ठंडी हवा की तुलना में बहुत अधिक होता है, इसलिए ID Fan को ज़्यादा कार्य करना पड़ता है।"
        },
        {
          "q": "बड़े थर्मल पावर प्लांट्स में किस प्रकार का Condenser उपयोग किया जाता है?",
          "opts": [
            "Low Level Jet",
            "Barometric Jet",
            "Surface Condenser",
            "Ejector Condenser"
          ],
          "ans": 2,
          "exp": "Surface Condenser में शुद्ध Condensate प्राप्त होता है जिसे बिना बर्बाद किए सीधे बॉयलर में पुनः भेजा जाता है।"
        }
      ]
    },
    {
      "id": "pp_hydro_nuclear",
      "title": "Hydro, Nuclear & Gas Power Plants (जल, परमाणु व गैस संयंत्र)",
      "subtitle": "Penstock, Surge Tank • Moderator, Control Rods, FBR • Brayton Cycle",
      "diagram": "mp_power_map",
      "darkMeme": "💀 Nuclear Reactor में Control Rods (Cadmium/Boron) अतिरिक्त न्यूट्रॉन सोखकर धमाका रोकती हैं — ठीक वैसे ही जैसे पापा की एक घूरती नज़र घर में चल रहे सारे फालतू नाटक और चेन-रिएक्शन को 1 सेकंड में शांत कर देती है!",
      "reelHook": "🚨 Exam Favorite: Fast Breeder Reactor (FBR) में कोई Moderator नहीं होता और Liquid Sodium कूलेंट होता है — यह जितना ईंधन खाता है, उससे ज़्यादा नया ईंधन पैदा कर देता है!",
      "def": "थर्मल के अतिरिक्त <b>Hydroelectric</b> (स्थितिज ऊर्जा → विद्युत), <b>Nuclear</b> (नाभिकीय विखंडन → ऊष्मा → विद्युत) और <b>Gas Turbine</b> (Brayton Cycle) आधुनिक ग्रिड के प्रमुख संयंत्र हैं।",
      "points": [
        "<b>Hydro Power Plant:</b> Reservoir → Dam → Trash Rack → <b>Penstock</b> (हाई प्रेशर स्टील/कंक्रीट पाइप) → <b>Surge Tank</b> (Water Hammer से बचाव) → Turbine → <b>Draft Tube</b> → Tail Race।",
        "<b>Nuclear Reactor के 5 मुख्य अंग:</b><br/>1) <b>Fuel (Fissile):</b> U-235, U-233, Pu-239 (Fertile: U-238, Th-232)।<br/>2) <b>Moderator (न्यूट्रॉन धीमे करने हेतु):</b> Heavy Water (D₂O), Graphite, Light Water, Beryllium।<br/>3) <b>Control Rods (न्यूट्रॉन सोखने हेतु):</b> <b>Cadmium (Cd)</b>, <b>Boron (B)</b>, Hafnium।<br/>4) <b>Coolant:</b> H₂O, D₂O, CO₂, Liquid Sodium (Na — FBR में)।<br/>5) <b>Biological Shielding:</b> Concrete + Lead (रेडिएशन रोकने हेतु)।",
        "<b>Gas Turbine (Brayton Cycle):</b> Compressor + Combustion Chamber + Turbine। <b>Intercooling</b> (Compressor Work घटाता है), <b>Reheating</b> (Turbine Work बढ़ाता है), <b>Regeneration</b> (Efficiency बढ़ाता है)।"
      ],
      "examples": [
        "भारत में <b>PFBR (Prototype Fast Breeder Reactor)</b> कलपक्कम (तमिलनाडु) में है और MP का पहला जल विद्युत केंद्र <b>गांधी सागर (चंबल नदी, 1960)</b> है।"
      ],
      "formulas": [
        "Hydro Power: P = η · ρ · g · Q · H  (Watts)",
        "Brayton Cycle Efficiency: η = 1 − [ 1 / r_p^((γ−1)/γ) ]",
        "Optimum Pressure Ratio (Max Work): r_p = (T_max / T_min)^(γ / [2(γ−1)])"
      ],
      "trick": "<b>Nuclear के 3 पक्के सवाल — 'Mo-DG, Co-BC, FBR-NoMo':</b> <b>Mo</b>derator = <b>D</b>₂O/<b>G</b>raphite | <b>Co</b>ntrol Rod = <b>B</b>oron/<b>C</b>admium | <b>FBR</b> = <b>No</b> Moderator (Liquid Sodium Coolant)!",
      "examFacts": [
        "<b>CANDU (Pressurized Heavy Water Reactor — PHWR)</b> में <b>Natural Uranium</b> ईंधन के रूप में और Heavy Water (D₂O) Moderator व Coolant दोनों के रूप में उपयोग होता है।",
        "<b>Surge Tank</b> को हमेशा Penstock और Turbine के बीच (पावर हाउस के नज़दीक) लगाया जाता है।",
        "Gas Turbine में <b>Work Ratio कम (~0.35–0.45)</b> होता है क्योंकि टरबाइन की 55–65% पावर कंप्रेसर चलाने में खर्च हो जाती है!"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>U-238</b> या <b>Thorium-232</b> को Fissile ईंधन मान लेते हैं — ग़लत! ये <b>Fertile Materials</b> हैं; Fissile केवल <b>U-235, U-233, Pu-239</b> हैं!",
        "<b>Trap 2:</b> Gas Turbine में <b>Intercooling</b> व <b>Reheating</b> से Work Output बढ़ता है, लेकिन <b>Thermal Efficiency घटती है</b> (जब तक Regeneration न लगाया जाए)!"
      ],
      "table": {
        "headers": [
          "Reactor Type",
          "Fuel",
          "Moderator",
          "Coolant"
        ],
        "rows": [
          [
            "PWR / BWR",
            "Enriched Uranium",
            "Ordinary Water (H₂O)",
            "Ordinary Water (H₂O)"
          ],
          [
            "CANDU (PHWR)",
            "Natural Uranium",
            "Heavy Water (D₂O)",
            "Heavy Water (D₂O)"
          ],
          [
            "Gas Cooled (GCR)",
            "Natural Uranium",
            "Graphite",
            "CO₂ / Helium"
          ],
          [
            "Fast Breeder (FBR)",
            "Pu-239 + U-238",
            "NONE (कोई नहीं!)",
            "Liquid Sodium (Na)"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "Nuclear Reactor में तेज़ न्यूट्रॉनों को धीमा (Thermal Neutrons) करने का कार्य कौन करता है?",
          "opts": [
            "Control Rods",
            "Moderator (D₂O / Graphite)",
            "Coolant",
            "Shielding"
          ],
          "ans": 1,
          "exp": "Moderator न्यूट्रॉनों की गति धीमी करता है, जबकि Control Rods (Cd/B) अतिरिक्त न्यूट्रॉन सोखती हैं।"
        },
        {
          "q": "निम्न में से कौन-सा एक Fertile Material (उर्वर पदार्थ) है?",
          "opts": [
            "U-235",
            "Pu-239",
            "Th-232 (थोरियम)",
            "U-233"
          ],
          "ans": 2,
          "exp": "Th-232 और U-238 Fertile Materials हैं जो न्यूट्रॉन सोखकर क्रमशः U-233 और Pu-239 (Fissile) में बदलते हैं।"
        },
        {
          "q": "Hydro Power Plant में Water Hammer से Penstock की सुरक्षा कौन करता है?",
          "opts": [
            "Trash Rack",
            "Surge Tank",
            "Draft Tube",
            "Spillway"
          ],
          "ans": 1,
          "exp": "Surge Tank अचानक वॉल्व बंद होने पर बनने वाली उच्च दाब तरंग (Water Hammer) को सोख लेता है।"
        }
      ]
    },
    {
      "id": "pp_economics",
      "title": "Power Plant Economics — Load, Demand & Diversity Factors (संयंत्र अर्थशास्त्र)",
      "subtitle": "Load Curve • Load Factor • Diversity Factor (>1) • Base vs Peak Load",
      "diagram": "thermal_plant",
      "darkMeme": "💀 Diversity Factor हमेशा 1 से बड़ा (> 1) होता है क्योंकि सब लोग एक ही समय पर सारा लोड नहीं चलाते — ठीक वैसे ही जैसे कॉलेज के सारे दोस्त एक साथ नोट्स नहीं माँगते, वरना बेचारे टॉपर का सिस्टम क्रैश हो जाए!",
      "reelHook": "🎯 MPPGCL JE का सबसे प्यारा 1-लाइनर: Diversity Factor हमेशा > 1 होता है, जबकि Load Factor, Demand Factor और Plant Capacity Factor हमेशा ≤ 1 होते हैं!",
      "def": "<b>Power Plant Economics</b> बिजली उत्पादन की लागत कम रखने और ग्रिड की माँग (Load) के अनुसार संयंत्रों की क्षमता व दक्षता का विश्लेषण करता है।",
      "points": [
        "<b>Connected Load:</b> उपभोक्ताओं के घर में लगे सभी उपकरणों की कुल रेटिंग का योग।",
        "<b>Demand Factor (≤ 1):</b> Maximum Demand ÷ Connected Load।",
        "<b>Load Factor (≤ 1):</b> Average Load ÷ Maximum Demand। <b>उच्च Load Factor = सस्ती बिजली!</b>",
        "<b>Diversity Factor (हमेशा > 1):</b> सभी उपभोक्ताओं की व्यक्तिगत Max Demands का योग ÷ पूरे स्टेशन की Max Demand। <b>अधिक Diversity Factor = प्लांट की लागत कम!</b>",
        "<b>Plant Capacity Factor (PCF):</b> Average Load ÷ Installed Plant Capacity। <b>Reserve Capacity = Plant Capacity − Max Demand</b>।",
        "<b>Base Load Plants</b> (लगातार 24×7 चलते हैं): Nuclear, Large Thermal, Run-of-river Hydro। <b>Peak Load Plants</b> (अचानक ज़्यादा माँग पर): Gas Turbine, Diesel, Pumped Storage Hydro।"
      ],
      "examples": [
        "गर्मियों में शाम 7 से रात 11 बजे तक AC व लाइट एक साथ चलते हैं — यह <b>Peak Load</b> है; रात 2 से सुबह 5 बजे का न्यूनतम लोड <b>Base Load</b> कहलाता है।"
      ],
      "formulas": [
        "Load Factor (LF) = Average Load / Maximum Demand  (हमेशा ≤ 1)",
        "Demand Factor (DF) = Maximum Demand / Connected Load  (हमेशा ≤ 1)",
        "Diversity Factor = (Sum of Individual Max Demands) / (Max Demand on Station)  (हमेशा > 1!)",
        "Plant Capacity Factor (PCF) = Average Load / Installed Capacity",
        "Plant Use Factor = Energy Generated / (Plant Capacity × Operating Hours)",
        "Reserve Capacity = Installed Capacity − Maximum Demand  |  PCF = LF × (Max Demand / Capacity)"
      ],
      "trick": "<b>'> 1' बनाम '< 1' की 1-सेकंड ट्रिक:</b> पूरी Power Plant Economics में केवल <b>Diversity Factor</b> ही <b>हमेशा 1 से बड़ा (> 1)</b> होता है — बाकी सब (Load, Demand, Capacity Factor) <b>≤ 1</b> होते हैं!",
      "examFacts": [
        "<b>Load Curve (Load vs Time)</b> के नीचे का क्षेत्रफल <b>कुल उत्पन्न ऊर्जा (Total kWh)</b> दर्शाता है।",
        "Load Factor जितना <b>अधिक (1 के करीब)</b> होगा, प्रति यूनिट बिजली उत्पादन की लागत उतनी ही <b>कम</b> होगी।",
        "<b>Nuclear Power Plant</b> को हमेशा <b>Base Load</b> पर चलाया जाता है क्योंकि इसकी Initial Cost बहुत ज़्यादा और Running Cost बहुत कम होती है।"
      ],
      "numericals": [
        {
          "q": "एक पावर प्लांट की Installed Capacity = 100 MW, Maximum Demand = 80 MW और Average Load = 60 MW है। Load Factor, Plant Capacity Factor और Reserve Capacity ज्ञात करें।",
          "given": "Capacity = 100 MW, Max Demand = 80 MW, Avg Load = 60 MW",
          "formula": "LF = Avg / Max ;  PCF = Avg / Cap ;  Reserve = Cap − Max",
          "sol": "LF = 60/80 = 0.75 (75%).  PCF = 60/100 = 0.60 (60%).  Reserve Capacity = 100 − 80 = 20 MW",
          "ans": "LF = 75%, PCF = 60%, Reserve = 20 MW"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> <b>Reserve Capacity</b> हमेशा (Installed Capacity − Maximum Demand) होती है, (Capacity − Average Load) नहीं!",
        "<b>Trap 2:</b> Load Factor बढ़ने से प्रति यूनिट बिजली का खर्चा <b>घटता है</b> (बढ़ता नहीं)!"
      ],
      "mcqs": [
        {
          "q": "निम्न में से किस फैक्टर का मान हमेशा 1 से अधिक (> 1) होता है?",
          "opts": [
            "Load Factor",
            "Demand Factor",
            "Diversity Factor",
            "Plant Capacity Factor"
          ],
          "ans": 2,
          "exp": "Diversity Factor = (व्यक्तिगत Max Demands का योग) / (संयुक्त Max Demand) — यह हमेशा 1 से अधिक होता है।"
        },
        {
          "q": "Load Curve (भार वक्र) के नीचे का क्षेत्रफल क्या दर्शाता है?",
          "opts": [
            "Maximum Demand",
            "कुल उत्पन्न विद्युत ऊर्जा (Total kWh)",
            "Average Load",
            "Power Factor"
          ],
          "ans": 1,
          "exp": "Area = Power (kW) × Time (h) = कुल उत्पन्न ऊर्जा (kWh)।"
        },
        {
          "q": "निम्न में से कौन-सा प्लांट केवल Base Load के लिए सबसे उपयुक्त है?",
          "opts": [
            "Diesel Plant",
            "Gas Turbine Plant",
            "Nuclear Power Plant",
            "Pumped Storage Plant"
          ],
          "ans": 2,
          "exp": "Nuclear Plant की स्थापना लागत बहुत ज़्यादा और ईंधन खर्च कम होता है, तथा इसे बार-बार बंद-चालू नहीं किया जा सकता।"
        }
      ]
    }
  ]
},
{
  "id": "thermodynamics",
  "name": "Thermodynamics (ऊष्मागतिकी)",
  "icon": "🔥",
  "category": "tech",
  "weight": "Very High (12–15 Marks)",
  "topics": [
    {
      "id": "td_basics_zeroth",
      "title": "Basic Concepts, Properties, Zeroth Law & Thermometry (मूल अवधारणाएँ)",
      "subtitle": "Open/Closed/Isolated • Intensive vs Extensive • Path vs Point Function",
      "diagram": "thermo_laws",
      "darkMeme": "💀 Path Function (Heat & Work) और Point Function (Properties) का फ़र्क ऐसे समझो — तुमने कितनी रातें जागकर पढ़ाई की (Path), समाज को उससे कोई फ़र्क नहीं पड़ता; समाज को सिर्फ़ तुम्हारे Final Result / State (Point Function) से मतलब है!",
      "reelHook": "🔥 Intensive Property पहचानने का देसी टेस्ट: चीज़ को बीच से काट दो — जो न बदले (T, P, Density) वो Intensive, और जो आधा हो जाए (Mass, Volume, Energy) वो Extensive!",
      "def": "<b>Thermodynamics</b> ऊष्मा, कार्य और पदार्थ के गुणों में होने वाले परिवर्तनों का विज्ञान है। <b>Zeroth Law</b> कहता है कि यदि A और B अलग-अलग C के साथ तापीय साम्य (Thermal Equilibrium) में हैं, तो A और B भी आपस में तापीय साम्य में होंगे — यही <b>Temperature Measurement</b> का आधार है।",
      "points": [
        "<b>Open System (Control Volume):</b> Mass और Energy दोनों सीमा पार करते हैं — <b>Boiler, Turbine, Compressor, Pump, Nozzle, Diffuser</b>।",
        "<b>Closed System (Control Mass):</b> केवल Energy पार होती है, Mass स्थिर रहता है — <b>Piston-Cylinder (बिना वॉल्व), Pressure Cooker (सीटी उठने से पहले)</b>।",
        "<b>Isolated System:</b> न Mass, न Energy — <b>Universe (ब्रह्मांड), आदर्श Thermos Flask</b>।",
        "<b>Intensive Properties (द्रव्यमान से स्वतंत्र):</b> Pressure (P), Temp (T), Density (ρ), Viscosity (μ), Thermal Conductivity (k), तथा <b>सभी Specific Properties</b> (v, u, h, s प्रति kg)।",
        "<b>Extensive Properties (द्रव्यमान पर निर्भर):</b> Mass (m), Volume (V), Total Energy (U, H, S, KE, PE)।",
        "<b>Quasi-Static Process:</b> अनंत धीमी गति से होने वाला प्रक्रम — इसकी विशेषता है कि यह लगभग <b>Reversible</b> होता है।"
      ],
      "examples": [
        "<b>Constant Volume Gas Thermometer</b> सबसे सटीक मानक थर्मामीटर है जिसमें Thermometric Property = Pressure होती है; <b>Thermocouple</b> Seebeck Effect (EMF) पर काम करता है।"
      ],
      "formulas": [
        "Ideal Gas Equation: P·V = m·R·T  |  Universal Gas Constant R̄ = 8.314 kJ/(kmol·K)",
        "Characteristic Gas Constant: R = R̄ / M  (Air के लिए R = 0.287 kJ/kg·K)",
        "Temperature Scales: C / 5 = (F − 32) / 9 = (K − 273.15) / 5  (−40°C = −40°F!)",
        "Cp − Cv = R  |  γ = Cp / Cv  (Monoatomic = 1.67, Diatomic/Air = 1.4, Triatomic = 1.33)"
      ],
      "trick": "<b>Path vs Point Function:</b> <b>Q और W</b> (Heat & Work) ही <b>Path Functions</b> (Inexact Differentials δQ, δW) हैं और Boundary Phenomena हैं — बाक़ी सभी गुण (P, V, T, U, H, S) <b>Point Functions</b> (Exact Differentials) हैं!",
      "examFacts": [
        "दो Extensive Properties का अनुपात (जैसे Mass / Volume = <b>Density</b>) हमेशा एक <b>Intensive Property</b> होता है!",
        "<b>Gibbs Phase Rule:</b> P + F = C + 2 (Triple Point of Water पर P=3, C=1 ⇒ Degree of Freedom <b>F = 0</b>)!",
        "<b>Ideal Gas</b> की Internal Energy (u) और Enthalpy (h) केवल <b>Temperature (T)</b> का फलन होती हैं (Joule's Law)।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Specific Volume (v)</b> या <b>Specific Enthalpy (h)</b> को Extensive टिक कर देते हैं — ग़लत! जहाँ 'Specific' (प्रति kg) लगा हो, वह हमेशा <b>Intensive</b> होता है!",
        "<b>Trap 2:</b> <b>Heat</b> कोई Property नहीं है (आप यह नहीं कह सकते कि किसी वस्तु के अंदर इतनी Heat है — वह Internal Energy होती है; Heat केवल सीमा पार करते समय दिखती है)!"
      ],
      "table": {
        "headers": [
          "थर्मामीटर प्रकार",
          "Thermometric Property",
          "उपयोग / रेंज"
        ],
        "rows": [
          [
            "Constant Volume Gas",
            "Pressure (P)",
            "मानक (Standard) कैलिब्रेशन"
          ],
          [
            "Thermocouple (Seebeck)",
            "Voltage / EMF",
            "उच्च तापमान (बॉयलर/इंजन)"
          ],
          [
            "Resistance (RTD / Pt-100)",
            "Electrical Resistance",
            "अत्यंत सटीक औद्योगिक मापन"
          ],
          [
            "Optical / Radiation Pyrometer",
            "Thermal Radiation",
            "> 1000°C (भट्ठी — बिना संपर्क के)"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "निम्न में से कौन-सी एक Extensive Property है?",
          "opts": [
            "Specific Enthalpy",
            "Density",
            "Total Entropy (S)",
            "Temperature"
          ],
          "ans": 2,
          "exp": "Total Entropy (S) द्रव्यमान पर निर्भर करती है (Extensive), जबकि Specific Enthalpy, Density व Temp Intensive हैं।"
        },
        {
          "q": "किस तापमान पर सेल्सियस (°C) और फ़ारेनहाइट (°F) स्केल बराबर होते हैं?",
          "opts": [
            "0°",
            "−40°",
            "−273°",
            "+40°"
          ],
          "ans": 1,
          "exp": "C/5 = (F−32)/9 में C = F = x रखने पर x = −40° आता है।"
        },
        {
          "q": "शुद्ध पदार्थ (पानी) के Triple Point पर Degree of Freedom (F) कितनी होती है?",
          "opts": [
            "0 (Zero)",
            "1",
            "2",
            "3"
          ],
          "ans": 0,
          "exp": "Gibbs Phase Rule: P + F = C + 2 ⇒ 3 + F = 1 + 2 ⇒ F = 0 (Invariant Point)।"
        }
      ]
    },
    {
      "id": "td_first_law",
      "title": "First Law of Thermodynamics, Non-Flow Processes & SFEE (प्रथम नियम)",
      "subtitle": "PMM-1 • Polytropic Work • Free Expansion • Throttling • Nozzle SFEE",
      "diagram": "thermo_laws",
      "darkMeme": "💀 PMM-1 (बिना इनपुट दिए लगातार आउटपुट देने वाली मशीन) Thermodynamics में असंभव है — ठीक वैसे ही जैसे बिना पढ़े Instagram रील स्क्रॉल करके MPPGCL Topper बनने का सपना!",
      "reelHook": "⚡ Free Expansion में Q=0, W=0, ΔU=0, ΔT=0 — कुछ भी नहीं बदला, फिर भी यह 100% IRREVERSIBLE है! जैसे किसी ने कहा 'कुछ नहीं बदला यार', पर रिश्ता कभी पहले जैसा नहीं रहा!",
      "def": "<b>First Law of Thermodynamics</b> ऊर्जा संरक्षण के नियम पर आधारित है: किसी चक्रीय प्रक्रम के लिए <b>∮δQ = ∮δW</b>, और किसी प्रक्रम के लिए <b>δQ = dU + δW</b>। यह नियम <b>Internal Energy (U)</b> की अवधारणा देता है।",
      "points": [
        "<b>PMM-1 (Perpetual Motion Machine of 1st Kind):</b> बिना ऊष्मा लिए लगातार कार्य बनाने वाली काल्पनिक मशीन — First Law के अनुसार <b>असंभव</b>।",
        "<b>Non-Flow Work (Closed System):</b> W = ∫ P dV। <b>Open System (Steady Flow) Work:</b> W = −∫ V dP।",
        "<b>5 मुख्य Non-Flow प्रक्रम:</b> Isochoric (V=C, W=0), Isobaric (P=C, W=PΔV), Isothermal (T=C, ΔU=0, Q=W), Adiabatic (Q=0, W=−ΔU), Polytropic (PVⁿ = C)।",
        "<b>SFEE (Steady Flow Energy Equation) अनुप्रयोग:</b><br/>• <b>Nozzle:</b> V₂ = √(2000 Δh) (Q=0, W=0)।<br/>• <b>Turbine/Compressor:</b> W = h₁ − h₂ (Adiabatic)।<br/>• <b>Throttling (Porous Plug/Capillary):</b> <b>h₁ = h₂ (Isenthalpic)</b>, Q=0, W=0, Irreversible।",
        "<b>Joule-Thomson Coefficient (μ_JT = (∂T/∂P)_h):</b> Ideal Gas के लिए हमेशा <b>शून्य (μ_JT = 0)</b> होता है (Throttling पर Ideal Gas का तापमान नहीं बदलता)!"
      ],
      "examples": [
        "साइकिल के टायर में हवा भरते समय पंप गरम हो जाता है — यह तेज़ <b>Adiabatic Compression</b> है (काम करने से हवा की Internal Energy/तापमान बढ़ गया)!"
      ],
      "formulas": [
        "First Law (Process): Q = ΔU + W  |  Polytropic Heat: Q = [(γ − n)/(γ − 1)] × W",
        "Isothermal Work: W = P₁V₁ ln(V₂/V₁) = mRT ln(P₁/P₂)  (ΔU = 0 ⇒ Q = W)",
        "Adiabatic Work: W = (P₁V₁ − P₂V₂) / (γ − 1)  |  Polytropic: W = (P₁V₁ − P₂V₂) / (n − 1)",
        "P-V Slope Comparison: |Slope of Adiabatic| = γ × |Slope of Isothermal|  (Adiabatic ज़्यादा खड़ी/Steeper होती है!)",
        "Nozzle Exit Velocity: V₂ = √(2000 × Δh)  [जब Δh kJ/kg में हो]"
      ],
      "trick": "<b>Polytropic सूचकांक n के मान — '0-1-γ-∞':</b> n=0 (Isobaric P=C) | n=1 (Isothermal T=C) | n=γ (Adiabatic Q=0) | n=∞ (Isochoric V=C)!",
      "examFacts": [
        "समान आयतन विस्तार (Expansion) के लिए <b>सबसे अधिक कार्य Isobaric</b> में और <b>सबसे कम Adiabatic</b> में मिलता है (P=C > T=C > Polytropic > Adiabatic)।",
        "<b>Constant Pressure (Isobaric)</b> प्रक्रम में दी गई ऊष्मा सीधे <b>Enthalpy परिवर्तन (Q = ΔH)</b> के बराबर होती है, और <b>Constant Volume</b> में <b>Internal Energy (Q = ΔU)</b> के बराबर।",
        "<b>Free Expansion</b> में ∫PdV फॉर्मूला लागू <b>नहीं</b> होता क्योंकि प्रक्रम Irreversible है — यहाँ वास्तविक कार्य W = 0 होता है।"
      ],
      "numericals": [
        {
          "q": "एक गैस को 100 kJ ऊष्मा दी जाती है और उसकी Internal Energy 40 kJ बढ़ जाती है। सिस्टम द्वारा किया गया कार्य (W) निकालें।",
          "given": "Q = +100 kJ, ΔU = +40 kJ",
          "formula": "Q = ΔU + W  ⇒  W = Q − ΔU",
          "sol": "W = 100 − 40 = +60 kJ",
          "ans": "+60 kJ"
        },
        {
          "q": "एक Steam Nozzle में प्रवेश पर h₁ = 2850 kJ/kg और निकास पर h₂ = 2800 kJ/kg है। निकास वेग (V₂) निकालें।",
          "given": "Δh = 2850 − 2800 = 50 kJ/kg",
          "formula": "V₂ = √(2000 × Δh)",
          "sol": "V₂ = √(2000 × 50) = √100000 = 316.2 m/s",
          "ans": "316.2 m/s"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> <b>W = ∫PdV</b> केवल <b>Closed + Reversible (Quasi-static)</b> प्रक्रम में ही लागू होता है (Free Expansion या Paddle Wheel में नहीं!)।",
        "<b>Trap 2:</b> Ideal Gas की Throttling करने पर तापमान <b>नहीं घटता (ΔT = 0)</b> — कूलिंग केवल Real Gases में Inversion Temp के नीचे होती है!"
      ],
      "mcqs": [
        {
          "q": "P-V आरेख पर किसी एक ही बिंदु से गुजरने वाली Adiabatic और Isothermal रेखाओं के ढलान (Slope) का अनुपात कितना होता है?",
          "opts": [
            "1",
            "γ (गैमा)",
            "1 / γ",
            "γ − 1"
          ],
          "ans": 1,
          "exp": "Adiabatic Slope = −γ(P/V) और Isothermal Slope = −(P/V), इसलिए अनुपात = γ (Adiabatic ज़्यादा खड़ी होती है)।"
        },
        {
          "q": "Ideal Gas के लिए Joule-Thomson Coefficient (μ_JT) का मान कितना होता है?",
          "opts": [
            "धनात्मक (+)",
            "ऋणात्मक (−)",
            "शून्य (Zero)",
            "अनंत"
          ],
          "ans": 2,
          "exp": "Ideal Gas में Enthalpy केवल T पर निर्भर करती है, इसलिए h=Const (Throttling) पर T भी Constant रहता है ⇒ μ_JT = 0।"
        },
        {
          "q": "PMM-1 किस नियम का उल्लंघन करती है?",
          "opts": [
            "Zeroth Law",
            "First Law of Thermodynamics",
            "Second Law",
            "Third Law"
          ],
          "ans": 1,
          "exp": "PMM-1 बिना किसी ऊर्जा इनपुट के लगातार कार्य पैदा करने का दावा करती है, जो First Law (ऊर्जा संरक्षण) के विरुद्ध है।"
        }
      ]
    },
    {
      "id": "td_second_entropy",
      "title": "Second Law, Carnot Cycle, COP & Entropy (द्वितीय नियम व एन्ट्रॉपी)",
      "subtitle": "Kelvin-Planck • Clausius • PMM-2 • Clausius Inequality • Available Energy",
      "diagram": "thermo_laws",
      "darkMeme": "💀 मम्मी: 'अपना कमरा साफ़ क्यों नहीं रखता?' | मैं: 'मम्मी, Second Law of Thermodynamics कहता है कि Isolated Universe की Entropy (अव्यवस्था/गंदगी) हमेशा बढ़ती है — मैं बस Physics के नियम का पालन कर रहा हूँ!'",
      "reelHook": "🔥 Second Law का कड़वा ज्ञान: तुम 100% Work को Heat में बदल सकते हो (High Grade → Low Grade), लेकिन 100% Heat को कभी Work में नहीं बदल सकते — ठीक वैसे ही जैसे भरोसा 1 सेकंड में टूट सकता है, पर वापस पूरा कभी नहीं जुड़ता!",
      "def": "<b>Second Law of Thermodynamics</b> ऊष्मा प्रवाह की दिशा, ऊर्जा के स्तर (High/Low Grade) और <b>Entropy (S)</b> की अवधारणा देता है। <b>Third Law (Nernst)</b> कहता है कि Absolute Zero (0 K) पर किसी शुद्ध क्रिस्टल की एन्ट्रॉपी शून्य होती है।",
      "points": [
        "<b>Kelvin-Planck Statement:</b> किसी एकल Heat Reservoir से ऊष्मा लेकर 100% कार्य बनाने वाला चक्र (<b>PMM-2</b>) असंभव है।",
        "<b>Clausius Statement:</b> बिना बाहरी कार्य (W_in) के ऊष्मा ठंडे पिंड से गरम पिंड की ओर स्वतः नहीं जा सकती।",
        "<b>Carnot Cycle:</b> 2 Reversible Isothermal + 2 Reversible Adiabatic प्रक्रम। दक्षता केवल T₁ व T₂ (Kelvin) पर निर्भर करती है।",
        "<b>Clausius Inequality:</b> ∮(δQ/T) ≤ 0 → (<b>= 0 Reversible</b>, <b>< 0 Irreversible</b>, <b>> 0 Impossible</b>)।",
        "<b>Entropy Principle:</b> ΔS_universe = ΔS_system + ΔS_surrounding ≥ 0 (हमेशा बढ़ती है; केवल Reversible में 0)। <b>T-s Diagram</b> के नीचे का क्षेत्रफल Reversible <b>Heat (Q)</b> दर्शाता है।"
      ],
      "examples": [
        "यदि बंद कमरे में <b>फ्रिज का दरवाज़ा खुला छोड़ दिया जाए</b>, तो कमरा ठंडा नहीं होगा बल्कि <b>धीरे-धीरे और गरम हो जाएगा</b> (क्योंकि कंप्रेसर की बिजली भी ऊष्मा बनकर कमरे में ही निकलती है)!"
      ],
      "formulas": [
        "Carnot Efficiency: η = 1 − (T₂ / T₁)  [T हमेशा Kelvin = °C + 273 में!]",
        "(COP)_Ref = T₂ / (T₁ − T₂)  |  (COP)_HP = T₁ / (T₁ − T₂)",
        "Golden Formula: (COP)_HP = (COP)_Ref + 1 = 1 / η_Carnot",
        "Availability / Exergy Loss (Irreversibility): I = T₀ · ΔS_universe  (Gouy-Stodola Theorem)"
      ],
      "trick": "<b>Kelvin का झटका याद रखो:</b> पेपर में तापमान हमेशा <b>°C</b> में दिया होगा — बिना <b>+273</b> किए भाग मत देना! और <b>Sink का तापमान (T₂) घटाने</b> से, Source (T₁) बढ़ाने की तुलना में Efficiency <b>ज़्यादा तेज़ी से बढ़ती है</b>!",
      "examFacts": [
        "<b>Work</b> एक <b>High-Grade Energy</b> है और <b>Heat</b> एक <b>Low-Grade Energy</b> है।",
        "Reversible Adiabatic प्रक्रम हमेशा <b>Isentropic (ΔS = 0)</b> होता है, लेकिन हर Isentropic प्रक्रम का Reversible Adiabatic होना ज़रूरी नहीं (क्योंकि Heat Rejection से भी ΔS = 0 हो सकता है)!",
        "<b>PMM-3</b> (बिना घर्षण के अनंत काल तक चलना) Third Law / घर्षण के कारण असंभव है।"
      ],
      "numericals": [
        {
          "q": "एक Carnot Heat Engine 527°C और 27°C के बीच काम करता है। इसकी Maximum Efficiency क्या होगी?",
          "given": "T₁ = 527 + 273 = 800 K,  T₂ = 27 + 273 = 300 K",
          "formula": "η = 1 − (T₂ / T₁)",
          "sol": "η = 1 − (300 / 800) = 5/8 = 0.625 = 62.5%",
          "ans": "62.5%"
        },
        {
          "q": "यदि एक Reversible Heat Pump का COP = 5 है, तो उन्हीं तापमानों पर Refrigerator का COP और Heat Engine की Efficiency ज्ञात करें।",
          "given": "(COP)_HP = 5",
          "formula": "(COP)_Ref = (COP)_HP − 1 ;  η_HE = 1 / (COP)_HP",
          "sol": "(COP)_Ref = 5 − 1 = 4.   η_HE = 1 / 5 = 0.20 = 20%",
          "ans": "(COP)_Ref = 4, η_HE = 20%"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> 'बंद कमरे में फ्रिज खोलने पर क्या होगा?' — 70% छात्र 'ठंडा' या 'कोई बदलाव नहीं' लगाते हैं। सही उत्तर: <b>कमरा गरम हो जाएगा!</b>",
        "<b>Trap 2:</b> 'T₁ को 50 K बढ़ाएँ या T₂ को 50 K घटाएँ — किससे Carnot η ज़्यादा बढ़ेगी?' — हमेशा <b>T₂ (Sink) घटाने से ज़्यादा बढ़ेगी!</b>"
      ],
      "mcqs": [
        {
          "q": "यदि एक बंद और इंसुलेटेड कमरे में चलते हुए रेफ्रिजरेटर का दरवाज़ा खुला छोड़ दिया जाए, तो कमरे का तापमान —",
          "opts": [
            "घटेगा",
            "बढ़ेगा",
            "स्थिर रहेगा",
            "पहले घटेगा फिर स्थिर रहेगा"
          ],
          "ans": 1,
          "exp": "रेफ्रिजरेटर की बिजली (Work Input) अंततः ऊष्मा के रूप में कमरे में ही जमा होती है, इसलिए कमरे का तापमान बढ़ता है।"
        },
        {
          "q": "यदि ∮(δQ/T) > 0 हो, तो वह प्रक्रम कैसा होगा?",
          "opts": [
            "Reversible",
            "Irreversible",
            "Impossible (असंभव)",
            "Isentropic"
          ],
          "ans": 2,
          "exp": "Clausius Inequality: = 0 (Reversible), < 0 (Irreversible), और > 0 (Impossible)।"
        },
        {
          "q": "Gouy-Stodola Theorem के अनुसार Irreversibility (I) किसके बराबर होती है?",
          "opts": [
            "T₀ · ΔS_universe",
            "ΔH / T₀",
            "Q / T",
            "P · ΔV"
          ],
          "ans": 0,
          "exp": "Irreversibility (उपलब्ध ऊर्जा की हानि) I = T₀ × ΔS_gen (ΔS_universe) होती है।"
        }
      ]
    },
    {
      "id": "td_pure_steam",
      "title": "Pure Substances, Steam Properties & Mollier Chart (शुद्ध पदार्थ व भाप)",
      "subtitle": "Triple Point • Critical Point • Dryness Fraction • h-s Chart • Calorimeters",
      "diagram": "rankine",
      "darkMeme": "💀 Critical Point (374.15°C, 221.2 bar) पर पानी की Latent Heat (h_fg) शून्य हो जाती है और वह बिना उबले सीधे भाप बन जाता है — बिल्कुल इंसान के सब्र के बाँध की तरह, ज़्यादा प्रेशर पड़ा तो बिना चेतावनी दिए सीधा फट जाता है!",
      "reelHook": "🎯 याद रखो: केतली से जो सफ़ेद धुआँ दिखता है वो Dry Steam नहीं बल्कि Wet Steam (पानी की बूँदें) है — असली Superheated Steam बिल्कुल अदृश्य (Invisible) होती है!",
      "def": "<b>Pure Substance</b> वह पदार्थ है जिसकी रासायनिक संरचना सभी अवस्थाओं में एक समान हो (जैसे पानी + भाप)। पानी के ठोस, द्रव और वाष्प अवस्था परिवर्तन को T-s, P-T और h-s (Mollier) चार्ट से समझा जाता है।",
      "points": [
        "<b>Triple Point of Water:</b> T = <b>0.01°C (273.16 K)</b>, P = <b>0.00611 bar (0.611 kPa)</b> — तीनों अवस्थाएँ एक साथ। (T-s / P-V पर यह एक <b>Line</b>, और P-T पर एक <b>Point</b> होता है!)।",
        "<b>Critical Point of Water:</b> T_c = <b>374.15°C</b>, P_c = <b>221.2 bar</b> — यहाँ <b>Latent Heat (h_fg) = 0</b>।",
        "<b>Dryness Fraction (x):</b> x = m_v / (m_v + m_f)। Saturated Liquid के लिए x = 0, Dry Saturated Steam के लिए x = 1। <b>Wetness Fraction = 1 − x</b>।",
        "<b>Mollier Diagram (h-s Chart):</b> Enthalpy vs Entropy ग्राफ़ — Constant Pressure रेखाएँ दाईं ओर <b>Diverge</b> करती हैं और Wet Region में <b>सीधी रेखा (Straight Line)</b> होती हैं जिनका ढलान तापमान (T) होता है।",
        "<b>Dryness Fraction मापन:</b> <b>Throttling Calorimeter</b> (बहुत सूखी भाप x > 0.95 हेतु), <b>Separating Calorimeter</b> (गीली भाप हेतु), और <b>Combined Separating & Throttling</b> (हर प्रकार की भाप हेतु)।"
      ],
      "examples": [
        "प्रेशर कुकर में दाब बढ़ने से पानी का Boiling Point 100°C से बढ़कर ~120°C हो जाता है, जिससे दाल जल्दी पकती है।"
      ],
      "formulas": [
        "Wet Steam Enthalpy: h = h_f + x · h_fg",
        "Superheated Steam Enthalpy: h_sup = h_g + Cp_s (T_sup − T_sat)",
        "Clausius-Clapeyron Equation: dP/dT = h_fg / [ T · (v_g − v_f) ]",
        "पानी के लिए Fusion Curve (बर्फ़→पानी) का ढलान <b>ऋणात्मक (Negative)</b> होता है क्योंकि बर्फ़ पिघलने पर सिकुड़ती है!"
      ],
      "trick": "<b>दो सबसे ज़्यादा पूछे जाने वाले नंबर:</b> <b>Triple Point = 0.01°C</b> (P-T पर Point, P-V पर Line!) | <b>Critical Point = 374°C, 221.2 bar</b> (यहाँ h_fg = 0)!",
      "examFacts": [
        "<b>Atmospheric Pressure (1.013 bar)</b> पर पानी 100°C पर उबलता है और उसकी गुप्त ऊष्मा <b>h_fg = 2257 kJ/kg</b> होती है।",
        "दाब (Pressure) बढ़ाने पर पानी का Boiling Point <b>बढ़ता है</b>, लेकिन Latent Heat (h_fg) <b>घटती है</b>।",
        "द्रव हवा (Liquid Air + Gaseous Air) का मिश्रण Pure Substance <b>नहीं</b> है क्योंकि दोनों अवस्थाओं में O₂/N₂ का अनुपात बदल जाता है!"
      ],
      "numericals": [
        {
          "q": "2 kg गीली भाप में 0.2 kg पानी के कण हैं। यदि h_f = 420 kJ/kg और h_fg = 2250 kJ/kg हो, तो Dryness Fraction (x) व Enthalpy (h) निकालें।",
          "given": "m_total = 2 kg, m_f = 0.2 kg ⇒ m_v = 1.8 kg;  h_f = 420, h_fg = 2250",
          "formula": "x = m_v / (m_v + m_f) ;  h = h_f + x·h_fg",
          "sol": "x = 1.8 / 2 = 0.9.   h = 420 + (0.9 × 2250) = 420 + 2025 = 2445 kJ/kg",
          "ans": "x = 0.9 और h = 2445 kJ/kg"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र Triple Point को हर डायग्राम पर 'Point' समझ लेते हैं — सावधान! <b>P-T पर Point</b> है, लेकिन <b>P-V और T-s पर यह एक Horizontal Line</b> है!",
        "<b>Trap 2:</b> दाब बढ़ने पर बर्फ़ का गलनांक (Melting Point) <b>घटता है</b> (क्योंकि Fusion Curve का ढलान ऋणात्मक है)!"
      ],
      "mcqs": [
        {
          "q": "पानी के Critical Point (221.2 bar, 374.15°C) पर गुप्त ऊष्मा (h_fg) का मान कितना होता है?",
          "opts": [
            "2257 kJ/kg",
            "अधिकतम",
            "शून्य (Zero)",
            "540 kcal/kg"
          ],
          "ans": 2,
          "exp": "Critical Point पर Saturated Liquid व Vapour रेखाएँ मिल जाती हैं, इसलिए h_fg = 0 हो जाता है।"
        },
        {
          "q": "T-s आरेख (Diagram) पर पानी का Triple Point किस रूप में दिखाई देता है?",
          "opts": [
            "एक बिंदु (Point)",
            "एक क्षैतिज रेखा (Horizontal Line)",
            "एक वृत्त",
            "एक वक्र"
          ],
          "ans": 1,
          "exp": "Triple Point केवल P-T ग्राफ़ पर एक बिंदु होता है; P-V, T-s और h-s पर यह एक रेखा (Line) होती है।"
        },
        {
          "q": "Mollier Chart किसके बीच खींचा जाता है?",
          "opts": [
            "P बनाम V",
            "T बनाम s",
            "h (Enthalpy) बनाम s (Entropy)",
            "P बनाम T"
          ],
          "ans": 2,
          "exp": "Mollier Chart एक h-s आरेख है जिसका उपयोग Steam Turbine और Nozzle के विश्लेषण में होता है।"
        }
      ]
    },
    {
      "id": "td_gas_cycles",
      "title": "Air Standard Cycles — Otto, Diesel, Dual, Brayton & Stirling",
      "subtitle": "Compression Ratio • Cut-off Ratio • Efficiency Comparison Traps",
      "diagram": "carnot_otto_diesel",
      "darkMeme": "💀 Otto और Diesel के बीच का झगड़ा बिल्कुल रिश्तों जैसा है — Same Compression Ratio पर Otto जीतता है, और Same Max Pressure-Temp पर Diesel बाज़ी मार लेता है! मतलब शर्त बदलते ही विजेता बदल जाता है!",
      "reelHook": "🎛️ ऊपर वाले Diagram में Live Otto Slider हिलाकर देखो — जैसे-जैसे Compression Ratio (r) बढ़ता है, Efficiency बढ़ती जाती है (पर पेट्रोल में r > 10 करने पर Knocking हो जाती है)!",
      "def": "<b>Air Standard Cycles</b> IC इंजन व गैस टरबाइन के विश्लेषण के आदर्श चक्र हैं जिनमें हवा को Ideal Gas (γ = 1.4) मानकर ऊष्मा जोड़ने व निकालने के प्रक्रमों की तुलना की जाती है।",
      "points": [
        "<b>Otto Cycle (Petrol / SI):</b> 2 Isentropic + <b>2 Constant Volume (V=C)</b>। r = 6–10।",
        "<b>Diesel Cycle (Slow CI):</b> 2 Isentropic + <b>1 Constant Pressure (Heat Add)</b> + 1 Constant Volume (Heat Rej)। r = 14–22।",
        "<b>Dual Cycle (Modern Diesel):</b> Heat Addition का कुछ हिस्सा V=C पर और कुछ P=C पर।",
        "<b>Brayton / Joule Cycle (Gas Turbine):</b> 2 Isentropic + <b>2 Constant Pressure (P=C)</b>।",
        "<b>Stirling Cycle:</b> 2 Isothermal + 2 Constant Volume (Regeneration के साथ <b>η = Carnot</b>)।",
        "<b>Ericsson Cycle:</b> 2 Isothermal + 2 Constant Pressure (Regeneration के साथ <b>η = Carnot</b>)।"
      ],
      "examples": [
        "<b>Atkinson Cycle</b> (Hybrid Cars जैसे Toyota Prius में) में Expansion Ratio, Compression Ratio से अधिक होता है जिससे दक्षता Otto से ज़्यादा मिलती है।"
      ],
      "formulas": [
        "Otto: η = 1 − [ 1 / r^(γ−1) ]  (केवल r और γ पर निर्भर!)",
        "Diesel: η = 1 − [ 1 / r^(γ−1) ] · [ (ρ^γ − 1) / (γ(ρ − 1)) ]  [Cut-off Ratio ρ ↑ ⇒ η ↓]",
        "Brayton: η = 1 − [ 1 / r_p^((γ−1)/γ) ]",
        "Mean Effective Pressure (MEP) = Net Work / Swept Volume = W_net / (V₁ − V₂)"
      ],
      "trick": "<b>दक्षता तुलना का सबसे बड़ा ब्रह्मास्त्र (MPPGCL 100% Fixed Question!):</b><br/>• <b>Same Compression Ratio (r) & Q_in:</b> <b>η_Otto > η_Dual > η_Diesel</b> ('O-D-D')<br/>• <b>Same Max Pressure & Temp (P_max, T_max):</b> ठीक उल्टा → <b>η_Diesel > η_Dual > η_Otto</b>!",
      "examFacts": [
        "<b>Stirling</b> और <b>Ericsson</b> दोनों Regenerative चक्रों की दक्षता <b>Carnot Cycle के बराबर</b> होती है।",
        "Diesel Cycle में यदि <b>Cut-off Ratio (ρ) = 1</b> हो जाए, तो वह सीधे <b>Otto Cycle</b> बन जाता है।",
        "<b>Mean Effective Pressure (MEP)</b> किसी इंजन के सिलेंडर के आकार के सापेक्ष उसकी Work क्षमता को दर्शाता है।"
      ],
      "numericals": [
        {
          "q": "एक Otto Cycle का Compression Ratio r = 8 है (γ = 1.4, और 8^0.4 = 2.3)। इसकी Air Standard Efficiency निकालें।",
          "given": "r = 8, γ = 1.4 ⇒ r^(γ−1) = 8^0.4 = 2.3",
          "formula": "η_otto = 1 − (1 / r^(γ−1))",
          "sol": "η_otto = 1 − (1 / 2.3) = 1 − 0.435 = 0.565 = 56.5%",
          "ans": "56.5%"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र बिना शर्त पढ़े 'Otto > Diesel' टिक कर देते हैं — प्रश्न में ध्यान से पढ़ना कि <b>Same Compression Ratio</b> लिखा है या <b>Same Max Pressure & Temp</b>!",
        "<b>Trap 2:</b> Diesel Cycle में <b>Cut-off Ratio (ρ) बढ़ने</b> से Efficiency बढ़ती नहीं, बल्कि <b>घटती है</b>!"
      ],
      "mcqs": [
        {
          "q": "समान Compression Ratio और समान Heat Input के लिए किस चक्र की दक्षता सबसे अधिक होती है?",
          "opts": [
            "Diesel Cycle",
            "Dual Cycle",
            "Otto Cycle",
            "Brayton Cycle"
          ],
          "ans": 2,
          "exp": "Same Compression Ratio पर η_Otto > η_Dual > η_Diesel होता है।"
        },
        {
          "q": "समान अधिकतम दाब और तापमान (Same P_max & T_max) के लिए किस चक्र की दक्षता सर्वाधिक होती है?",
          "opts": [
            "Otto Cycle",
            "Diesel Cycle",
            "Dual Cycle",
            "Rankine Cycle"
          ],
          "ans": 1,
          "exp": "Same P_max & T_max पर Diesel > Dual > Otto होता है।"
        },
        {
          "q": "निम्न में से किस चक्र में 2 Isothermal और 2 Constant Volume प्रक्रम होते हैं?",
          "opts": [
            "Ericsson Cycle",
            "Stirling Cycle",
            "Brayton Cycle",
            "Carnot Cycle"
          ],
          "ans": 1,
          "exp": "Stirling = 2 Isothermal + 2 Isochoric (V=C), और Ericsson = 2 Isothermal + 2 Isobaric (P=C)।"
        }
      ]
    }
  ]
},
{
  "id": "fluid_mechanics",
  "name": "Fluid Mechanics & Hydraulic Machines (तरल यांत्रिकी)",
  "icon": "💧",
  "category": "tech",
  "weight": "High (10–14 Marks)",
  "topics": [
    {
      "id": "fm_properties",
      "title": "Fluid Properties, Viscosity, Surface Tension & Capillarity",
      "subtitle": "Newtonian vs Non-Newtonian • Poise & Stoke • Droplet/Bubble • Cavitation",
      "diagram": "fluid_types",
      "darkMeme": "💀 Bingham Plastic (Toothpaste) तब तक नहीं बहता जब तक एक मिनिमम Yield Stress न लगे — बिल्कुल हम स्टूडेंट्स की तरह, जब तक Exam Date सर पर न आ जाए (Yield Stress), तब तक किताब नहीं खुलती!",
      "reelHook": "🔥 तापमान बढ़ने पर Liquids की Viscosity घटती है और Gases की बढ़ती है — इसे उल्टा मत करना, हर तीसरे पेपर में यही सवाल घूमकर आता है!",
      "def": "<b>Fluid (तरल)</b> वह पदार्थ है जो न्यूनतम Shear Stress लगने पर भी लगातार बहता (Continuously Deform) रहता है। <b>Viscosity</b> तरल की परतों के बीच सापेक्ष गति का आंतरिक प्रतिरोध है।",
      "points": [
        "<b>Newton's Law of Viscosity:</b> τ = μ · (du/dy)। Dynamic Viscosity (μ) की SI इकाई <b>Pa·s (N·s/m²)</b> और CGS इकाई <b>Poise</b> (<b>1 Pa·s = 10 Poise</b>)।",
        "<b>Kinematic Viscosity (ν = μ/ρ):</b> SI इकाई m²/s और CGS इकाई <b>Stoke (1 Stoke = 10⁻⁴ m²/s = 1 cm²/s)</b>।",
        "<b>Non-Newtonian Fluids (τ = A(du/dy)ⁿ + B):</b><br/>• <b>Pseudoplastic (n < 1, Shear Thinning):</b> Blood, Milk, Paint, Paper Pulp।<br/>• <b>Dilatant (n > 1, Shear Thickening):</b> Quicksand, Starch, Sugar Solution।<br/>• <b>Bingham Plastic (B > 0, n = 1):</b> Toothpaste, Sewage Sludge, Drilling Mud।<br/>• <b>Thixotropic:</b> समय के साथ पतला होना (Printer Ink, Lipstick) | <b>Rheopectic:</b> समय के साथ गाढ़ा (Gypsum Paste)।",
        "<b>Surface Tension (σ, N/m):</b> केवल <b>Cohesion</b> (समान अणुओं का आकर्षण) के कारण।",
        "<b>Capillarity:</b> Cohesion व Adhesion दोनों के कारण। काँच में पानी ऊपर चढ़ता है (θ ≈ 0°, Wetting), पारा नीचे गिरता है (θ ≈ 128°, Non-wetting)।"
      ],
      "examples": [
        "मच्छर पानी की सतह पर <b>Surface Tension</b> के कारण बैठ पाते हैं; केरोसीन छिड़कने पर σ घट जाता है और लार्वा डूब जाते हैं।"
      ],
      "formulas": [
        "τ = μ · (du/dy)  |  1 Pa·s = 10 Poise  |  1 m²/s = 10⁴ Stokes",
        "Excess Pressure: Jet = 2σ/d  |  Liquid Droplet = 4σ/d  |  Soap Bubble = 8σ/d",
        "Capillary Rise/Fall: h = (4σ cos θ) / (ρ g d)",
        "Bulk Modulus (K) = −dP / (dV/V)  |  Compressibility (β) = 1 / K  |  Speed of Sound c = √(K/ρ)"
      ],
      "trick": "<b>बूँद-बुलबुले की ट्रिक — '2-4-8 (Jet-Drop-Bubble)':</b> Jet = <b>2</b>σ/d, Drop = <b>4</b>σ/d, Bubble = <b>8</b>σ/d! <br/><b>Non-Newtonian:</b> <b>B</b>lood = <b>P</b>seudo (BP कम, n < 1) | <b>D</b>ilatant = Quick<b>S</b>and (n > 1)!",
      "examFacts": [
        "<b>Ideal Fluid:</b> μ = 0 (Inviscid) और ρ = Constant (Incompressible) — प्रकृति में अस्तित्व नहीं है।",
        "<b>Cavitation</b> तब शुरू होता है जब स्थानीय दाब द्रव के <b>Vapour Pressure</b> से कम हो जाता है।",
        "पारे (Mercury) की Specific Gravity = <b>13.6</b> होती है।"
      ],
      "numericals": [
        {
          "q": "दो प्लेटों के बीच 2 mm मोटी तेल की परत (μ = 0.6 Pa·s) है। यदि ऊपरी प्लेट 1 m/s से चले और निचली स्थिर हो, तो Shear Stress (τ) ज्ञात करें।",
          "given": "μ = 0.6 Pa·s, du = 1 m/s, dy = 2 mm = 0.002 m",
          "formula": "τ = μ × (du / dy)",
          "sol": "τ = 0.6 × (1 / 0.002) = 0.6 × 500 = 300 Pa",
          "ans": "300 N/m² (Pa)"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>1 Poise = 10 Pa·s</b> लिख देते हैं — ग़लत! बड़ा मात्रक Pa·s है: <b>1 Pa·s = 10 Poise ⇒ 1 Poise = 0.1 Pa·s</b>!",
        "<b>Trap 2:</b> <b>Surface Tension</b> केवल <b>Cohesion</b> से होता है, जबकि <b>Capillarity</b> Cohesion + Adhesion दोनों से!"
      ],
      "mcqs": [
        {
          "q": "तापमान बढ़ाने पर द्रवों (Liquids) और गैसों की श्यानता पर क्रमशः क्या प्रभाव पड़ता है?",
          "opts": [
            "दोनों बढ़ती हैं",
            "द्रवों की घटती है, गैसों की बढ़ती है",
            "द्रवों की बढ़ती है, गैसों की घटती है",
            "दोनों घटती हैं"
          ],
          "ans": 1,
          "exp": "तापमान बढ़ने पर द्रवों में Cohesion घटने से μ घटती है, जबकि गैसों में अणुओं की टक्कर बढ़ने से μ बढ़ती है।"
        },
        {
          "q": "मानव रक्त (Human Blood) किस प्रकार के तरल का उदाहरण है?",
          "opts": [
            "Newtonian",
            "Pseudoplastic (n < 1)",
            "Dilatant (n > 1)",
            "Ideal Fluid"
          ],
          "ans": 1,
          "exp": "खून, दूध और पेंट Pseudoplastic (Shear-thinning, n < 1) तरल हैं।"
        },
        {
          "q": "Cavitation किस कारण से उत्पन्न होता है?",
          "opts": [
            "दाब का Vapour Pressure से नीचे गिर जाना",
            "दाब का बहुत बढ़ जाना",
            "श्यानता अधिक होने से",
            "तापमान 0°C होने से"
          ],
          "ans": 0,
          "exp": "जब दाब द्रव के Vapour Pressure से कम होता है, तो बुलबुले बनते हैं और उच्च दाब क्षेत्र में फूटकर धातु काट देते हैं।"
        }
      ]
    },
    {
      "id": "fm_statics",
      "title": "Fluid Statics, Pressure, Manometers & Buoyancy (दाब व उत्प्लावन)",
      "subtitle": "Pascal's Law • Centre of Pressure (2H/3) • Stability & Metacentric Height",
      "diagram": "bernoulli",
      "darkMeme": "💀 Floating Body को डूबने से बचने के लिए Metacentre (M) का Centre of Gravity (G) से ऊपर होना ज़रूरी है — बिल्कुल ज़िंदगी की तरह, अगर तुम्हारी 'सोच' (M) तुम्हारे 'हालात' (G) से ऊपर न रही, तो नैया डूबनी तय है!",
      "reelHook": "🎯 एक सीधी ऊर्ध्वाधर प्लेट (ऊँचाई H) पानी में डूबी हो, तो Centre of Pressure हमेशा CG से नीचे (2H/3 गहराई पर) होता है — कभी भी H/2 टिक मत करना!",
      "def": "<b>Pascal's Law</b> के अनुसार स्थिर तरल में किसी बिंदु पर दाब सभी दिशाओं में समान होता है। <b>Buoyancy (उत्प्लावन)</b> डूबे हुए पिंड पर ऊपर की ओर लगने वाला बल है जो हटाए गए तरल के भार के बराबर होता है।",
      "points": [
        "<b>Pressure Relations:</b> P_abs = P_atm + P_gauge ;  Vacuum Pressure = P_atm − P_abs। <b>1 atm = 101.325 kPa = 10.33 m Water = 760 mm Hg</b>।",
        "<b>Manometers:</b> <b>Piezometer</b> (केवल हल्का +ve द्रव दाब; गैस व वैक्यूम नहीं मापता), <b>U-Tube Manometer</b> (उच्च व वैक्यूम दाब दोनों), <b>Inverted U-Tube</b> (कम दाब अंतर हेतु — हल्का द्रव), <b>Inclined Manometer</b> (उच्च संवेदनशीलता हेतु)।",
        "<b>Centre of Pressure (h*):</b> कुल दाब बल का कार्य बिंदु — यह हमेशा CG (x̄) से <b>नीचे</b> होता है (केवल क्षैतिज सतह पर बराबर)।",
        "<b>Stability of Floating Body:</b> <b>M above G (GM > 0)</b> = Stable | M below G = Unstable | M = G = Neutral।",
        "<b>Stability of Submerged Body (पनडुब्बी):</b> <b>B (Centre of Buoyancy) above G</b> = Stable!"
      ],
      "examples": [
        "<b>Hydraulic Lift, Hydraulic Press और Hydraulic Brakes</b> सीधे Pascal's Law पर कार्य करते हैं।"
      ],
      "formulas": [
        "Hydrostatic Pressure: P = ρ · g · h  |  Total Force F = ρ · g · A · x̄",
        "Centre of Pressure: h* = x̄ + (I_G sin²θ) / (A · x̄)  [Vertical Rectangle: h* = 2H/3 ; Triangle vertex down: H/2]",
        "Metacentric Height: GM = BM − BG  (जहाँ BM = I_min / V_submerged)",
        "Time Period of Rolling of Ship: T = 2π √(k² / (g · GM))  [GM↑ ⇒ T↓ ⇒ तेज़ झटके/असहज सफ़र!]"
      ],
      "trick": "<b>तैरती vs डूबी वस्तु की ट्रिक — 'F-M, S-B':</b> <b>F</b>loating = <b>M</b> above G | <b>S</b>ubmerged = <b>B</b> above G! <br/>और <b>Passenger Ship</b> में GM कम (आरामदायक), <b>Warship</b> में GM ज़्यादा (ज़्यादा स्थिरता)!",
      "examFacts": [
        "<b>Piezometer</b> गैस का दाब नहीं माप सकता क्योंकि गैस ऊपर से बाहर उड़ जाएगी।",
        "जब कोई जहाज़ नदी (ताज़ा पानी, कम ρ) से समुद्र (खारा पानी, ज़्यादा ρ) में जाता है, तो वह थोड़ा <b>ऊपर उठ जाता है</b> (उत्प्लावन बल स्थिर रहता है)।",
        "किसी डूबे हुए पिंड पर Buoyant Force हमेशा हटाए गए तरल के <b>Centre of Gravity (Centre of Buoyancy B)</b> पर कार्य करता है।"
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र सोचते हैं कि जहाज़ का GM बहुत ज़्यादा होने से सफ़र आरामदायक होगा — ग़लत! GM ज़्यादा होने से Time Period (T) कम हो जाता है और जहाज़ तेज़ी से झटके (Rolling) मारता है!",
        "<b>Trap 2:</b> <b>Submerged Body</b> की स्थिरता के लिए M नहीं, बल्कि <b>B (Centre of Buoyancy)</b> को G से ऊपर होना चाहिए!"
      ],
      "table": {
        "headers": [
          "संतुलन (Equilibrium)",
          "Floating Body (जहाज़)",
          "Submerged Body (पनडुब्बी)"
        ],
        "rows": [
          [
            "Stable (स्थायी)",
            "M is above G (GM > 0)",
            "B is above G"
          ],
          [
            "Unstable (अस्थायी)",
            "M is below G (GM < 0)",
            "B is below G"
          ],
          [
            "Neutral (उदासीन)",
            "M coincides with G (GM = 0)",
            "B coincides with G"
          ]
        ]
      },
      "mcqs": [
        {
          "q": "1 मानक वायुमंडलीय दाब (1 atm) पानी के कितने मीटर ऊँचे स्तंभ के बराबर होता है?",
          "opts": [
            "7.6 m",
            "10.33 m",
            "13.6 m",
            "9.81 m"
          ],
          "ans": 1,
          "exp": "h = 101325 / (1000 × 9.81) = 10.33 मीटर पानी (या 760 mm पारा)।"
        },
        {
          "q": "पानी में पूरी तरह डूबी हुई पनडुब्बी (Submerged Body) के स्थायी संतुलन के लिए क्या आवश्यक है?",
          "opts": [
            "G, B से ऊपर हो",
            "B, G से ऊपर हो",
            "M, G से नीचे हो",
            "B और G एक बिंदु पर हों"
          ],
          "ans": 1,
          "exp": "Submerged Body के लिए Centre of Buoyancy (B) हमेशा Centre of Gravity (G) के ऊपर होना चाहिए।"
        },
        {
          "q": "पानी की सतह से सटी ऊर्ध्वाधर आयताकार प्लेट (ऊँचाई H) का Centre of Pressure कितनी गहराई पर होता है?",
          "opts": [
            "H / 2",
            "H / 3",
            "2H / 3",
            "3H / 4"
          ],
          "ans": 2,
          "exp": "h* = x̄ + I_G/(A x̄) = H/2 + (bH³/12)/(bH × H/2) = H/2 + H/6 = 2H/3।"
        }
      ]
    },
    {
      "id": "fm_bernoulli",
      "title": "Fluid Kinematics, Continuity & Bernoulli's Theorem (बर्नौली प्रमेय)",
      "subtitle": "Stream & Potential Function • Venturimeter • Orificemeter • Pitot Tube",
      "diagram": "bernoulli",
      "darkMeme": "💀 Venturimeter के Throat पर जैसे ही जगह (Area) तंग होती है, Velocity बढ़ जाती है और Pressure धड़ाम से गिर जाता है — बिल्कुल जेब तंग होने पर खर्चों की रफ़्तार बढ़ने और इज़्ज़त (Pressure) गिरने जैसा!",
      "reelHook": "🎯 100% Fixed Question: Continuity = Mass Conservation | Euler = Momentum Conservation | Bernoulli = Energy Conservation! तीनों का जोड़ा रट लो!",
      "def": "<b>Continuity Equation</b> द्रव्यमान संरक्षण (A₁V₁ = A₂V₂) और <b>Bernoulli's Equation</b> ऊर्जा संरक्षण (P/ρg + V²/2g + Z = Constant) पर आधारित है (Euler Equation का समाकलन करके प्राप्त)।",
      "points": [
        "<b>Lagrangian vs Eulerian:</b> Lagrangian में एक कण का पीछा किया जाता है; <b>Eulerian</b> (ज़्यादा प्रयुक्त) में एक निश्चित स्थान (Control Volume) पर प्रवाह देखा जाता है।",
        "<b>Stream Function (ψ):</b> केवल <b>2D Incompressible Flow</b> के लिए परिभाषित; इसका अस्तित्व <b>Continuity</b> को संतुष्ट करता है। दो Streamlines के बीच ψ का अंतर <b>Discharge (Q)</b> देता है।",
        "<b>Velocity Potential (φ):</b> इसका अस्तित्व <b>Irrotational Flow</b> दर्शाता है। Equipotential (φ=C) और Streamlines (ψ=C) हमेशा <b>90° (Orthogonal)</b> पर काटती हैं।",
        "<b>Venturimeter (Cd = 0.96–0.98):</b> पाइप में Discharge (Q) मापता है। Diverging Cone (5°–7°) लंबा होता है ताकि <b>Flow Separation</b> न हो।",
        "<b>Orificemeter (Cd = 0.62–0.65):</b> सस्ता, कम जगह, पर Head Loss ज़्यादा। <b>Pitot Tube:</b> किसी एक बिंदु का <b>वेग (Velocity)</b> मापता है। <b>Rotameter:</b> Variable Area Flow Meter (हमेशा Vertical)।"
      ],
      "examples": [
        "हवाई जहाज़ के पंख (Aerofoil) के ऊपर हवा तेज़ बहती है ⇒ दाब कम हो जाता है ⇒ नीचे से Lift Force मिलता है — यह Bernoulli's Theorem है!"
      ],
      "formulas": [
        "Continuity (Incompressible): Q = A₁V₁ = A₂V₂",
        "Bernoulli Equation: (P / ρg) + (V² / 2g) + Z = Constant",
        "Pitot Tube Velocity: V = Cv · √(2gh)  |  Orifice: Cd = Cc × Cv",
        "V-Notch (Triangular Weir): Q ∝ H^(5/2)  |  Rectangular Notch: Q ∝ H^(3/2)"
      ],
      "trick": "<b>V-O-P यंत्रों की ट्रिक:</b> <b>V</b>enturi & <b>O</b>rifice = <b>Discharge (Q)</b> | <b>P</b>itot = <b>P</b>oint <b>V</b>elocity! <br/>और <b>Notch पावर:</b> Rectangular = 3/2 (1.5), Triangular (V-Notch) = <b>5/2 (2.5)</b> (कम प्रवाह के लिए ज़्यादा सटीक)!",
      "examFacts": [
        "<b>Bernoulli Equation</b> की 4 मान्यताएँ: Steady, Incompressible, Inviscid (Ideal), Irrotational (या एक Streamline के अनुदिश)।",
        "<b>Vena Contracta</b> वह अनुभाग है जहाँ Orifice से निकलने वाली जेट का क्षेत्रफल <b>न्यूनतम</b> और वेग <b>अधिकतम</b> होता है (दूरी ≈ d/2)।",
        "<b>Free Vortex</b> (जैसे वॉशबेसिन के छेद में घूमता पानी) Irrotational होता है (V·r = C); <b>Forced Vortex</b> (वॉशिंग मशीन) Rotational होता है (V = ωr)।"
      ],
      "numericals": [
        {
          "q": "एक पाइप के सिरे 1 पर व्यास 20 cm और वेग 3 m/s है। यदि सिरे 2 पर व्यास 10 cm हो, तो सिरे 2 पर वेग (V₂) ज्ञात करें।",
          "given": "d₁ = 20 cm, V₁ = 3 m/s, d₂ = 10 cm",
          "formula": "A₁V₁ = A₂V₂ ⇒ d₁² V₁ = d₂² V₂",
          "sol": "V₂ = 3 × (20/10)² = 3 × 4 = 12 m/s",
          "ans": "12 m/s"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Pitot Tube</b> को Discharge मापने वाला यंत्र मान लेते हैं — ग़लत! यह केवल <b>Point Velocity</b> मापता है।",
        "<b>Trap 2:</b> <b>Venturimeter</b> का Diverging कोण 21° नहीं, बल्कि <b>5°–7°</b> (छोटा कोण, लंबी लंबाई) होता है; Converging कोण 21° होता है!"
      ],
      "mcqs": [
        {
          "q": "Venturimeter के Diverging Section को Converging Section से लंबा क्यों बनाया जाता है?",
          "opts": [
            "कम लागत के लिए",
            "Flow Separation और Head Loss रोकने के लिए",
            "वेग बढ़ाने के लिए",
            "दाब घटाने के लिए"
          ],
          "ans": 1,
          "exp": "Diverging हिस्से में दाब बढ़ता है (Adverse Pressure Gradient), जिससे Flow Separation का खतरा रहता है; इसे रोकने हेतु कोण 5°–7° रखा जाता है।"
        },
        {
          "q": "Velocity Potential Function (φ) का अस्तित्व किस प्रवाह की पुष्टि करता है?",
          "opts": [
            "Rotational Flow",
            "Irrotational Flow",
            "Turbulent Flow",
            "Compressible Flow"
          ],
          "ans": 1,
          "exp": "φ का अस्तित्व Irrotational Flow और ψ का अस्तित्व 2D Continuity (संरक्षण) दर्शाता है।"
        },
        {
          "q": "Triangular Notch (V-Notch) में Discharge (Q) हेड (H) की किस घात के समानुपाती होता है?",
          "opts": [
            "H^(1/2)",
            "H^(3/2)",
            "H^(5/2)",
            "H²"
          ],
          "ans": 2,
          "exp": "V-Notch के लिए Q ∝ H^(5/2) और Rectangular Notch के लिए Q ∝ H^(3/2) होता है।"
        }
      ]
    },
    {
      "id": "fm_pipe_flow",
      "title": "Pipe Flow, Reynolds Number, Head Losses & Boundary Layer",
      "subtitle": "Laminar f=64/Re • Darcy-Weisbach • Max Power (H/3) • Dimensionless Numbers",
      "diagram": "bernoulli",
      "darkMeme": "💀 पाइप से Maximum Power तब मिलती है जब 1/3 हेड घर्षण (Friction) में बर्बाद हो जाए — यानी ज़िंदगी में भी पूरी 100% दक्षता की उम्मीद मत करो, 66.67% Output भी मिल जाए तो समझो Top कर गए!",
      "reelHook": "🚨 Exam Trap: Darcy Friction Factor f = 64/Re होता है, लेकिन Fanning Friction Coefficient f' = 16/Re (यानी f = 4 f') — 4 का फ़र्क़ पूरे 1.25 नंबर खा जाता है!",
      "def": "पाइप में प्रवाह Laminar है या Turbulent, यह <b>Reynolds Number (Re)</b> तय करता है। लंबे पाइप में मुख्य ऊर्जा हानि (Major Loss) घर्षण के कारण होती है जिसे <b>Darcy-Weisbach</b> समीकरण से निकाला जाता है।",
      "points": [
        "<b>पाइप में प्रवाह सीमाएँ:</b> <b>Re < 2000</b> (Laminar), <b>2000–4000</b> (Transition), <b>Re > 4000</b> (Turbulent)। (Flat Plate पर Re_critical = 5 × 10⁵)।",
        "<b>Laminar Pipe Flow (Hagen-Poiseuille):</b> Velocity Profile = <b>Parabolic</b>; <b>U_max = 2·V_avg</b> (दो समानांतर प्लेटों के बीच U_max = 1.5·V_avg)। Shear Stress त्रिज्या के साथ <b>Linear</b> (केंद्र पर 0, दीवार पर Max)।",
        "<b>Darcy Friction Factor:</b> Laminar Flow में <b>f = 64 / Re</b> (और Fanning f' = 16 / Re)।",
        "<b>Minor Losses:</b> Sudden Expansion = (V₁−V₂)²/2g | Sharp Entry = 0.5 V²/2g | Exit = V²/2g।",
        "<b>HGL vs TEL:</b> TEL (Total Energy Line) हमेशा HGL (Hydraulic Gradient Line) से <b>V²/2g ऊपर</b> होती है।",
        "<b>5 विमाहीन संख्याएँ (Dimensionless Numbers):</b> Re (Inertia/Viscous), <b>Froude Fr</b> (Inertia/Gravity — Open Channel/Ships), <b>Euler Eu</b> (Inertia/Pressure), <b>Weber We</b> (Inertia/Surface Tension), <b>Mach M</b> (Inertia/Elastic — V/c)।"
      ],
      "examples": [
        "यदि अचानक पाइप का वॉल्व बंद कर दिया जाए तो <b>Water Hammer</b> होता है जिससे पाइप में ज़ोर की आवाज़ व कंपन आता है।"
      ],
      "formulas": [
        "Reynolds Number: Re = (ρ V D) / μ = (V D) / ν",
        "Darcy-Weisbach Head Loss: h_f = (f L V²) / (2 g D) = (f L Q²) / (12.1 D⁵)  [f = 4 f']",
        "Max Power Transmission through Pipe: h_f = H / 3  ⇒  η_max = 66.67%",
        "Hydraulic Diameter: D_h = 4A / P  |  Mach No. M = V / c  (M > 1 Supersonic)"
      ],
      "trick": "<b>5 Dimensionless Numbers का मंत्र — 'R-V, F-G, E-P, W-S, M-E':</b> <b>R</b>eynolds = <b>V</b>iscous | <b>F</b>roude = <b>G</b>ravity | <b>E</b>uler = <b>P</b>ressure | <b>W</b>eber = <b>S</b>urface Tension | <b>M</b>ach = <b>E</b>lastic! (ऊपर हमेशा Inertia Force!)",
      "examFacts": [
        "पाइप का व्यास (D) आधा करने पर (समान Q के लिए) Friction Head Loss <b>32 गुना (2⁵)</b> बढ़ जाता है (h_f ∝ 1/D⁵)!",
        "<b>Boundary Layer Separation</b> केवल <b>Adverse Pressure Gradient (dP/dx > 0)</b> में होता है — Separation बिंदु पर <b>(∂u/∂y)_(y=0) = 0</b> होता है।",
        "<b>Series Pipes</b> में Discharge (Q) समान व Head Loss जुड़ते हैं; <b>Parallel Pipes</b> में Head Loss समान व Q जुड़ता है।"
      ],
      "numericals": [
        {
          "q": "एक पाइप में Laminar Flow के लिए Re = 800 है। Darcy Friction Factor (f) और Fanning Coefficient (f') ज्ञात करें।",
          "given": "Re = 800 (< 2000, अतः Laminar)",
          "formula": "f = 64 / Re  ;  f' = f / 4 = 16 / Re",
          "sol": "f = 64 / 800 = 0.08.   f' = 16 / 800 = 0.02",
          "ans": "f = 0.08 और f' = 0.02"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> Circular Pipe में <b>U_max / V_avg = 2.0</b> होता है, लेकिन Parallel Plates में <b>1.5</b> — सवाल ध्यान से पढ़ना!",
        "<b>Trap 2:</b> <b>Flat Plate</b> के लिए Critical Reynolds Number <b>5 × 10⁵</b> होता है, 2000 नहीं (2000 केवल Pipe के लिए है)!"
      ],
      "mcqs": [
        {
          "q": "पाइप में अधिकतम पावर ट्रांसमिशन की स्थिति में घर्षण हानि (h_f) कुल हेड (H) की कितनी होती है?",
          "opts": [
            "H / 2",
            "H / 3",
            "H / 4",
            "2H / 3"
          ],
          "ans": 1,
          "exp": "अधिकतम पावर के लिए h_f = H/3 और अधिकतम दक्षता η = 2/3 = 66.67% होती है।"
        },
        {
          "q": "Weber Number किन दो बलों का अनुपात है?",
          "opts": [
            "Inertia / Viscous",
            "Inertia / Gravity",
            "Inertia / Surface Tension",
            "Inertia / Elastic"
          ],
          "ans": 2,
          "exp": "ट्रिक W-S: Weber Number = √(Inertia Force / Surface Tension Force)।"
        },
        {
          "q": "Boundary Layer Separation (प्रवाह पृथक्करण) के बिंदु पर वेग प्रवणता (∂u/∂y)_(y=0) कितनी होती है?",
          "opts": [
            "धनात्मक (> 0)",
            "ऋणात्मक (< 0)",
            "शून्य (Zero)",
            "अनंत"
          ],
          "ans": 2,
          "exp": "Separation बिंदु पर दीवार पर Shear Stress व (∂u/∂y) शून्य हो जाती है (और dP/dx > 0 होता है)।"
        }
      ]
    },
    {
      "id": "fm_turbines",
      "title": "Hydraulic Turbines — Pelton, Francis & Kaplan (हाइड्रोलिक टरबाइन)",
      "subtitle": "Head, Flow, Specific Speed • Draft Tube • Cavitation • Unit Quantities",
      "diagram": "hydro_turbines",
      "darkMeme": "💀 Pelton (High Head, कम पानी) vs Kaplan (Low Head, ज़्यादा पानी) — बिल्कुल क्लास के दो बच्चों जैसा: एक के पास 'हाई लेवल ईगो (Head)' है पर नंबर कम, और दूसरे के पास 'ज़ीरो ईगो' है पर लगातार आउटपुट (Discharge) तगड़ा है!",
      "reelHook": "⚡ Specific Speed का सीधा ऑर्डर रट लो — Pelton (10–60) → Francis (60–300) → Kaplan (300–1000)! और Draft Tube केवल Francis व Kaplan में लगता है, Pelton में कभी नहीं!",
      "def": "<b>Hydraulic Turbine</b> जल की स्थितिज व गतिज ऊर्जा को यांत्रिक ऊर्जा में बदलती है। Pelton एक <b>Impulse</b> टरबाइन है जबकि Francis व Kaplan <b>Reaction</b> टरबाइन हैं।",
      "points": [
        "<b>Pelton Wheel:</b> Tangential Flow, Impulse — <b>High Head (> 250 m)</b>, Low Discharge। बकेट का विक्षेपण कोण <b>165°</b> (180° नहीं, ताकि लौटती धार अगली बकेट से न टकराए)। स्पीयर वॉल्व (Spear) से कंट्रोल।",
        "<b>Francis Turbine:</b> Mixed Flow (Radial Inward + Axial Outward), Reaction — <b>Medium Head (60–250 m)</b>।",
        "<b>Kaplan Turbine:</b> Axial Flow, Reaction — <b>Low Head (< 60 m)</b>, High Discharge। इसमें <b>Adjustable Runner Blades</b> (3 से 6 ब्लेड्स) होते हैं (Propeller में Fixed ब्लेड्स)।",
        "<b>Draft Tube (केवल Reaction Turbines में):</b> 1) पानी की बची गतिज ऊर्जा को दाब ऊर्जा में बदलता है, 2) टरबाइन को Tail Race से ऊपर लगाने की सुविधा देता है।",
        "<b>Unit Quantities:</b> Unit Speed N_u = N/√H | Unit Discharge Q_u = Q/√H | Unit Power P_u = P/H^(3/2)।"
      ],
      "examples": [
        "भाखड़ा नांगल व गांधी सागर में <b>Francis</b>, तथा कम ऊँचाई वाले मैदानी बाँधों में <b>Kaplan</b> टरबाइन लगती है।"
      ],
      "formulas": [
        "Specific Speed of Turbine: N_s = (N √P) / H^(5/4)  [P kW में, H m में]",
        "Pelton Wheel Jet Ratio: m = D / d (11–16)  |  No. of Buckets: Z = 15 + 0.5 m",
        "Pelton Max Hydraulic Efficiency: u = V₁ / 2 पर  ⇒  η_h(max) = (1 + cos φ) / 2",
        "Thoma's Cavitation Factor: σ = (H_atm − H_v − H_s) / H"
      ],
      "trick": "<b>Pelton-Francis-Kaplan मास्टर ट्रिक — 'P-F-K':</b><br/>• <b>Head:</b> P (High) > F (Med) > K (Low)<br/>• <b>Specific Speed (Ns):</b> P (10–60) < F (60–300) < K (300–1000)<br/>• <b>Flow:</b> P = Tangential | F = Mixed | K = Axial!",
      "examFacts": [
        "<b>Kaplan Turbine</b> में Part-load पर भी दक्षता बहुत उच्च रहती है क्योंकि इसके Guide Vanes व Runner Blades दोनों घूमाए जा सकते हैं (Double Regulation)।",
        "<b>Runaway Speed</b> = बिना लोड (Zero Load) के पूरे खुले गेट पर टरबाइन की अधिकतम गति (Pelton = 1.8 N, Kaplan = 2.5–3 N)।"
      ],
      "numericals": [
        {
          "q": "एक Pelton Wheel का व्यास D = 1.4 m और Jet व्यास d = 0.1 m है। बकेट्स की संख्या (Z) ज्ञात करें।",
          "given": "D = 1.4 m, d = 0.1 m ⇒ m = D/d = 14",
          "formula": "Z = 15 + 0.5 m",
          "sol": "Z = 15 + (0.5 × 14) = 15 + 7 = 22 Buckets",
          "ans": "22 Buckets"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र <b>Unit Power</b> में P / √H लिख देते हैं — ग़लत! N_u और Q_u में √H है, लेकिन <b>Unit Power P_u = P / H^(3/2)</b> होता है!",
        "<b>Trap 2:</b> <b>Pelton Wheel</b> में Cavitation नहीं होता क्योंकि वह वायुमंडलीय दाब पर चलती है; Cavitation केवल <b>Reaction Turbines</b> में होता है!"
      ],
      "mcqs": [
        {
          "q": "किस टरबाइन के Runner Blades को लोड के अनुसार घुमाया (Adjust) जा सकता है?",
          "opts": [
            "Pelton Wheel",
            "Francis Turbine",
            "Kaplan Turbine",
            "Propeller Turbine"
          ],
          "ans": 2,
          "exp": "Kaplan और Propeller दोनों Axial Flow हैं, लेकिन केवल Kaplan में Runner Blades Adjustable होते हैं।"
        },
        {
          "q": "Pelton Wheel के बकेट का विक्षेपण कोण (Deflection Angle) सामान्यतः कितना रखा जाता है?",
          "opts": [
            "90°",
            "120°",
            "165°",
            "180°"
          ],
          "ans": 2,
          "exp": "180° रखने पर लौटती हुई पानी की धार अगली बकेट के पीछे टकराएगी, इसलिए इसे 165° (φ = 15°) रखा जाता है।"
        },
        {
          "q": "Turbine की Specific Speed का सही सूत्र क्या है?",
          "opts": [
            "N√Q / H^(3/4)",
            "N√P / H^(5/4)",
            "N√P / H^(3/4)",
            "N√Q / H^(5/4)"
          ],
          "ans": 1,
          "exp": "टरबाइन के लिए N_s = N√P / H^(5/4) और पंप के लिए N_s = N√Q / H^(3/4) होता है।"
        }
      ]
    },
    {
      "id": "fm_pumps",
      "title": "Hydraulic Pumps — Centrifugal & Reciprocating (हाइड्रोलिक पंप)",
      "subtitle": "Priming • Cavitation/NPSH • Negative Slip • Air Vessel • Series vs Parallel",
      "diagram": "pumps",
      "darkMeme": "💀 बिना Priming किए Centrifugal Pump चालू करो तो सिर्फ़ आवाज़ करेगा, एक बूँद पानी नहीं निकालेगा — ठीक उन लोगों की तरह जो दिन भर बड़ी-बड़ी बातें (हवा) करते हैं, पर काम के नाम पर Output ज़ीरो!",
      "reelHook": "🔥 Multistage Pump की पक्की ट्रिक — 'S-H, P-D': Series = Head (ऊँचाई) बढ़ेगी | Parallel = Discharge (मात्रा) बढ़ेगी! और शुरू करते वक्त Delivery Valve बंद रखना!",
      "def": "<b>Hydraulic Pump</b> यांत्रिक ऊर्जा को द्रव की दाब ऊर्जा में बदलकर पानी को नीचे से ऊँचाई पर पहुँचाता है।",
      "points": [
        "<b>Centrifugal Pump:</b> Rotodynamic (Centrifugal Force) — High Discharge, Low/Medium Head। <b>Backward Curved Vanes</b> (β₂ < 90°) सबसे अधिक दक्ष होते हैं।",
        "<b>Volute Casing:</b> इसका बढ़ता हुआ क्षेत्रफल पानी की गतिज ऊर्जा (KE) को दाब ऊर्जा (Pressure) में बदलता है।",
        "<b>Priming:</b> चालू करने से पहले Suction Pipe व Casing से हवा निकालकर पानी भरना अनिवार्य है।",
        "<b>Cavitation & NPSH:</b> Cavitation हमेशा पंप के <b>Suction Side (Impeller Eye)</b> पर होता है। बचाव: <b>(NPSH)_available > (NPSH)_required</b>।",
        "<b>Reciprocating Pump:</b> Positive Displacement — Low Discharge, Very High Head। <b>Air Vessel</b> लगाने से प्रवाह एकसमान होता है और Friction Work (Single-Acting में <b>84.8%</b>, Double में <b>39.2%</b>) बचता है।"
      ],
      "examples": [
        "खेतों व घरों की सबमर्सिबल मोटर <b>Multi-Stage Centrifugal Pump (Impellers in Series)</b> है जो 200–300 फीट गहराई से पानी ऊपर लाती है।"
      ],
      "formulas": [
        "Specific Speed of Pump: N_s = (N √Q) / H^(3/4)  [Low Ns = Radial, High Ns = Axial]",
        "Slip of Reciprocating Pump = Q_th − Q_act  |  % Slip = (1 − Cd) × 100",
        "Shaft Power = (ρ · g · Q · H) / η_overall",
        "NPSH = (P_atm / ρg) − (P_v / ρg) − h_s − h_fs"
      ],
      "trick": "<b>Negative Slip कब होता है?</b> जब <b>Suction Pipe लंबा</b>, <b>Delivery Pipe छोटा</b> और पंप <b>तेज़ स्पीड</b> पर चले — तब Q_actual > Q_theoretical हो जाता है (Negative Slip)!",
      "examFacts": [
        "Centrifugal Pump को स्टार्ट करते समय <b>Delivery Valve को बंद (Closed)</b> रखा जाता है ताकि मोटर पर शुरुआती टॉर्क/करंट कम रहे (जबकि Axial Flow Pump में खुला रखते हैं!)।",
        "<b>Foot Valve</b> (Strainer सहित) सक्शन पाइप के निचले सिरे पर लगा एक Non-Return Valve है।",
        "<b>Gear Pump & Vane Pump</b> Rotary Positive Displacement पंप हैं (हाइड्रोलिक ऑयल सिस्टम में उपयोग)।"
      ],
      "numericals": [
        {
          "q": "एक Centrifugal Pump 0.04 m³/s पानी को 25 m ऊँचाई पर भेजता है। यदि Overall Efficiency 80% हो (g = 10 m/s²), तो आवश्यक Shaft Power निकालें।",
          "given": "Q = 0.04 m³/s, H = 25 m, η = 0.80, ρ = 1000 kg/m³",
          "formula": "Shaft Power = (ρ g Q H) / η",
          "sol": "Water Power = 1000 × 10 × 0.04 × 25 = 10,000 W = 10 kW.  Shaft Power = 10 / 0.80 = 12.5 kW",
          "ans": "12.5 kW"
        }
      ],
      "traps": [
        "<b>Trap 1:</b> छात्र Cavitation को पंप के Delivery Side पर टिक कर देते हैं — ग़लत! Cavitation हमेशा सबसे कम दाब वाले <b>Suction Side (Impeller Eye)</b> पर होता है!",
        "<b>Trap 2:</b> <b>Negative Slip</b> केवल Reciprocating Pump में होता है, Centrifugal में नहीं!"
      ],
      "mcqs": [
        {
          "q": "Centrifugal Pump चालू करते समय Delivery Valve किस स्थिति में होना चाहिए?",
          "opts": [
            "पूरी तरह खुला (Fully Open)",
            "पूरी तरह बंद (Fully Closed)",
            "आधा खुला",
            "कोई फर्क नहीं"
          ],
          "ans": 1,
          "exp": "Closed Delivery Valve पर शून्य डिस्चार्ज के कारण शुरुआती मोटर करंट (Starting Torque) न्यूनतम रहता है।"
        },
        {
          "q": "Single-Acting Reciprocating Pump में Air Vessel लगाने से घर्षण कार्य (Friction Work) की कितनी बचत होती है?",
          "opts": [
            "39.2%",
            "50%",
            "84.8%",
            "95%"
          ],
          "ans": 2,
          "exp": "Air Vessel से Single-Acting में 84.8% और Double-Acting में 39.2% Friction Work बचता है।"
        },
        {
          "q": "यदि दो समान Centrifugal Pumps को Parallel में जोड़ा जाए, तो क्या दोगुना होगा?",
          "opts": [
            "Head (ऊँचाई)",
            "Discharge (पानी की मात्रा)",
            "Specific Speed",
            "Cavitation"
          ],
          "ans": 1,
          "exp": "ट्रिक S-H, P-D: Parallel में Discharge दोगुना और Series में Head दोगुना होता है।"
        }
      ]
    }
  ]
}
);
