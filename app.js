// ================================================================
// [0] CONSTANTS & CONFIGURATION
// ================================================================

    // Split Lists (Updated with Outer Planets)
    const MAIN_PLANETS_LIST = ["ASC", "MC",  "포르투나","태양", "달", "수성", "금성", "화성", "목성", "토성", "천왕성", "해왕성", "명왕성", "남노드", "북노드"];
    const LOTS_LIST = ["Spirit", "Basis", "Basis2", "Exaltation", "Love"];
    
    // Symbols (Updated)
    const PLANETS = { 
        "태양": "☉", "달": "☽", "수성": "☿", "금성": "♀", "화성": "♂", "목성": "♃", "토성": "♄", 
        "천왕성": "♅", "해왕성": "♆", "명왕성": "♇",
        "포르투나": "⊗", "Spirit": "❂", "Basis": "⚓", "Basis2": "⚓²", "Exaltation": "ℰ",
        "Love": "♥", 
        "북노드": "☊", "남노드": "☋", "ASC": "ASC", "MC": "MC", "-": "" 
    };

    // Real Planets for Focus Logic (Updated)
    const REAL_PLANETS = ["태양", "달", "수성", "금성", "화성", "목성", "토성", "천왕성", "해왕성", "명왕성", "ASC", "MC", "포르투나"];
    
    // Color Classes (Updated)
    const PLANET_COLORS = { 
        "☉": "text-yellow-400", "☽": "text-yellow-100",  "☿": "text-violet-400", 
        "♀": "text-emerald-400", "♂": "text-rose-500", "♃": "text-cyan-300", 
        "♄": "text-amber-600", 
        "♅": "text-sky-400", "♆": "text-indigo-400", "♇": "text-slate-400",
        "⊗": "text-pink-400",     
        "❂": "text-orange-300", "⚓": "text-blue-300", "⚓²": "text-indigo-400",
        "ℰ": "text-fuchsia-400", "♥": "text-rose-400",
        "☊": "text-gray-200", "☋": "text-gray-400", 
        "ASC": "text-white font-bold", "MC": "text-white font-bold", "": "text-gray-800" 
    };

    // Hex Colors (Updated)
    const PLANET_HEX_COLORS = { 
        "☉": "#facc15", "☽": "#fef08a", "☿": "#a78bfa", "♀": "#34d399", 
        "♂": "#f43f5e", "♃": "#67e8f9", "♄": "#d97706", 
        "♅": "#38bdf8", "♆": "#818cf8", "♇": "#94a3b8",
        "⊗": "#f472b6",
        "❂": "#fdba74", "⚓": "#93c5fd", "⚓²": "#818cf8", "ℰ": "#e879f9",
        "♥": "#fb7185",
        "☊": "#e5e7eb", "☋": "#9ca3af", 
        "ASC": "#ffffff", "MC": "#ffffff", "": "#6b7280" 
    };

    const ORB_DATA = [ { val: 2, symbol: "2°" }, { val: 4, symbol: "4°" }, { val: 6, symbol: "6°" }, { val: 8, symbol: "8°" } ];

    const ZODIAC_DATA = [
        { name: "양자리", symbol: "♈", domicile: "화성", exaltation: "태양", detriment: "금성", fall: "토성", triplicity: "☉ / ♃" },
        { name: "황소자리", symbol: "♉", domicile: "금성", exaltation: "달", detriment: "화성", fall: "-", triplicity: "♀ / ☽" },
        { name: "쌍둥이자리", symbol: "♊", domicile: "수성", exaltation: "북노드", detriment: "목성", fall: "남노드", triplicity: "♄ / ☿" },
        { name: "게자리", symbol: "♋", domicile: "달", exaltation: "목성", detriment: "토성", fall: "화성", triplicity: "♀ / ♂" },
        { name: "사자자리", symbol: "♌", domicile: "태양", exaltation: "-", detriment: "토성", fall: "-", triplicity: "☉ / ♃" },
        { name: "처녀자리", symbol: "♍", domicile: "수성", exaltation: "수성", detriment: "목성", fall: "금성", triplicity: "♀ / ☽" },
        { name: "천칭자리", symbol: "♎", domicile: "금성", exaltation: "토성", detriment: "화성", fall: "태양", triplicity: "♄ / ☿" },
        { name: "전갈자리", symbol: "♏", domicile: "화성", exaltation: "-", detriment: "금성", fall: "달", triplicity: "♀ / ♂" },
        { name: "사수자리", symbol: "♐", domicile: "목성", exaltation: "남노드", detriment: "수성", fall: "북노드", triplicity: "☉ / ♃" },
        { name: "염소자리", symbol: "♑", domicile: "토성", exaltation: "화성", detriment: "달", fall: "목성", triplicity: "♀ / ☽" },
        { name: "물병자리", symbol: "♒", domicile: "토성", exaltation: "-", detriment: "태양", fall: "-", triplicity: "♄ / ☿" },
        { name: "물고기자리", symbol: "♓", domicile: "목성", exaltation: "금성", detriment: "수성", fall: "수성", triplicity: "♀ / ♂" }
    ];
    const ZODIAC_SYMBOLS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

    // Updated Bodies List
    const BODIES_EN = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"]; 
    
    // Updated Symbol Map
    const SYMBOL_MAP = { 
        'Sun': '☉', 'Moon': '☽', 'Mercury': '☿', 'Venus': '♀', 'Mars': '♂', 'Jupiter': '♃', 'Saturn': '♄', 
        'Uranus': '♅', 'Neptune': '♆', 'Pluto': '♇',
        'North Node': '☊', 'South Node': '☋', 'Fortuna': '⊗', 'ASC': 'ASC', 'MC': 'MC' 
    };
    
    // Updated Name Map
    const NAME_MAP = { 
        'Sun': '태양', 'Moon': '달', 'Mercury': '수성', 'Venus': '금성', 'Mars': '화성', 'Jupiter': '목성', 'Saturn': '토성', 
        'Uranus': '천왕성', 'Neptune': '해왕성', 'Pluto': '명왕성',
        'North Node': '북노드', 'South Node': '남노드', 'Fortuna': '포르투나', 
        'Spirit': 'Spirit', 'Basis': 'Basis', 'Basis2': 'Basis2', 'Exaltation': 'Exaltation', 'Love': 'Love', 'ASC': 'ASC', 'MC': 'MC' 
    };
    
    // Updated Abbr Map
    const ABBR = { 
        'Sun': 'Sun', 'Moon': 'Moon', 'Mercury': 'Mer', 'Venus': 'Ven', 'Mars': 'Mar', 'Jupiter': 'Jup', 'Saturn': 'Sat',
        'Uranus': 'Ura', 'Neptune': 'Nep', 'Pluto': 'Plu'
    };
    const RULERS_ABBR = ['Mar', 'Ven', 'Mer', 'Moon', 'Sun', 'Mer', 'Ven', 'Mar', 'Jup', 'Sat', 'Sat', 'Jup'];
    const EXALTS_VAL = { 'Sun': 0, 'Moon': 1, 'Mercury': 5, 'Venus': 11, 'Mars': 9, 'Jupiter': 3, 'Saturn': 6 };
    
    const TERMS = [
        [['Jup',6], ['Ven',12], ['Mer',20], ['Mar',25], ['Sat',30]], 
        [['Ven',8], ['Mer',14], ['Jup',22], ['Sat',27], ['Mar',30]], 
        [['Mer',6], ['Jup',12], ['Ven',17], ['Mar',24], ['Sat',30]], 
        [['Mar',7], ['Ven',13], ['Mer',19], ['Jup',26], ['Sat',30]], 
        [['Jup',6], ['Ven',11], ['Sat',18], ['Mer',24], ['Mar',30]], 
        [['Mer',7], ['Ven',17], ['Jup',21], ['Mar',28], ['Sat',30]], 
        [['Sat',6], ['Ven',14], ['Jup',21], ['Mer',28], ['Mar',30]], 
        [['Mar',7], ['Ven',11], ['Mer',19], ['Jup',24], ['Sat',30]], 
        [['Jup',12], ['Ven',17], ['Mer',21], ['Sat',26], ['Mar',30]], 
        [['Ven',7], ['Mer',14], ['Jup',22], ['Mar',26], ['Sat',30]], 
        [['Sat',7], ['Mer',13], ['Ven',20], ['Jup',25], ['Mar',30]], 
        [['Ven',12], ['Jup',16], ['Mer',19], ['Mar',28], ['Sat',30]] 
    ];

    const TRIP_RULERS = { 'Fire': ['Sun', 'Jup'], 'Earth': ['Ven', 'Moon'], 'Air': ['Sat', 'Mer'], 'Water': ['Ven', 'Mar'] };
    const ELEMENT_MAP = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3];
    const ELEMENT_NAMES = ['Fire', 'Earth', 'Air', 'Water'];
    const DECAN_SEQ = ['Mar', 'Sun', 'Ven', 'Mer', 'Moon', 'Sat', 'Jup'];
    const CHALDEAN_ORDER = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon'];
    const DAY_LORDS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];

// ================================================================
// [1] STATE & DOM
// ================================================================

    let currentAscIndex = 0; 
    let currentOrbIndex = 1; 
    let selectedHouseIndex = -1; 
    
    let connectionMode = 'standard'; 
    let antiscionConnections = [];
    let parallelConnections = []; 
    
    // ★ Focus State Variables
    let currentRulerInstance = null;  
    let currentSourceInstance = null; 
    
    // Fortuna Interaction State (0: None, 1: Network, 2: Dispositor)
    let fortunaInteractionState = 0;

    // 하우스 필터 상태 변수
    let baseHouseIndex = -1; 
    let activeHouseFilters = new Set(['angle']); 

    let offPoints = new Set();
    
    // Natal Planets Data
    let userPlanets = Array.from({ length: 12 }, () => new Map());
    // Dode Planets Data
    let dodePlanets = Array.from({ length: 12 }, () => new Map());

    let activeConnections = []; 
    let cachedPlanetPositions = []; 

let dodeConnections = [];           // Dode-Dode
    let natalDodeConnections = [];      // Natal-Dode

// ================================================================
    // [NEW] VISIBILITY STATE
    // ================================================================
    let showNatal = true;  // 디폴트: 보임
    let showDode = false;  // 디폴트: 숨김 (요청사항 반영)
    let showOuter = true;  // 디폴트: 보임
    
    // 외행성 목록 정의
    const OUTER_PLANETS_LIST = ["천왕성", "해왕성", "명왕성", "Uranus", "Neptune", "Pluto"];

    function toggleLayer(type) {
        if (type === 'natal') {
            showNatal = !showNatal;
            const btn = document.getElementById('layer-natal');
            setToggleButtonState(btn, showNatal);
        } 
        else if (type === 'dode') {
            showDode = !showDode;
            const btn = document.getElementById('layer-dode');
            setToggleButtonState(btn, showDode);
        }
        else if (type === 'outer') {
            showOuter = !showOuter;
            const btn = document.getElementById('layer-outer');
            setToggleButtonState(btn, showOuter);
        }
        
        // UI 업데이트
        updateTableAndHighlights();
    }

    // DOM References
    const ascWheelWrapper = document.getElementById('ascWheelWrapper');
    const ascWheel = document.getElementById('ascWheel');
    const centerAscIcon = document.getElementById('center-asc-icon');
    const tbody = document.getElementById('dignity-tbody');
    const statusText = document.getElementById('status-text');
    const tableScrollArea = document.getElementById('tableScrollArea');
    const tablePanel = document.getElementById('tablePanel');
    const aspectSvg = document.getElementById('aspectSvg');
    const formMessage = document.getElementById('form-message');
    const dateInputEl = document.getElementById('dateInput');
    const timeInputEl = document.getElementById('timeInput');
    const citySearchInputEl = document.getElementById('citySearch');
    const latInputEl = document.getElementById('lat');
    const lonInputEl = document.getElementById('lon');
    const tzInputEl = document.getElementById('tz');
    
    // Toggle Buttons
    const btnAnti = document.getElementById('conn-anti');
    const btnPara = document.getElementById('conn-para');
    const btnHide = document.getElementById('conn-hide');
    const antiDot = document.getElementById('anti-dot');
    const paraDot = document.getElementById('para-dot');

