const SECS=[{"k": "lab1", "d": "lab", "t1": "Lab sheet – Spotting (Labelled radiographs)", "t2": "صور شيت اللاب بالإجابات — أهم حاجة للـ spotting"}, {"k": "placement", "d": "errors", "t1": "أخطاء وضع الفيلم", "t2": "Film Placement Errors"}, {"k": "pid", "d": "errors", "t1": "أخطاء توجيه الـ PID", "t2": "PID Alignment Errors"}, {"k": "angulation", "d": "errors", "t1": "أخطاء الزاوية", "t2": "Angulation Errors"}, {"k": "misc", "d": "errors", "t1": "أخطاء متنوعة", "t2": "Miscellaneous Errors"}, {"k": "exposure", "d": "errors", "t1": "أخطاء التعريض", "t2": "Exposure Factor Errors"}, {"k": "mx_inc", "d": "anatomy", "t1": "Maxillary Incisor", "t2": "منطقة القواطع العلوية"}, {"k": "mx_can", "d": "anatomy", "t1": "Maxillary Canine", "t2": "منطقة الناب العلوي"}, {"k": "mx_pm", "d": "anatomy", "t1": "Maxillary Premolar", "t2": "منطقة الضواحك العلوية"}, {"k": "mx_mol", "d": "anatomy", "t1": "Maxillary Molar", "t2": "منطقة الأضراس العلوية"}, {"k": "md_inc", "d": "anatomy", "t1": "Mandibular Incisor", "t2": "منطقة القواطع السفلية"}, {"k": "md_can", "d": "anatomy", "t1": "Mandibular Canine", "t2": "منطقة الناب السفلي"}, {"k": "md_pm", "d": "anatomy", "t1": "Mandibular Premolar", "t2": "منطقة الضواحك السفلية"}, {"k": "md_mol", "d": "anatomy", "t1": "Mandibular Molar", "t2": "منطقة الأضراس السفلية"}, {"k": "bisect", "d": "lab", "t1": "Bisecting angle technique", "t2": "من شيت اللاب: الزوايا ونقط الدخول"}];
const CARDS=[
{
"id": "L1",
"s": "lab1",
"d": "lab",
"img": [
"img/L001.jpg"
],
"t": "Lab image 1",
"lab": [
"A — Nasal fossae (nasal cavities)",
"B — Median palatine suture (intermaxillary suture)",
"C — Incisive foramen (anterior palatine foramen)",
"D — Root canal",
"E — Dentin",
"F — Enamel"
],
"x": "Upper incisor film: nasal fossae on top, median suture as a midline dark line, incisive foramen between the roots, plus tooth structure (canal, dentin, enamel = whitest).",
"tip": "",
"fc": 1,
"q": 0,
"xa": "صورة قواطع علوية: الـ nasal fossae فوق (A) سودا، والـ median suture خط أسود في النص (B)، والـ incisive foramen (C) بين جذور القواطع. وكمان تركيب السنة: root canal، dentin، enamel (الأبيض الأكتر).",
"ta": ""
},
{
"id": "L2",
"s": "lab1",
"d": "lab",
"img": [
"img/L002.jpg"
],
"t": "Lab image 2",
"lab": [
"C — Median palatine suture (intermaxillary suture) — radiolucent line",
"D — Overlapping of teeth"
],
"x": "Median palatine suture = thin midline radiolucent line. D = overlapped teeth (horizontal angulation).",
"tip": "",
"fc": 1,
"q": 0,
"xa": "الـ median palatine suture خط radiolucent رفيع في الـ midline (C). D = overlapping بين سنتين (horizontal angulation غلط).",
"ta": ""
},
{
"id": "L3",
"s": "lab1",
"d": "lab",
"img": [
"img/L003.jpg"
],
"t": "Lab image 3",
"lab": [
"A — Soft tissue of nose",
"B — Upper lip line (border of a heavy upper lip)",
"C — Lamina dura (radiopaque line) and periodontal ligament space (radiolucent line)"
],
"x": "Nose shadow over the roots, lip line across the crowns, lamina dura (white) + PDL space (black) around the root.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "A = ظل الأنف (soft tissue) فوق الجذور. B = lip line على التيجان. C = الـ lamina dura (خط أبيض) والـ PDL space (خط أسود) حوالين الجذر.",
"ta": ""
},
{
"id": "L4",
"s": "lab1",
"d": "lab",
"img": [
"img/L004.jpg"
],
"t": "Lab image 4",
"lab": [
"A — Incisive foramen (anterior palatine foramen)",
"B — Nasal fossae (nasal cavities)",
"C — Nasal septum"
],
"x": "Top row B C B = fossa – septum – fossa. A = incisive foramen between the centrals.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "B C B فوق: nasal fossa – nasal septum – nasal fossa. A = الـ incisive foramen بين جذور القواطع الوسطى.",
"ta": ""
},
{
"id": "L5",
"s": "lab1",
"d": "lab",
"img": [
"img/L005.jpg"
],
"t": "Lab image 5",
"lab": [
"A — Incisive foramen",
"B — Incisive canal (nasopalatine canal)",
"C — Nasal fossa (nasal cavity)",
"D — Nasal septum covered on each side by nasal mucosa",
"1 — Walls of the incisive canal",
"2 — Inferior nasal meatus"
],
"x": "Incisive canal runs from the nasal floor down to the incisive foramen; its walls (1) are white lines. 2 = inferior nasal meatus.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "Incisive canal ما بين الـ nasal fossa والـ incisive foramen، وحيطانها (1) خطوط بيضا. 2 = inferior nasal meatus.",
"ta": ""
},
{
"id": "L6",
"s": "lab1",
"d": "lab",
"img": [
"img/L006.jpg"
],
"t": "Lab image 6",
"lab": [
"A — Incisive canal (nasopalatine canal)",
"B — Lateral fossa (thin bone)",
"C — Walls of the incisive canal",
"D — Metal x-ray instrument"
],
"x": "Incisive canal in the middle, lateral fossa (thin bone) between lateral & canine, canal walls, and a metal instrument.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "A = incisive canal في النص. B = lateral fossa (عضم رقيق) بين الـ lateral والناب. C = جدران الـ incisive canal. D = الـ metal x-ray instrument (حاجة معدنية).",
"ta": ""
},
{
"id": "L7",
"s": "lab1",
"d": "lab",
"img": [
"img/L007.jpg"
],
"t": "Lab image 7",
"lab": [
"A — Anterior nasal spine",
"B — Anterior borders (floor) of nasal fossae",
"C — Nasal septum",
"D — Nasal fossae"
],
"x": "V-shaped anterior nasal spine, nasal floor, septum, and the fossae.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "A = anterior nasal spine (V في النص). B = أرضية الـ nasal fossae. C = nasal septum. D = nasal fossae.",
"ta": ""
},
{
"id": "L8",
"s": "lab1",
"d": "lab",
"img": [
"img/L008.jpg"
],
"t": "Lab image 8",
"lab": [
"A — Median palatine suture",
"B — Pulp chamber",
"C — Root canal"
],
"x": "Midline suture, pulp chamber, root canal.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "A = median palatine suture. B = pulp chamber. C = root canal.",
"ta": ""
},
{
"id": "L9",
"s": "lab1",
"d": "lab",
"img": [
"img/L009.jpg"
],
"t": "Lab image 9",
"lab": [
"A — Tip of nose (cartilaginous)",
"B — Upper lip"
],
"x": "Cartilaginous nose tip and upper lip shadows.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "A = طرف الأنف (cartilaginous tip). B = الشفة العليا (upper lip).",
"ta": ""
},
{
"id": "L10",
"s": "lab1",
"d": "lab",
"img": [
"img/L010.jpg"
],
"t": "Lab image 10",
"lab": [
"A — Inferior nasal conchae",
"B — Common nasal meatus",
"C — Inferior nasal meatus",
"D — Anterior border (floor) of nasal fossa",
"E — Nasal septum",
"F — Trabeculae in the maxillary bone (compare with mandible)"
],
"x": "Conchae inside the fossae, common & inferior meatus, nasal floor, septum; maxillary trabeculae are finer/denser than mandible.",
"tip": "",
"fc": 1,
"q": 0,
"xa": "A = inferior conchae جوه الـ fossae. B = common nasal meatus. C = inferior nasal meatus. D = أرضية الـ nasal fossa. E = nasal septum. F = trabeculae الماكسيلا (أدق وأكثف من المانديبل).",
"ta": ""
},
{
"id": "L11",
"s": "lab1",
"d": "lab",
"img": [
"img/L011.jpg"
],
"t": "Lamina dura",
"lab": [
"Arrows — Lamina dura"
],
"x": "Lamina dura = continuous thin white line around the root.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = lamina dura: خط أبيض رفيع متصل حوالين الجذر.",
"ta": ""
},
{
"id": "L12",
"s": "lab1",
"d": "lab",
"img": [
"img/L012.jpg"
],
"t": "Maxillary sinus and its pneumatization",
"lab": [
"Black arrows — Maxillary sinus and its pneumatization"
],
"x": "Maxillary sinus border dipping between the roots (pneumatization).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم السودا = حدود الـ maxillary sinus وهو عامل pneumatization نازل بين الجذور.",
"ta": ""
},
{
"id": "L13",
"s": "lab1",
"d": "lab",
"img": [
"img/L013.jpg"
],
"t": "Nutrient canals (narrow radiolucent bands on maxillary sinus wall)",
"lab": [
"White arrows — Nutrient canals (narrow radiolucent bands on maxillary sinus wall)"
],
"x": "Nutrient canals = thin dark lines on the sinus wall.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم البيضا = nutrient canals: خطوط radiolucent رفيعة على جدار الـ maxillary sinus.",
"ta": ""
},
{
"id": "L14",
"s": "lab1",
"d": "lab",
"img": [
"img/L014.jpg"
],
"t": "Inverted Y (of Ennis)",
"lab": [
"Inverted Y (of Ennis)"
],
"x": "Inverted Y of Ennis: nasal floor meets anterior sinus wall above the canine.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Inverted Y (of Ennis): تقاطع أرضية الـ nasal fossa مع الجدار الأمامي للـ sinus فوق الناب.",
"ta": ""
},
{
"id": "L15",
"s": "lab1",
"d": "lab",
"img": [
"img/L015.jpg"
],
"t": "Zygomatic process of the maxilla (U shape)",
"lab": [
"Zygomatic process of the maxilla (U shape)"
],
"x": "Zygomatic process of maxilla = white U above the molars.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Zygomatic process of maxilla: شكل U أبيض فوق الأضراس.",
"ta": ""
},
{
"id": "L16",
"s": "lab1",
"d": "lab",
"img": [
"img/L016.jpg"
],
"t": "Hamular process",
"lab": [
"Black arrows — Hamular process"
],
"x": "Hamular process behind the tuberosity.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = hamular process ورا الـ tuberosity.",
"ta": ""
},
{
"id": "L17",
"s": "lab1",
"d": "lab",
"img": [
"img/L017.jpg"
],
"t": "Zygomatic process and zygomatic bone",
"lab": [
"Black arrows — Zygomatic process and zygomatic bone"
],
"x": "Lower border of zygomatic process / zygomatic bone = horizontal white band above molar roots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = الحد السفلي للـ zygomatic process والـ zygomatic bone (شريط أبيض أفقي فوق جذور الأضراس).",
"ta": ""
},
{
"id": "L18",
"s": "lab1",
"d": "lab",
"img": [
"img/L018.jpg"
],
"t": "Genial tubercle and lingual foramen (circle)",
"lab": [
"Genial tubercle and lingual foramen (circle)"
],
"x": "Genial tubercles (white ring) with lingual foramen (black dot) in the centre.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الدايرة = genial tubercles (حلقة بيضا) وفي نصها الـ lingual foramen (نقطة سودا) تحت القواطع السفلية.",
"ta": ""
},
{
"id": "L19",
"s": "lab1",
"d": "lab",
"img": [
"img/L019.jpg"
],
"t": "Lingual foramen (genial tubercle area)",
"lab": [
"Arrow — Lingual foramen (genial tubercle area)"
],
"x": "Lingual foramen in the genial tubercle area.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "السهم = lingual foramen في منطقة الـ genial tubercles.",
"ta": ""
},
{
"id": "L20",
"s": "lab1",
"d": "lab",
"img": [
"img/L020.jpg"
],
"t": "Mental ridge",
"lab": [
"Arrows — Mental ridge"
],
"x": "Mental ridge = white inverted V below the lower incisors.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = mental ridge: خط أبيض على شكل V مقلوب تحت جذور القواطع السفلية.",
"ta": ""
},
{
"id": "L21",
"s": "lab1",
"d": "lab",
"img": [
"img/L021.jpg"
],
"t": "Mental fossa",
"lab": [
"Circle — Mental fossa"
],
"x": "Mental fossa = darker area around lower incisor roots (normal).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الدايرة = mental fossa: منطقة radiolucent حوالين جذور القواطع السفلية (طبيعي).",
"ta": ""
},
{
"id": "L22",
"s": "lab1",
"d": "lab",
"img": [
"img/L022.jpg"
],
"t": "Mental foramen",
"lab": [
"White arrow — Mental foramen"
],
"x": "Mental foramen = round radiolucency near a lower premolar apex.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "السهم الأبيض = mental foramen: radiolucency مدورة قرب apex الضاحك السفلي.",
"ta": ""
},
{
"id": "L23",
"s": "lab1",
"d": "lab",
"img": [
"img/L023.jpg"
],
"t": "External oblique ridge",
"lab": [
"White arrows — External oblique ridge"
],
"x": "External oblique ridge coming down from the ramus.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم البيضا = external oblique ridge: خط أبيض جاي من الـ ramus.",
"ta": ""
},
{
"id": "L24",
"s": "lab1",
"d": "lab",
"img": [
"img/L024.jpg"
],
"t": "External oblique ridge",
"lab": [
"Black arrows — External oblique ridge"
],
"x": "External oblique ridge.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم السودا = external oblique ridge.",
"ta": ""
},
{
"id": "L25",
"s": "lab1",
"d": "lab",
"img": [
"img/L025.jpg"
],
"t": "Submandibular fossa (radiolucent area inferior to the mylohyoid ridge)",
"lab": [
"Arrows — Submandibular fossa (radiolucent area inferior to the mylohyoid ridge)"
],
"x": "Submandibular fossa = dark area below the mylohyoid ridge.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = submandibular fossa: منطقة radiolucent تحت الـ mylohyoid ridge.",
"ta": ""
},
{
"id": "L26",
"s": "lab1",
"d": "lab",
"img": [
"img/L026.jpg"
],
"t": "Lab image 26",
"lab": [
"Black arrows — Zygomatic process and zygomatic bone",
"White arrows — Maxillary tuberosity and coronoid process"
],
"x": "Zygomatic process/bone (black arrows); tuberosity and coronoid process (white arrows).",
"tip": "",
"fc": 1,
"q": 0,
"xa": "الأسود = zygomatic process / zygomatic bone. الأبيض = maxillary tuberosity والـ coronoid process.",
"ta": ""
},
{
"id": "L27",
"s": "lab1",
"d": "lab",
"img": [
"img/L027.jpg"
],
"t": "Torus palatinus",
"lab": [
"Yellow outline — Torus palatinus"
],
"x": "Torus palatinus = large opacity over upper roots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "المحدد بالأصفر = torus palatinus: radiopacity كبيرة فوق جذور القواطع/الأضراس العلوية.",
"ta": ""
},
{
"id": "L28",
"s": "lab1",
"d": "lab",
"img": [
"img/L028.jpg"
],
"t": "Lateral fossa",
"lab": [
"Yellow outline — Lateral fossa"
],
"x": "Lateral fossa = radiolucency between lateral and canine.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "المحدد بالأصفر = lateral fossa: radiolucency بين الـ lateral incisor والناب.",
"ta": ""
},
{
"id": "L29",
"s": "lab1",
"d": "lab",
"img": [
"img/L029.jpg"
],
"t": "Maxillary sinus with corticated border",
"lab": [
"Yellow line — Maxillary sinus with corticated border"
],
"x": "Maxillary sinus with a corticated (white) border.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الخط الأصفر = maxillary sinus بحدود corticated (خط أبيض).",
"ta": ""
},
{
"id": "L30",
"s": "lab1",
"d": "lab",
"img": [
"img/L030.jpg"
],
"t": "Lingual foramen",
"lab": [
"Red circle — Lingual foramen"
],
"x": "Lingual foramen.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الدايرة الحمرا = lingual foramen.",
"ta": ""
},
{
"id": "L31",
"s": "lab1",
"d": "lab",
"img": [
"img/L031.jpg"
],
"t": "Lab image 31",
"lab": [
"a — External oblique ridge",
"b — Internal oblique ridge"
],
"x": "a external oblique (upper), b internal oblique / mylohyoid (lower).",
"tip": "",
"fc": 1,
"q": 0,
"xa": "a = external oblique ridge (الأعلى). b = internal oblique (mylohyoid) ridge (الأوطى).",
"ta": ""
},
{
"id": "L32",
"s": "lab1",
"d": "lab",
"img": [
"img/L032.jpg"
],
"t": "Yellow — Inferior alveolar canal",
"lab": [
"Yellow — Inferior alveolar canal"
],
"x": "Inferior alveolar canal = dark band between white lines.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأصفر = inferior alveolar (mandibular) canal: شريط أسود بين خطين أبيض.",
"ta": ""
},
{
"id": "L33",
"s": "lab1",
"d": "lab",
"img": [
"img/L033.jpg"
],
"t": "Nutrient canals",
"lab": [
"Yellow lines — Nutrient canals"
],
"x": "Nutrient canals between the lower incisor roots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الخطوط الصفرا = nutrient canals بين جذور القواطع السفلية.",
"ta": ""
},
{
"id": "L34",
"s": "lab1",
"d": "lab",
"img": [
"img/L034.jpg",
"img/L035.jpg"
],
"t": "Submandibular gland fossa (yellow shaded in the 2nd image)",
"lab": [
"Submandibular gland fossa (yellow shaded in the 2nd image)"
],
"x": "Submandibular gland fossa = wide dark sparse area below molar roots (shaded in 2nd image).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Submandibular gland fossa: منطقة radiolucent واسعة trabeculae قليلة تحت جذور الأضراس السفلية (الصورة التانية متلونة).",
"ta": ""
},
{
"id": "L36",
"s": "lab1",
"d": "lab",
"img": [
"img/L036.jpg"
],
"t": "Superior foramina of the incisive canal (two small round radiolucencies)",
"lab": [
"Arrows — Superior foramina of the incisive canal (two small round radiolucencies)"
],
"x": "Superior foramina of the incisive canal = two small round dark spots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = superior foramina of the incisive canal: نقطتين radiolucent صغيرين فوق.",
"ta": ""
},
{
"id": "L37",
"s": "lab1",
"d": "lab",
"img": [
"img/L037.jpg"
],
"t": "Nasal cavity opaque cortical bone border with V-shaped nasal spine anteriorly",
"lab": [
"Black arrows — Nasal cavity opaque cortical bone border with V-shaped nasal spine anteriorly"
],
"x": "Nasal cavity cortical border with the V-shaped nasal spine in front.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم السودا = حدود الـ nasal cavity (cortical bone أبيض) وفي الأمام الـ nasal spine على شكل V.",
"ta": ""
},
{
"id": "L38",
"s": "lab1",
"d": "lab",
"img": [
"img/L038.jpg"
],
"t": "Anterior nasal spine",
"lab": [
"Arrows — Anterior nasal spine"
],
"x": "Anterior nasal spine.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = anterior nasal spine.",
"ta": ""
},
{
"id": "L39",
"s": "lab1",
"d": "lab",
"img": [
"img/L039.jpg"
],
"t": "Lateral fossa",
"lab": [
"Arrows — Lateral fossa"
],
"x": "Lateral fossa.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأسهم = lateral fossa.",
"ta": ""
},
{
"id": "e4",
"s": "placement",
"d": "errors",
"img": [
"img/e04.jpg"
],
"t": "Incorrect film placement (too posterior)",
"x": "Premolar bitewing placed too far back: premolars are not fully shown, the film is full of molars.",
"tip": "Premolar BW must show the distal of the canine. No canine = too posterior.",
"fc": 1,
"q": 1,
"xa": "Bitewing الضواحك اتحط ورا زيادة (too posterior)، فالضواحك اللي المفروض تبان مش ظاهرة كويس والصورة مليانة أضراس.",
"ta": "Premolar bitewing لازم يبان فيه الـ distal of canine. لو مش باين ⇐ الفيلم ورا زيادة."
},
{
"id": "e5",
"s": "placement",
"d": "errors",
"img": [
"img/e05.jpg",
"img/e06.jpg",
"img/e07.jpg"
],
"t": "Dropped film corner",
"x": "One film corner drops down, so the occlusal plane runs diagonally across the film and teeth are cut at an angle.",
"tip": "Tilted occlusal plane = dropped corner.",
"fc": 1,
"q": 1,
"xa": "ركن الفيلم واقع لتحت، فالـ occlusal plane بيبان مايل (مش موازي لحافة الفيلم) وجزء من الأسنان بيتقص بشكل مايل.",
"ta": "بص على خط الإطباق: لو مايل على الفيلم بدل ما يكون أفقي ⇐ dropped corner."
},
{
"id": "e8",
"s": "placement",
"d": "errors",
"img": [
"img/e08.jpg"
],
"t": "Apices cut off",
"x": "Film not placed far enough above/below the occlusal plane, so the root apices are missing.",
"tip": "Need 2–3 mm of bone beyond the apex. Missing apex = apices cut off.",
"fc": 1,
"q": 1,
"xa": "الفيلم مش داخل كفاية فوق/تحت، فالـ apices مش ظاهرة في الصورة. سببه vertical placement غلط.",
"ta": "لازم يبان 2–3 mm بعد الـ apex. لو الجذر مقطوع ⇐ apices cut off."
},
{
"id": "e9",
"s": "placement",
"d": "errors",
"img": [
"img/e09.jpg"
],
"t": "Apices cut off – patient not biting on biteblock",
"x": "Patient not biting on the biteblock, so the film is not seated high enough and the incisor apices are cut off.",
"tip": "Open mouth in the photo = not biting = apices cut off.",
"fc": 1,
"q": 1,
"xa": "المريض مش عاضض على الـ biteblock، فالفيلم مش داخل لفوق كفاية وأطراف جذور القواطع اتقصت.",
"ta": "شوف الصورة الجانبية: البوق مفتوح والمريض مش عاضض."
},
{
"id": "e10",
"s": "placement",
"d": "errors",
"img": [
"img/e10.jpg"
],
"t": "Crown cut off",
"x": "Opposite error: film placed too far, so the crowns / occlusal plane are cut off.",
"tip": "Roots fine, crowns missing = crown cut off.",
"fc": 1,
"q": 1,
"xa": "العكس: الفيلم داخل زيادة لفوق/تحت فالـ crowns والـ occlusal plane مش باينين.",
"ta": "الجذور باينة كويس بس التيجان مقصوصة."
},
{
"id": "e11",
"s": "placement",
"d": "errors",
"img": [
"img/e11.jpg"
],
"t": "Black dot at the apex",
"x": "Embossed dot placed toward the apex instead of the occlusal/incisal edge; it overlaps the apex and can mimic a lesion.",
"tip": "\"Dot in the slot\" – the dot always goes to the occlusal side.",
"fc": 1,
"q": 1,
"xa": "النقطة البارزة (embossed dot) اتحطت ناحية الـ apex بدل ناحية الـ occlusal/incisal edge، فبتظهر فوق الـ apex وممكن تتلخبط مع آفة.",
"ta": "القاعدة: \"dot in the slot\" – النقطة دايمًا ناحية الإطباق."
},
{
"id": "e12",
"s": "pid",
"d": "errors",
"img": [
"img/e12.jpg"
],
"t": "Cone cutting (concept)",
"x": "X-ray beam not centred on the film, so part of the film is unexposed (clear/white area).",
"tip": "The beam circle must cover the whole film.",
"fc": 0,
"q": 0,
"xa": "الـ x-ray beam مش متسنتر على الفيلم، فجزء من الفيلم مش متعرض ويطلع أبيض (clear area) بحافة مستقيمة أو مقوسة.",
"ta": "دايرة الشعاع لازم تغطي الفيلم كله."
},
{
"id": "e13",
"s": "pid",
"d": "errors",
"img": [
"img/e13.jpg"
],
"t": "Cone cutting – paralleling instrument assembled wrong",
"x": "Paralleling instrument assembled wrong (ring upside down), so the beam misses part of the film.",
"tip": "Check ring + biteblock assembly before exposing.",
"fc": 0,
"q": 0,
"xa": "في الـ paralleling technique لو الجهاز متركب غلط (الـ ring مقلوب) الشعاع مش هيقع على الفيلم ويحصل cone cut.",
"ta": "اتأكد إن الـ ring والـ biteblock متجمعين صح قبل التعريض."
},
{
"id": "e14",
"s": "pid",
"d": "errors",
"img": [
"img/e14.jpg"
],
"t": "Cone cutting – bitewing",
"x": "Bitewing with the PID not centred on the film → cone cut.",
"tip": "Centre the PID on the bitewing tab.",
"fc": 0,
"q": 0,
"xa": "في الـ bitewing لو الـ PID مش متسنتر على الفيلم يحصل cone cut.",
"ta": ""
},
{
"id": "e15",
"s": "pid",
"d": "errors",
"img": [
"img/e15.jpg",
"img/e16.jpg"
],
"t": "Cone cutting",
"x": "Sharp-edged white (unexposed) area: curved edge with a round PID, straight edge with a rectangular PID.",
"tip": "White + sharp edge = cone cut.",
"fc": 1,
"q": 1,
"xa": "منطقة بيضا (unexposed) بحافة واضحة—مقوسة لو round PID ومستقيمة لو rectangular PID.",
"ta": "أبيض بحدود حادة = cone cut. (أبيض في الطرف التحتاني بسبب thyroid collar حاجة تانية)."
},
{
"id": "e18",
"s": "angulation",
"d": "errors",
"img": [
"img/e18.jpg"
],
"t": "Correct horizontal angulation",
"x": "Beam perpendicular to a line joining the buccal surfaces; film parallel to that line.",
"tip": "Beam ⟂ buccal line = open contacts.",
"fc": 0,
"q": 0,
"xa": "الشعاع لازم يكون perpendicular على الخط اللي بيوصل الـ buccal surfaces للأسنان، والفيلم موازي للخط ده.",
"ta": ""
},
{
"id": "e19",
"s": "angulation",
"d": "errors",
"img": [
"img/e19.jpg",
"img/e20.jpg"
],
"t": "Incorrect horizontal angulation → overlap",
"x": "Beam not perpendicular to the buccal surfaces: buccal of one tooth overlaps lingual of the next → overlapped contacts.",
"tip": "Horizontal error = OVERLAP. Vertical error = LENGTH change.",
"fc": 0,
"q": 0,
"xa": "لو الشعاع مش عمودي على الـ buccal surfaces، الـ buccal بتاع سنة بيركب على الـ lingual بتاع السنة اللي جنبها ⇐ overlap للـ contacts.",
"ta": "Horizontal ⇐ overlap. Vertical ⇐ طول السنة (elongation/foreshortening)."
},
{
"id": "e21",
"s": "angulation",
"d": "errors",
"img": [
"img/e21.jpg"
],
"t": "Overlap of crowns and roots",
"x": "Wrong horizontal angulation: crowns (black arrows) and roots (red arrow) overlap.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Horizontal angulation غلط: الـ contacts مقفولة والتيجان (أسهم سودا) والجذور (السهم الأحمر) راكبين على بعض.",
"ta": ""
},
{
"id": "e22",
"s": "angulation",
"d": "errors",
"img": [
"img/e22.jpg"
],
"t": "All contacts overlapped",
"x": "Every contact area is overlapped → horizontal angulation error.",
"tip": "Bitewing contacts should be open.",
"fc": 1,
"q": 1,
"xa": "كل الـ contact areas متداخلة ⇐ horizontal angulation غلط.",
"ta": "في الـ bitewing الـ contacts لازم تكون مفتوحة."
},
{
"id": "e23",
"s": "angulation",
"d": "errors",
"img": [
"img/e23.jpg"
],
"t": "Generalized overlap",
"x": "Overlap across the whole film → horizontal angulation error.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Overlap في كل الصورة ⇐ خطأ horizontal angulation.",
"ta": ""
},
{
"id": "e24",
"s": "angulation",
"d": "errors",
"img": [
"img/e24.jpg"
],
"t": "Overlap NOT due to technique (malaligned tooth)",
"x": "NOT a technique error: only one contact overlaps because that molar is out of alignment; all others are open.",
"tip": "One closed contact, rest open = malposed tooth, not error.",
"fc": 1,
"q": 1,
"xa": "مش خطأ تقني! contact واحد بس متداخل لأن الضرس نفسه خارج عن الـ alignment، وباقي الـ contacts مفتوحة.",
"ta": "لو contact واحد بس مقفول والباقي مفتوح ⇐ غالبًا سنة malposed مش خطأ."
},
{
"id": "e26",
"s": "angulation",
"d": "errors",
"img": [
"img/e26.jpg"
],
"t": "Elongation (diagram)",
"x": "Not enough vertical angulation → image longer than the tooth. Mainly a bisecting-angle problem.",
"tip": "Too LITTLE angle = too LONG tooth.",
"fc": 0,
"q": 0,
"xa": "Vertical angulation قليلة (not enough) ⇐ صورة السنة أطول من الحقيقة. بيحصل أكتر في الـ bisecting angle technique.",
"ta": "قليلة = طويلة."
},
{
"id": "e27",
"s": "angulation",
"d": "errors",
"img": [
"img/e27.jpg"
],
"t": "Elongation",
"x": "Tooth image longer than the real tooth (white lines = real length, arrow = end of image). Cause: not enough vertical angulation.",
"tip": "Elongation = Every angle too Low.",
"fc": 1,
"q": 1,
"xa": "السنة باينة أطول من طولها الحقيقي (الخطوط البيضا = الطول الحقيقي، السهم = نهاية صورة السنة). السبب: vertical angulation قليلة.",
"ta": "Elongation = Not enough vertical angulation."
},
{
"id": "e28",
"s": "angulation",
"d": "errors",
"img": [
"img/e28.jpg"
],
"t": "Foreshortening (diagram)",
"x": "Too much vertical angulation → image shorter than the tooth.",
"tip": "Too MUCH angle = too SHORT tooth.",
"fc": 0,
"q": 0,
"xa": "Vertical angulation زيادة (too much) ⇐ السنة تطلع أقصر من الحقيقة.",
"ta": "كتير = قصيرة."
},
{
"id": "e29",
"s": "angulation",
"d": "errors",
"img": [
"img/e29.jpg"
],
"t": "Foreshortening",
"x": "Tooth image shorter than the real tooth. Cause: too much vertical angulation.",
"tip": "Foreshortening = Far too steep.",
"fc": 1,
"q": 1,
"xa": "السنة باينة أقصر من الحقيقة (السهم عند نهاية السنة والخطوط البيضا طولها الحقيقي). السبب: vertical angulation زيادة.",
"ta": "Foreshortening = Too much vertical angulation."
},
{
"id": "e32",
"s": "misc",
"d": "errors",
"img": [
"img/e32.jpg",
"img/e33.jpg"
],
"t": "Reversed film",
"x": "Film placed backwards (lead foil in front): film is lighter and shows a tire-track / herringbone pattern.",
"tip": "Lighter film + tire tracks = reversed. White side faces the teeth.",
"fc": 1,
"q": 1,
"xa": "الفيلم اتحط بالضهر (الـ lead foil قدام). الصورة بتطلع أفتح (lighter) وعليها pattern زي أثر الكاوتش (tire-track / herringbone).",
"ta": "الوش الأبيض كله يبص ناحية الأسنان/الـ ring. Pattern + صورة فاتحة ⇐ reversed."
},
{
"id": "e35",
"s": "misc",
"d": "errors",
"img": [
"img/e35.jpg",
"img/e36.jpg"
],
"t": "Double exposure",
"x": "Same film exposed twice in two different areas → two different sets of teeth superimposed.",
"tip": "Two DIFFERENT areas = double exposure. Same area doubled = movement.",
"fc": 1,
"q": 1,
"xa": "نفس الفيلم اتعرض مرتين على منطقتين مختلفتين، فتلاقي صورتين لأسنان مختلفة فوق بعض.",
"ta": "صورتين لمنطقتين مختلفتين = double exposure. (نفس المنطقة مزدوجة/مغبشة = movement)."
},
{
"id": "e38",
"s": "misc",
"d": "errors",
"img": [
"img/e38.jpg"
],
"t": "Patient movement (blurring)",
"x": "Patient moved during exposure → all structures blurred.",
"tip": "Tubehead movement alone does not affect the image.",
"fc": 1,
"q": 1,
"xa": "المريض اتحرك أثناء التعريض ⇐ كل التراكيب مغبشة (blurred).",
"ta": "حركة الـ tubehead لوحدها من غير حركة المريض مش بتأثر على الصورة."
},
{
"id": "e39",
"s": "misc",
"d": "errors",
"img": [
"img/e39.jpg"
],
"t": "Patient/film movement – double image",
"x": "Patient opened slightly, film moved → double image of the SAME teeth. Can be confused with double exposure.",
"tip": "Same teeth, slightly shifted = movement.",
"fc": 1,
"q": 1,
"xa": "المريض فتح بُقه شوية أثناء التعريض فالفيلم اتحرك ⇐ صورة مزدوجة لنفس الأسنان. ممكن تتلخبط مع double exposure.",
"ta": "نفس الأسنان مكررة بإزاحة بسيطة = movement."
},
{
"id": "e40",
"s": "misc",
"d": "errors",
"img": [
"img/e40.jpg"
],
"t": "Patient movement",
"x": "Blurring of the whole image from patient movement.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Blurring في الصورة كلها بسبب حركة المريض.",
"ta": ""
},
{
"id": "e41",
"s": "misc",
"d": "errors",
"img": [
"img/e41.jpg"
],
"t": "Failure to remove glasses",
"x": "Glasses not removed → radiopaque frame/lens shadow on the film.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "النضارة ماتشالتش فظهرت radiopacity (الإطار) فوق الصورة.",
"ta": ""
},
{
"id": "e42",
"s": "misc",
"d": "errors",
"img": [
"img/e42.jpg"
],
"t": "Failure to remove partial denture",
"x": "Partial denture not removed → metal framework and clasps appear radiopaque.",
"tip": "Clasps on the film = denture left in.",
"fc": 1,
"q": 1,
"xa": "الـ partial denture (الـ metal framework والـ clasps) ظاهر radiopaque فوق الأسنان.",
"ta": "شكل clasps وmetal frame = طقم ماتشالش."
},
{
"id": "e43",
"s": "misc",
"d": "errors",
"img": [
"img/e43.jpg"
],
"t": "Film bending",
"x": "Film bent, usually by finger pressure on an unsupported area (bisecting). Distortion is most obvious at the canine, where the root curves off the film. Note hypercementosis on the 2nd premolar root.",
"tip": "Distortion in ONE part of the image = bending.",
"fc": 1,
"q": 1,
"xa": "الفيلم اتطوى/اتقوس—غالبًا من الصباع وهو بيضغط على منطقة مش مسنودة في الـ bisecting technique. باين أكتر في منطقة الناب: الجذر بيكمل منحني برا الفيلم. (لاحظ hypercementosis على جذر الـ 2nd premolar).",
"ta": "تشوّه/استطالة في جزء من الصورة بس = bending."
},
{
"id": "e44",
"s": "misc",
"d": "errors",
"img": [
"img/e44.jpg"
],
"t": "Film bending",
"x": "Distortion of part of the image from a bent film.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "تشوّه في جزء من الصورة بسبب انحناء الفيلم.",
"ta": ""
},
{
"id": "e45",
"s": "misc",
"d": "errors",
"img": [
"img/e45.jpg"
],
"t": "Film creasing",
"x": "Film over-softened / folded → thin black crease lines.",
"tip": "Thin sharp BLACK line = crease.",
"fc": 1,
"q": 1,
"xa": "الفيلم اتطبق/اتكسر من كتر ما اتطرّى ⇐ خطوط سودا رفيعة على الصورة.",
"ta": "خط أسود رفيع حاد = crease."
},
{
"id": "e46",
"s": "misc",
"d": "errors",
"img": [
"img/e46.jpg"
],
"t": "Beam blocked by thyroid collar",
"x": "Thyroid collar in the beam path → bottom of the film unexposed (white).",
"tip": "Common in maxilla with steep bisecting angles.",
"fc": 1,
"q": 1,
"xa": "الـ thyroid collar وقف قدام الشعاع ⇐ الجزء التحتاني من الفيلم مش متعرض (أبيض).",
"ta": "بيحصل أكتر في الماكسيلا مع الـ bisecting (vertical angulation عالية)."
},
{
"id": "e47",
"s": "misc",
"d": "errors",
"img": [
"img/e47.jpg",
"img/e48.jpg"
],
"t": "Phalangioma",
"x": "Patient's finger in the beam between PID and film → finger bones (phalanx) seen on film.",
"tip": "Phalanx + -oma = finger in the picture.",
"fc": 1,
"q": 1,
"xa": "صباع المريض جه في طريق الشعاع بين الـ PID والفيلم ⇐ صورة الصباع (عضمة السلامية) ظاهرة على الفيلم.",
"ta": "Phalanx + -oma = صباع في الصورة."
},
{
"id": "e49",
"s": "misc",
"d": "errors",
"img": [
"img/e49.jpg"
],
"t": "Bitewing of denture teeth",
"x": "Bitewing of denture teeth – unnecessary unless you plan to restore them.",
"tip": "No roots, no bone = denture teeth.",
"fc": 1,
"q": 1,
"xa": "Bitewing لأسنان طقم! الصورة دي ملهاش لازمة إلا لو هتعمل restoration للأسنان دي.",
"ta": "أسنان من غير جذور ولا عضم حوالين = denture teeth."
},
{
"id": "e50",
"s": "exposure",
"d": "errors",
"img": [
"img/e50.jpg"
],
"t": "Overexposure / just right / underexposure",
"x": "Left to right: overexposure (too dark) – just right – underexposure (too light).",
"tip": "OVER = dark, UNDER = light.",
"fc": 1,
"q": 1,
"xa": "من الشمال لليمين: Overexposure (غامقة جدًا) – Just right – Underexposure (فاتحة جدًا).",
"ta": "Over = Dark، Under = Light."
},
{
"id": "e51",
"s": "exposure",
"d": "errors",
"img": [
"img/e51.jpg"
],
"t": "Unexposed film",
"x": "Film never exposed to x-rays → clear, no image.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الفيلم ماتعرضش خالص للأشعة ⇐ يطلع شفاف/فاضي من غير أي صورة.",
"ta": ""
},
{
"id": "e52",
"s": "exposure",
"d": "errors",
"img": [
"img/e52.jpg"
],
"t": "Film exposed to light",
"x": "Film exposed to light → completely black.",
"tip": "Unexposed = clear/white. Light-exposed = black.",
"fc": 1,
"q": 1,
"xa": "الفيلم اتعرض للنور ⇐ يطلع أسود كله (black).",
"ta": "Unexposed = شفاف/أبيض. Exposed to light = أسود."
},
{
"id": "a3",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a03.jpg"
],
"t": "Maxillary incisor – diagram",
"x": "a nasal septum · b inferior concha · c nasal fossa · d anterior nasal spine · e incisive foramen · f median palatal suture · g soft tissue of nose · h lip line.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a nasal septum – b inferior concha – c nasal fossa – d anterior nasal spine – e incisive foramen – f median palatal suture – g soft tissue of nose – h lip line.",
"ta": ""
},
{
"id": "a4",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a04.jpg"
],
"t": "Maxillary incisor – skull (facial & palatal)",
"x": "Same structures on the skull: facial view a–d, palatal view e (incisive foramen) and f (median palatal suture).",
"tip": "",
"fc": 0,
"q": 0,
"xa": "نفس التراكيب على الجمجمة: من الـ facial (a,b,c,d) ومن الـ palatal (e incisive foramen، f median palatal suture).",
"ta": ""
},
{
"id": "a5",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a05.jpg"
],
"t": "Nasal septum",
"x": "Vertical radiopaque band in the midline above the incisors, dividing the nasal fossa in two.",
"tip": "Midline + vertical + WHITE = septum.",
"fc": 1,
"q": 1,
"xa": "خط radiopaque رأسي في الـ midline فوق القواطع، بيقسم الـ nasal fossa نصين.",
"ta": "Radiopaque رأسي في النص فوق."
},
{
"id": "a6",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a06.jpg"
],
"t": "Inferior concha",
"x": "Diffuse radiopacity inside the nasal fossa, on its lateral wall.",
"tip": "Grey mass inside the dark nasal cavity.",
"fc": 1,
"q": 1,
"xa": "Radiopacity منتشرة جوه الـ nasal fossa على الجنب (lateral wall).",
"ta": "كتلة رمادية جوه التجويف الأنفي."
},
{
"id": "a7",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a07.jpg"
],
"t": "Nasal fossa",
"x": "Two large radiolucent areas above the incisors, either side of the septum.",
"tip": "Big black areas on top = nasal fossa.",
"fc": 1,
"q": 1,
"xa": "منطقتين radiolucent كبار فوق القواطع على جنبي الـ nasal septum.",
"ta": "الأسود الكبير فوق القواطع."
},
{
"id": "a8",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a08.jpg"
],
"t": "Anterior nasal spine",
"x": "V-shaped radiopacity in the midline at the floor of the nasal fossa.",
"tip": "Pointed white V under the nose.",
"fc": 1,
"q": 1,
"xa": "Radiopacity على شكل V/مثلث في الـ midline عند أرضية الـ nasal fossa.",
"ta": "نقطة مدببة بيضا في النص تحت الأنف."
},
{
"id": "a9",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a09.jpg"
],
"t": "Incisive foramen",
"x": "Oval / heart-shaped radiolucency in the midline between the central incisor roots. Can mimic a cyst.",
"tip": "> ~6 mm → think incisive canal cyst.",
"fc": 1,
"q": 1,
"xa": "Radiolucency بيضاوي/قلب في الـ midline بين جذور القواطع الوسطى. ممكن يتلخبط مع cyst.",
"ta": "لو كبر عن ~6 mm فكر في incisive canal cyst."
},
{
"id": "a10",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a10.jpg"
],
"t": "Median palatal suture",
"x": "Thin radiolucent midline line between the centrals, bordered by radiopaque lines.",
"tip": "Midline + BLACK line = suture (septum is white).",
"fc": 1,
"q": 1,
"xa": "خط radiolucent رفيع رأسي في الـ midline بين القواطع الوسطى، حواليه حدود radiopaque.",
"ta": "خط أسود رفيع في النص (عكس الـ septum اللي أبيض)."
},
{
"id": "a11",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a11.jpg"
],
"t": "Soft tissue of the nose",
"x": "Faint radiopaque shadow of the nose soft tissue over the incisor roots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "ظل radiopaque خفيف (الـ soft tissue للأنف) فوق منطقة جذور القواطع.",
"ta": ""
},
{
"id": "a12",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a12.jpg"
],
"t": "Examples: lip line, periapical lesion",
"x": "Right: red arrows = lip line (lip-covered part of crowns looks lighter). Left: red arrow = periapical lesion after endo.",
"tip": "Lip line = horizontal light/dark border across the crowns.",
"fc": 1,
"q": 1,
"xa": "الأسهم الحمرا (يمين) = lip line: الجزء من التاج اللي مغطى بالشفة بيبان أفتح. الشمال: السهم الأحمر = periapical lesion بعد علاج عصب.",
"ta": "Lip line = حد أفقي بين جزء فاتح وجزء غامق على التيجان."
},
{
"id": "a13",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a13.jpg"
],
"t": "Mesiodens & chronic periapical periodontitis",
"x": "Red arrow = mesiodens (midline supernumerary tooth). Blue arrow = chronic periapical periodontitis; #9 non-vital from trauma, needs endo.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "السهم الأحمر = mesiodens (supernumerary tooth في الـ midline). السهم الأزرق = chronic periapical periodontitis؛ سنة #9 non-vital بسبب trauma ومحتاجة endo.",
"ta": ""
},
{
"id": "a14",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a14.jpg"
],
"t": "Incisive canal cyst & resorption",
"x": "Red arrows = incisive canal cyst. Purple = external resorption, blue = internal resorption. All incisors non-vital with periapical lesions.",
"tip": "Compare with the normal incisive foramen.",
"fc": 1,
"q": 1,
"xa": "الأسهم الحمرا = incisive canal cyst. البنفسجي = external resorption، الأزرق = internal resorption. كل القواطع non-vital وعليها periapical lesions.",
"ta": "تحط الصورة دي جنب الـ incisive foramen الطبيعي عشان تفرق."
},
{
"id": "a15",
"s": "mx_inc",
"d": "anatomy",
"img": [
"img/a15.jpg"
],
"t": "Soft tissue of nose & lip line",
"x": "Red = soft tissue of the nose, green = lip line.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأحمر = soft tissue of the nose، الأخضر = lip line.",
"ta": ""
},
{
"id": "a16",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a16.jpg"
],
"t": "Maxillary canine – diagram",
"x": "a floor of nasal fossa · b maxillary sinus · c lateral fossa · d nose · e nasolabial fold.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a floor of nasal fossa – b maxillary sinus – c lateral fossa – d nose – e nasolabial fold.",
"ta": ""
},
{
"id": "a17",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a17.jpg"
],
"t": "Maxillary canine – skull",
"x": "a floor of nasal fossa + b maxillary sinus form the inverted Y above the canine. c lateral fossa.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a floor of nasal fossa و b maxillary sinus بيكونوا شكل الـ inverted Y فوق الناب. c lateral fossa.",
"ta": ""
},
{
"id": "a18",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a18.jpg"
],
"t": "Inverted Y",
"x": "Floor of the nasal fossa (red) meets the anterior border of the maxillary sinus (blue) → an upside-down Y above the canine.",
"tip": "Inverted Y (of Ennis) = canine region landmark.",
"fc": 1,
"q": 1,
"xa": "أرضية الـ nasal fossa (أحمر) مع الحد الأمامي للـ maxillary sinus (أزرق) بيتقاطعوا ويعملوا حرف Y مقلوب فوق الناب.",
"ta": "Landmark مميز جدًا لصورة الناب العلوي."
},
{
"id": "a19",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a19.jpg"
],
"t": "Lateral fossa",
"x": "Radiolucency from a depression above and behind the lateral incisor. Rule out pathology by checking an intact lamina dura.",
"tip": "Between lateral & canine + intact lamina dura = normal.",
"fc": 1,
"q": 1,
"xa": "Radiolucency بسبب depression فوق وورا الـ lateral incisor. عشان تستبعد pathology اتأكد إن الـ lamina dura حوالين الأسنان سليمة.",
"ta": "بين الـ lateral والناب + lamina dura سليمة = طبيعي."
},
{
"id": "a20",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a20.jpg"
],
"t": "Nasolabial fold",
"x": "Red arrows = nasolabial fold: oblique line; area behind it is more opaque (thicker cheek). Inverted Y also visible.",
"tip": "Oblique soft-tissue line across the roots.",
"fc": 1,
"q": 1,
"xa": "الأسهم الحمرا = nasolabial fold: خط مايل يفصل منطقة أفتح (الخد التخين ورا) عن منطقة أغمق. ولاحظ الـ inverted Y.",
"ta": "خط soft tissue مايل بيعدي على الجذور."
},
{
"id": "a21",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a21.jpg"
],
"t": "Sinus around canine root & pneumatization",
"x": "Left: sinus wrapping around the canine root – can be mistaken for pathology. Right: white = floor of nasal fossa, red = sinus pneumatized between 2nd premolar and 1st molar.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الشمال: الـ maxillary sinus حوالين جذر الناب—ممكن يتفهم غلط على إنه pathology. اليمين: الأبيض = floor of nasal fossa، الأحمر = sinus عمل pneumatization بين الـ 2nd premolar والـ 1st molar.",
"ta": ""
},
{
"id": "a22",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a22.jpg"
],
"t": "Lateral fossa vs CPP",
"x": "Red = lateral fossa (normal). Pink = CPP (chronic periapical periodontitis: abscess/granuloma).",
"tip": "CPP is centred on the apex with broken lamina dura.",
"fc": 1,
"q": 1,
"xa": "الأحمر = lateral fossa (طبيعي). البينك = CPP (chronic periapical periodontitis: abscess/granuloma).",
"ta": "الفرق: الـ CPP مرتبط بالـ apex والـ lamina dura مكسورة."
},
{
"id": "a23",
"s": "mx_can",
"d": "anatomy",
"img": [
"img/a23.jpg"
],
"t": "Nasolacrimal canal",
"x": "Round/oval radiolucency above the canine region, seen with very steep vertical angulation.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Radiolucency بيضاوي/دائري فوق منطقة الناب، بيظهر مع vertical angulation عالية جدًا.",
"ta": ""
},
{
"id": "a24",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a24.jpg"
],
"t": "Maxillary premolar – diagram",
"x": "a zygomatic process of maxilla · b sinus septum · c floor of maxillary sinus.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a zygomatic process of maxilla – b sinus septum – c floor of maxillary sinus.",
"ta": ""
},
{
"id": "a25",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a25.jpg"
],
"t": "Maxillary premolar – skull",
"x": "a zygomatic process of maxilla · b sinus septum · c maxillary sinus.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a zygomatic process of maxilla، b sinus septum، c maxillary sinus.",
"ta": ""
},
{
"id": "a26",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a26.jpg"
],
"t": "Zygomatic process of maxilla",
"x": "U or J-shaped radiopacity, often over the molar roots (esp. bisecting). Red arrows = lower border of zygomatic bone.",
"tip": "White U above the molars.",
"fc": 1,
"q": 1,
"xa": "Radiopacity على شكل U أو J، غالبًا فوق جذور الأضراس خصوصًا مع الـ bisecting. الأسهم الحمرا = الحد السفلي للـ zygomatic bone.",
"ta": "U-shape أبيض فوق الأضراس."
},
{
"id": "a27",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a27.jpg"
],
"t": "Sinus septum",
"x": "Radiopaque line inside the sinus – folds of cortical bone from the floor/walls. Rarely divides the sinus into compartments.",
"tip": "White line inside the black sinus.",
"fc": 1,
"q": 1,
"xa": "خط radiopaque جوه الـ sinus—طيّات من cortical bone طالعة من الأرضية/الجدران. نادرًا بيقسم الـ sinus لـ compartments.",
"ta": "خط أبيض رأسي جوه الأسود بتاع الـ sinus."
},
{
"id": "a28",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a28.jpg"
],
"t": "Maxillary sinus & neurovascular canal",
"x": "Air-filled cavity lined with mucosa: radiolucent with a radiopaque border. Red arrows = neurovascular canal (superior alveolar vessels & nerves).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "تجويف هوائي مبطن بـ mucous membrane—radiolucent بحدود radiopaque. الأسهم الحمرا = neurovascular canal (superior alveolar vessels & nerves): خط radiolucent رفيع بحدود بيضا.",
"ta": ""
},
{
"id": "a29",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a29.jpg"
],
"t": "Mucous retention cyst & nasolabial fold",
"x": "Left: blue = mucous retention cyst (dome-shaped opacity in sinus), green = neurovascular canal. Right: red = nasolabial fold.",
"tip": "Grey dome rising from the sinus floor = retention cyst.",
"fc": 1,
"q": 1,
"xa": "الشمال: الأزرق = mucous retention cyst (radiopacity مقببة جوه الـ sinus)، الأخضر = neurovascular canal. اليمين: الأحمر = nasolabial fold.",
"ta": "قبة رمادية من أرضية الـ sinus = retention cyst."
},
{
"id": "a30",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a30.jpg"
],
"t": "Pneumatization",
"x": "Expansion of the sinus into surrounding bone, usually where teeth were lost early. Increases with age.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "تمدد جدار الـ sinus جوه العضم المحيط، غالبًا مكان أسنان اتخلعت بدري. بيزيد مع السن.",
"ta": ""
},
{
"id": "a31",
"s": "mx_pm",
"d": "anatomy",
"img": [
"img/a31.jpg"
],
"t": "Nasolabial fold",
"x": "Oblique soft-tissue line; area behind it is more radiopaque (thicker cheek).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "خط soft tissue مايل؛ ورا الخط المنطقة أفتح (radiopaque أكتر) لأن الخد أتخن.",
"ta": ""
},
{
"id": "a32",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a32.jpg"
],
"t": "Maxillary molar – diagram",
"x": "a maxillary tuberosity · b coronoid process · c hamular process · d pterygoid plates · e zygomatic arch · f maxillary sinus.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a maxillary tuberosity – b coronoid process – c hamular process – d pterygoid plates – e zygomatic arch – f maxillary sinus.",
"ta": ""
},
{
"id": "a33",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a33.jpg"
],
"t": "Maxillary molar – skull",
"x": "a tuberosity · b coronoid · c hamular process · d pterygoid plates · e zygomatic arch · f sinus (impacted 3rd molar superimposed).",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a tuberosity، b coronoid، c hamular process، d pterygoid plates، e zygomatic arch، f sinus. (فيه impacted third molar متطابق).",
"ta": ""
},
{
"id": "a34",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a34.jpg"
],
"t": "Maxillary tuberosity",
"x": "Rounded bony elevation at the back of the maxilla on each side; aids denture retention.",
"tip": "Last bone behind the last upper molar.",
"fc": 1,
"q": 1,
"xa": "البروز المدور في آخر الماكسيلا من ورا على الناحيتين—مهم في retention الطقم.",
"ta": "آخر حتة عضم ورا آخر ضرس فوق."
},
{
"id": "a35",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a35.jpg"
],
"t": "Coronoid process",
"x": "A MANDIBULAR structure seen on the upper molar film as a triangular opacity at the lower back corner, when the mouth is opened wide (bisecting + finger). Note a supernumerary molar.",
"tip": "White triangle in the lower posterior corner.",
"fc": 1,
"q": 1,
"xa": "تركيب من الـ mandible! بيظهر في صورة الضرس العلوي كـ radiopacity مثلثة تحت/ورا الـ tuberosity لما البق يتفتح على الآخر (bisecting + finger retention). (لاحظ supernumerary molar).",
"ta": "مثلث أبيض في الركن التحتاني الخلفي."
},
{
"id": "a36",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a36.jpg"
],
"t": "Hamular process & pterygoid plates",
"x": "White = hamular process (extension of the medial pterygoid plate of sphenoid), just behind the tuberosity. Purple = pterygoid plates.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأبيض = hamular process (امتداد الـ medial pterygoid plate من الـ sphenoid) ورا الـ tuberosity مباشرة. البنفسجي = pterygoid plates.",
"ta": ""
},
{
"id": "a37",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a37.jpg"
],
"t": "Zygomatic arch",
"x": "Zygomatic process of maxilla (U, blue) continues back as the zygomatic arch – a broad opacity over the molars.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الـ zygomatic bone بيبدأ قدام بالـ zygomatic process of maxilla (U-shape – سهم أزرق) ويكمل لورا كـ zygomatic arch (radiopacity عريضة فوق الأضراس).",
"ta": ""
},
{
"id": "a38",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a38.jpg"
],
"t": "Maxillary sinus around molar roots",
"x": "Sinus floor dips around molar/premolar roots; thin walls mean sinusitis can feel like toothache. Green coronoid, blue zygomatic bone, yellow septum, orange neurovascular canal.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "أرضية الـ sinus بتلف حوالين جذور الأضراس والضواحك وجدرانها ممكن ترق جدًا ⇐ الـ sinusitis ممكن تعمل ألم شبه ألم السنة. أخضر coronoid، أزرق zygomatic bone، أصفر sinus septum، برتقاني neurovascular canal.",
"ta": ""
},
{
"id": "a39",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a39.jpg"
],
"t": "Retention pseudocyst & distomolar",
"x": "Left: sinus visible in front of the 2nd molar, hidden behind by the zygoma; orange = mucous retention cyst. Right: green coronoid, blue distomolar, red third molar.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الشمال: الـ sinus باين قدام الـ 2nd molar ويختفي لورا بسبب الـ zygomatic bone؛ البرتقاني = mucous retention cyst. اليمين: أخضر coronoid، أزرق distomolar (supernumerary ورا الأضراس) طلع قبل الـ third molar (أحمر).",
"ta": ""
},
{
"id": "a40",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a40.jpg"
],
"t": "Sinus extending into zygomatic bone",
"x": "Green = zygomatic process (U). Sinus extended into the zygomatic bone, making it radiolucent (red). Orange coronoid, blue pterygoid plates, pink tuberosity.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "أخضر = zygomatic process of maxilla (U). الـ sinus اتمدد جوه الـ zygomatic bone فخلاه radiolucent (أحمر). برتقاني coronoid، أزرق pterygoid plates، بينك tuberosity.",
"ta": ""
},
{
"id": "a41",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a41.jpg"
],
"t": "Pneumatization after molar loss",
"x": "Pneumatization (red) increases with age and chronic sinusitis; classic after early loss of the 1st molar. Coronoid in the lower corner. Right film: 2 distomolars (blue).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Pneumatization (أحمر) بيزيد مع السن والـ chronic sinusitis، وأشهر حاجة بعد خلع الـ 1st molar بدري. الـ coronoid في الركن التحتاني. اليمين فيه 2 distomolars (أزرق).",
"ta": ""
},
{
"id": "a42",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a42.jpg"
],
"t": "Nutrient canal (maxilla)",
"x": "Thin radiolucent lines with radiopaque borders – vascular canals.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "خطوط radiolucent رفيعة بحدود radiopaque—قنوات أوعية دموية.",
"ta": ""
},
{
"id": "a43",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a43.jpg",
"img/a44.jpg"
],
"t": "Hard palate",
"x": "Horizontal radiopaque band above the upper molar roots.",
"tip": "Horizontal white band above the roots.",
"fc": 1,
"q": 1,
"xa": "خط/شريط radiopaque أفقي فوق جذور الأضراس العلوية.",
"ta": "شريط أبيض أفقي فوق الجذور."
},
{
"id": "a45",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a45.jpg"
],
"t": "Torus palatinus",
"x": "Large midline palatal bony overgrowth, seen as an opacity over upper roots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Radiopacity كبيرة (عضم زيادة benign) في الـ midline بتاع الـ palate، بتظهر فوق جذور الأضراس العلوية.",
"ta": ""
},
{
"id": "a46",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a46.jpg"
],
"t": "Pterygoid plates",
"x": "Vertical radiopacity behind the tuberosity.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Radiopacity رأسية ورا الـ tuberosity.",
"ta": ""
},
{
"id": "a47",
"s": "mx_mol",
"d": "anatomy",
"img": [
"img/a47.jpg"
],
"t": "Hamular process",
"x": "Small hook-like opacity pointing down just behind the tuberosity.",
"tip": "Hamulus = little hook.",
"fc": 1,
"q": 1,
"xa": "نتوء صغير radiopaque نازل لتحت ورا الـ tuberosity مباشرة.",
"ta": "زي الخطاف الصغير ورا الـ tuberosity."
},
{
"id": "a48",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a48.jpg"
],
"t": "Mandibular incisor – diagram",
"x": "a lingual foramen · b genial tubercles · c mental ridge · d mental fossa.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a lingual foramen – b genial tubercles – c mental ridge – d mental fossa.",
"ta": ""
},
{
"id": "a49",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a49.jpg"
],
"t": "Mandibular incisor – skull",
"x": "Lingual view: a lingual foramen, b genial tubercles. Facial view: c mental ridge, d mental fossa.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "Lingual view: a lingual foramen، b genial tubercles. Facial view: c mental ridge، d mental fossa.",
"ta": ""
},
{
"id": "a50",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a50.jpg"
],
"t": "Lingual foramen",
"x": "Small radiolucent \"hole\" in the centre of the genial tubercles; lingual nutrient vessels pass through.",
"tip": "Black dot inside a white ring below the incisors.",
"fc": 1,
"q": 1,
"xa": "نقطة radiolucent صغيرة في نص الـ genial tubercles—بيعدي فيها lingual nutrient vessels.",
"ta": "نقطة سودا جوه حلقة بيضا تحت القواطع."
},
{
"id": "a51",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a51.jpg"
],
"t": "Genial tubercles",
"x": "Radiopaque ring in the midline, halfway between the lower border and the incisor apices. Attachment of genioglossus & geniohyoid. Note double-rooted canine (red).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Radiopacity (حلقة بيضا) في الـ midline في النص بين الحد السفلي للفك والـ apices. attachment للـ genioglossus والـ geniohyoid. (لاحظ ناب بجذرين – أحمر).",
"ta": ""
},
{
"id": "a52",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a52.jpg"
],
"t": "Mental ridge",
"x": "Two radiopaque lines either side of the midline (raised mental protuberance); more visible with bisecting.",
"tip": "White inverted V below the lower incisors.",
"fc": 1,
"q": 1,
"xa": "خطين radiopaque على جنبي الـ midline (أجزاء مرتفعة من الـ mental protuberance)، بيظهروا أكتر مع الـ bisecting.",
"ta": "خطوط بيضا مايلة على شكل V مقلوبة تحت القواطع."
},
{
"id": "a53",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a53.jpg"
],
"t": "Mental fossa",
"x": "Labial depression over the incisor roots → radiolucency that can mimic pathology.",
"tip": "Darker area around lower incisor roots = normal.",
"fc": 1,
"q": 1,
"xa": "Depression على الـ labial فوق جذور القواطع ⇐ radiolucency ممكن تتفهم pathology.",
"ta": "منطقة رمادية غامقة حوالين جذور القواطع السفلية."
},
{
"id": "a54",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a54.jpg"
],
"t": "CPP vs mental fossa & nutrient canals",
"x": "Left: at the mental fossa site but actually chronic periapical periodontitis (non-vital, trauma). Right: orange = nutrient canals – seen in older people, high BP, advanced periodontitis.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الشمال: المكان مكان الـ mental fossa بس فعلاً chronic periapical periodontitis (أسنان non-vital من trauma). اليمين: البرتقاني = nutrient canals—بتظهر أكتر في كبار السن والضغط العالي والـ advanced periodontitis.",
"ta": ""
},
{
"id": "a55",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a55.jpg"
],
"t": "Mental ridge",
"x": "Radiopaque lines below the lower incisors.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Radiopaque lines تحت القواطع السفلية.",
"ta": ""
},
{
"id": "a56",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a56.jpg",
"img/a57.jpg"
],
"t": "Nutrient canals",
"x": "Thin vertical radiolucent lines between the lower incisor roots.",
"tip": "Black vertical lines between the roots.",
"fc": 1,
"q": 1,
"xa": "خطوط radiolucent رأسية رفيعة بين جذور القواطع السفلية.",
"ta": "خطوط سودا رأسية بين الجذور."
},
{
"id": "a58",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a58.jpg"
],
"t": "Torus mandibularis + lingual foramen + genial tubercles",
"x": "1 torus mandibularis · 2 lingual foramen · 3 genial tubercles.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "1 torus mandibularis، 2 lingual foramen، 3 genial tubercles.",
"ta": ""
},
{
"id": "a59",
"s": "md_inc",
"d": "anatomy",
"img": [
"img/a59.jpg"
],
"t": "Torus mandibularis",
"x": "Large round lingual bony overgrowth, seen as an opacity over lower incisor/premolar roots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "Radiopacity كبيرة مدورة فوق جذور القواطع/الضواحك السفلية—عضم زيادة benign على الـ lingual.",
"ta": ""
},
{
"id": "a60",
"s": "md_can",
"d": "anatomy",
"img": [
"img/a60.jpg"
],
"t": "Mandibular canine – diagram",
"x": "a mental ridge · b genial tubercles / lingual foramen · c mental foramen.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a mental ridge – b genial tubercles / lingual foramen – c mental foramen.",
"ta": ""
},
{
"id": "a61",
"s": "md_can",
"d": "anatomy",
"img": [
"img/a61.jpg"
],
"t": "Mandibular canine – skull",
"x": "Facial: a mental ridge, c mental foramen. Lingual: b1 genial tubercles, b2 lingual foramen.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "Facial: a mental ridge، c mental foramen. Lingual: b1 genial tubercles، b2 lingual foramen.",
"ta": ""
},
{
"id": "a62",
"s": "md_can",
"d": "anatomy",
"img": [
"img/a62.jpg"
],
"t": "Mental ridge (canine view)",
"x": "Raised parts of the mental protuberance, sloping down and back from the midline.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأجزاء المرتفعة من الـ mental protuberance، نازلة لتحت ولورا من الـ midline.",
"ta": ""
},
{
"id": "a63",
"s": "md_can",
"d": "anatomy",
"img": [
"img/a63.jpg"
],
"t": "Lingual foramen / genial tubercles (canine view)",
"x": "Same as in the mandibular incisor view.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "نفس وصف صورة القواطع السفلية.",
"ta": ""
},
{
"id": "a64",
"s": "md_can",
"d": "anatomy",
"img": [
"img/a64.jpg"
],
"t": "Mandibular canal & mental foramen",
"x": "Red = mandibular canal, blue = mental foramen.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الأحمر = mandibular canal، الأزرق = mental foramen.",
"ta": ""
},
{
"id": "a65",
"s": "md_pm",
"d": "anatomy",
"img": [
"img/a65.jpg"
],
"t": "Mandibular premolar – diagram",
"x": "a mylohyoid ridge · b mandibular canal · c submandibular gland fossa · d mental foramen.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a mylohyoid ridge – b mandibular canal – c submandibular gland fossa – d mental foramen.",
"ta": ""
},
{
"id": "a66",
"s": "md_pm",
"d": "anatomy",
"img": [
"img/a66.jpg"
],
"t": "Mandibular premolar – skull",
"x": "Facial: b mandibular canal, d mental foramen. Lingual: a mylohyoid (internal oblique) ridge, c submandibular gland fossa.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "Facial: b mandibular canal، d mental foramen. Lingual: a mylohyoid (internal oblique) ridge، c submandibular gland fossa.",
"ta": ""
},
{
"id": "a67",
"s": "md_pm",
"d": "anatomy",
"img": [
"img/a67.jpg"
],
"t": "Mylohyoid (internal oblique) ridge",
"x": "Radiopaque ridge for the mylohyoid muscle, running down and forward from the 3rd molar to the premolars.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "خط radiopaque—attachment للـ mylohyoid muscle—نازل لتحت ولقدام من منطقة الـ third molar لحد الضواحك.",
"ta": ""
},
{
"id": "a68",
"s": "md_pm",
"d": "anatomy",
"img": [
"img/a68.jpg"
],
"t": "Mandibular (inferior alveolar) canal",
"x": "Radiolucent band with radiopaque borders from the mandibular foramen to the mental foramen, close to the molar roots.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "شريط radiolucent بحدود radiopaque نازل من الـ mandibular foramen للـ mental foramen، قريب من جذور الأضراس. أوضح في صورة الأضراس.",
"ta": ""
},
{
"id": "a69",
"s": "md_pm",
"d": "anatomy",
"img": [
"img/a69.jpg"
],
"t": "Submandibular gland fossa",
"x": "Depression below the mylohyoid ridge housing the gland; clearer on the molar film.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الـ depression تحت الـ mylohyoid ridge مكان الغدة. أوضح في صورة الأضراس.",
"ta": ""
},
{
"id": "a70",
"s": "md_pm",
"d": "anatomy",
"img": [
"img/a70.jpg"
],
"t": "Mental foramen",
"x": "Round/oval radiolucency halfway between upper and lower borders of the mandible, premolar area. Can mimic a lesion over a premolar apex.",
"tip": "Change horizontal angle: foramen moves off the apex, lesion doesn't; lamina dura intact.",
"fc": 1,
"q": 1,
"xa": "Radiolucency مدورة/بيضاوي في النص بين الحد العلوي والسفلي لجسم الفك عند الضواحك. ممكن تشبه pathology لو جت فوق apex ضاحك.",
"ta": "غيّر الـ horizontal angulation: الـ foramen بيتحرك بعيد عن الـ apex، الآفة لأ، والـ lamina dura سليمة."
},
{
"id": "a71",
"s": "md_pm",
"d": "anatomy",
"img": [
"img/a71.jpg"
],
"t": "Mental foramen vs periapical lesion",
"x": "Left: blue mental foramen next to a periapical lesion on #21 (red), slight external resorption. Right: green mental foramen, yellow periapical lesion on #30 (overextended silver point, mesial root perforation).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الشمال: الأزرق mental foramen جنب periapical lesion على #21 (أحمر) + external resorption خفيف. اليمين: الأخضر mental foramen، الأصفر periapical lesion على #30 (مع overextended silver point وperforation في الـ mesial root).",
"ta": ""
},
{
"id": "a72",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a72.jpg"
],
"t": "Mandibular molar – diagram",
"x": "a external oblique ridge · b mylohyoid ridge · c mandibular canal · d submandibular gland fossa.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a external oblique ridge – b mylohyoid ridge – c mandibular canal – d submandibular gland fossa.",
"ta": ""
},
{
"id": "a73",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a73.jpg"
],
"t": "Mandibular molar – skull",
"x": "Facial: a external oblique ridge, c mandibular canal. Lingual: b mylohyoid ridge, d submandibular gland fossa.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "Facial: a external oblique ridge، c mandibular canal. Lingual: b mylohyoid ridge، d submandibular gland fossa.",
"ta": ""
},
{
"id": "a74",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a74.jpg"
],
"t": "Mandibular molar – labeled radiograph",
"x": "a external oblique ridge · b mylohyoid ridge · c mandibular canal · d submandibular gland fossa.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a external oblique ridge، b mylohyoid ridge، c mandibular canal، d submandibular gland fossa.",
"ta": ""
},
{
"id": "a75",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a75.jpg"
],
"t": "External oblique ridge",
"x": "Continuation of the anterior ramus border on the buccal side; distinct radiopaque line ending around the 1st molar. Buccinator attachment. (Red arrows = mylohyoid ridge.)",
"tip": "The HIGHER line = external oblique.",
"fc": 1,
"q": 1,
"xa": "امتداد الـ anterior border of ramus على الـ buccal، خط radiopaque واضح بينتهي عادة عند الـ 1st molar. attachment للـ buccinator. (الأحمر = mylohyoid ridge).",
"ta": "الخط الأعلى فيهم = external oblique."
},
{
"id": "a76",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a76.jpg"
],
"t": "Mylohyoid ridge (internal oblique)",
"x": "Lingual ridge from the 3rd molar to the premolar region; mylohyoid muscle attachment.",
"tip": "The LOWER line, often across the molar roots.",
"fc": 1,
"q": 1,
"xa": "على الـ lingual من الـ third molar للضواحك—attachment للـ mylohyoid muscle.",
"ta": "الخط الأوطى—غالبًا فوق جذور الأضراس."
},
{
"id": "a77",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a77.jpg"
],
"t": "Mandibular canal",
"x": "From the mandibular foramen (lingual of ramus) running down and forward: lingual at 3rd molar, buccal at premolars. Carries inferior alveolar nerve & vessels.",
"tip": "Black band between two white lines below the roots.",
"fc": 1,
"q": 1,
"xa": "بيبدأ من الـ mandibular foramen على الـ lingual of ramus، نازل لقدام—lingual عند الـ third molar وbuccal عند الضواحك. فيه الـ inferior alveolar nerve & vessels.",
"ta": "شريط أسود بين خطين أبيض تحت الجذور."
},
{
"id": "a78",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a78.jpg"
],
"t": "Submandibular gland fossa",
"x": "Lingual depression below the mylohyoid ridge; thin bone with sparse trabeculae → very radiolucent. Bilateral, which separates it from pathology.",
"tip": "Wide dark sparse area below the roots, under the mylohyoid.",
"fc": 1,
"q": 1,
"xa": "Depression على الـ lingual تحت الـ mylohyoid ridge. العضم رقيق والـ trabeculae قليلة ⇐ منطقة radiolucent جدًا. وجودها bilateral بيفرقها عن الـ pathology.",
"ta": "أسود واسع trabeculae قليلة تحت الجذور، تحت الـ mylohyoid."
},
{
"id": "a79",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a79.jpg"
],
"t": "External oblique vs mylohyoid ridge",
"x": "Red = external oblique, blue = mylohyoid. Usually parallel, external oblique always higher.",
"tip": "External = upper, Internal (mylohyoid) = lower.",
"fc": 1,
"q": 1,
"xa": "الأحمر external oblique، الأزرق mylohyoid. بيمشوا موازيين وغالبًا الـ external oblique أعلى دايمًا في الصورة.",
"ta": "External = فوق، Internal (mylohyoid) = تحت."
},
{
"id": "a80",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a80.jpg"
],
"t": "Mandibular canal close to third molar",
"x": "Canal (red = inferior border) runs very close to the molar roots, esp. the 3rd molar – an extraction risk. Left: severe dilaceration (green). Right: \"kissing\" impactions at the canal's upper border.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الـ canal (أحمر = حدها السفلي) قريب جدًا من جذور الأضراس خصوصًا الـ third molar ⇐ مشكلة في الخلع. الشمال: dilaceration شديد (أخضر). اليمين: \"kissing\" impactions عند الحد العلوي للـ canal.",
"ta": ""
},
{
"id": "a81",
"s": "md_mol",
"d": "anatomy",
"img": [
"img/a81.jpg"
],
"t": "Mandibular molar – labeled radiograph 2",
"x": "a external oblique ridge · b mylohyoid ridge · c submandibular gland fossa · d inferior border of mandible.",
"tip": "",
"fc": 0,
"q": 0,
"xa": "a external oblique ridge، b mylohyoid ridge، c submandibular gland fossa، d inferior border of mandible.",
"ta": ""
},
{
"id": "B173",
"s": "bisect",
"d": "lab",
"img": [
"img/L173.jpg"
],
"t": "Bisecting angle technique – principle",
"x": "Film placed against the tooth (not parallel). Draw an imaginary bisector halving the angle between the long axis of the tooth and the film; aim the central ray perpendicular to the bisector.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الفيلم بيتحط لاصق في السنة (مش موازي)، ونرسم خط وهمي (bisector) بيقسم الزاوية بين الـ long axis of tooth والفيلم نصين، والـ central ray يكون عمودي على الـ bisector.",
"ta": ""
},
{
"id": "B174",
"s": "bisect",
"d": "lab",
"img": [
"img/L174.jpg"
],
"t": "Rule of isometry (Cieszynski)",
"x": "Two congruent triangles share the bisector: if the ray is ⟂ the bisector, image length = real tooth length.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "مثلثين متطابقين بيشتركوا في ضلع (الـ bisector): لو الشعاع عمودي على الـ bisector، طول السنة على الفيلم = طولها الحقيقي.",
"ta": ""
},
{
"id": "B175",
"s": "bisect",
"d": "lab",
"img": [
"img/L175.jpg"
],
"t": "Imaginary bisector",
"x": "The bisector lies halfway between the long axis of the tooth and the film.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الـ bisector في نص الزاوية بين الـ long axis of tooth والفيلم.",
"ta": ""
},
{
"id": "B176",
"s": "bisect",
"d": "lab",
"img": [
"img/L176.jpg"
],
"t": "Central ray ⟂ bisector",
"x": "Central ray perpendicular to the imaginary bisector.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الـ central ray عمودي على الـ imaginary bisector.",
"ta": ""
},
{
"id": "B177",
"s": "bisect",
"d": "lab",
"img": [
"img/L177.jpg"
],
"t": "Central ray ⟂ bisector (maxilla & mandible)",
"x": "Same rule in maxilla and mandible.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "نفس القاعدة في الماكسيلا والمانديبل.",
"ta": ""
},
{
"id": "B178",
"s": "bisect",
"d": "lab",
"img": [
"img/L178.jpg"
],
"t": "Patient holds film with finger",
"x": "Patient holds film with the opposite hand: thumb for upper teeth, index finger for lower teeth.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "المريض يمسك الفيلم بصباع الإيد العكسية: الـ thumb للأسنان العلوية، والـ index للسفلية.",
"ta": ""
},
{
"id": "B179",
"s": "bisect",
"d": "lab",
"img": [
"img/L179.jpg"
],
"t": "Film placement rules",
"x": "Dot toward incisal/occlusal, white side toward teeth, film 2–3 mm (¼ inch) beyond the occlusal plane; vertical for anteriors, horizontal for posteriors.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الـ dot ناحية الـ incisal/occlusal، الوش الأبيض ناحية الأسنان، الفيلم يزيد 2–3 mm (¼ inch) عن الـ occlusal plane، رأسي للأمامي وأفقي للخلفي.",
"ta": ""
},
{
"id": "B180",
"s": "bisect",
"d": "lab",
"img": [
"img/L180.jpg"
],
"t": "Vertical angulation table",
"x": "Maxilla (+): incisors 55–60, canine 45–50, premolar 35–40, molar 25–30. Mandible (−): incisors 25–30, canine 15–20, premolar 5–10, molar 0–5.",
"tip": "Upper drops by ~10° per tooth group: 60 → 50 → 40 → 30. Lower: 30 → 20 → 10 → 0.",
"fc": 1,
"q": 1,
"xa": "Maxilla (+): incisors 55–60، canine 45–50، premolar 35–40، molar 25–30. Mandible (−): incisors 25–30، canine 15–20، premolar 5–10، molar 0–5.",
"ta": ""
},
{
"id": "B181",
"s": "bisect",
"d": "lab",
"img": [
"img/L181.jpg"
],
"t": "Vertical angulation errors",
"x": "Too much vertical angulation → foreshortening. Too little → elongation.",
"tip": "Too steep = too short.",
"fc": 1,
"q": 1,
"xa": "زيادة الـ vertical angulation ⇐ foreshortening. نقصها ⇐ elongation.",
"ta": ""
},
{
"id": "B182",
"s": "bisect",
"d": "lab",
"img": [
"img/L182.jpg"
],
"t": "Upper incisors angulation",
"x": "About +55/60°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي +55/60°.",
"ta": ""
},
{
"id": "B183",
"s": "bisect",
"d": "lab",
"img": [
"img/L183.jpg"
],
"t": "Upper canines angulation",
"x": "About +45/50°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي +45/50°.",
"ta": ""
},
{
"id": "B184",
"s": "bisect",
"d": "lab",
"img": [
"img/L184.jpg"
],
"t": "Upper premolars angulation",
"x": "About +35/40°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي +35/40°.",
"ta": ""
},
{
"id": "B185",
"s": "bisect",
"d": "lab",
"img": [
"img/L185.jpg"
],
"t": "Upper molars angulation",
"x": "About +20/30°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي +20/30°.",
"ta": ""
},
{
"id": "B186",
"s": "bisect",
"d": "lab",
"img": [
"img/L186.jpg"
],
"t": "Lower incisors angulation",
"x": "About −15/−20° (the table says −25/−30 – check which your doctor wants).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي −15/−20° (في الجدول −25/−30؛ اتأكد من الرقم اللي الدكتور عايزه).",
"ta": ""
},
{
"id": "B187",
"s": "bisect",
"d": "lab",
"img": [
"img/L187.jpg"
],
"t": "Lower canines angulation",
"x": "About −10/−15° (table: −15/−20).",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي −10/−15° (الجدول −15/−20).",
"ta": ""
},
{
"id": "B188",
"s": "bisect",
"d": "lab",
"img": [
"img/L188.jpg"
],
"t": "Lower premolars angulation",
"x": "About −5/−10°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي −5/−10°.",
"ta": ""
},
{
"id": "B189",
"s": "bisect",
"d": "lab",
"img": [
"img/L189.jpg"
],
"t": "Lower molars angulation",
"x": "About 0/−5°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "حوالي 0/−5°.",
"ta": ""
},
{
"id": "B190",
"s": "bisect",
"d": "lab",
"img": [
"img/L190.jpg"
],
"t": "Correct horizontal angulation",
"x": "Beam parallel to the interproximal surfaces (⟂ buccal surfaces) → open contacts.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الشعاع موازي للـ interproximal surfaces (عمودي على الـ buccal surfaces) ⇐ contacts مفتوحة.",
"ta": ""
},
{
"id": "B191",
"s": "bisect",
"d": "lab",
"img": [
"img/L191.jpg"
],
"t": "Incorrect horizontal angulation",
"x": "Beam not parallel to the contacts → crowns and roots overlap.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الشعاع مش موازي للـ contacts ⇐ overlap للتيجان والجذور.",
"ta": ""
},
{
"id": "B192",
"s": "bisect",
"d": "lab",
"img": [
"img/L192.jpg"
],
"t": "Correct vs incorrect horizontal angulation",
"x": "Left correct, right overlap.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الشمال صح، اليمين overlap.",
"ta": ""
},
{
"id": "B193",
"s": "bisect",
"d": "lab",
"img": [
"img/L193.jpg"
],
"t": "Point of entry – reference lines",
"x": "Maxilla: point of entry on the ala–tragus line. Mandible: line 0.5 cm above the lower border.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "الماكسيلا: على الـ ala–tragus line. المانديبل: خط 0.5 cm فوق الحد السفلي للفك.",
"ta": ""
},
{
"id": "B194",
"s": "bisect",
"d": "lab",
"img": [
"img/L194.jpg"
],
"t": "Cone cutting – wrong point of entry",
"x": "PID not centred on the film → part of the film unexposed.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "لو الـ PID مش متسنتر على الفيلم ⇐ جزء من الفيلم مش متعرض.",
"ta": ""
},
{
"id": "B195",
"s": "bisect",
"d": "lab",
"img": [
"img/L195.jpg"
],
"t": "Point of entry – upper incisors & canines",
"x": "Incisors: tip of nose. Canine: 5 mm distal to the ala of the nose.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "القواطع: tip of nose. الناب: 5 mm distal للـ ala of nose.",
"ta": ""
},
{
"id": "B196",
"s": "bisect",
"d": "lab",
"img": [
"img/L196.jpg"
],
"t": "Point of entry – upper premolars & molars",
"x": "Premolars: vertical line from the pupil to the ala–tragus line. Molars: 1st under outer canthus, 2nd 1 cm distal, 3rd 2 cm distal.",
"tip": "Molars: 1st under the outer corner of the eye, then +1 cm per molar.",
"fc": 1,
"q": 1,
"xa": "الضواحك: خط رأسي من نص العين (pupil) على الـ ala–tragus line. الأضراس: 1st تحت الـ outer canthus، 2nd أبعد 1 cm، 3rd أبعد 2 cm.",
"ta": ""
},
{
"id": "B197",
"s": "bisect",
"d": "lab",
"img": [
"img/L197.jpg"
],
"t": "Point of entry – mandible",
"x": "Same points, on a line 0.5 cm above the lower border of the mandible.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "نفس النقط لكن على خط 0.5 cm فوق الحد السفلي للمانديبل.",
"ta": ""
},
{
"id": "B198",
"s": "bisect",
"d": "lab",
"img": [
"img/L198.jpg"
],
"t": "Maxillary incisor exposure",
"x": "VA +55–60°, tip of nose.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA +55–60°، الشعاع على طرف الأنف.",
"ta": ""
},
{
"id": "B199",
"s": "bisect",
"d": "lab",
"img": [
"img/L199.jpg"
],
"t": "Maxillary canine exposure",
"x": "VA +45–50°, 5 mm distal to the ala.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA +45–50°، 5 mm distal للـ ala of nose.",
"ta": ""
},
{
"id": "B200",
"s": "bisect",
"d": "lab",
"img": [
"img/L200.jpg"
],
"t": "Maxillary premolar exposure",
"x": "VA +35–40°, pupil line on the ala–tragus line.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA +35–40°، خط من الـ pupil للـ ala–tragus line.",
"ta": ""
},
{
"id": "B201",
"s": "bisect",
"d": "lab",
"img": [
"img/L201.jpg"
],
"t": "Maxillary molar exposure",
"x": "VA +25–30°, outer canthus on the ala–tragus line.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA +25–30°، من الـ outer canthus للـ ala–tragus line.",
"ta": ""
},
{
"id": "B202",
"s": "bisect",
"d": "lab",
"img": [
"img/L202.jpg"
],
"t": "Mandibular incisor exposure",
"x": "VA −20 to −25°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA −20 to −25°.",
"ta": ""
},
{
"id": "B203",
"s": "bisect",
"d": "lab",
"img": [
"img/L203.jpg"
],
"t": "Mandibular canine exposure",
"x": "VA −15 to −20°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA −15 to −20°.",
"ta": ""
},
{
"id": "B204",
"s": "bisect",
"d": "lab",
"img": [
"img/L204.jpg"
],
"t": "Mandibular premolar exposure",
"x": "VA −5 to −10°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA −5 to −10°.",
"ta": ""
},
{
"id": "B205",
"s": "bisect",
"d": "lab",
"img": [
"img/L205.jpg"
],
"t": "Mandibular molar exposure",
"x": "VA 0 to −5°.",
"tip": "",
"fc": 1,
"q": 1,
"xa": "VA 0 to −5°.",
"ta": ""
}
];
const SELF=[{"img": "img/a83.jpg", "q": "A. Red arrows?", "a": "A. Floor of nasal fossa", "n": 1}, {"img": "img/a84.jpg", "q": "A red, B white, C blue, D yellow?", "a": "A. Red = coronoid process · B. White = maxillary sinus (pneumatized into maxillary tuberosity) · C. Blue = sinus septum · D. Yellow = zygomatic process", "n": 2}, {"img": "img/a85.jpg", "q": "A. Small radiolucency (green)?", "a": "A. Lingual foramen", "n": 3}, {"img": "img/a86.jpg", "q": "A. Radiopacity (blue)? B. Orange?", "a": "A. Blue = mylohyoid ridge · B. Orange = submandibular gland fossa", "n": 4}, {"img": "img/a87.jpg", "q": "A. Yellow? B. Red?", "a": "A. Yellow = zygomatic process · B. Red = maxillary sinus", "n": 5}, {"img": "img/a88.jpg", "q": "A red? B orange? C blue (radiolucent line)?", "a": "A. Red = inferior concha · B. Orange = nasal septum · C. Blue = median palatal suture", "n": 6}, {"img": "img/a89.jpg", "q": "A. Red arrows?", "a": "A. Mental ridge", "n": 7}, {"img": "img/a90.jpg", "q": "A. Red arrows? B. Radiolucent area around canal?", "a": "A. Mandibular canal · B. Submandibular gland fossa", "n": 8}, {"img": "img/a91.jpg", "q": "White arrows?", "a": "Mandibular canal", "n": 9}, {"img": "img/a92.jpg", "q": "White arrows?", "a": "Mental foramen", "n": 10}];
const PAIRS=[{"a": "e35", "b": "e39", "t": "Double exposure vs Movement", "en": ["Double exposure: two DIFFERENT regions on one film (e.g. molars over incisors).", "Movement: the SAME teeth repeated with a small shift, or everything blurred."], "ar": "Double exposure = منطقتين مختلفتين فوق بعض. Movement = نفس الأسنان مكررة بإزاحة بسيطة أو الصورة كلها مغبشة."}, {"a": "e27", "b": "e29", "t": "Elongation vs Foreshortening", "en": ["Elongation: tooth too LONG → too LITTLE vertical angle.", "Foreshortening: tooth too SHORT → too MUCH vertical angle."], "ar": "طويلة = زاوية قليلة. قصيرة = زاوية كتير."}, {"a": "e15", "b": "e46", "t": "Cone cut vs Thyroid collar", "en": ["Cone cut: white area with a sharp CURVED or straight edge, any side of the film.", "Thyroid collar: white band at the BOTTOM of a maxillary film, collar outline."], "ar": "Cone cut = أبيض بحافة حادة مقوسة في أي ناحية. Thyroid collar = أبيض تحت في صورة الماكسيلا."}, {"a": "e51", "b": "e52", "t": "Unexposed vs Exposed to light", "en": ["Unexposed: clear / white, no image.", "Light-exposed: completely BLACK."], "ar": "مش متعرض = شفاف/أبيض. اتعرض للنور = أسود."}, {"a": "e32", "b": "e50", "t": "Reversed film vs Under/Overexposure", "en": ["Reversed: light film + tire-track (herringbone) pattern.", "Underexposure: light film, NO pattern. Overexposure: too dark."], "ar": "Reversed = فاتح + pattern زي أثر الكاوتش. Underexposure = فاتح من غير pattern."}, {"a": "e45", "b": "e43", "t": "Film creasing vs Film bending", "en": ["Creasing: thin sharp BLACK line(s).", "Bending: distorted/stretched part of the image (e.g. canine root curving off)."], "ar": "Crease = خط أسود رفيع. Bending = تشوّه في جزء من الصورة."}, {"a": "e8", "b": "e10", "t": "Apices cut off vs Crown cut off", "en": ["Apices cut off: crowns visible, root tips missing.", "Crown cut off: roots visible, crowns/occlusal plane missing."], "ar": "الجذور ناقصة = apices cut off. التيجان ناقصة = crown cut off."}, {"a": "e22", "b": "e24", "t": "Overlap error vs Malposed tooth", "en": ["Technique error: ALL/most contacts overlapped.", "Malposed tooth: ONE contact closed, the rest open."], "ar": "كل الـ contacts مقفولة = خطأ. واحد بس = سنة malposed."}, {"a": "a5", "b": "a10", "t": "Nasal septum vs Median palatal suture", "en": ["Septum: WHITE vertical band, high up between the nasal fossae.", "Suture: thin BLACK line, lower, between the central incisors."], "ar": "Septum = أبيض فوق بين الـ fossae. Suture = خط أسود رفيع تحت بين القواطع."}, {"a": "a9", "b": "a14", "t": "Incisive foramen vs Incisive canal cyst", "en": ["Foramen: small oval/heart dark area, ill-defined, < ~6 mm.", "Cyst: larger, well-defined round/heart radiolucency, may push roots."], "ar": "Foramen صغير وحدوده مش واضحة. Cyst أكبر وحدوده واضحة."}, {"a": "a19", "b": "a22", "t": "Lateral fossa vs Periapical lesion (CPP)", "en": ["Lateral fossa: diffuse dark area between lateral & canine; lamina dura INTACT.", "CPP: dark area centred on the APEX; lamina dura BROKEN."], "ar": "Lateral fossa = منتشرة والـ lamina dura سليمة. CPP = عند الـ apex والـ lamina dura مكسورة."}, {"a": "a70", "b": "a71", "t": "Mental foramen vs Periapical lesion", "en": ["Mental foramen: round dark spot near a lower premolar apex; PDL/lamina dura intact; moves when you change the horizontal angle.", "Lesion: attached to the apex, lamina dura lost, stays on the apex."], "ar": "الـ foramen بيتحرك مع تغيير الزاوية والـ lamina dura سليمة. الآفة لازقة في الـ apex."}, {"a": "a75", "b": "a76", "t": "External oblique vs Mylohyoid ridge", "en": ["External oblique: the HIGHER white line, continues from the ramus, ends ~1st molar.", "Mylohyoid (internal oblique): the LOWER line, often across the molar roots."], "ar": "External = الخط اللي فوق. Mylohyoid = اللي تحت."}, {"a": "a77", "b": "a78", "t": "Mandibular canal vs Submandibular fossa", "en": ["Mandibular canal: dark BAND between two thin white lines, below the roots.", "Submandibular fossa: wide diffuse dark area with sparse trabeculae, below the mylohyoid ridge."], "ar": "Canal = شريط أسود بين خطين أبيض. Fossa = منطقة سودا واسعة trabeculae قليلة."}, {"a": "a26", "b": "a27", "t": "Zygomatic process vs Sinus septum", "en": ["Zygomatic process: white U / J shape ABOVE the molars.", "Sinus septum: thin white line INSIDE the sinus."], "ar": "Zygomatic = U أبيض فوق الأضراس. Septum = خط أبيض جوه الـ sinus."}, {"a": "a35", "b": "a47", "t": "Coronoid process vs Hamular process", "en": ["Coronoid: big white TRIANGLE in the lower posterior corner (from the mandible).", "Hamular: small HOOK just behind the tuberosity."], "ar": "Coronoid = مثلث كبير تحت ورا. Hamular = خطاف صغير ورا الـ tuberosity."}, {"a": "a51", "b": "a52", "t": "Genial tubercles vs Mental ridge", "en": ["Genial tubercles: white RING in the midline (lingual foramen = dark dot in the middle).", "Mental ridge: white lines forming an inverted V either side of the midline."], "ar": "Genial = حلقة بيضا في النص. Mental ridge = V مقلوبة."}, {"a": "a53", "b": "a54", "t": "Mental fossa vs CPP (lower incisors)", "en": ["Mental fossa: diffuse darker area, lamina dura intact, teeth vital.", "CPP: dark area around the apices, lamina dura lost, non-vital teeth."], "ar": "Mental fossa = منتشرة والـ lamina dura سليمة. CPP = عند الـ apex."}];
