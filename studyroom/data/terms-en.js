/* =====================================================================
   용어 영어 병기 (2026-12-09)
   - 문제(q) · 보기(c) · 해설(ex) 에 나오는 해부학 용어 뒤에 (영어)를 자동으로 붙임. 뼈든 근육이든 신경이든 전부.
   - 한글 표기는 대한의사협회 의학용어(KMLE 확인) 기준. 한 글자열 안에서 같은 용어는 처음 한 번만 붙임.
   - 이미 (영어)가 붙어 있으면 건드리지 않음. 새 용어는 아래 TERMS 에 ['한글', 'english'] 한 줄만 더하면 됨.
   - 반드시 문제 파일들(questions*.js)을 다 읽은 다음에 불러와야 함.
   ===================================================================== */
window.PT_DATA = window.PT_DATA || {};
(function () {
  var TERMS = [
    // ---- 근육 ----
    ['넙다리빗근', 'sartorius'], ['두덩정강근', 'gracilis'], ['목빗근', 'sternocleidomastoid'], ['넙다리근막긴장근', 'tensor fasciae latae'],
    ['배곧은근', 'rectus abdominis'], ['넙다리곧은근', 'rectus femoris'], ['큰볼기근', 'gluteus maximus'], ['넙다리두갈래근', 'biceps femoris'],
    ['배바깥빗근', 'external oblique'], ['두덩근', 'pectineus'], ['반막근', 'semimembranosus'], ['긴모음근', 'adductor longus'],
    ['앞목갈비근', 'anterior scalene'], ['중간볼기근', 'gluteus medius'], ['반힘줄근', 'semitendinosus'], ['궁둥구멍근', 'piriformis'],
    ['관자근', 'temporalis'], ['허리네모근', 'quadratus lumborum'], ['배가로근', 'transversus abdominis'], ['배속빗근', 'internal oblique'],
    ['큰모음근', 'adductor magnus'], ['짧은모음근', 'adductor brevis'], ['엉덩허리근', 'iliopsoas'], ['엉덩근', 'iliacus'], ['큰허리근', 'psoas major'],
    ['긴머리근', 'longus capitis'], ['긴목근', 'longus colli'], ['중간목갈비근', 'middle scalene'], ['뒤목갈비근', 'posterior scalene'], ['목갈비근', 'scalene muscles'],
    ['깨물근', 'masseter'], ['작은볼기근', 'gluteus minimus'], ['뭇갈래근', 'multifidus'], ['가쪽날개근', 'lateral pterygoid'], ['안쪽날개근', 'medial pterygoid'],
    ['오금근', 'popliteus'], ['안쪽넓은근', 'vastus medialis'], ['가쪽넓은근', 'vastus lateralis'], ['중간넓은근', 'vastus intermedius'], ['넙다리네갈래근', 'quadriceps femoris'],
    ['속갈비사이근', 'internal intercostal'], ['바깥갈비사이근', 'external intercostal'], ['갈비사이근', 'intercostal muscles'], ['갈비밑근', 'subcostal muscles'],
    ['가슴가로근', 'transversus thoracis'], ['갈비올림근', 'levatores costarum'], ['뒤톱니근', 'serratus posterior'],
    ['척주세움근', 'erector spinae'], ['엉덩갈비근', 'iliocostalis'], ['가장긴근', 'longissimus'], ['가시근', 'spinalis'], ['가시사이근', 'interspinales'],
    ['돌림근', 'rotatores'], ['반가시근', 'semispinalis'], ['가로돌기사이근', 'intertransversarii'], ['머리널판근', 'splenius capitis'], ['목널판근', 'splenius cervicis'],
    ['넙다리네모근', 'quadratus femoris'], ['위쌍둥이근', 'superior gemellus'], ['아래쌍둥이근', 'inferior gemellus'], ['골반바닥근', 'pelvic floor muscles'],
    ['붓목뿔근', 'stylohyoid'], ['복장목뿔근', 'sternohyoid'], ['목뿔아래근', 'infrahyoid muscles'], ['턱목뿔근', 'mylohyoid'], ['넓은목근', 'platysma'],
    ['볼근', 'buccinator'], ['턱끝근', 'mentalis'], ['가쪽머리곧은근', 'rectus capitis lateralis'],
    ['가로막', 'diaphragm'], ['장딴지근', 'gastrocnemius'], ['가자미근', 'soleus'], ['장딴지빗근', 'plantaris'], ['종아리세갈래근', 'triceps surae'],
    ['뒤정강근', 'tibialis posterior'], ['앞정강근', 'tibialis anterior'], ['긴종아리근', 'peroneus longus'], ['짧은종아리근', 'peroneus brevis'], ['셋째종아리근', 'peroneus tertius'],
    ['긴발가락폄근', 'extensor digitorum longus'], ['긴엄지발가락폄근', 'extensor hallucis longus'], ['긴발가락굽힘근', 'flexor digitorum longus'], ['긴엄지발가락굽힘근', 'flexor hallucis longus'],
    ['등세모근', 'trapezius'], ['큰가슴근', 'pectoralis major'], ['위팔두갈래근', 'biceps brachii'], ['어깨세모근', 'deltoid'], ['넓은등근', 'latissimus dorsi'],
    ['넙다리뒤근육', 'hamstring muscles'], ['엉덩정강근막띠', 'iliotibial tract'],
    // ---- 뼈 ----
    ['엉치뼈', 'sacrum'], ['갈비뼈', 'rib'], ['넙다리뼈', 'femur'], ['정강뼈', 'tibia'], ['종아리뼈', 'fibula'], ['두덩뼈', 'pubis'], ['엉덩뼈', 'ilium'], ['궁둥뼈', 'ischium'],
    ['볼기뼈', 'hip bone'], ['복장뼈', 'sternum'], ['나비뼈', 'sphenoid bone'], ['무릎뼈', 'patella'], ['빗장뼈', 'clavicle'], ['꼬리뼈', 'coccyx'], ['고리뼈', 'atlas'],
    ['중쇠뼈', 'axis'], ['솟을뼈', 'vertebra prominens'], ['목뿔뼈', 'hyoid bone'], ['뒤통수뼈', 'occipital bone'], ['위턱뼈', 'maxilla'], ['아래턱뼈', 'mandible'],
    ['관자뼈', 'temporal bone'], ['어깨뼈', 'scapula'], ['위팔뼈', 'humerus'], ['노뼈', 'radius'], ['자뼈', 'ulna'], ['발꿈치뼈', 'calcaneus'],
    ['목뼈', 'cervical vertebrae'], ['등뼈', 'thoracic vertebrae'], ['허리뼈', 'lumbar vertebrae'], ['척추뼈', 'vertebra'], ['척주', 'vertebral column'],
    ['첫째목뼈', 'first cervical vertebra'], ['둘째목뼈', 'second cervical vertebra'], ['셋째목뼈', 'third cervical vertebra'], ['일곱째목뼈', 'seventh cervical vertebra'],
    ['첫째등뼈', 'first thoracic vertebra'], ['열째등뼈', 'tenth thoracic vertebra'], ['첫째갈비뼈', 'first rib'], ['둘째갈비뼈', 'second rib'], ['열두째갈비뼈', 'twelfth rib'],
    ['정강뼈거친면', 'tibial tuberosity'], ['큰돌기', 'greater trochanter'], ['작은돌기', 'lesser trochanter'], ['칼돌기', 'xiphoid process'], ['궁둥뼈결절', 'ischial tuberosity'],
    ['궁둥뼈거친면', 'ischial tuberosity'], ['가로돌기', 'transverse process'], ['가시돌기', 'spinous process'], ['꼭지돌기', 'mastoid process'], ['엉덩뼈능선', 'iliac crest'],
    ['광대활', 'zygomatic arch'], ['거친선', 'linea aspera'], ['치아돌기', 'dens'], ['근육돌기', 'coronoid process'], ['날개돌기', 'pterygoid process'], ['어깨뼈봉우리', 'acromion'],
    ['절구', 'acetabulum'], ['두덩결합', 'pubic symphysis'], ['폐쇄구멍', 'obturator foramen'], ['큰궁둥패임', 'greater sciatic notch'], ['큰궁둥구멍', 'greater sciatic foramen'],
    ['엉덩뼈오목', 'iliac fossa'], ['가로구멍', 'transverse foramen'], ['척추뼈구멍', 'vertebral foramen'], ['척추사이구멍', 'intervertebral foramen'],
    ['위앞엉덩뼈가시', 'anterior superior iliac spine'], ['위뒤엉덩뼈가시', 'posterior superior iliac spine'], ['아래앞엉덩뼈가시', 'anterior inferior iliac spine'],
    ['팔꿈치머리', 'olecranon'], ['척추뼈고리판', 'lamina'], ['위목덜미선', 'superior nuchal line'], ['종아리뼈머리', 'head of fibula'], ['가쪽관절융기', 'lateral condyle'],
    ['안쪽관절융기', 'medial condyle'], ['안쪽위관절융기', 'medial epicondyle'], ['앞결절', 'anterior tubercle'], ['뒤결절', 'posterior tubercle'], ['앞고리', 'anterior arch'],
    ['빗장밑동맥고랑', 'groove for subclavian artery'], ['위턱뼈거친면', 'maxillary tuberosity'], ['볼기근거친면', 'gluteal tuberosity'], ['두덩근선', 'pectineal line'],
    ['위관절융기선', 'supracondylar line'], ['돌기사이능선', 'intertrochanteric crest'], ['넙다리뼈머리', 'head of femur'], ['복장뼈자루', 'manubrium of sternum'], ['관자우묵', 'temporal fossa'],
    // ---- 인대 · 관절 ----
    ['황색인대', 'ligamentum flavum'], ['앞세로인대', 'anterior longitudinal ligament'], ['뒤세로인대', 'posterior longitudinal ligament'], ['날개인대', 'alar ligament'],
    ['목덜미인대', 'nuchal ligament'], ['엉덩넙다리인대', 'iliofemoral ligament'], ['두덩넙다리인대', 'pubofemoral ligament'], ['궁둥넙다리인대', 'ischiofemoral ligament'],
    ['엉치가시인대', 'sacrospinous ligament'], ['곁인대', 'collateral ligament'], ['안쪽곁인대', 'medial collateral ligament'], ['가쪽곁인대', 'lateral collateral ligament'], ['앞십자인대', 'anterior cruciate ligament'],
    ['뒤십자인대', 'posterior cruciate ligament'], ['무릎인대', 'patellar ligament'], ['샅고랑인대', 'inguinal ligament'], ['가시사이인대', 'interspinous ligament'],
    ['부리봉우리인대', 'coracoacromial ligament'], ['돌림근띠', 'rotator cuff'], ['관절테두리', 'articular labrum'],
    ['엉덩관절', 'hip joint'], ['무릎관절', 'knee joint'], ['턱관절', 'temporomandibular joint'], ['엉치엉덩관절', 'sacroiliac joint'], ['복장갈비관절', 'sternocostal joint'],
    ['고리중쇠관절', 'atlantoaxial joint'], ['고리뒤통수관절', 'atlanto-occipital joint'], ['안장관절', 'saddle joint'], ['타원관절', 'ellipsoid joint'], ['중쇠관절', 'pivot joint'],
    ['경첩관절', 'hinge joint'], ['절구관절', 'ball-and-socket joint'], ['평면관절', 'plane joint'], ['갈비척추관절', 'costovertebral joint'], ['갈비가로돌기관절', 'costotransverse joint'],
    ['갈비연골관절', 'costochondral joint'], ['갈비연골사이관절', 'interchondral joint'], ['복장빗장관절', 'sternoclavicular joint'], ['돌기사이관절', 'zygapophysial joint'],
    ['오목위팔관절', 'glenohumeral joint'], ['발목관절', 'ankle joint'],
    // ---- 신경 · 혈관 ----
    ['더부신경', 'accessory nerve'], ['폐쇄신경', 'obturator nerve'], ['얼굴신경', 'facial nerve'], ['삼차신경', 'trigeminal nerve'], ['넙다리신경', 'femoral nerve'],
    ['궁둥신경', 'sciatic nerve'], ['혀밑신경', 'hypoglossal nerve'], ['가로막신경', 'phrenic nerve'], ['위볼기신경', 'superior gluteal nerve'], ['아래볼기신경', 'inferior gluteal nerve'],
    ['미주신경', 'vagus nerve'], ['갈비사이신경', 'intercostal nerve'], ['정강신경', 'tibial nerve'], ['팔신경얼기', 'brachial plexus'], ['혀인두신경', 'glossopharyngeal nerve'],
    ['허리엉치신경얼기', 'lumbosacral plexus'], ['갓돌림신경', 'abducens nerve'], ['뒤통수밑신경', 'suboccipital nerve'],
    ['속목동맥', 'internal carotid artery'], ['척추동맥', 'vertebral artery'], ['빗장밑동맥', 'subclavian artery'], ['바깥목동맥', 'external carotid artery'],
    ['팔머리동맥', 'brachiocephalic trunk'], ['온목동맥', 'common carotid artery'], ['얼굴동맥', 'facial artery'],
    ['목신경', 'cervical nerve'], ['뇌신경', 'cranial nerve'], ['모음근', 'adductor muscles'], ['씹기근', 'muscles of mastication'], ['작은가슴근', 'pectoralis minor'], ['위뒤톱니근', 'serratus posterior superior'], ['아래뒤톱니근', 'serratus posterior inferior'],
    ['깊은종아리신경', 'deep peroneal nerve'], ['얕은종아리신경', 'superficial peroneal nerve'], ['아래턱신경', 'mandibular nerve'], ['오른가로막신경', 'right phrenic nerve'],
    ['계상보행', 'steppage gait'], ['가로인대', 'transverse ligament'], ['원인대', 'ligament of head of femur'], ['척추후관절', 'zygapophysial joint'], ['융기관절', 'condylar joint'],
    ['두덩뼈능선', 'pubic crest'], ['발허리뼈', 'metatarsal bones'], ['관절돌기', 'articular process'], ['갈비연골', 'costal cartilage'], ['허리뼈의 꼭지돌기', 'mammillary process'], ['아래턱뼈 관절돌기', 'condylar process of mandible'], ['가쪽위관절융기', 'lateral epicondyle'], ['바깥뒤통수뼈융기', 'external occipital protuberance'],
    ['내림대동맥', 'descending aorta'], ['홀정맥', 'azygos vein'], ['아래대정맥', 'inferior vena cava'], ['대정맥구멍', 'caval opening'], ['식도구멍', 'esophageal hiatus'], ['대동맥구멍', 'aortic hiatus'],
    ['등허리널힘줄', 'thoracolumbar aponeurosis'], ['여덟째등뼈', 'eighth thoracic vertebra'],
    // ---- 그 밖의 구조 · 병 · 자세 ----
    ['속질핵', 'nucleus pulposus'], ['섬유테', 'annulus fibrosus'], ['연골종판', 'cartilage endplate'], ['거위발힘줄', 'pes anserinus'], ['중심널힘줄', 'central tendon'],
    ['백색선', 'linea alba'], ['나눔힘줄', 'tendinous intersection'], ['등허리근막', 'thoracolumbar fascia'], ['척추사이원반', 'intervertebral disc'], ['넙다리삼각', 'femoral triangle'],
    ['가슴우리', 'thoracic cage'], ['발꿈치힘줄', 'calcaneal tendon'], ['가로막구멍', 'diaphragmatic opening'], ['기운목', 'torticollis'], ['가슴문증후군', 'thoracic outlet syndrome'],
    ['궁둥구멍근증후군', 'piriformis syndrome'], ['발처짐걸음', 'foot drop gait'], ['가위보행', 'scissors gait'], ['트렌델렌버그 징후', 'Trendelenburg sign'],
    ['앞쪽머리자세', 'forward head posture'], ['척주옆굽음증', 'scoliosis'], ['옆굽음증', 'scoliosis'], ['척주뒤굽음증', 'kyphosis'], ['척주뒤굽음', 'kyphosis'], ['뒤굽음증', 'kyphosis'], ['뒤굽음', 'kyphosis'],
    ['척주앞굽음', 'lordosis'], ['앞굽음증', 'lordosis'], ['앞굽음', 'lordosis'],
    // ---- 움직임 · 면 ----
    ['굽힘', 'flexion'], ['폄', 'extension'], ['벌림', 'abduction'], ['모음', 'adduction'], ['안쪽돌림', 'medial rotation'], ['가쪽돌림', 'lateral rotation'], ['가쪽굽힘', 'lateral flexion'],
    ['반대쪽돌림', 'contralateral rotation'], ['같은쪽돌림', 'ipsilateral rotation'], ['앞쪽기울임', 'anterior tilt'], ['뒤쪽기울임', 'posterior tilt'], ['앞기울임', 'anterior tilt'],
    ['뒤기울임', 'posterior tilt'], ['올림', 'elevation'], ['내림', 'depression'], ['돌림', 'rotation'],
    ['시상면', 'sagittal plane'], ['이마면', 'frontal plane'], ['수평면', 'horizontal plane']
  ];
  // 용어 목록 → 붙이는 함수 (멍청이들 문제는 임상운동학 용어 data/terms-kin.js 도 더해서 씀: window.TERM_EN_MAKE)
  function make(LIST) {
    var map = {}, keys = [];
    LIST.forEach(function (t) { if (!map[t[0]]) { map[t[0]] = t[1]; keys.push(t[0]); } });
    keys.sort(function (a, b) { return b.length - a.length; });
    var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
    var PART = '(?:이란|이다|이고|이며|에서|으로|까지|보다|의|은|는|이|가|을|를|과|와|에|로|도|만|인)?';
    // 용어 바로 뒤에 한글 괄호가 오면 "굽힘(양쪽작용)" → "굽힘(flexion, 양쪽작용)" 처럼 합침. 영어 괄호가 이미 있으면 건드리지 않음.
    var RE = new RegExp('(?<![가-힣])(' + keys.map(esc).join('|') + ')(?:([(])(?=[가-힣])|(?=' + PART + '(?![가-힣])(?![ ]*[(（][A-Za-z])))', 'g');
    function ann(s) {
      if (typeof s !== 'string') return s;
      var seen = {}, skipUntil = -1;
      return s.replace(RE, function (m, key, paren, off) {
        if (off < skipUntil) return m;   // 방금 합친 한글 괄호 안은 건드리지 않음
        if (seen[key]) return m;
        // 영어 설명 괄호 안(예: (coccyx, …))에서는 붙이지 않음
        var head = s.slice(0, off), lo = head.lastIndexOf('(');
        if (lo > head.lastIndexOf(')') && /[A-Za-z]/.test(head.charAt(lo + 1))) return m;
        seen[key] = 1;
        if (paren) { var close = s.indexOf(')', off + key.length + 1); skipUntil = close < 0 ? s.length : close; }
        return key + '(' + map[key] + (paren ? ', ' : ')');
      });
    }
    return ann;
  }
  var ann = make(TERMS);
  window.TERM_EN_MAKE = function (extra) { return make((extra || []).concat(TERMS)); };
  window.PT_DATA.termEn = ann;
  // 근육 정리 슬라이드 글(이는곳 · 닿는곳 · 신경 · 작용 · 특징 · 단축 · 약화 · 메모 …)에도 같은 방식으로 붙임
  var SKIP = { id: 1, name: 1, short: 1, chapter: 1, nameKo: 1, nameEn: 1, group: 1, src: 1, unit: 1 };
  function deep(v, key) {
    if (typeof v === 'string') return SKIP[key] ? v : ann(v);
    if (Array.isArray(v)) return v.map(function (x) { return deep(x, key); });
    if (v && typeof v === 'object') { Object.keys(v).forEach(function (k) { v[k] = deep(v[k], k); }); return v; }
    return v;
  }
  if (window.PT_DATA.muscleUnits && !window.PT_DATA.__enMuscles) { window.PT_DATA.__enMuscles = 1; deep(window.PT_DATA.muscleUnits, ''); }
  if (window.PT_DATA.chapterGoals && !window.PT_DATA.__enGoals) { window.PT_DATA.__enGoals = 1; deep(window.PT_DATA.chapterGoals, ''); }
  (window.PT_DATA.questions || []).forEach(function (q) {
    if (q.__en) return; q.__en = 1;
    q.q = ann(q.q);
    if (q.c) q.c = q.c.map(ann);
    if (q.ans) q.ans = ann(q.ans);
    if (q.ex) q.ex = ann(q.ex);
  });
})();