// [NEW] DOM References for new buttons
    const btnStandard = document.getElementById('conn-standard'); // ID 변경됨 (conn-show -> conn-standard)
    const btnDodeDode = document.getElementById('conn-dode-dode');
    const btnNatalDode = document.getElementById('conn-natal-dode');

    function setToggleButtonState(btn, isActive) {
        if (!btn) return;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    }

    function clearInputValidation() {
        [dateInputEl, timeInputEl, citySearchInputEl, latInputEl, lonInputEl, tzInputEl].forEach(input => {
            if (!input) return;
            input.setAttribute('aria-invalid', 'false');
            input.style.borderColor = '';
            input.style.boxShadow = '';
        });
    }

    function markInvalidInput(inputEl) {
        if (!inputEl) return;
        inputEl.setAttribute('aria-invalid', 'true');
        inputEl.style.borderColor = '#f87171';
        inputEl.style.boxShadow = '0 0 0 1px rgba(248, 113, 113, 0.5)';
    }

    function setFormMessage(message, tone = 'neutral') {
        if (!formMessage) return;
        formMessage.textContent = message || '';
        formMessage.classList.remove('text-gray-400', 'text-gray-300', 'text-red-400', 'text-emerald-400');
        if (!message) {
            formMessage.classList.add('text-gray-400');
            return;
        }
        if (tone === 'error') {
            formMessage.classList.add('text-red-400');
            return;
        }
        if (tone === 'success') {
            formMessage.classList.add('text-emerald-400');
            return;
        }
        formMessage.classList.add('text-gray-300');
    }

    function validateCalcInputs() {
        clearInputValidation();

        const dateVal = (dateInputEl?.value || '').trim();
        const timeVal = (timeInputEl?.value || '').trim();
        if (!dateVal) {
            markInvalidInput(dateInputEl);
            setFormMessage('Date is required.', 'error');
            return null;
        }
        if (!timeVal) {
            markInvalidInput(timeInputEl);
            setFormMessage('Time is required.', 'error');
            return null;
        }

        const [Y, M, D] = dateVal.split('-').map(Number);
        const [H, Min] = timeVal.split(':').map(Number);
        if ([Y, M, D, H, Min].some(v => !Number.isInteger(v))) {
            markInvalidInput(dateInputEl);
            markInvalidInput(timeInputEl);
            setFormMessage('Invalid date/time format.', 'error');
            return null;
        }

        const TZ = parseFloat(tzInputEl?.value || '');
        const LAT = parseFloat(latInputEl?.value || '');
        const LON = parseFloat(lonInputEl?.value || '');

        if (!Number.isFinite(LAT) || LAT < -90 || LAT > 90) {
            markInvalidInput(latInputEl);
            setFormMessage('Latitude must be between -90 and 90.', 'error');
            return null;
        }
        if (!Number.isFinite(LON) || LON < -180 || LON > 180) {
            markInvalidInput(lonInputEl);
            setFormMessage('Longitude must be between -180 and 180.', 'error');
            return null;
        }
        if (!Number.isFinite(TZ) || TZ < -12 || TZ > 14) {
            markInvalidInput(tzInputEl);
            setFormMessage('Timezone must be between -12 and 14.', 'error');
            return null;
        }

        return { Y, M, D, H, Min, TZ, LAT, LON };
    }

// ================================================================
// [2] ASTRO CALCULATION ENGINE (수정됨: 정밀 적위 계산 엔진)
// ================================================================
    const Astro = (function() {
        const PI = Math.PI, D2R = PI / 180, R2D = 180 / PI;
        const norm = x => { x %= 360; return x < 0 ? x + 360 : x; };
        
        const getT = (y, m, d, h, min, tz) => {
            const utc = Date.UTC(y, m-1, d, h, min) - (tz * 3600000);
            const jd = (utc / 86400000) + 2440587.5;
            return { T: (jd - 2451545.0) / 36525.0, JD: jd };
        };

        const getNutation = T => {
            const Om = norm(125.04452 - 1934.136261 * T) * D2R;
            const L = norm(280.4665 + 36000.7698 * T) * D2R;
            return { dPsi: (-17.2*Math.sin(Om)-1.32*Math.sin(2*L))/3600, dEps: (9.2*Math.cos(Om)+0.57*Math.cos(2*L))/3600 };
        };

        const getTrueParams = (T, JD, lon) => {
            const nut = getNutation(T);
            const trueEps = 23.4392911 - 0.0130042 * T + nut.dEps;
            const GMST = norm(280.46061837 + 360.98564736629 * (JD - 2451545.0) + 0.000387933 * T * T - T * T * T / 38710000);
            const RAMC = norm(GMST + nut.dPsi * Math.cos(trueEps * D2R) + lon);
            return { eps: trueEps * D2R, ramc: RAMC * D2R, prec: 1.39697 * T };
        };

        const els = {
            Mercury: {a:0.387099,e:0.205636,I:7.004979,L:252.250324,Ld:149472.674112,w:77.457796,wd:0.160477,N:48.330766,Nd:-0.125341},
            Venus: {a:0.723336,e:0.006777,I:3.394676,L:181.979100,Ld:58517.815387,w:131.602467,wd:0.002683,N:76.679843,Nd:-0.277694},
            Earth: {a:1.000003,e:0.016711,I:0.000050,L:100.464572,Ld:35999.372450,w:102.937682,wd:0.323274,N:0,Nd:0},
            Mars: {a:1.523710,e:0.093394,I:1.849691,L:-4.553432,Ld:19140.302685,w:-23.943630,wd:0.444411,N:49.559539,Nd:-0.292573},
            Jupiter: {a:5.202887,e:0.048386,I:1.304397,L:34.396441,Ld:3034.746128,w:14.728321,wd:0.212527,N:100.473909,Nd:0.204691},
            Saturn: {a:9.536676,e:0.053862,I:2.485992,L:49.954244,Ld:1222.493622,w:92.598878,wd:-0.418972,N:113.662424,Nd:-0.288678},
            Uranus: {a:19.189165,e:0.047257,I:0.772637,L:313.238104,Ld:428.482028,w:170.954276,wd:1.63000,N:74.016925,Nd:0.773720},
            Neptune: {a:30.069923,e:0.008590,I:1.770043,L:-55.120029,Ld:218.459453,w:44.964762,wd:0.31560,N:131.784226,Nd:-1.071300},
            Pluto: {a:39.482117,e:0.248827,I:17.140012,L:238.929038,Ld:145.207800,w:224.068916,wd:-0.00320,N:110.303937,Nd:-0.00770}
        };

        const solveKepler = (M, e) => { let E=M; for(let i=0;i<15;i++) E+=(M-E+e*Math.sin(E))/(1-e*Math.cos(E)); return E; };
        
        // 3D 좌표 및 황위(Lat) 계산 포함
        const getHelio = (k, T) => {
            const p = els[k], L=norm(p.L+p.Ld*T)*D2R, w=norm(p.w+p.wd*T)*D2R, N=norm(p.N+p.Nd*T)*D2R, I=p.I*D2R, e=p.e, a=p.a;
            const E = solveKepler(L-w, e);
            const v = Math.atan2(a*Math.sqrt(1-e*e)*Math.sin(E), a*(Math.cos(E)-e));
            const r = a*(1-e*Math.cos(E));
            const u = v + w - N; 
            
            const x = r * (Math.cos(N)*Math.cos(u) - Math.sin(N)*Math.sin(u)*Math.cos(I));
            const y = r * (Math.sin(N)*Math.cos(u) + Math.cos(N)*Math.sin(u)*Math.cos(I));
            const z = r * (Math.sin(u) * Math.sin(I)); // z 좌표(높이)

            return { x, y, z };
        };

// [수정됨] 달의 위치 고정밀 계산 (Meeus' Astronomical Algorithms, ELP 2000-85)
        const getMoon = (T) => {
            // 기본 주기 요소 (Mean Elements)
            const L_mean = norm(218.3164477 + 481267.88123421 * T); // 달의 평균 황경
            const D = norm(297.8501921 + 445267.1114034 * T);        // 달의 평균 이각 (Moon - Sun)
            const Ms = norm(357.5277233 + 35999.0503405 * T);        // 태양의 평균 근점이각
            const M = norm(134.9629814 + 477198.8673981 * T);        // 달의 평균 근점이각
            const F = norm(93.2719106 + 483202.0175381 * T);         // 달의 교점 이각

            const sin = Math.sin;

            // 황경 섭동 보정 (Σl) - 오차 0.05도 이내를 위한 상위 15개 항 적용
            let dL = 
                6.288774 * sin(M * D2R) +                         // Major Anomaly
                1.274027 * sin((2 * D - M) * D2R) +               // Evection (출차)
                0.658314 * sin(2 * D * D2R) +                     // Variation (이차)
                0.213618 * sin(2 * M * D2R) +
                -0.185116 * sin(Ms * D2R) +                       // Annual Equation (연주차)
                -0.114332 * sin(2 * F * D2R) +
                0.058793 * sin((2 * D - 2 * M) * D2R) +
                0.057066 * sin((2 * D - Ms - M) * D2R) +
                0.053322 * sin((2 * D + M) * D2R) +
                0.045758 * sin((2 * D - Ms) * D2R) +
                -0.040923 * sin((M - Ms) * D2R) +
                -0.034720 * sin(D * D2R) +
                -0.030383 * sin((M + Ms) * D2R) +
                0.015327 * sin((2 * D - 2 * F) * D2R) +
                -0.012528 * sin((Ms + 2 * F) * D2R);

            // 황위 섭동 보정 (Σb) - 상위 6개 항 적용
            let b = 
                5.128122 * sin(F * D2R) +
                0.280602 * sin((M + F) * D2R) +
                0.277693 * sin((M - F) * D2R) +
                0.173237 * sin((2 * D - F) * D2R) +
                0.055413 * sin((2 * D - M + F) * D2R) +
                0.046271 * sin((2 * D - M - F) * D2R);

            return { lon: norm(L_mean + dL), lat: b };
        };

        // 진교점(True Node) 정밀 계산 함수
        const getTrueNode = (T) => {
            // 1. 평균 교점(Mean Node) 기본 위치
            let meanNode = 125.04452 - 1934.136261 * T + 0.0020708 * T * T + (T * T * T) / 450000;

            // 2. 보정값 계산을 위한 매개변수 (달 계산과 동일)
            const D = norm(297.8501921 + 445267.1114034 * T);  // Moon Elongation
            const M = norm(134.9629814 + 477198.8673981 * T);  // Moon Anomaly
            const Ms = norm(357.5277233 + 35999.0503405 * T);  // Sun Anomaly
            const F = norm(93.2719106 + 483202.0175381 * T);   // Argument of Latitude

            const sin = Math.sin;

            // 3. 섭동 보정 (Nutations)
            const dOm = 
                -1.4979 * sin(2 * (D - F) * D2R) +
                -0.1500 * sin(Ms * D2R) +
                -0.1226 * sin(2 * D * D2R) +
                0.1176 * sin(2 * F * D2R) +
                -0.0801 * sin(2 * (M - F) * D2R);

            return norm(meanNode + dOm);
        };

        // 정밀 적위 계산 함수 (황위 포함)
        const getDeclination = (lon, lat, epsRad) => {
            const lRad = lon * D2R;
            const bRad = lat * D2R;
            const sinDec = Math.sin(bRad) * Math.cos(epsRad) + Math.cos(bRad) * Math.sin(epsRad) * Math.sin(lRad);
            return Math.asin(sinDec) * R2D;
        };

        return function(y, m, d, h, min, tz, latGeo, lonGeo) {
            const {T, JD} = getT(y, m, d, h, min, tz);
            const {eps, ramc, prec} = getTrueParams(T, JD, lonGeo);
            
            const earth = getHelio("Earth", T);
            const sunX = -earth.x, sunY = -earth.y; 
            const sunLon = norm(Math.atan2(sunY, sunX)*R2D + prec);
            
            let MC = Math.atan2(Math.sin(ramc), Math.cos(ramc)*Math.cos(eps))*R2D; MC=norm(MC);
            const ASC = norm(Math.atan2(Math.cos(ramc), -Math.sin(ramc)*Math.cos(eps) - Math.tan(latGeo*D2R)*Math.sin(eps))*R2D);

            const getBody = (id) => {
                let l, beta = 0, rx = false;
                if (id === "Moon") {
                    const mData = getMoon(T);
                    l = mData.lon; beta = mData.lat;
                }
else if (id === "NorthNode") { 
                    l = getTrueNode(T); 
                    beta = 0; 
                    rx = true; // 노드는 대체로 역행하므로 Rx 표시
                }
                else if (id === "SouthNode") { 
                    l = norm(getTrueNode(T) + 180); 
                    beta = 0; 
                    rx = true; 
                }
                else if (id === "Sun") { l = sunLon; beta = 0; }
                else {
                    const p = getHelio(id, T);
                    const dx = p.x - earth.x, dy = p.y - earth.y, dz = p.z - earth.z;
                    l = norm(Math.atan2(dy, dx)*R2D + prec);
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    beta = Math.atan2(dz, dist) * R2D; // 황위 계산
                    
                    const p2 = getHelio(id, T+1e-5), e2 = getHelio("Earth", T+1e-5); 
                    const l2 = norm(Math.atan2(p2.y-e2.y, p2.x-e2.x)*R2D + prec);
                    if (l2 - l < -180) rx=false; else if (l2-l > 180) rx=true; else if (l2 < l) rx=true;
                }
                return { lon: l, lat: beta, rx };
            };
            return { getBody, angles: { ASC, MC }, sunLon, eps, getDeclination };
        };
    })();



// ================================================================
// [3] HELPER FUNCTIONS
// ================================================================

    async function searchCity() {
        const query = (citySearchInputEl?.value || '').trim();
        clearInputValidation();
        if (!query) {
            markInvalidInput(citySearchInputEl);
            setFormMessage('Please enter a city name.', 'error');
            return;
        }

        setFormMessage('Searching city...', 'neutral');
        try {
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=ko&format=json`).then(r=>r.json());
            if (!geoRes.results || geoRes.results.length === 0) throw new Error("City not found");
            const { latitude, longitude, name } = geoRes.results[0];
            document.getElementById('lat').value = latitude;
            document.getElementById('lon').value = longitude;
            document.getElementById('citySearch').value = name;
            
            const altUrl = `https://api.open-meteo.com/v1/elevation?latitude=${latitude}&longitude=${longitude}`;
            const altRes = await fetch(altUrl).then(r => r.json());
            if (Array.isArray(altRes.elevation) && altRes.elevation.length > 0) {
                document.getElementById('alt').value = Math.round(altRes.elevation[0]);
            }

            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`).then(r=>r.json());
            if (weatherRes.utc_offset_seconds !== undefined) document.getElementById('tz').value = weatherRes.utc_offset_seconds / 3600;
            setFormMessage('City loaded. You can run calculation now.', 'success');
        } catch (e) {
            markInvalidInput(citySearchInputEl);
            setFormMessage(e.message || 'City search failed.', 'error');
        }
    }

    function getPlanetaryLords(y, m, d, h, min, tz, lat, lon, sunLon, eps) {
        const D2R = Math.PI/180, R2D = 180/Math.PI;
        const dec = Math.asin(Math.sin(sunLon*D2R) * Math.sin(eps));
        const latRad = lat * D2R;
        const cosH0 = (Math.sin(-0.8333*D2R) - Math.sin(latRad)*Math.sin(dec)) / (Math.cos(latRad)*Math.cos(dec));
        if(cosH0 < -1 || cosH0 > 1) return {day:'-', hour:'-', rise:'-', set:'-'}; 
        
        const H0 = Math.acos(cosH0) * R2D;
        const inputDate = new Date(y, m-1, d, h, min);
        let dayOfWeek = inputDate.getDay(); 
        
        const B = 360/365.24 * (Math.floor((inputDate - new Date(y, 0, 0)) / (1000 * 60 * 60 * 24)) - 81) * D2R;
        const EqT = 9.87 * Math.sin(2*B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
        const timeCorrection = (4 * (lon - 15*tz) + EqT); 
        const solarNoon = 12 * 60 - timeCorrection; 
        const semiDayArcMin = H0 * 4; 
        const sunriseMin = solarNoon - semiDayArcMin;
        const sunsetMin = solarNoon + semiDayArcMin;
        
        const currentMin = h * 60 + min;
        let rulerDayIndex = dayOfWeek;
        let isNight = false;
        let timeSinceStart = 0;
        let hourLength = 0;
        
        if (currentMin < sunriseMin) {
            rulerDayIndex = (dayOfWeek + 6) % 7;
            isNight = true;
            const dayLen = sunsetMin - sunriseMin;
            const nightLen = 1440 - dayLen;
            hourLength = nightLen / 12;
            timeSinceStart = (1440 - sunsetMin) + currentMin; 
        } else if (currentMin >= sunsetMin) {
            rulerDayIndex = dayOfWeek;
            isNight = true;
            const dayLen = sunsetMin - sunriseMin;
            const nightLen = 1440 - dayLen;
            hourLength = nightLen / 12;
            timeSinceStart = currentMin - sunsetMin;
        } else {
            rulerDayIndex = dayOfWeek;
            isNight = false;
            hourLength = (sunsetMin - sunriseMin) / 12;
            timeSinceStart = currentMin - sunriseMin;
        }
        
        const dayRulerName = DAY_LORDS[rulerDayIndex];
        let startIdx = CHALDEAN_ORDER.indexOf(dayRulerName);
        if (isNight) startIdx = (startIdx + 12) % 7;
        
        const hoursPassed = Math.floor(timeSinceStart / hourLength);
        const currentHourIdx = (startIdx + hoursPassed) % 7;
        
        const toTimeStr = (mTotal) => {
            let hh = Math.floor(mTotal/60);
            let mm = Math.floor(mTotal%60);
            if(hh>=24) hh-=24;
            return `${hh.toString().padStart(2,'0')}:${mm.toString().padStart(2,'0')}`;
        };

        return { day: dayRulerName, hour: CHALDEAN_ORDER[currentHourIdx], rise: toTimeStr(sunriseMin), set: toTimeStr(sunsetMin) };
    }

function getDignityInfo(bodyName, lon, isDayChart, sunLon, asc, lords) {
        const signIdx = Math.floor(lon / 30);
        const degree = lon % 30;
        const abbr = ABBR[bodyName];
        let essDig = "-", essType = "no"; 

        const domRulerName = Object.keys(ABBR).find(key => ABBR[key] === RULERS_ABBR[signIdx]);
        const exaltIdx = EXALTS_VAL[bodyName];
        const fallIdx = (exaltIdx !== undefined) ? (exaltIdx + 6) % 12 : -1;

        if (domRulerName === bodyName) { essDig = "Dom"; essType = "good"; }
        else if (signIdx === exaltIdx) { essDig = "Exl"; essType = "good"; }
        else if (RULERS_ABBR[(signIdx + 6) % 12] === abbr) { essDig = "Det"; essType = "bad"; }
        else if (signIdx === fallIdx) { essDig = "Fal"; essType = "bad"; }

        // --- 섹트(Sect) 계산 ---
        let isDiurnalPlanet = ['Sun', 'Jupiter', 'Saturn'].includes(bodyName);
        if (bodyName === 'Mercury') {
            let diff = sunLon - lon; if (diff < 0) diff += 360;
            isDiurnalPlanet = (diff > 0 && diff < 180);
        } else if (['Moon', 'Venus', 'Mars'].includes(bodyName)) isDiurnalPlanet = false;

        const hasTimeSect = (isDayChart === isDiurnalPlanet);
        let relPos = (lon - asc + 360) % 360;
        const isPlanetAbove = (relPos >= 180);
        const isSunAbove = isDayChart; 

        let hasSpaceSect = false;
        if (isDiurnalPlanet) {
            hasSpaceSect = (isPlanetAbove === isSunAbove);
        } else {
            hasSpaceSect = (isPlanetAbove !== isSunAbove);
        }
        
        // --- 텀, 데칸, 트리플리시티 계산 ---
        const termList = TERMS[signIdx];
        let termRuler = "-";
        for (let t of termList) { if (degree < t[1]) { termRuler = t[0]; break; } }
        
        const absDecanIdx = (signIdx * 3) + Math.floor(degree / 10);
        const decanRuler = DECAN_SEQ[absDecanIdx % 7];
        
        const element = ELEMENT_NAMES[ELEMENT_MAP[signIdx]];
        const tripRuler = isDayChart ? TRIP_RULERS[element][0] : TRIP_RULERS[element][1];

        // --- [수정됨] 패러그린 판단 로직 ---
        // 조건: 필수 위계가 없고, 텀/데칸/트리플리시티 주인도 아닐 때
        if (essDig === "-" && termRuler !== abbr && decanRuler !== abbr && tripRuler !== abbr) {
            
            // 루미너리(태양, 달) 체크
            const isLuminary = (bodyName === 'Sun' || bodyName === 'Moon');

            // 루미너리가 공간 섹트(Halb/Hayz 조건 중 공간)를 얻었다면 패러그린 면제
            if (isLuminary && hasSpaceSect) {
                essDig = "-";       // 패러그린 아님
                essType = "no";     // 색상 없음 (회색)
            } else {
                essDig = "Per";
                essType = "peregrine";
            }
        }
        
        const toSym = (name) => {
            const fullName = Object.keys(ABBR).find(k => ABBR[k] === name);
            return SYMBOL_MAP[fullName || name] || name;
        }

        return { 
            lord: (bodyName===lords.day?"Day":bodyName===lords.hour?"Hour":"-"),
            ess: { val: essDig, type: essType },
            hasTime: hasTimeSect, hasSpace: hasSpaceSect, 
            term: {name: toSym(termRuler), match: termRuler===abbr}, 
            decan: {name: toSym(decanRuler), match: decanRuler===abbr}, 
            trip: {name: toSym(tripRuler), match: tripRuler===abbr} 
        };
    }

    // [New Function] Calculate Dodecatemoria
function getDodecatemoria(lon) {
        const signPos = lon % 30;                 // 사인 내 도수 (0~30)
        const signStart = Math.floor(lon / 30) * 30; // 해당 사인의 시작점 (0, 30, 60...)
        
        // 공식: 사인 시작점 + (사인 내 도수 * 12)
        const dodeLon = signStart + (signPos * 12);
        
        return dodeLon % 360;
    }

// ================================================================
// [4] DOM RENDERING FUNCTIONS
// ================================================================

    function addMergedRow(tbody, name, deg, isRx, d) {
        const idx = Math.floor(deg / 30);
        const d_deg = Math.floor(deg % 30);
        const m = Math.floor((deg % 1) * 60);
        const signSym = ZODIAC_SYMBOLS[idx];
        const bodySym = SYMBOL_MAP[name];
        
        const colorClass = PLANET_COLORS[bodySym] || "text-gray-300";
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td class="${colorClass} symbol-font text-lg">${bodySym}</td>
            <td class="text-lg symbol-font text-gray-400">${signSym}</td>
            <td class="text-xs text-gray-500">${d_deg}°${m}' <span class="${isRx?'rx':''}">${isRx?'Rx':''}</span></td>
            <td class="${d.lord!=='-'?'good text-xs':'text-xs'}">${d.lord}</td>
            <td class="text-xs ${d.ess.type === 'good' ? 'good' : d.ess.type === 'bad' ? 'bad' : d.ess.type === 'peregrine' ? 'peregrine' : ''}">${d.ess.val}</td>
            <td class="text-xs"><span class="${d.hasTime?'sect-yes':'sect-no'}">${d.hasTime?'Yes':'No'}</span></td>
            <td class="text-xs"><span class="${d.hasSpace?'sect-yes':'sect-no'}">${d.hasSpace?'Yes':'No'}</span></td>
            <td class="symbol-font text-sm ${d.term.match?'good':''}">${d.term.name}</td>
            <td class="symbol-font text-sm ${d.decan.match?'good':''}">${d.decan.name}</td>
            <td class="symbol-font text-sm ${d.trip.match?'good':''}">${d.trip.name}</td>
        `;
        tbody.appendChild(tr);
    }
    
    function updateCompactAngles(asc, mc, fort) {
        const fmt = (deg) => {
            const idx = Math.floor(deg / 30);
            const d = Math.floor(deg % 30);
            return `${ZODIAC_SYMBOLS[idx]} ${d}°`;
        };
        const elAsc = document.getElementById('angle-asc');
        const elMc = document.getElementById('angle-mc');
        const elFort = document.getElementById('angle-fort');
        
        if(elAsc) elAsc.innerHTML = `ASC: <span class="text-white symbol-font">${fmt(asc)}</span>`;
        if(elMc) elMc.innerHTML = `MC: <span class="text-white symbol-font">${fmt(mc)}</span>`;
        if(elFort) elFort.innerHTML = `Fort: <span class="text-white symbol-font">${fmt(fort)}</span>`;
    }

    function getColoredSymbol(name, sizeClass = "text-xl") {
        const symbol = PLANETS[name] || name;
        if (!symbol || symbol === "-") return '';
        
        if (name === "ASC" || name === "MC") {
            return `<span class="text-symbol-btn symbol-font">${symbol}</span>`;
        }
        const colorClass = PLANET_COLORS[symbol] || "text-gray-400";
        return `<span class="${colorClass} symbol-font ${sizeClass} drop-shadow-md align-middle inline-block">${symbol}</span>`;
    }

    function formatDignityCells(sign, connectedLordsSet, hasOccupant) {
        const types = [
            { key: 'domicile', label: 'RUL' },
            { key: 'exaltation', label: 'EXL' },
            { key: 'detriment', label: 'DET' },
            { key: 'fall', label: 'FAL' }
        ];

        let html = '<div class="grid grid-cols-4 gap-0 w-full text-center">';
        
        const renderedItems = types.map((type, idx) => {
            const lordName = sign[type.key]; 
            const hasPlanet = lordName && lordName !== '-';
            let extraClass = 'dignity-item dimmed-dignity'; 
            let content = '';
            
            if (hasPlanet) {
                const symbol = PLANETS[lordName];
                const color = PLANET_COLORS[symbol] || 'text-gray-500';
                if (hasOccupant && connectedLordsSet.has(lordName)) {
                    extraClass = 'dignity-item reception-active'; 
                }
                content = `<div class="${color} symbol-font text-lg drop-shadow-sm ${extraClass}" title="${type.label}: ${lordName}">${symbol}</div>`;
            } else {
                content = `<div class="text-gray-800 symbol-font text-sm opacity-20">-</div>`;
            }
            return { content };
        });

        renderedItems.forEach((item, idx) => {
            let borderClass = (idx === 1) ? 'border-r border-white/20 pr-1 mr-1' : '';
            html += `<div class="${borderClass}">${item.content}</div>`;
        });
        html += '</div>';
        return html;
    }

// ================================================================
// [5] INTERACTIVE WHEEL LOGIC (O3)
// ================================================================

    function createWheelItems(container, items, radius, isAspect) {
        if (!container) return;
        container.innerHTML = '';
        const count = items.length;
        const angleStep = 360 / count;
        
        items.forEach((item, index) => {
            const el = document.createElement('div');
            let baseClass = isAspect ? 'wheel-item aspect-item symbol-font' : 'wheel-item asc-item symbol-font';
            if (isAspect && item.className) baseClass += ` ${item.className}`;
            el.className = baseClass;
            el.innerText = item.symbol;
            
            const direction = isAspect ? 1 : -1; 
            const angleDeg = (index * angleStep * direction) + 180; 
            const angleRad = angleDeg * (Math.PI / 180);
            
            const r = radius - 20; 
            const x = r * Math.cos(angleRad);
            const y = r * Math.sin(angleRad);
            
            el.style.left = `calc(50% + ${x}px - ${isAspect ? 18 : 16}px)`;
            el.style.top = `calc(50% + ${y}px - ${isAspect ? 18 : 16}px)`;
            container.appendChild(el);
        });
    }

// [REPLACED] 통합 휠 렌더링 함수 (Natal / Dode 공용)
function renderPlanetDotsOnWheel() {
    // 1. Natal Wheel 렌더링 (userPlanets 사용)
    renderWheelGeneric('ascWheel', userPlanets, false);

    // 2. Dode Wheel 렌더링 (dodePlanets 사용)
    // renderWheelGeneric('dodeWheel', dodePlanets, true);
}

// 실제 점을 찍는 내부 함수
function renderWheelGeneric(elementId, dataMap, isDodeMode) {
    const wheelEl = document.getElementById(elementId);
    if (!wheelEl) return;
    
    const wheelItems = wheelEl.children;
    const mainPlanets = ["태양", "달", "수성", "금성", "화성", "목성", "토성", "천왕성", "해왕성", "명왕성"];

    // 포커스 로직을 위한 설정 (기존 로직 유지)
    let focusKey = null;
    let connectedPeerSet = new Set();
    let highlightRulerPlanet = null;
    let rulerColorHex = null;

    if (currentRulerInstance && REAL_PLANETS.includes(currentRulerInstance.p)) {
        highlightRulerPlanet = currentRulerInstance.p;
        focusKey = `${currentRulerInstance.z}-${currentRulerInstance.p}`;
        connectedPeerSet.add(focusKey);
        
        const sym = PLANETS[highlightRulerPlanet];
        rulerColorHex = PLANET_HEX_COLORS[sym];

        // 연결 모드에 따른 피어 계산
        let connectionsToUse = activeConnections;
        if (connectionMode === 'antiscion') connectionsToUse = antiscionConnections;
        else if (connectionMode === 'parallel') connectionsToUse = parallelConnections;
        else if (connectionMode === 'dode-dode') connectionsToUse = dodeConnections; 
        else if (connectionMode === 'natal-dode') connectionsToUse = natalDodeConnections;

        connectionsToUse.forEach(conn => {
            const fKey = `${conn.from.z}-${conn.from.p}`;
            const tKey = `${conn.to.z}-${conn.to.p}`;
            if (offPoints.has(fKey) || offPoints.has(tKey)) return;
            if (fKey === focusKey) connectedPeerSet.add(tKey);
            if (tKey === focusKey) connectedPeerSet.add(fKey);
        });
    }

    // 12개 사인 루프
    for (let i = 0; i < 12; i++) {
        const item = wheelItems[i];
        if (!item) continue;

        // 기존 점 제거
        const existingDots = item.querySelector('.planet-dots-container');
        if (existingDots) existingDots.remove();
        const existingFort = item.querySelectorAll('.fortuna-mark'); // 기존 포르투나 모두 제거
        existingFort.forEach(el => el.remove());

        // 룰러 하이라이트 (Natal 휠에만 적용하거나, 둘 다 적용 가능 - 여기선 둘다 적용)
        const signData = ZODIAC_DATA[i];
        if (highlightRulerPlanet && signData.domicile === highlightRulerPlanet) {
            item.classList.add('ruled-active');
            item.style.color = rulerColorHex;
        } else {
            item.classList.remove('ruled-active');
            item.style.color = '';
        }

        const planetsMap = dataMap[i]; // 해당 휠의 데이터 소스
        if (!planetsMap) continue;

        // --- 행성 점 찍기 ---
        const planetsInSign = [];
        planetsMap.forEach((state, pName) => {
            if (state > 0 && mainPlanets.includes(pName)) planetsInSign.push(pName);
        });

        if (planetsInSign.length > 0) {
            const container = document.createElement('div');
            container.className = 'planet-dots-container';
            
            // 별 모양 처리 (7개 이상)
            if (planetsInSign.length >= 7) {
                container.innerHTML = '<span class="planet-star">★</span>';
            } else {
                planetsInSign.forEach(pName => {
                    const pKey = `${i}-${pName}`;
                    const symbol = PLANETS[pName];
                    const colorHex = PLANET_HEX_COLORS[symbol];
                    
                    const dot = document.createElement('div');
                    dot.className = 'planet-dot';
                    dot.style.backgroundColor = colorHex;

                    // 도데 모드일 경우 점을 약간 다르게 표시 (선택사항: 테두리 등)
                    if (isDodeMode) {
                        dot.style.borderRadius = "0"; // 도데는 네모 점으로 구별 (선택사항)
                        dot.style.width = "4px";
                        dot.style.height = "4px";
                    }

                    // Opacity 로직 (기존 유지)
                    let opacity = 1.0;
                    if (offPoints.has(pKey)) {
                         opacity = 0.2;
                    } else if (currentRulerInstance) {
                        const isSource = currentSourceInstance && pKey === `${currentSourceInstance.z}-${currentSourceInstance.p}`;
                        if (connectedPeerSet.has(pKey) || isSource) {
                            opacity = 1.0;
                            dot.style.boxShadow = `0 0 4px ${colorHex}`;
                        } else {
                            opacity = 0.2;
                        }
                    }
                    dot.style.opacity = opacity;
                    container.appendChild(dot);
                });
            }
            item.appendChild(container);
        }

        // --- 포르투나 (Fortuna) ---
        if (planetsMap.has("포르투나") && planetsMap.get("포르투나") > 0) {
            const fortDiv = document.createElement('div');
            fortDiv.className = 'fortuna-mark';
            fortDiv.innerText = 'x'; 
            if (isDodeMode) fortDiv.style.color = "#60a5fa"; // 도데 포르투나는 파란색 계열로 구별

            const fKey = `${i}-포르투나`;
            let fOpacity = 1.0;
            if (offPoints.has(fKey)) {
                fOpacity = 0.2;
            } else if (currentRulerInstance) {
                if (connectedPeerSet.has(fKey)) fOpacity = 1.0;
                else fOpacity = 0.2;
            }
            fortDiv.style.opacity = fOpacity;
            item.appendChild(fortDiv);
        }
    }
}

// ================================================================
// [6] SVG CONNECTION (ASPECT LINES)
// ================================================================

    function addConnection(z1, p1, z2, p2, isConjunction = false) {
        const exists = activeConnections.some(c => 
            (c.from.z === z1 && c.from.p === p1 && c.to.z === z2 && c.to.p === p2) ||
            (c.from.z === z2 && c.from.p === p2 && c.to.z === z1 && c.to.p === p1)
        );
        if (!exists) {
            activeConnections.push({ from: { z: z1, p: p1 }, to: { z: z2, p: p2 }, isConjunction });
        }
    }

    function calculateAntiscionAspects(planetsPos) {
        antiscionConnections = [];
        const ANTISCION_ORB = 2.0;

        for (let i = 0; i < planetsPos.length; i++) {
            for (let j = i + 1; j < planetsPos.length; j++) {
                const p1 = planetsPos[i];
                const p2 = planetsPos[j];
                
                if (p1.name.includes("Node") && p2.name.includes("Node")) continue;
                if (["Spirit", "Basis", "Basis2", "Exaltation", "Love"].includes(p1.name) || ["Spirit", "Basis", "Basis2", "Exaltation", "Love"].includes(p2.name)) continue;

                let antiLon1 = 180 - p1.lon;
                if (antiLon1 < 0) antiLon1 += 360;
                
                let diffAnti = Math.abs(p2.lon - antiLon1);
                if (diffAnti > 180) diffAnti = 360 - diffAnti;

                let contraLon1 = 360 - p1.lon;
                if (contraLon1 >= 360) contraLon1 -= 360; 

                let diffContra = Math.abs(p2.lon - contraLon1);
                if (diffContra > 180) diffContra = 360 - diffContra;

                let isAntiscion = (diffAnti <= ANTISCION_ORB);
                let isContra = (diffContra <= ANTISCION_ORB);

                if (isAntiscion || isContra) {
                    const z1 = Math.floor(p1.lon / 30);
                    const z2 = Math.floor(p2.lon / 30);
                    const name1 = NAME_MAP[p1.name] || p1.name;
                    const name2 = NAME_MAP[p2.name] || p2.name;
                    
                    antiscionConnections.push({ 
                        from: { z: z1, p: name1 }, 
                        to: { z: z2, p: name2 }, 
                        isConjunction: false,
                        type: isAntiscion ? 'antiscion' : 'contra'
                    });
                }
            }
        }
        
        if (antiscionConnections.length > 0) {
            antiDot.classList.remove('hidden');
        } else {
            antiDot.classList.add('hidden');
        }
    }

    function calculateParallelAspects(planetsPos, eps) {
        parallelConnections = [];
        const ORB = 1.0; 

        for (let i = 0; i < planetsPos.length; i++) {
            for (let j = i + 1; j < planetsPos.length; j++) {
                const p1 = planetsPos[i];
                const p2 = planetsPos[j];

                if (p1.name.includes("Node") && p2.name.includes("Node")) continue;
                if (["Spirit", "Basis", "Basis2", "Exaltation", "Love"].includes(p1.name) || ["Spirit", "Basis", "Basis2", "Exaltation", "Love"].includes(p2.name)) continue;

                const dec1 = p1.dec;
                const dec2 = p2.dec;

                let isPara = (Math.abs(dec1 - dec2) <= ORB);
                let isContra = (Math.abs(dec1 + dec2) <= ORB);

                if (isPara || isContra) {
                    const z1 = Math.floor(p1.lon / 30);
                    const z2 = Math.floor(p2.lon / 30);
                    const name1 = NAME_MAP[p1.name] || p1.name;
                    const name2 = NAME_MAP[p2.name] || p2.name;
                    
                    parallelConnections.push({ 
                        from: { z: z1, p: name1 }, 
                        to: { z: z2, p: name2 }, 
                        isConjunction: (z1 === z2), 
                        type: isPara ? 'antiscion' : 'contra' 
                    });
                }
            }
        }

        if (parallelConnections.length > 0) {
            paraDot.classList.remove('hidden');
        } else {
            paraDot.classList.add('hidden');
        }
    }

function drawConnections() {
        const aspectSvg = document.getElementById('aspectSvg');
        if (!aspectSvg) return;

        // 1. Hide 모드면 SVG 비우고 종료
        if (connectionMode === 'hide') {
            aspectSvg.innerHTML = '';
            return;
        }

        // 2. Defs(그라데이션 정의용) 초기화
        let defs = aspectSvg.querySelector('defs');
        if (!defs) {
            defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
            aspectSvg.insertBefore(defs, aspectSvg.firstChild);
        } else {
            defs.innerHTML = ''; 
        }
        
        // 기존 선들 삭제
        const existingPaths = aspectSvg.querySelectorAll('path');
        existingPaths.forEach(p => p.remove());

        // 3. 버튼 위치 매핑 (Natal/Dode/Conflict 컨테이너 모두 대응)
        const planetBtns = document.querySelectorAll('.planet-btn');
        const btnMap = {};
        planetBtns.forEach(btn => {
            // dataset.zodiac와 dataset.planet을 키로 사용
            btnMap[`${btn.dataset.zodiac}-${btn.dataset.planet}`] = btn;
        });

        const svgRect = aspectSvg.getBoundingClientRect();
        const tableScrollArea = document.getElementById('tableScrollArea');
        const scrollY = tableScrollArea ? tableScrollArea.scrollTop : 0;

        // 4. 모드에 따른 연결 데이터 선택
        let connectionsToDraw = [];
        switch (connectionMode) {
            case 'standard':     // Natal-Natal
                connectionsToDraw = activeConnections;
                break;
            case 'antiscion':    // Antiscion
                connectionsToDraw = antiscionConnections;
                break;
            case 'parallel':     // Parallel
                connectionsToDraw = parallelConnections;
                break;
            case 'dode-dode':    // Dode-Dode
                connectionsToDraw = dodeConnections;
                break;
            case 'natal-dode':   // Natal-Dode
                connectionsToDraw = natalDodeConnections;
                break;
            default:
                connectionsToDraw = [];
        }

        // 5. 연결선 그리기 루프
        connectionsToDraw.forEach((conn, index) => {
            const fKey = `${conn.from.z}-${conn.from.p}`;
            const tKey = `${conn.to.z}-${conn.to.p}`;
            const btn1 = btnMap[fKey];
            const btn2 = btnMap[tKey];

            // 버튼이 둘 다 존재해야 그림
            if (btn1 && btn2) {
                // A. 필터링 (꺼진 행성 체크)
                if (offPoints.has(fKey) || offPoints.has(tKey)) return;

                // B. 포커스 모드 체크 (특정 행성만 볼 때)
                if (currentRulerInstance) {
                    const focusKey = `${currentRulerInstance.z}-${currentRulerInstance.p}`;
                    if (fKey !== focusKey && tKey !== focusKey) return;
                }

                // C. 좌표 계산
                const r1 = btn1.getBoundingClientRect();
                const r2 = btn2.getBoundingClientRect();
                // SVG 기준 상대 좌표 + 스크롤 보정
                const x1 = r1.left - svgRect.left + r1.width/2;
                const y1 = r1.top - svgRect.top + r1.height/2 + scrollY;
                const x2 = r2.left - svgRect.left + r2.width/2;
                const y2 = r2.top - svgRect.top + r2.height/2 + scrollY;

                // D. 패스(Path) 생성
                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                let d = '';
                
                if (conn.isConjunction) {
                    // 합(Conjunction)은 곡선으로 표현
                    const midX = (x1 + x2) / 2;
                    const midY = (y1 + y2) / 2;
                    d = `M ${x1} ${y1} Q ${midX} ${midY - 35} ${x2} ${y2}`;
                } else {
                    // 나머지는 직선
                    d = `M ${x1} ${y1} L ${x2} ${y2}`;
                }
                
                path.setAttribute("d", d);
                path.setAttribute("class", "aspect-line");
                path.setAttribute("stroke-width", "2");
                path.setAttribute("fill", "none");

                // E. 스타일링 (색상 및 선 모양)
                if (connectionMode === 'antiscion' || connectionMode === 'parallel') {
                    // 특수 모드: 고정 색상
                    if (conn.type === 'antiscion') path.setAttribute("stroke", "#06b6d4"); // Cyan
                    else if (conn.type === 'contra') {
                        path.setAttribute("stroke", "#f43f5e"); // Red
                        path.setAttribute("stroke-dasharray", "4,4");
                    }
                } else {
                    // 일반/도데 모드: 행성 색상 그라데이션 적용
                    const pName1 = btn1.dataset.planet;
                    const pName2 = btn2.dataset.planet;
                    const color1 = PLANET_HEX_COLORS[PLANETS[pName1]] || '#ffffff';
                    const color2 = PLANET_HEX_COLORS[PLANETS[pName2]] || '#ffffff';

                    // 유니크한 그라데이션 ID 생성
                    const gradId = `grad-${connectionMode}-${index}`; 
                    const gradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
                    gradient.setAttribute("id", gradId);
                    gradient.setAttribute("gradientUnits", "userSpaceOnUse");
                    gradient.setAttribute("x1", x1); gradient.setAttribute("y1", y1);
                    gradient.setAttribute("x2", x2); gradient.setAttribute("y2", y2);

                    const stop1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
                    stop1.setAttribute("offset", "0%");
                    stop1.setAttribute("stop-color", color1);
                    
                    const stop2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
                    stop2.setAttribute("offset", "100%");
                    stop2.setAttribute("stop-color", color2);

                    gradient.appendChild(stop1);
                    gradient.appendChild(stop2);
                    defs.appendChild(gradient);
                    
                    path.setAttribute("stroke", `url(#${gradId})`); 
                    
                    // [스타일 추가] Natal-Dode 모드일 경우 점선으로 구분
                    if (connectionMode === 'natal-dode') {
                         path.setAttribute("stroke-dasharray", "3, 3"); 
                         path.setAttribute("stroke-opacity", "0.8");
                    }
                }
                aspectSvg.appendChild(path);
            }
        });
    }

// ================================================================
// [7] UI & INTERACTION LOGIC
// ================================================================

    function toggleHouseFilter(type) {
        const btn = document.getElementById(`hf-${type}`);
        if (activeHouseFilters.has(type)) {
            activeHouseFilters.delete(type);
            setToggleButtonState(btn, false);
        } else {
            activeHouseFilters.add(type);
            setToggleButtonState(btn, true);
        }
        updateTableAndHighlights(); 
    }

    function toggleBaseHouse(index) {
        if (baseHouseIndex === index) {
            baseHouseIndex = -1;
        } else {
            baseHouseIndex = index;
        }
        updateTableAndHighlights(); 
    }

function getFixedPlanetHTML(signData, zodiacIndex, targetList) {
        let connectedPeerSet = new Set();
        
        // [FIXED] 포커스 모드 시, 현재 모드에 맞는 연결 리스트를 참조하도록 수정
        if (currentRulerInstance) {
            connectedPeerSet.add(`${currentRulerInstance.z}-${currentRulerInstance.p}`);
            
            let connectionsToCheck = [];
            switch (connectionMode) {
                case 'standard':     connectionsToCheck = activeConnections; break;
                case 'antiscion':    connectionsToCheck = antiscionConnections; break;
                case 'parallel':     connectionsToCheck = parallelConnections; break;
                case 'dode-dode':    connectionsToCheck = dodeConnections; break;      // 추가됨
                case 'natal-dode':   connectionsToCheck = natalDodeConnections; break; // 추가됨
                default:             connectionsToCheck = [];
            }

            connectionsToCheck.forEach(conn => {
                const fKey = `${conn.from.z}-${conn.from.p}`;
                const tKey = `${conn.to.z}-${conn.to.p}`;
                const focusKey = `${currentRulerInstance.z}-${currentRulerInstance.p}`;
                
                // 현재 포커스된 행성과 연결된 상대방만 Set에 추가
                if (fKey === focusKey) connectedPeerSet.add(tKey);
                if (tKey === focusKey) connectedPeerSet.add(fKey);
            });
        }

        return targetList.map(pName => {
            // ... (이하 기존 로직과 동일) ...
            // 1. 외행성 필터
            if (!showOuter && OUTER_PLANETS_LIST.includes(pName)) return '';

            // 2. 데이터 존재 여부
            const rawHasNatal = userPlanets[zodiacIndex].get(pName) > 0;
            const rawHasDode = dodePlanets[zodiacIndex].get(pName) > 0;
            const hasNatal = rawHasNatal && showNatal;
            const hasDode = rawHasDode && showDode;
            
            if (!hasNatal && !hasDode) {
                return `<div class="planet-btn planet-fixed planet-placeholder"></div>`;
            }

            const myKey = `${zodiacIndex}-${pName}`;
            
            // 타입 라벨 (RUL/EXL...)
            let type = '';
            if (pName === signData.domicile) type = 'RUL';
            else if (pName === signData.exaltation) type = 'EXL';
            else if (pName === signData.detriment) type = 'DET';
            else if (pName === signData.fall) type = 'FAL';

            let labelClass = 'label-none';
            let labelText = '&nbsp;'; 
            if (type === 'RUL') { labelClass = 'label-rul'; labelText = 'RUL'; }
            else if (type === 'EXL') { labelClass = 'label-exl'; labelText = 'EXL'; }
            else if (type === 'DET') { labelClass = 'label-det'; labelText = 'DET'; }
            else if (type === 'FAL') { labelClass = 'label-fal'; labelText = 'FAL'; }
            if (!type) labelText = '';

            let planetColor = `color: ${PLANET_HEX_COLORS[PLANETS[pName]]}; border-color: ${PLANET_HEX_COLORS[PLANETS[pName]]};`;
            let activeClass = 'active'; 
            const isNode = ["북노드", "남노드", "North Node", "South Node"].includes(pName);

            // Interaction State Logic
            if (offPoints.has(myKey)) {
                if (!isNode) {
                    activeClass += ' planet-off';
                } else if(currentRulerInstance) {
                    if (!connectedPeerSet.has(myKey)) activeClass += ' dimmed-network';
                }
            } else if (currentRulerInstance) {
                const isRulerFocus = (myKey === `${currentRulerInstance.z}-${currentRulerInstance.p}`);
                const isClickedSource = (currentSourceInstance && myKey === `${currentSourceInstance.z}-${currentSourceInstance.p}`);

                if (isRulerFocus || isClickedSource) activeClass += ' focused'; 
                else if (connectedPeerSet.has(myKey)) activeClass += ' network-connected';
                else activeClass += ' dimmed-network';
            }

            // Render HTML
            if (hasNatal && hasDode) {
                return `
                <button type="button"
                     class="planet-btn planet-fixed conflict-container ${activeClass}"
                     style="${planetColor}"
                     data-planet="${pName}" 
                     data-zodiac="${zodiacIndex}"
                     aria-label="${pName} natal and dode ${type || ''}"
                     title="${pName} (Natal & Dode) ${type}"
                     onclick="togglePlanetInteraction(${zodiacIndex}, '${pName}')">
                     <div class="conflict-natal flex flex-col items-center justify-center">
                        <span class="dignity-label ${labelClass}">${labelText}</span>
                        ${getColoredSymbol(pName, 'text-lg')}
                     </div>
                     <div class="conflict-dode flex flex-col items-center justify-center">
                        <span class="dignity-label ${labelClass}">${labelText}</span>
                        ${getColoredSymbol(pName, 'text-lg')}
                     </div>
                </button>`;
            }
            if (hasDode) {
                activeClass += ' dode-active'; 
                return `
                <button type="button"
                     class="planet-btn planet-fixed ${activeClass}" 
                     style="${planetColor}"
                     data-planet="${pName}" 
                     data-zodiac="${zodiacIndex}"
                     aria-label="${pName} dode ${type || ''}"
                     title="${pName} (Dode) ${type}"
                     onclick="togglePlanetInteraction(${zodiacIndex}, '${pName}')">
                    <span class="dignity-label ${labelClass}">${labelText}</span>
                    ${getColoredSymbol(pName, 'text-lg')}
                </button>`;
            }
            return `
                <button type="button"
                     class="planet-btn planet-fixed ${activeClass}" 
                     style="${planetColor}"
                     data-planet="${pName}" 
                     data-zodiac="${zodiacIndex}"
                     aria-label="${pName} ${type || ''}"
                     title="${pName} ${type}"
                     onclick="togglePlanetInteraction(${zodiacIndex}, '${pName}')">
                    <span class="dignity-label ${labelClass}">${labelText}</span>
                    ${getColoredSymbol(pName, 'text-lg')}
                </button>
            `;
        }).join('');
    }

    // [FIXED] getCompactLotHTML with Dode Logic
    function getCompactLotHTML(signData, zodiacIndex, targetList) {
        let connectedPeerSet = new Set();
        if (currentRulerInstance) {
            connectedPeerSet.add(`${currentRulerInstance.z}-${currentRulerInstance.p}`);
        }

        return targetList.map(pName => {
            const hasNatal = userPlanets[zodiacIndex].get(pName) > 0;
            const hasDode = dodePlanets[zodiacIndex].get(pName) > 0;

            if (!hasNatal && !hasDode) return ''; // SKIP if neither present

            const myKey = `${zodiacIndex}-${pName}`;
            let type = '';
            if (pName === signData.domicile) type = 'RUL';
            else if (pName === signData.exaltation) type = 'EXL';
            else if (pName === signData.detriment) type = 'DET';
            else if (pName === signData.fall) type = 'FAL';

            let activeClass = 'active'; 
            if (currentRulerInstance) {
                 const isRulerFocus = (myKey === `${currentRulerInstance.z}-${currentRulerInstance.p}`);
                 const isClickedSource = (currentSourceInstance && myKey === `${currentSourceInstance.z}-${currentSourceInstance.p}`);
                 if (isRulerFocus || isClickedSource) activeClass += ' focused';
            }

            let planetColor = `color: ${PLANET_HEX_COLORS[PLANETS[pName]]}; border-color: ${PLANET_HEX_COLORS[PLANETS[pName]]};`;
            
            let labelClass = 'label-none';
            let labelText = '&nbsp;';
            if (type === 'RUL') { labelClass = 'label-rul'; labelText = 'RUL'; }
            
            // Case 1: Both -> Conflict
            if (hasNatal && hasDode) {
                 return `
                <button type="button"
                     class="planet-btn planet-compact conflict-container ${activeClass}"
                     style="${planetColor}"
                     data-planet="${pName}" 
                     data-zodiac="${zodiacIndex}"
                     aria-label="${pName} natal and dode ${type || ''}"
                     title="${pName} (Natal & Dode) ${type}"
                     onclick="togglePlanetInteraction(${zodiacIndex}, '${pName}')">
                     
                     <div class="conflict-natal flex flex-col items-center justify-center">
                        <span class="dignity-label ${labelClass}">${labelText}</span>
                        ${getColoredSymbol(pName, 'text-lg')}
                     </div>

                     <div class="conflict-dode flex flex-col items-center justify-center">
                        <span class="dignity-label ${labelClass}">${labelText}</span>
                        ${getColoredSymbol(pName, 'text-lg')}
                     </div>
                </button>`;
            }

            // Case 2: Dode -> Blink
            if (hasDode) {
                activeClass += ' dode-active';
                return `
                <button type="button"
                     class="planet-btn planet-compact ${activeClass}" 
                     style="${planetColor}"
                     data-planet="${pName}" 
                     data-zodiac="${zodiacIndex}"
                     aria-label="${pName} dode ${type || ''}"
                     title="${pName} (Dode) ${type}"
                     onclick="togglePlanetInteraction(${zodiacIndex}, '${pName}')">
                    <span class="dignity-label ${labelClass}">${labelText}</span>
                    ${getColoredSymbol(pName, 'text-lg')}
                </button>`;
            }

            // Case 3: Natal -> Standard
            return `
                <button type="button"
                     class="planet-btn planet-compact ${activeClass}" 
                     style="${planetColor}"
                     data-planet="${pName}" 
                     data-zodiac="${zodiacIndex}"
                     aria-label="${pName} ${type || ''}"
                     title="${pName} ${type}"
                     onclick="togglePlanetInteraction(${zodiacIndex}, '${pName}')">
                    <span class="dignity-label ${labelClass}">${labelText}</span>
                    ${getColoredSymbol(pName, 'text-lg')}
                </button>
            `;
        }).join('');
    }

function updateTableAndHighlights() {
        if(!tbody) return;
        tbody.innerHTML = '';
        
        let highlightRulerPlanet = null;
        let rulerColor = null;

        if (currentRulerInstance && REAL_PLANETS.includes(currentRulerInstance.p)) {
            highlightRulerPlanet = currentRulerInstance.p;
            const sym = PLANETS[highlightRulerPlanet];
            rulerColor = PLANET_HEX_COLORS[sym];
        }

        const rulerPosMap = {};
        if(cachedPlanetPositions && cachedPlanetPositions.length > 0) {
            cachedPlanetPositions.forEach(p => {
                const z = Math.floor(p.lon / 30);
                const stdName = NAME_MAP[p.name] || p.name;
                rulerPosMap[stdName] = z;
            });
        }

        for (let i = 0; i < 12; i++) {
            const currentSignIndex = (currentAscIndex + i) % 12;
            const sign = ZODIAC_DATA[currentSignIndex];
            const houseNum = i + 1;
            
            // ---------------------------------------------------------
            // [FIXED] 리셉션/리젝션 계산을 위한 유효 점유 행성 필터링
            // ---------------------------------------------------------
            let receptionOccupants = [];

            // 1. 현재 네트워크 모드에 따라 '리셉션을 일으킬 자격이 있는 행성'만 수집
            const checkNatal = (connectionMode === 'standard' || connectionMode === 'natal-dode' || connectionMode === 'antiscion' || connectionMode === 'parallel');
            const checkDode = (connectionMode === 'dode-dode' || connectionMode === 'natal-dode');

            if (checkNatal && userPlanets[currentSignIndex]) {
                userPlanets[currentSignIndex].forEach((val, key) => { if (val > 0) receptionOccupants.push(key); });
            }
            if (checkDode && dodePlanets[currentSignIndex]) {
                dodePlanets[currentSignIndex].forEach((val, key) => { if (val > 0) receptionOccupants.push(key); });
            }

            // 2. 포커스 모드일 경우: 선택된 행성이 이 하우스의 유효한 점유자인지 확인
            if (highlightRulerPlanet) {
                if (receptionOccupants.includes(highlightRulerPlanet)) {
                    receptionOccupants = [highlightRulerPlanet];
                } else {
                    receptionOccupants = []; // 포커스된 행성이 유효 점유자가 아니면 리셉션 체크 안 함
                }
            }

            const hasValidOccupant = receptionOccupants.length > 0;

            // 3. 연결된 로드(Lord) 계산
            let connectedLordsSet = new Set();
            
            let connectionsToCheck = [];
            switch (connectionMode) {
                case 'standard':     connectionsToCheck = activeConnections; break;
                case 'antiscion':    connectionsToCheck = antiscionConnections; break;
                case 'parallel':     connectionsToCheck = parallelConnections; break;
                case 'dode-dode':    connectionsToCheck = dodeConnections; break;
                case 'natal-dode':   connectionsToCheck = natalDodeConnections; break;
                default:             connectionsToCheck = [];
            }

            if (connectionsToCheck.length > 0) {
                connectionsToCheck.forEach(conn => {
                    const fKey = `${conn.from.z}-${conn.from.p}`;
                    const tKey = `${conn.to.z}-${conn.to.p}`;
                    if (offPoints.has(fKey) || offPoints.has(tKey)) return; 
                    
                    const fromName = NAME_MAP[conn.from.p] || conn.from.p; 
                    const toName = NAME_MAP[conn.to.p] || conn.to.p;

                    // [중요] 연결의 '출발점'이 현재 하우스이고, 그 행성이 '유효한 점유자(receptionOccupants)'일 때만 리셉션 인정
                    if (conn.from.z === currentSignIndex && receptionOccupants.includes(fromName)) {
                        connectedLordsSet.add(toName);
                    }
                    if (conn.to.z === currentSignIndex && receptionOccupants.includes(toName)) {
                        connectedLordsSet.add(fromName);
                    }
                });
            }

            // ---------------------------------------------------------
            // Aversion 로직 (기존 유지)
            // ---------------------------------------------------------
            const rulerName = sign.domicile;
            let isAversion = true; 
            
            if (rulerPosMap.hasOwnProperty(rulerName)) {
                const rulerSignIdx = rulerPosMap[rulerName];
                let dist = Math.abs(currentSignIndex - rulerSignIdx);
                if (dist > 6) dist = 12 - dist; 
                const isAspect = [0, 2, 3, 4, 6].includes(dist);
                if (isAspect) isAversion = false;
                
                if (isAversion) {
                    const s1 = Math.min(currentSignIndex, rulerSignIdx);
                    const s2 = Math.max(currentSignIndex, rulerSignIdx);
                    const isMarsLike = (s1===0 && s2===7); 
                    const isVenusLike = (s1===1 && s2===6); 
                    const isSaturnLike = (s1===9 && s2===10); 
                    if (isMarsLike || isVenusLike || isSaturnLike) isAversion = false;
                }

                if (isAversion) {
                    const trine1Idx = (currentSignIndex + 4) % 12;
                    const trine2Idx = (currentSignIndex + 8) % 12;
                    const lord1 = ZODIAC_DATA[trine1Idx].domicile;
                    const lord2 = ZODIAC_DATA[trine2Idx].domicile;
                    let isJDM = false;
                    if (userPlanets[currentSignIndex]) {
                        if (userPlanets[currentSignIndex].has(lord1) && userPlanets[currentSignIndex].get(lord1) > 0) isJDM = true;
                        if (userPlanets[currentSignIndex].has(lord2) && userPlanets[currentSignIndex].get(lord2) > 0) isJDM = true;
                    }
                    if (isJDM) isAversion = false;
                }
            } else {
                isAversion = true; 
            }

            // ---------------------------------------------------------
            // HTML 생성
            // ---------------------------------------------------------
            const tr = document.createElement('tr');
            let classes = "transition-all duration-300 ease-in-out border-b border-white/5 ";
            if (i === selectedHouseIndex) classes += "selected-row ";

            let isBase = (i === baseHouseIndex);
            let isFilterActive = false;

            if (baseHouseIndex !== -1) {
                let dist = (i - baseHouseIndex + 12) % 12;
                let relHouse = dist + 1; 
                if (isBase) isFilterActive = true;
                else {
                    if (activeHouseFilters.has('angle') && [1, 4, 7, 10].includes(relHouse)) isFilterActive = true;
                    if (activeHouseFilters.has('trine') && [5, 9].includes(relHouse)) isFilterActive = true;
                    if (activeHouseFilters.has('square') && [4, 10].includes(relHouse)) isFilterActive = true;
                    if (activeHouseFilters.has('sextile') && [3, 11].includes(relHouse)) isFilterActive = true;
                }
            }

            if (baseHouseIndex !== -1) {
                if (isBase) classes += "row-base-active ";
                else if (isFilterActive) classes += "row-filter-active ";
            }

            tr.className = classes;

            // 리스트 렌더링용 (보이는 그대로 렌더링)
            const mainPlanetsHTML = getFixedPlanetHTML(sign, currentSignIndex, MAIN_PLANETS_LIST);
            const otherLotsHTML = getCompactLotHTML(sign, currentSignIndex, LOTS_LIST);
            
            // 리셉션 셀 렌더링 (엄격한 hasValidOccupant 기준 사용)
            // hasValidOccupant가 true일 때만 connectedLordsSet에 있는 행성을 하이라이트
            const digHtml = formatDignityCells(sign, connectedLordsSet, hasValidOccupant);

            let houseButtonAttrs = "", signButtonAttrs = "", rowStyle = "";
            const isRuledByFocus = highlightRulerPlanet && sign.domicile === highlightRulerPlanet;

            if (isRuledByFocus) {
                const highlightStyle = `color: ${rulerColor};`;
                const bgStyle = `background-color: ${rulerColor}26;`;
                rowStyle = `style="${bgStyle}"`;
                houseButtonAttrs = `style="${highlightStyle}" class="cell-btn font-medium text-xs clickable-cell row-highlight-text"`;
                signButtonAttrs = `style="${highlightStyle}" class="cell-btn text-xl font-medium symbol-font clickable-cell row-highlight-text"`;
            } else {
                houseButtonAttrs = `class="cell-btn font-medium text-xs text-gray-500 clickable-cell"`;
                signButtonAttrs = `class="cell-btn text-xl text-gray-200 font-medium symbol-font clickable-cell"`;
            }

            let eyeHtml = !isAversion 
                ? `<span class="text-gray-300 text-xs" title="Mitigated / Seeing">👁</span>`
                : `<span class="text-gray-700 text-xs opacity-30" title="Aversion">👁</span>`;
            
            tr.innerHTML = `
                <td ${!isRuledByFocus ? '' : rowStyle}>
                    <button type="button" ${houseButtonAttrs} onclick="toggleBaseHouse(${i})" aria-label="Set house ${houseNum} as base filter">${houseNum}</button>
                </td>
                <td ${!isRuledByFocus ? '' : rowStyle}>
                    <button type="button" ${signButtonAttrs} onclick="onRowClick(${i})" aria-label="Toggle house ${houseNum} row selection">${sign.symbol}</button>
                </td>
                <td ${!isRuledByFocus ? '' : rowStyle}>${eyeHtml}</td>
                <td class="text-left pl-4 w-full max-w-0" ${!isRuledByFocus ? '' : rowStyle}>
                    <div class="flex items-center nowrap-scroll w-full">
                        ${mainPlanetsHTML}
                    </div>
                </td>
                <td ${!isRuledByFocus ? '' : rowStyle}>${digHtml}</td>
                <td class="text-left pl-2 lots-separator" ${!isRuledByFocus ? '' : rowStyle}>
                     <div class="flex items-center nowrap-scroll w-full justify-center gap-1">
                        ${otherLotsHTML}
                     </div>
                </td>
            `;
            tbody.appendChild(tr);
        }
        renderPlanetDotsOnWheel();
        setTimeout(drawConnections, 0);
    }

function togglePlanetInteraction(zodiacIndex, planetName) {
        
        // --------------------------------------------------------
        // [UPDATED] 포르투나 인터랙션 로직 (Natal / Dode 분기 처리)
        // --------------------------------------------------------
        if (planetName === "포르투나") {
            fortunaInteractionState = (fortunaInteractionState + 1) % 3;
            const myKey = `${zodiacIndex}-${planetName}`;

            // State 0: 초기화 (Off)
            if (fortunaInteractionState === 0) {
                currentSourceInstance = null;
                currentRulerInstance = null;
                if (offPoints.has(myKey)) offPoints.delete(myKey);
            } 
            // State 1: 포르투나 네트워크 (Fortuna Network)
            else if (fortunaInteractionState === 1) {
                currentRulerInstance = { z: zodiacIndex, p: planetName };
                currentSourceInstance = null; 
            } 
            // State 2: 디스포지터 네트워크 (Dispositor Network)
            else if (fortunaInteractionState === 2) {
                const signData = ZODIAC_DATA[zodiacIndex];
                const rulerName = signData.domicile;
                
                // 1. 현재 클릭된 포르투나가 도데인지 네이탈인지 판단
                const isDodeFort = dodePlanets[zodiacIndex] && dodePlanets[zodiacIndex].has("포르투나");
                const isNatalFort = userPlanets[zodiacIndex] && userPlanets[zodiacIndex].has("포르투나");

                // 검색 대상 레이어 결정 (기본: Natal)
                let searchInDode = false;

                // 조건: Dode 레이어가 켜져 있고 + Dode 포르투나가 존재하며 + (Natal이 꺼져있거나 해당 위치에 Natal 포르투나가 없을 때)
                if (showDode && isDodeFort) {
                    if (!showNatal || !isNatalFort) {
                        searchInDode = true;
                    }
                }

                // 2. 룰러(디스포지터) 위치 찾기
                let rulerZodiacIndex = -1;

                if (REAL_PLANETS.includes(rulerName)) {
                    if (searchInDode) {
                        // [도데] 도데 차트 내에서 룰러 위치 검색
                        for(let z=0; z<12; z++) {
                            if (dodePlanets[z] && dodePlanets[z].has(rulerName)) {
                                rulerZodiacIndex = z;
                                break;
                            }
                        }
                    } else {
                        // [네이탈] 네이탈 차트 내에서 룰러 위치 검색
                        for(let z=0; z<12; z++) {
                            if (userPlanets[z] && userPlanets[z].has(rulerName)) {
                                rulerZodiacIndex = z;
                                break;
                            }
                        }
                    }

                    if (rulerZodiacIndex !== -1) {
                        currentRulerInstance = { z: rulerZodiacIndex, p: rulerName };
                        currentSourceInstance = { z: zodiacIndex, p: planetName };
                    } else {
                        // 룰러를 찾을 수 없는 경우 리셋
                        fortunaInteractionState = 0;
                        currentRulerInstance = null;
                        currentSourceInstance = null;
                    }
                } else {
                    // 룰러가 주요 행성이 아닌 경우 리셋
                    fortunaInteractionState = 0;
                    currentRulerInstance = null;
                    currentSourceInstance = null;
                }
            }
            updateTableAndHighlights();
            return;
        }

        // --------------------------------------------------------
        // [EXISTING] Lot (Spirit, Basis 등) 인터랙션 로직
        // --------------------------------------------------------
        if (LOTS_LIST.includes(planetName)) {
            const signData = ZODIAC_DATA[zodiacIndex];
            const rulerName = signData.domicile; 
            
            if (REAL_PLANETS.includes(rulerName)) {
                let rulerZodiacIndex = -1;
                for(let z=0; z<12; z++) {
                    if (userPlanets[z].has(rulerName)) {
                        rulerZodiacIndex = z;
                        break;
                    }
                }
                if (rulerZodiacIndex !== -1) {
                    if (currentSourceInstance && currentSourceInstance.p === planetName && currentSourceInstance.z === zodiacIndex) {
                        currentRulerInstance = null;
                        currentSourceInstance = null;
                    } else {
                        currentRulerInstance = { z: rulerZodiacIndex, p: rulerName }; 
                        currentSourceInstance = { z: zodiacIndex, p: planetName }; 
                    }
                }
            }
            updateTableAndHighlights();
            return; 
        }

        // --------------------------------------------------------
        // [EXISTING] 일반 행성 인터랙션 로직
        // --------------------------------------------------------
        currentSourceInstance = null; 
        fortunaInteractionState = 0;

        const isNode = ["북노드", "남노드", "North Node", "South Node"].includes(planetName);

        if (REAL_PLANETS.includes(planetName) && !isNode) {
            if (currentRulerInstance && currentRulerInstance.z === zodiacIndex && currentRulerInstance.p === planetName) {
                currentRulerInstance = null; 
            } else {
                currentRulerInstance = { z: zodiacIndex, p: planetName }; 
            }
        } else {
            const pointKey = `${zodiacIndex}-${planetName}`;
            if (offPoints.has(pointKey)) offPoints.delete(pointKey); 
            else offPoints.add(pointKey); 
        }

        updateTableAndHighlights();
    }

    function onRowClick(houseIndex) {
        selectedHouseIndex = (selectedHouseIndex === houseIndex) ? -1 : houseIndex;
        updateTableAndHighlights();
    }

function setConnectionMode(mode) {
        connectionMode = mode;
        
        // 1. 모든 버튼 비활성화 (Reset)
        [btnStandard, btnAnti, btnPara, btnDodeDode, btnNatalDode, btnHide].forEach(btn => {
            setToggleButtonState(btn, false);
        });

        // 2. 선택된 모드 활성화 및 레이어 자동 Show 로직
        if (mode === 'standard') {
            setToggleButtonState(btnStandard, true);
            // [Auto Layer] Natal 네트워크 -> Natal Show
            if (!showNatal) toggleLayer('natal'); 
        } 
        else if (mode === 'antiscion') {
            setToggleButtonState(btnAnti, true);
            if (!showNatal) toggleLayer('natal');
        } 
        else if (mode === 'parallel') {
            setToggleButtonState(btnPara, true);
            if (!showNatal) toggleLayer('natal');
        }
        else if (mode === 'dode-dode') {
            setToggleButtonState(btnDodeDode, true);
            // [Auto Layer] Dode 네트워크 -> Dode Show
            if (!showDode) toggleLayer('dode'); 
        } 
        else if (mode === 'natal-dode') {
            setToggleButtonState(btnNatalDode, true);
            // [Auto Layer] Natal-Dode 네트워크 -> 둘 다 Show (혹은 Dode만 켜져도 관계없으나 둘다 켜는게 자연스러움)
            if (!showNatal) toggleLayer('natal');
            if (!showDode) toggleLayer('dode');
        } 
        else {
            setToggleButtonState(btnHide, true);
        }

        // 3. 화면 제어
        if (mode === 'hide') {
            if(aspectSvg) aspectSvg.style.display = 'none';
            if(tablePanel) tablePanel.classList.remove('show-lines');
        } else {
            if(aspectSvg) aspectSvg.style.display = 'block';
            if(tablePanel) tablePanel.classList.add('show-lines');
        }

        drawConnections();
        updateTableAndHighlights();
    }

    function setOrb(index) {
        currentOrbIndex = index;
        const options = document.querySelectorAll('#orb-2, #orb-4, #orb-6, #orb-8');
        options.forEach((opt, i) => {
            setToggleButtonState(opt, i === index);
        });
        if (cachedPlanetPositions.length > 0) {
            calculateAutoAspects(cachedPlanetPositions);
            calculateAntiscionAspects(cachedPlanetPositions);
            calculateParallelAspects(cachedPlanetPositions, 23.44); 
            updateTableAndHighlights();
        }
    }

function onAscChange(index) {
    currentAscIndex = index;
    const data = ZODIAC_DATA[index]; // 현재 ASC 별자리 데이터 (기호 등)
    
    // 1. [기존] Natal Wheel 중앙 아이콘 변경
    if(centerAscIcon) {
        centerAscIcon.innerText = data.symbol;
    }
    


    // 3. UI 업데이트 트리거
    updateTableAndHighlights(); // 테이블 갱신
    renderPlanetDotsOnWheel();  // 휠 위에 점(행성) 다시 찍기
}

function runCalc() {
        const parsed = validateCalcInputs();
        if (!parsed) return;

        const { Y, M, D, H, Min, TZ, LAT, LON } = parsed;
        setFormMessage('Calculating...', 'neutral');

        try {

        // 2. 천문 계산 엔진 실행 (Astro)
        var res = Astro(Y, M, D, H, Min, TZ, LAT, LON);
        
        var sunLon = res.getBody("Sun").lon;
        var ascLon = res.angles.ASC;
        
        // 낮/밤 차트 구분
        var sunRel = (sunLon - ascLon + 360) % 360;
        var isDayChart = (sunRel >= 180); 
        
        // 행성 시/주 계산
        var lords = getPlanetaryLords(Y, M, D, H, Min, TZ, LAT, LON, sunLon, res.eps);

        // 3. 테이블 초기화
        var tbMerged = document.getElementById("mergedTableBody"); 
        if(tbMerged) tbMerged.innerHTML = "";
        
        // 4. 행성 데이터 수집 (황위 lat 포함)
        var planetsPos = [];
        
        // (1) 주요 행성 (BODIES_EN 리스트 이용)
        BODIES_EN.forEach(function(id) { 
            var r = res.getBody(id);
            planetsPos.push({
                name: id, 
                lon: r.lon, 
                lat: (r.lat !== undefined) ? r.lat : 0  // lat이 없으면 0으로 처리 (안전장치)
            }); 
        });

        // (2) 노드 (황위 0)
        planetsPos.push({name: "North Node", lon: res.getBody("NorthNode").lon, lat: 0});
        planetsPos.push({name: "South Node", lon: res.getBody("SouthNode").lon, lat: 0});
        
        // 랏(Lots) 계산을 위한 준비
        var moonLon = res.getBody("Moon").lon;
        var venusLon = res.getBody("Venus").lon; 
        var fortLon, spiritLon, basisLon, loveLon, exaltLon; 

        if (isDayChart) {
            fortLon = (ascLon + moonLon - sunLon + 360) % 360;    
            spiritLon = (ascLon + sunLon - moonLon + 360) % 360; 
            loveLon = (ascLon + venusLon - spiritLon + 360) % 360;
            exaltLon = (ascLon + 19 - sunLon + 360) % 360;
        } else {
            fortLon = (ascLon + sunLon - moonLon + 360) % 360;    
            spiritLon = (ascLon + moonLon - sunLon + 360) % 360; 
            loveLon = (ascLon + spiritLon - venusLon + 360) % 360; 
            exaltLon = (ascLon + sunLon - 19 + 360) % 360;
        }
        basisLon = (ascLon + fortLon - spiritLon + 360) % 360;
        var basis2Lon = (ascLon - fortLon + spiritLon + 360) % 360; 

        // (3) 랏과 앵글 추가 (황위 0)
        planetsPos.push({name: "Fortuna", lon: fortLon, lat: 0});
        planetsPos.push({name: "Spirit", lon: spiritLon, lat: 0}); 
        planetsPos.push({name: "Basis", lon: basisLon, lat: 0}); 
        planetsPos.push({name: "Basis2", lon: basis2Lon, lat: 0});
        planetsPos.push({name: "Exaltation", lon: exaltLon, lat: 0}); 
        planetsPos.push({name: "Love", lon: loveLon, lat: 0}); 
        planetsPos.push({name: "ASC", lon: ascLon, lat: 0});
        planetsPos.push({name: "MC", lon: res.angles.MC, lat: 0});
        
        // 5. 정밀 적위(Declination) 계산
        planetsPos.forEach(function(p) {
             // res.getDeclination이 3개 인자를 받는지 확인
             var latitude = p.lat;
             // [2]번이 업데이트 안되었을 경우를 대비한 방어 코드
             if (res.getDeclination.length === 2) {
                 // 구버전 Astro일 경우 (오차가 있지만 실행은 되게 함)
                 p.dec = res.getDeclination(p.lon, res.eps);
             } else {
                 // 신버전 Astro일 경우 (정밀 계산)
                 p.dec = res.getDeclination(p.lon, latitude, res.eps);
             }
        });

        // 6. 전역 변수 업데이트 및 아스펙트 계산
        cachedPlanetPositions = planetsPos;
        calculateAutoAspects(planetsPos);
        calculateAntiscionAspects(planetsPos);
        calculateParallelAspects(planetsPos, res.eps); // 패러렐 계산

        // 7. UI 렌더링 (테이블 및 휠)
        autoFillPlanets(res, ascLon, fortLon, spiritLon, basisLon, basis2Lon, exaltLon, loveLon);
        
        // 테이블에 행 추가
        BODIES_EN.forEach(function(id) {
            if (["Uranus", "Neptune", "Pluto"].includes(id)) return;
            var r = res.getBody(id);
            var dig = getDignityInfo(id, r.lon, isDayChart, sunLon, ascLon, lords);
            if(tbMerged) addMergedRow(tbMerged, id, r.lon, r.rx, dig);
        });

        var nn = res.getBody("NorthNode"); 
        if(tbMerged) addMergedRow(tbMerged, "North Node", nn.lon, false, {lord:'-', ess:{val:'-',type:'-'}, hasTime:false, hasSpace:false, term:{name:'-',match:false}, decan:{name:'-',match:false}, trip:{name:'-',match:false}});
        var sn = res.getBody("SouthNode"); 
        if(tbMerged) addMergedRow(tbMerged, "South Node", sn.lon, false, {lord:'-', ess:{val:'-',type:'-'}, hasTime:false, hasSpace:false, term:{name:'-',match:false}, decan:{name:'-',match:false}, trip:{name:'-',match:false}});

        // 상단 앵글 정보 업데이트
        updateCompactAngles(ascLon, res.angles.MC, fortLon);
        setFormMessage('Calculation complete.', 'success');
        } catch (error) {
            setFormMessage(`Calculation failed: ${error.message || error}`, 'error');
        }
    }    
function autoFillPlanets(res, ascLon, fortLon, spiritLon, basisLon, basis2Lon, exaltLon, loveLon) {
    // 1. 데이터 초기화
    userPlanets = Array.from({ length: 12 }, () => new Map());
    dodePlanets = Array.from({ length: 12 }, () => new Map()); 

    const EXCLUDED_DODE = ["북노드", "남노드", "North Node", "South Node", "Spirit", "Basis", "Basis2", "Exaltation", "Love"];

    // 2. 행성 데이터를 Map에 채우는 내부 함수
    const addP = (name, lon) => {
        const zIdx = Math.floor(lon / 30); // 0~11 (별자리 인덱스)
        const kName = NAME_MAP[name] || name; 
        
        if(kName) {
            // [Natal 데이터 저장]
            userPlanets[zIdx].set(kName, 1); 
            
            // [Dode 데이터 저장] 제외 목록에 없으면 계산
            if (!EXCLUDED_DODE.includes(kName) && !EXCLUDED_DODE.includes(name)) {
                const dodeLon = getDodecatemoria(lon);
                const dIdx = Math.floor(dodeLon / 30);
                dodePlanets[dIdx].set(kName, 1);
            }
        }
    };

    // 3. 실제 행성들을 루프돌며 데이터 추가
    BODIES_EN.forEach(id => { const r = res.getBody(id); addP(id, r.lon); });
    const nn = res.getBody("NorthNode"); addP("North Node", nn.lon);
    const sn = res.getBody("SouthNode"); addP("South Node", sn.lon);
    
    // 랏(Lots) 및 앵글 추가
    addP("Fortuna", fortLon); 
    addP("Spirit", spiritLon); 
    addP("Basis", basisLon); 
    addP("Basis2", basis2Lon);
    addP("Exaltation", exaltLon); 
    addP("Love", loveLon); 
    addP("ASC", ascLon);
    addP("MC", res.angles.MC);

    // ============================================================
    // [중요] 휠 회전 로직 (여기서부터 수정됨)
    // ============================================================
    
    // ASC가 위치한 별자리의 인덱스 (0: 양자리 ~ 11: 물고기자리)
    const ascSignIdx = Math.floor(ascLon / 30);
    
    // 회전해야 할 각도 (한 칸당 30도)
    // 예: ASC가 황소자리(1)라면 30도 회전해야 1하우스(왼쪽)에 옴
    const targetRot = (ascSignIdx * 30);

    // A. [기존] Natal 휠 회전
    const ascWheel = document.getElementById('ascWheel');
    if(ascWheel) {
        // 휠 전체를 돌려서 ASC 사인을 1하우스 위치로 보냄
        ascWheel.style.transform = `rotate(${targetRot}deg)`;
        
        // 휠 내부의 글자/아이콘은 다시 반대로 돌려서 똑바로 서 있게 만듦
        Array.from(ascWheel.children).forEach(child => {
            child.style.transform = `rotate(${-targetRot}deg)`;
        });
    }



    // 4. 변경사항 반영 (아이콘 텍스트 변경 및 점 찍기 트리거)
    onAscChange(ascSignIdx); 
}


// [MODIFIED] 일반화된 아스펙트 계산 함수 (Orb 로직 수정됨)
    // calcType: 'standard' (Natal-Natal), 'dode' (D-D), 'mixed' (N-D)
// [MODIFIED] 일반화된 아스펙트 계산 함수 (외행성 특수 규칙 적용)
    function calculateGenericAspects(listA, listB, isSameList, calcType) {
        const results = [];
        const outerPlanets = ["Uranus", "Neptune", "Pluto"];
        
        // D-D, N-D 모드에서 내행성끼리의 Orb 설정 (기존 유지)
        const DODE_MAJOR_ORB = 4.0; // 내행성 회합/대립
        const DODE_MINOR_ORB = 0.5; // 내행성 기타 각

        for (let i = 0; i < listA.length; i++) {
            let startJ = isSameList ? i + 1 : 0;

            for (let j = startJ; j < listB.length; j++) {
                const p1 = listA[i];
                const p2 = listB[j];

                if (p1.name === p2.name) continue;
                if (p1.name.includes("Node") && p2.name.includes("Node")) continue;
                if (LOTS_LIST.includes(p1.name) || LOTS_LIST.includes(p2.name)) continue;

                let diff = Math.abs(p1.lon - p2.lon);
                if (diff > 180) diff = 360 - diff;

                let isAspect = false;
                let isConjunction = false;
                
                // 외행성 포함 여부 확인
                const isOuter = outerPlanets.includes(p1.name) || outerPlanets.includes(p2.name);
                
                // D-D('dode') 혹은 N-D('mixed') 모드인지 확인
                const isSpecialMode = (calcType === 'dode' || calcType === 'mixed');

                // ----------------------------------------------------
                // [CASE 1] D-D / N-D 모드 (특수 규칙 적용)
                // ----------------------------------------------------
                if (isSpecialMode) {
                    if (isOuter) {
                        // ★ [수정됨] 외행성이 포함된 경우: 
                        // 회합/대립만 1.4도 허용, 그 외(삼각/사각/육각)는 무시
                        const limit = 1.4;
                        if (Math.abs(diff) <= limit) { 
                            isAspect = true; isConjunction = true; 
                        }
                        else if (Math.abs(diff - 180) <= limit) { 
                            isAspect = true; 
                        }
                        // else { ... } // 삼각, 사각, 육각은 체크하지 않음 (네트워크 미형성)
                    } else {
                        // 내행성 끼리의 경우 (기존 4도 / 0.5도 규칙 유지)
                        if (Math.abs(diff) <= DODE_MAJOR_ORB) { 
                            isAspect = true; isConjunction = true; 
                        }
                        else if (Math.abs(diff - 180) <= DODE_MAJOR_ORB) { 
                            isAspect = true; 
                        }
                        else {
                            if (Math.abs(diff - 60) <= DODE_MINOR_ORB) isAspect = true;
                            else if (Math.abs(diff - 90) <= DODE_MINOR_ORB) isAspect = true;
                            else if (Math.abs(diff - 120) <= DODE_MINOR_ORB) isAspect = true;
                        }
                    }
                } 
                // ----------------------------------------------------
                // [CASE 2] Standard 모드 (Natal-Natal)
                // ----------------------------------------------------
                else {
                    let stdOrb = ORB_DATA[currentOrbIndex].val; // 사용자 설정 Orb
                    if (isOuter) {
                        stdOrb = 1.4; // Standard 모드에서도 외행성은 1.4도 고정 (기존 규칙)
                    }

                    if (Math.abs(diff) <= stdOrb) { isAspect = true; isConjunction = true; }
                    else if (Math.abs(diff - 180) <= stdOrb) isAspect = true;
                    else if (Math.abs(diff - 120) <= stdOrb) isAspect = true;
                    else if (Math.abs(diff - 90) <= stdOrb) isAspect = true;
                    else if (Math.abs(diff - 60) <= stdOrb) isAspect = true;
                }

                // 결과 저장 로직
                if (isAspect) {
                    const z1 = Math.floor(p1.lon / 30);
                    const z2 = Math.floor(p2.lon / 30);
                    const name1 = NAME_MAP[p1.name] || p1.name;
                    const name2 = NAME_MAP[p2.name] || p2.name;
                    
                    const exists = results.some(c => 
                        (c.from.z === z1 && c.from.p === name1 && c.to.z === z2 && c.to.p === name2) ||
                        (c.from.z === z2 && c.from.p === name2 && c.to.z === z1 && c.to.p === name1)
                    );

                    if (!exists) {
                        results.push({ from: { z: z1, p: name1 }, to: { z: z2, p: name2 }, isConjunction });
                    }
                }
            }
        }
        return results;
    }

function calculateAutoAspects(natalPositions) {
        // 1. Dode Position 생성
        const dodePositions = natalPositions.map(p => {
             return {
                 name: p.name,
                 lon: getDodecatemoria(p.lon),
                 dec: p.dec 
             };
        });

        // 2. 각 모드별 계산 호출 (마지막 인자로 타입 전달)
        // Standard (Natal-Natal)
        activeConnections = calculateGenericAspects(natalPositions, natalPositions, true, 'standard'); 
        
        // Dode-Dode (회합/대립: 4도, 기타: 0.5도 적용)
        dodeConnections = calculateGenericAspects(dodePositions, dodePositions, true, 'dode'); 
        
        // Natal-Dode (회합/대립: 4도, 기타: 0.5도 적용)
        natalDodeConnections = calculateGenericAspects(natalPositions, dodePositions, false, 'mixed'); 
    }


    // Init
    window.runCalc = runCalc;
    const initAscWheel = document.getElementById('ascWheel');
    if(initAscWheel) createWheelItems(initAscWheel, ZODIAC_DATA, 110, false); 

    setConnectionMode('standard'); 

    // [NEW] 창 크기 변경 시 연결선 다시 그리기 (레이아웃 변화 대응)
    window.addEventListener('resize', () => {
        drawConnections();
    });

    // [NEW] 초기화: 현재 시간 및 서울(Seoul) 기본값 설정
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');

    document.getElementById('dateInput').value = `${yyyy}-${mm}-${dd}`;
    document.getElementById('timeInput').value = `${hh}:${min}`;
    
    // 서울 좌표 및 도시명 설정
    document.getElementById('citySearch').value = "Seoul";
    document.getElementById('lat').value = "37.5665";
    document.getElementById('lon').value = "126.9780";
    document.getElementById('tz').value = "9";

    runCalc(); // 초기 실행

