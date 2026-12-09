/* =====================================================================
   추가 문제 (2026-12-07) — 기존 data/questions.js 는 그대로 두고 여기에 덧붙임
   - src : 출처 (화면에 배지로 표시)
       '교과서 9장 연습문제'  = 새 폴더 60번 사진 (p.280–281, 정답표 있음)
       '교과서 10장 연습문제' = 새 폴더 61번 사진 (p.333, 정답표 사진 없음 → 본문·프린트 내용으로 정답 맞춤)
       '자작 · 연습문제 유사' = 사진 문제와 같은 형식으로 새로 만든 문제 (like = 본뜬 문제)
       '국가고시' / '모의고사' = 교수님 공부방에서 근육이 겹치는 문제 (data/questions-exam.js)
   - type: 'short' = 빈칸·주관식 (ans = 정답 글, 화면에서 "정답 보기")
   - 그 밖은 5지선다 (c 보기, a 정답 번호 0=①)
   ===================================================================== */
window.PT_DATA = window.PT_DATA || {};
(function () {
  var T9 = '교과서 9장 연습문제', T10 = '교과서 10장 연습문제', LIKE = '자작 · 연습문제 유사';
  var M9a = ['앞목갈비근', '배곧은근', '머리널판근', '허리네모근', '붓목뿔근'];
  var M9b = ['배바깥빗근', '관자근', '목뿔아래근', '반가시근', '목빗근'];
  var M10a = ['넙다리곧은근', '넙다리근막긴장근', '중간볼기근', '작은볼기근', '엉덩허리근'];
  var M10b = ['중간볼기근', '반막근', '위쌍둥이근', '넙다리두갈래근', '엉덩허리근'];
  var add = [
    // ================= 교과서 9장 연습문제 (p.280–281) =================
    { id: 'TB9-01', src: T9, unit: 'neck', m: [], q: '바깥뒤통수뼈융기에서 일곱째목뼈 가시돌기에 부착되어 있는 인대는?', c: ['날개인대', '황색인대', '앞세로인대', '목덜미인대', '뒤세로인대'], a: 3, ex: '목덜미인대(nuchal ligament): 바깥뒤통수뼈융기 ~ 일곱째목뼈 가시돌기.' },
    { id: 'TB9-02', src: T9, unit: 'neck', m: ['scm'], q: '앞목삼각과 뒤목삼각의 경계를 형성하는 근육은?', c: ['목빗근', '등세모근', '반가시근', '복장목뿔근', '앞목갈비근'], a: 0, ex: '목빗근은 앞목삼각과 뒤목삼각의 경계를 이루며 목근육 촉진의 기준점이 된다.' },
    { id: 'TB9-03', src: T9, unit: 'neck', m: [], q: '목뼈 1번과 목뼈 2번 사이에서 형성된 관절과 관절의 형태는?', c: ['척추후관절, 평면관절', '고리중쇠관절, 안장관절', '고리중쇠관절, 중쇠관절', '고리뒤통수관절, 융기관절', '고리뒤통수관절, 타원관절'], a: 2, ex: '고리뼈(C1)와 중쇠뼈(C2) 사이 = 고리중쇠관절(atlantoaxial joint), 중쇠관절.' },
    { id: 'TB9-04', src: T9, unit: 'neck', m: ['scm'], q: '관자뼈의 꼭지돌기(mastoid process)에 붙어 있는 근육은?', c: ['목빗근', '목널판근', '반가시근', '앞목갈비근', '가쪽머리곧은근'], a: 0, ex: '목빗근의 닿는곳: 관자뼈의 꼭지돌기와 위목덜미선 가쪽 1/2.' },
    { id: 'TB9-05', src: T9, unit: 'neck', m: [], q: '고리뼈의 수평면 안정성을 담당하며 축돌림 시 치아돌기를 잡아 주는 인대는?', c: ['가로인대', '치아인대', '황색인대', '뒤세로인대', '앞세로인대'], a: 0, ex: '고리뼈의 가로인대(transverse ligament)가 치아돌기를 잡아 준다.' },
    { id: 'TB9-06', src: T9, unit: 'neck', m: [], q: '목뼈는 다른 척추뼈와 다르게 가로돌기에 (    )을 가지고 있으며, 이 공간을 통해 (    )이 올라가서 혈액을 공급한다.', c: ['가로구멍 – 척추동맥','가로구멍 – 속목동맥','척추뼈구멍 – 척추동맥','척추사이구멍 – 빗장밑동맥','가로돌기 앞결절 – 바깥목동맥'], a: 0, ex: '목뼈의 가로구멍(transverse foramen)으로 척추동맥(vertebral artery)이 지나간다.' },
    { id: 'TB9-07', src: T9, unit: 'jaw', m: ['masseter', 'temporalis', 'medPterygoid', 'latPterygoid'], q: '씹기근을 신경지배하고 얼굴의 감각을 담당하는 신경은?', c: ['삼차신경', '얼굴신경', '더부신경', '갓돌림신경', '뒤통수밑신경'], a: 0, ex: '삼차신경(trigeminal nerve, 제V뇌신경)이 씹기근 운동과 얼굴 감각을 담당한다.' },
    { id: 'TB9-08', src: T9, unit: 'neck', m: [], q: '[근육의 부착 부위 짝짓기] 목뿔뼈', c: M9a, a: 4, ex: '붓목뿔근(stylohyoid)은 목뿔뼈에 닿는다.' },
    { id: 'TB9-09', src: T9, unit: 'spine', m: ['quadLumborum'], q: '[근육의 부착 부위 짝짓기] 허리뼈의 가로돌기', c: M9a, a: 3, ex: '허리네모근: 엉덩뼈능선 → 첫째~넷째 허리뼈의 가로돌기, 열두째 갈비뼈.' },
    { id: 'TB9-10', src: T9, unit: 'neck', m: ['scaleneA'], q: '[근육의 부착 부위 짝짓기] 첫째갈비뼈', c: M9a, a: 0, ex: '앞목갈비근은 첫째갈비뼈의 앞목갈비근 결절에 닿는다.' },
    { id: 'TB9-11', src: T9, unit: 'abdomen', m: ['rectusAbd'], q: '[근육의 부착 부위 짝짓기] 두덩결합', c: M9a, a: 1, ex: '배곧은근은 두덩뼈능선·두덩결합에서 일어난다.' },
    { id: 'TB9-12', src: T9, unit: 'neck', m: [], q: '[근육의 부착 부위 짝짓기] 관자뼈의 꼭지돌기와 뒤통수뼈', c: M9a, a: 2, ex: '머리널판근(splenius capitis)은 관자뼈 꼭지돌기와 뒤통수뼈에 닿는다.' },
    { id: 'TB9-13', src: T9, unit: 'neck', m: ['scm'], q: '[근육의 작용 짝짓기] 머리와 목의 가쪽굽힘, 반대쪽돌림', c: M9b, a: 4, ex: '목빗근 한쪽 작용: 머리와 목의 가쪽굽힘, 반대쪽돌림.' },
    { id: 'TB9-14', src: T9, unit: 'jaw', m: ['temporalis'], q: '[근육의 작용 짝짓기] 아래턱 올림', c: M9b, a: 1, ex: '관자근의 작용은 아래턱뼈의 올림.' },
    { id: 'TB9-15', src: T9, unit: 'spine', m: [], q: '[근육의 작용 짝짓기] 머리와 목의 폄', c: M9b, a: 3, ex: '반가시근(semispinalis)은 머리와 목을 편다.' },
    { id: 'TB9-16', src: T9, unit: 'neck', m: [], q: '[근육의 작용 짝짓기] 목뿔뼈와 방패연골의 내림', c: M9b, a: 2, ex: '목뿔아래근(infrahyoid muscles)은 목뿔뼈와 방패연골을 내린다.' },
    { id: 'TB9-17', src: T9, unit: 'abdomen', m: ['extOblique'], q: '[근육의 작용 짝짓기] 몸통의 돌림', c: M9b, a: 0, ex: '배바깥빗근: 몸통의 가쪽굽힘, 반대쪽돌림(한쪽작용).' },
    { id: 'TB9-18', src: T9, unit: 'neck', m: ['scm'], q: '목빗근의 짧아짐으로 인해 발생되는 병리적 상황을 (    )이라고 하며, 오른쪽 목빗근의 단축 시 목의 (    ) 가쪽굽힘과 (    ) 돌림을 보이게 된다.', c: ['기운목(torticollis) – 왼쪽 – 오른쪽','기운목(torticollis) – 오른쪽 – 왼쪽','척주옆굽음증(scoliosis) – 오른쪽 – 왼쪽','기운목(torticollis) – 오른쪽 – 오른쪽','채찍질손상(whiplash) – 왼쪽 – 왼쪽'], a: 1, ex: '오른쪽 목빗근 단축 → 오른쪽 기운목(torticollis), 얼굴은 왼쪽을 향함.' },
    { id: 'TB9-19', src: T9, unit: 'neck', m: ['scaleneA', 'scaleneM'], q: '팔신경얼기는 (    )과 (    ) 사이를 지나며, 이들 근육의 짧아짐은 신경을 압박하여 팔에 운동과 감각장애를 유발할 수 있다.', c: ['앞목갈비근 – 뒤목갈비근','중간목갈비근 – 뒤목갈비근','앞목갈비근 – 중간목갈비근','긴목근 – 긴머리근','목빗근 – 앞목갈비근'], a: 2, ex: '앞목갈비근과 중간목갈비근 사이 → 팔신경얼기(brachial plexus)·빗장밑동맥 압박 = 앞목갈비증후군.' },
    { id: 'TB9-20', src: T9, unit: 'neck', m: ['scm', 'longusColli', 'longusCapitis'], q: '교통사고와 연관된 손상으로 목뼈의 과도한 폄 또는 굽힘으로 발생되는 물렁조직의 손상을 무엇이라고 하는가?', c: ['기운목(torticollis)','목뼈 압박골절(compression fracture)','목뼈 탈구(cervical dislocation)','채찍질손상(whiplash injury)','앞목갈비증후군(scalenus syndrome)'], a: 3, ex: '채찍질손상 시 긴목근, 긴머리근과 함께 목빗근이 손상될 수 있다.' },
    { id: 'TB9-21', src: T9, unit: 'spine', m: [], q: '척추의 정상적인 만곡에서 앞굽음이 나타나는 부위는 (    )이고 뒤굽음이 나타나는 부위는 (    )이다.', c: ['등뼈와 엉치뼈 / 목뼈와 허리뼈','목뼈와 등뼈 / 허리뼈와 엉치뼈','목뼈와 엉치뼈 / 등뼈와 허리뼈','허리뼈와 엉치뼈 / 목뼈와 등뼈','목뼈와 허리뼈 / 등뼈와 엉치뼈'], a: 4, ex: '앞굽음(lordosis): 목뼈·허리뼈, 뒤굽음(kyphosis): 등뼈·엉치뼈.' },
    { id: 'TB9-22', src: T9, unit: 'chest', m: [], q: '1~7번째 갈비뼈는 앞·뒤쪽으로 관절을 형성한다. 뒤쪽에서 형성되는 관절은?', c: ['갈비척추관절, 갈비가로돌기관절','복장갈비관절, 갈비연골관절','갈비연골사이관절, 복장갈비관절','복장빗장관절, 복장갈비관절','돌기사이관절, 엉치엉덩관절'], a: 0, ex: '뒤쪽: 갈비척추관절(costovertebral joint), 갈비가로돌기관절(costotransverse joint).' },
    { id: 'TB9-23', src: T9, unit: 'spine', m: ['spinalis', 'longissimus', 'iliocostalis', 'multifidus'], q: '척추관절에서 몸통을 폄 하는 근육은?', c: ['배곧은근, 배속빗근', '척주세움근, 배곧은근', '척주세움근, 뭇갈래근', '배바깥빗근, 배가로근', '배바깥빗근, 배속빗근'], a: 2, ex: '척주세움근과 뭇갈래근이 척추를 편다. 배근육들은 굽힘.' },
    { id: 'TB9-24', src: T9, unit: 'spine', m: [], q: '척추의 몸통과 몸통 사이에서 충격을 흡수하는 척추사이원반은 안쪽의 (    )과 바깥쪽의 (    )로 구성되어 있다.', c: ['섬유테(annulus fibrosus) – 속질핵(nucleus pulposus)','속질핵(nucleus pulposus) – 섬유테(annulus fibrosus)','속질핵(nucleus pulposus) – 연골종판(endplate)','황색인대(ligamentum flavum) – 섬유테(annulus fibrosus)','연골종판(endplate) – 속질핵(nucleus pulposus)'], a: 1, ex: '속질핵(nucleus pulposus) + 섬유테(annulus fibrosus).' },
    { id: 'TB9-25', src: T9, unit: 'abdomen', m: ['rectusAbd', 'gluteusMax'], q: '골반을 뒤기울임(posterior tilting)하는 동안 큰볼기근과 (    )은 짝힘으로 작용한다.', c: ['배곧은근', '뭇갈래근', '척주세움근', '엉덩허리근', '넙다리네갈래근'], a: 0, ex: '골반 뒤기울임 짝힘: 배곧은근 + 큰볼기근(+넙다리뒤근육).' },
    { id: 'TB9-26', src: T9, unit: 'spine', m: ['quadLumborum'], q: '양쪽으로 수축 시 허리를 폄 하며 한쪽 수축 시 골반을 올림시키는 근육은?', c: ['목빗근', '엉덩갈비근', '엉덩허리근', '허리네모근', '척주세움근'], a: 3, ex: '허리네모근: 몸통의 폄(양쪽), 가쪽굽힘(한쪽), 골반 올림.' },
    { id: 'TB9-27', src: T9, unit: 'abdomen', m: ['transAbd', 'rectusAbd', 'intOblique', 'extOblique'], q: '윗몸일으키기를 하는 과정에서 오른쪽으로 몸통을 회전하면서 일어났다. 수축하는 모든 근육으로 옳은 것은?', c: ['배가로근, 배곧은근, 왼쪽 배속빗근, 오른쪽 배바깥빗근', '배곧은근, 오른쪽 배속빗근, 왼쪽 배바깥빗근', '배가로근, 배곧은근, 오른쪽 배속빗근, 왼쪽 배바깥빗근', '배가로근, 배곧은근, 오른쪽 배속빗근, 오른쪽 배바깥빗근', '배가로근, 배곧은근, 왼쪽 배속빗근, 왼쪽 배바깥빗근'], a: 2, ex: '몸통을 오른쪽으로 돌리면 배가로근과 배곧은근, 같은쪽(오른쪽) 배속빗근, 반대쪽(왼쪽) 배바깥빗근이 수축한다 (국가고시 2025년 1교시 28번과 같은 기준).', check: '교재 정답표에는 "왼쪽 배속빗근 / 오른쪽 배바깥빗근"으로 좌우가 반대로 적혀 있어요. 프린트와 국가고시 기준에 맞춰 정답을 "오른쪽 배속빗근 + 왼쪽 배바깥빗근"으로 했어요.' },
    { id: 'TB9-28', src: T9, unit: 'abdomen', m: ['transAbd', 'multifidus', 'diaphragm'], q: '몸통 안정화를 위한 코어 근육 4개를 쓰시오.', c: ['가로막, 골반바닥근, 뭇갈래근, 배곧은근','가로막, 골반바닥근, 척주세움근, 배가로근','가로막, 골반바닥근, 뭇갈래근, 배가로근','골반바닥근, 뭇갈래근, 배가로근, 큰볼기근','가로막, 골반바닥근, 배바깥빗근, 배가로근'], a: 2, ex: '코어근육 4개 = 가로막(diaphragm), 골반바닥근(pelvic floor), 뭇갈래근(multifidus), 배가로근(transversus abdominis).' },
    { id: 'TB9-29', src: T9, unit: 'abdomen', m: [], q: '이마면에서의 골반의 중립 위치란?', c: ['ASIS와 두덩결합을 잇는 선이 지면과 수직일 때','양쪽 위앞엉덩뼈가시(ASIS)를 잇는 선이 지면과 수직일 때','ASIS와 위뒤엉덩뼈가시(PSIS)를 잇는 선이 지면과 평행할 때','양쪽 위앞엉덩뼈가시(ASIS)를 잇는 선이 지면과 평행할 때','양쪽 엉덩뼈능선의 높이가 서로 다를 때'], a: 3, ex: '이마면 중립 = 양쪽 ASIS 선이 지면과 평행.' },
    { id: 'TB9-30', src: T9, unit: 'abdomen', m: [], q: '시상면에서의 골반의 중립 위치란?', c: ['양쪽 ASIS를 잇는 선이 지면과 평행할 때','ASIS와 위뒤엉덩뼈가시(PSIS)를 잇는 선이 지면과 수직일 때','ASIS와 두덩결합을 잇는 선이 지면과 평행할 때','두덩결합이 ASIS보다 뒤쪽에 있을 때','ASIS와 두덩결합을 잇는 선이 지면과 수직일 때'], a: 4, ex: '시상면 중립 = ASIS–두덩결합 선이 지면과 수직.' },

    // ================= 교과서 10장 연습문제 (p.333) — 3번은 정답을 확실히 알 수 없어 뺌 =================
    { id: 'TB10-01', src: T10, unit: 'hip', m: [], q: '볼기뼈(innominate)를 형성하는 3개의 뼈는 (    ), (    ), (    )이다.', c: ['엉덩뼈, 궁둥뼈, 두덩뼈','엉덩뼈, 궁둥뼈, 엉치뼈','엉덩뼈, 두덩뼈, 꼬리뼈','궁둥뼈, 두덩뼈, 넙다리뼈','엉치뼈, 꼬리뼈, 두덩뼈'], a: 0, ex: '볼기뼈 = 엉덩뼈(ilium) + 궁둥뼈(ischium) + 두덩뼈(pubis).' },
    { id: 'TB10-02', src: T10, unit: 'hip', m: [], q: '엉덩관절은 절구와 넙다리뼈에 의해 형성된 관절이다. 관절의 형태와 자유도는?', c: ['융기관절, 자유도 2', '안장관절, 자유도 3', '절구관절, 자유도 3', '타원관절, 자유도 2', '경첩관절, 자유도 1'], a: 2, ex: '엉덩관절 = 절구관절(ball-and-socket joint), 자유도 3.' },
    { id: 'TB10-03', src: T10, unit: 'hip', m: [], q: '보행 시 절구에 넙다리뼈가 최대로 접촉하는 시기는 언제인가?', c: ['초기닿기(initial contact)', '부하반응기(loading response)', '중간디딤기(mid stance)', '전흔듦기(pre swing)', '중간흔듦기(mid swing)'], a: 2, ex: '교재 정답표: ③ 중간디딤기(mid stance).' },
    { id: 'TB10-04', src: T10, unit: 'thigh', m: ['rectusFemoris'], q: '엉덩관절과 무릎관절에 모두 작용하는 넙다리네갈래근은?', c: ['넙다리곧은근', '가쪽넓은근', '안쪽넓은근', '중간넓은근', '반힘줄근'], a: 0, ex: '넙다리곧은근만 두 관절 근육(엉덩관절 굽힘 + 무릎관절 폄).' },
    { id: 'TB10-05', src: T10, unit: 'hip', m: ['sartorius'], q: '인체에서 가장 긴 근육으로 엉덩관절 굽힘, 벌림, 가쪽돌림 하는 근육은?', c: ['넙다리근막긴장근', '넙다리곧은근', '넙다리빗근', '넙다리두갈래근', '반힘줄근'], a: 2, ex: '넙다리빗근(sartorius): 인체에서 가장 긴 근육.' },
    { id: 'TB10-06', src: T10, unit: 'hip', m: [], q: '엉덩관절에서 가장 강한 인대로 Y인대라고 불리며 엉덩관절의 폄과 가쪽돌림을 제한하는 인대는?', c: ['두덩넙다리인대', '엉덩넙다리인대', '궁둥넙다리인대', '원인대', '엉치가시인대'], a: 1, ex: '엉덩넙다리인대(iliofemoral ligament) = Y인대.', check: '⑤번 보기는 사진이 흐려 읽을 수 없어 임의 보기(엉치가시인대)로 바꿨어요. 교과서 원래 ⑤와 다를 수 있어요.' },
    { id: 'TB10-07', src: T10, unit: 'hip', m: ['sartorius', 'gracilis', 'semitendinosus'], q: '거위발힘줄의 3개의 근육은?', c: ['넙다리빗근, 두덩정강근, 반힘줄근', '두덩정강근, 반막근, 넙다리두갈래근', '넙다리두갈래근, 넙다리빗근, 두덩정강근', '넙다리두갈래근, 반힘줄근, 반막근', '넙다리빗근, 넙다리곧은근, 넙다리근막긴장근'], a: 0, ex: '거위발힘줄 = 넙다리빗근 + 두덩정강근 + 반힘줄근.' },
    { id: 'TB10-08', src: T10, unit: 'hip', m: ['psoasMajor', 'iliacus'], q: '[근육의 부착 부위 짝짓기] 넙다리뼈 작은돌기', c: M10a, a: 4, ex: '엉덩허리근(큰허리근+엉덩근)은 넙다리뼈 작은돌기에 닿는다.' },
    { id: 'TB10-09', src: T10, unit: 'thigh', m: ['rectusFemoris'], q: '[근육의 부착 부위 짝짓기] 정강뼈 거친면', c: M10a, a: 0, ex: '넙다리곧은근 → 정강뼈거친면.' },
    { id: 'TB10-10', src: T10, unit: 'hip', m: ['tfl'], q: '[근육의 부착 부위 짝짓기] 정강뼈 가쪽관절융기', c: M10a, a: 1, ex: '넙다리근막긴장근 → 엉덩정강근막띠 → 정강뼈 가쪽관절융기.' },
    { id: 'TB10-11', src: T10, unit: 'hip', m: ['gluteusMed'], q: '[근육의 부착 부위 짝짓기] 넙다리뼈 큰돌기 가쪽면', c: M10a, a: 2, ex: '중간볼기근 → 넙다리뼈의 큰돌기 가쪽면.' },
    { id: 'TB10-12', src: T10, unit: 'hip', m: ['gluteusMin'], q: '[근육의 부착 부위 짝짓기] 넙다리뼈 큰돌기 앞쪽모서리', c: M10a, a: 3, ex: '작은볼기근 → 넙다리뼈의 큰돌기 앞쪽.' },
    { id: 'TB10-13', src: T10, unit: 'hip', m: [], q: '[근육의 작용 짝짓기] 엉덩관절 가쪽돌림', c: M10b, a: 2, ex: '위쌍둥이근은 6개 가쪽돌림근 중 하나.' },
    { id: 'TB10-14', src: T10, unit: 'thigh', m: ['semimembranosus'], q: '[근육의 작용 짝짓기] 엉덩관절 폄, 무릎관절 굽힘', c: M10b, a: 1, ex: '반막근: 엉덩관절 폄, 무릎관절 굽힘·안쪽돌림. (넙다리두갈래근은 가쪽돌림)' },
    { id: 'TB10-15', src: T10, unit: 'thigh', m: ['bicepsFemoris'], q: '[근육의 작용 짝짓기] 무릎관절 가쪽돌림', c: M10b, a: 3, ex: '넙다리두갈래근: 무릎관절 굽힘, 가쪽돌림.' },
    { id: 'TB10-16', src: T10, unit: 'hip', m: ['psoasMajor', 'iliacus'], q: '[근육의 작용 짝짓기] 엉덩관절 굽힘', c: M10b, a: 4, ex: '엉덩허리근은 엉덩관절의 주된 굽힘근.' },
    { id: 'TB10-17', src: T10, unit: 'hip', m: ['gluteusMed'], q: '[근육의 작용 짝짓기] 엉덩관절 벌림', c: M10b, a: 0, ex: '중간볼기근은 엉덩관절 벌림의 주동근.' },
    { id: 'TB10-18', src: T10, unit: 'hip', m: ['gluteusMed'], q: '중간볼기근이 약화하면 나타나는 증상으로 한 발 서기 시 지면에 발이 닿아 있지 않은 쪽 골반이 떨어지는 증상을 무엇이라 하는가?', c: ['발처짐걸음(foot drop gait)','트렌델렌버그 징후(Trendelenburg sign)','큰볼기근 보행(gluteus maximus gait)','가위보행(scissors gait)','통증회피 보행(antalgic gait)'], a: 1, ex: '중간볼기근 약화 → 보행 시 골반이 좌우로 흔들림, 트렌델렌버그 징후.' },
    { id: 'TB10-19', src: T10, unit: 'hip', m: ['piriformis'], q: 'MRI상 디스크의 탈출에 의한 척수신경의 압박은 관찰되지 않으나 다리저림이 나타난다. 엉덩관절 모음, 안쪽돌림 시 증상이 나타난다면 의심할 수 있는 질환은?', c: ['허리 디스크 탈출증(lumbar disc herniation)', '엉치엉덩관절염(sacroiliitis)', '큰돌기통증증후군(greater trochanteric pain syndrome)', '궁둥구멍근증후군(piriformis syndrome)', '척추관협착증(spinal stenosis)'], a: 3, ex: '교재 정답표: 궁둥구멍근증후군(piriformis syndrome). 궁둥신경이 궁둥구멍근에 눌리면 MRI에서 디스크 압박이 없어도 다리저림이 생기고, 엉덩관절 모음·안쪽돌림 때 심해진다.' },
    { id: 'TB10-20', src: T10, unit: 'hip', m: ['gluteusMax'], q: '보행 시 이 근육이 약화되면 발꿈치가 땅에 닿았을 때 중력에 대항하여 엉덩관절 굽힘을 제동할 수 없어, 허리를 뒤로 젖혀서 엉덩관절을 안정시키는 보행을 한다. 약화된 근육은 무엇인가?', c: ['중간볼기근', '큰볼기근', '엉덩허리근', '넙다리네갈래근', '앞정강근'], a: 1, ex: '교재 정답표: 큰볼기근. 큰볼기근 약화 보행에서는 발꿈치닿기 때 몸통을 뒤로 젖혀 엉덩관절을 안정시킨다.' },

    // ================= 자작 · 연습문제 유사 (9장) =================
    { id: 'L9-01', src: LIKE, like: 'TB9-01', unit: 'neck', m: [], q: '척추뼈고리판 사이를 연결하며 노란색을 띠는 인대는?', c: ['날개인대(alar ligament)', '황색인대(ligamentum flavum)', '앞세로인대(anterior longitudinal ligament)', '목덜미인대(nuchal ligament)', '가로인대(transverse ligament)'], a: 1, ex: '황색인대는 위아래 척추뼈고리판(lamina)을 잇는 탄력 있는 인대.' },
    { id: 'L9-02', src: LIKE, like: 'TB9-02', unit: 'neck', m: ['scm'], q: '복장갈래와 빗장갈래 두 갈래로 일어나며, 목근육 촉진의 기준점이 되는 근육은?', c: ['목빗근(sternocleidomastoid)', '앞목갈비근(anterior scalene)', '긴목근(longus colli)', '긴머리근(longus capitis)', '등세모근(trapezius)'], a: 0, ex: '목빗근: 복장갈래(복장뼈자루) + 빗장갈래(빗장뼈 안쪽 1/3).' },
    { id: 'L9-03', src: LIKE, like: 'TB9-03', unit: 'neck', m: [], q: '척추뼈몸통과 가시돌기가 없고 앞고리·뒤고리·가쪽덩이로 이루어진 목뼈는?', c: ['고리뼈(atlas)', '중쇠뼈(axis)', '솟을뼈', '셋째목뼈', '첫째등뼈'], a: 0, ex: '첫째목뼈 = 고리뼈. 몸통·가시돌기가 없다.' },
    { id: 'L9-04', src: LIKE, like: 'TB9-04', unit: 'neck', m: ['scm'], q: '관자뼈의 꼭지돌기와 위목덜미선 가쪽 1/2에 닿는 근육은?', c: ['목빗근', '긴머리근', '긴목근', '중간목갈비근', '깨물근'], a: 0, ex: '목빗근의 닿는곳.' },
    { id: 'L9-05', src: LIKE, like: 'TB9-05', unit: 'neck', m: [], q: '몸통 위로 치아돌기(dens)가 솟아 고리중쇠관절의 축이 되는 목뼈는?', c: ['고리뼈', '중쇠뼈', '솟을뼈', '셋째목뼈', '일곱째목뼈'], a: 1, ex: '둘째목뼈 = 중쇠뼈(axis), 치아돌기가 있다.' },
    { id: 'L9-06', src: LIKE, like: 'TB9-06', unit: 'neck', m: [], q: '일곱째목뼈는 가시돌기가 길어 뒤목에서 만져지므로 (    )라고 부른다.', c: ['고리뼈(atlas, 첫째목뼈)','중쇠뼈(axis, 둘째목뼈)','솟을뼈(vertebra prominens)','엉치뼈곶(promontory)','꼬리뼈(coccyx, 엉치뼈 아래)'], a: 2, ex: '일곱째목뼈 = 솟을뼈.' },
    { id: 'L9-07', src: LIKE, like: 'TB9-07', unit: 'neck', m: ['scm'], q: '목빗근을 신경지배하는 뇌신경은?', c: ['삼차신경(trigeminal nerve)', '얼굴신경(facial nerve)', '더부신경(accessory nerve, 제XI뇌신경)', '미주신경(vagus nerve)', '혀밑신경(hypoglossal nerve)'], a: 2, ex: '목빗근 = 더부신경. 씹기근 = 삼차신경.' },
    { id: 'L9-07b', src: LIKE, like: 'TB9-07', unit: 'jaw', m: ['masseter'], q: '근육 크기에 비해 인체에서 가장 강력한 근육인 깨물근(masseter)의 신경지배는?', c: ['삼차신경', '얼굴신경', '더부신경', '혀밑신경', '미주신경'], a: 0, ex: '깨물근 = 삼차신경(trigeminal nerve).' },
    { id: 'L9-08', src: LIKE, like: 'TB9-08', unit: 'neck', m: ['scaleneP'], q: '[근육의 부착 부위 짝짓기] 둘째갈비뼈의 가쪽면', c: ['앞목갈비근', '중간목갈비근', '뒤목갈비근', '목빗근', '긴목근'], a: 2, ex: '뒤목갈비근: 다섯째~일곱째 목뼈 가로돌기 → 둘째갈비뼈 가쪽면.' },
    { id: 'L9-09', src: LIKE, like: 'TB9-10', unit: 'neck', m: ['scaleneM'], q: '[근육의 부착 부위 짝짓기] 첫째갈비뼈의 빗장밑동맥고랑 뒷면', c: ['앞목갈비근', '중간목갈비근', '뒤목갈비근', '목빗근', '긴목근'], a: 1, ex: '중간목갈비근의 닿는곳.' },
    { id: 'L9-10', src: LIKE, like: 'TB9-12', unit: 'neck', m: ['longusCapitis'], q: '[근육의 부착 부위 짝짓기] 뒤통수뼈의 아랫부분', c: ['긴목근', '긴머리근', '목빗근', '앞목갈비근', '관자근'], a: 1, ex: '긴머리근: 셋째~여섯째 목뼈 가로돌기 앞결절 → 뒤통수뼈의 아랫부분.' },
    { id: 'L9-11', src: LIKE, like: 'TB9-11', unit: 'abdomen', m: ['rectusAbd'], q: '[근육의 부착 부위 짝짓기] 복장뼈 칼돌기', c: ['앞목갈비근', '배곧은근', '머리널판근', '허리네모근', '배가로근'], a: 1, ex: '배곧은근 닿는곳: 다섯째~일곱째 갈비뼈연골 가쪽면, 복장뼈 칼돌기.' },
    { id: 'L9-12', src: LIKE, like: 'TB9-09', unit: 'spine', m: ['quadLumborum'], q: '[근육의 부착 부위 짝짓기] 열두째 갈비뼈의 아랫부분 경계', c: ['앞목갈비근', '배곧은근', '머리널판근', '허리네모근', '붓목뿔근'], a: 3, ex: '허리네모근 닿는곳.' },
    { id: 'L9-13', src: LIKE, like: 'TB9-13', unit: 'neck', m: ['longusCapitis'], q: '[근육의 작용 짝짓기] 머리와 목의 가쪽굽힘, 같은쪽돌림(한쪽작용)', c: ['목빗근', '앞목갈비근', '긴목근', '긴머리근', '관자근'], a: 3, ex: '긴머리근만 한쪽 작용 시 같은쪽으로 돌린다. 나머지 목 근육은 반대쪽돌림.' },
    { id: 'L9-14', src: LIKE, like: 'TB9-14', unit: 'jaw', m: ['latPterygoid'], q: '[근육의 작용 짝짓기] 아래턱의 내밈(양쪽작용), 치우침(한쪽작용)', c: ['깨물근', '관자근', '안쪽날개근', '가쪽날개근', '목빗근'], a: 3, ex: '가쪽날개근(lateral pterygoid)의 작용.' },
    { id: 'L9-14b', src: LIKE, like: 'TB9-14', unit: 'jaw', m: ['medPterygoid'], q: '[근육의 작용 짝짓기] 아래턱뼈의 반대치우침(한쪽작용)', c: ['깨물근', '관자근', '안쪽날개근', '가쪽날개근', '긴머리근'], a: 2, ex: '안쪽날개근(medial pterygoid): 올림·내밈(양쪽), 반대치우침(한쪽).' },
    { id: 'L9-15', src: LIKE, like: 'TB9-16', unit: 'neck', m: ['scaleneP'], q: '[근육의 작용 짝짓기] 들숨 시 둘째 갈비뼈 올림', c: ['앞목갈비근', '중간목갈비근', '뒤목갈비근', '바깥갈비사이근', '가로막'], a: 2, ex: '뒤목갈비근은 둘째 갈비뼈에 닿아 들숨 시 올린다.' },
    { id: 'L9-16', src: LIKE, like: 'TB9-17', unit: 'abdomen', m: ['extOblique'], q: '[근육의 작용 짝짓기] 몸통의 가쪽굽힘, 반대쪽돌림(한쪽작용)', c: ['배곧은근', '배가로근', '배속빗근', '배바깥빗근', '허리네모근'], a: 3, ex: '배바깥빗근(external oblique)의 한쪽 작용.' },
    { id: 'L9-16b', src: LIKE, like: 'TB9-17', unit: 'abdomen', m: ['transAbd'], q: '[근육의 작용 짝짓기] 허리엉치 부위의 안정화, 배안 장기 압박·지지', c: ['배곧은근', '배가로근', '배속빗근', '배바깥빗근', '허리네모근'], a: 1, ex: '배가로근(transversus abdominis)의 작용.' },
    { id: 'L9-17', src: LIKE, like: 'TB9-18', unit: 'neck', m: ['scm'], q: '양쪽 목빗근이 짧아지면 머리가 앞쪽으로 나오게 되어 (    )를 가지게 된다.', c: ['기운목(torticollis)','목의 과다 폄(neck hyperextension)','척주옆굽음증(scoliosis)','앞쪽머리자세(forward head posture)','둥근어깨(rounded shoulder)'], a: 3, ex: '교과서 9장 목빗근 단축 설명.' },
    { id: 'L9-17b', src: LIKE, like: 'TB9-18', unit: 'neck', m: ['scm'], q: '오른쪽 목빗근이 단축되어 오른쪽 기운목이 생겼을 때 얼굴이 향하는 방향은?', c: ['오른쪽', '왼쪽', '위쪽', '아래쪽', '변화 없음'], a: 1, ex: '오른쪽 목빗근 단축 → 머리는 오른쪽으로 기울고 얼굴은 왼쪽을 향한다.' },
    { id: 'L9-18', src: LIKE, like: 'TB9-19', unit: 'neck', m: ['scaleneA', 'scaleneM'], q: '앞목갈비근과 중간목갈비근 사이를 팔신경얼기와 함께 지나가며, 가슴문증후군 때 압박될 수 있는 동맥은?', c: ['속목동맥(internal carotid artery)','척추동맥(vertebral artery)','온목동맥(common carotid artery)','팔머리동맥(brachiocephalic trunk)','빗장밑동맥(subclavian artery)'], a: 4, ex: '앞목갈비증후군 = 가슴문증후군(thoracic outlet syndrome)의 하나.' },
    { id: 'L9-19', src: LIKE, like: 'TB9-20', unit: 'neck', m: ['longusColli'], q: '목의 앞쪽 가장 깊은층에서 목 앞쪽 만곡을 안정화하며, 채찍질손상 시 손상될 수 있는 근육은?', c: ['관자근(temporalis)', '깨물근(masseter)', '긴목근(longus colli)', '뒤목갈비근(posterior scalene)', '허리네모근(quadratus lumborum)'], a: 2, ex: '긴목근은 가장 깊은층에서 목뼈와 위쪽 등뼈 앞면을 연결.' },
    { id: 'L9-20', src: LIKE, like: 'TB9-21', unit: 'spine', m: [], q: '정상 척추에서 뒤굽음(kyphosis)이 나타나는 두 부위는?', c: ['등뼈와 엉치뼈','목뼈와 허리뼈','목뼈와 등뼈','허리뼈와 엉치뼈','목뼈와 엉치뼈'], a: 0, ex: '앞굽음: 목뼈·허리뼈 / 뒤굽음: 등뼈·엉치뼈.' },
    { id: 'L9-21', src: LIKE, like: 'TB9-22', unit: 'chest', m: ['extIntercostal'], q: '바깥갈비사이근(external intercostal)의 섬유 주행 방향은?', c: ['안쪽에서 가쪽으로', '가쪽에서 안쪽으로', '위에서 아래로 수직', '수평 방향', '나선 방향'], a: 1, ex: '"외가안": 바깥갈비사이근은 가쪽→안쪽. 속갈비사이근은 안쪽→가쪽("속안가").' },
    { id: 'L9-22', src: LIKE, like: 'TB9-23', unit: 'spine', m: ['iliocostalis'], q: '3쌍의 척주세움근(erector spinae) 중 가장 가쪽에 위치하는 근육은?', c: ['가시근', '가장긴근', '엉덩갈비근', '뭇갈래근', '돌림근'], a: 2, ex: '안쪽부터 가시근 → 가장긴근 → 엉덩갈비근.' },
    { id: 'L9-22b', src: LIKE, like: 'TB9-23', unit: 'spine', m: ['multifidus', 'rotatores'], q: '뭇갈래근과 돌림근의 한쪽 수축 시 공통 작용은?', c: ['척추의 같은쪽돌림', '척추의 반대쪽돌림', '척추의 굽힘', '골반 올림', '갈비뼈 내림'], a: 1, ex: '포스트잇 "척추의 반대쪽돌림(한쪽수축): 뭇갈래근, 돌림근".' },
    { id: 'L9-23', src: LIKE, like: 'TB9-24', unit: 'spine', m: [], q: '척추사이원반의 가운데에 있는 젤 같은 부분은?', c: ['섬유테(annulus fibrosus)','속질핵(nucleus pulposus)','연골종판(cartilage endplate)','황색인대(ligamentum flavum)','앞세로인대(anterior longitudinal ligament)'], a: 1, ex: '바깥쪽은 섬유테(annulus fibrosus).' },
    { id: 'L9-24', src: LIKE, like: 'TB9-25', unit: 'abdomen', m: ['iliacus', 'psoasMajor'], q: '골반을 앞쪽으로 기울이는(anterior tilting) 쪽에서 함께 작용하는 근육으로 옳게 묶인 것은?', c: ['배곧은근, 큰볼기근', '척주세움근, 엉덩허리근', '배곧은근, 넙다리두갈래근', '큰볼기근, 넙다리뒤근육', '배가로근, 뭇갈래근'], a: 1, ex: '앞기울임: 척주세움근 + 엉덩허리근(+넙다리곧은근) / 뒤기울임: 배곧은근 + 큰볼기근(+넙다리뒤근육).' },
    { id: 'L9-25', src: LIKE, like: 'TB9-26', unit: 'spine', m: ['quadLumborum'], q: '위쪽(열두째갈비뼈)이 고정되어 있을 때 골반을 올려 보행 시 다리가 앞으로 나아갈 수 있게 하는 근육은?', c: ['중간볼기근(gluteus medius)', '엉덩허리근(iliopsoas)', '허리네모근(quadratus lumborum)', '배곧은근(rectus abdominis)', '큰볼기근(gluteus maximus)'], a: 2, ex: '허리네모근 특징.' },
    { id: 'L9-26', src: LIKE, like: 'TB9-27', unit: 'abdomen', m: ['rectusAbd'], q: '배곧은근을 왼쪽과 오른쪽으로 나누며, 혈관·신경 분포가 덜해 수술 시 절개 부위로 이용되는 구조물은?', c: ['나눔힘줄(tendinous intersection)','샅고랑인대(inguinal ligament)','백색선(linea alba)','배곧은근집(rectus sheath)','반달선(linea semilunaris)'], a: 2, ex: '수직의 백색선.' },
    { id: 'L9-27', src: LIKE, like: 'TB9-28', unit: 'spine', m: ['multifidus'], q: '배가로근과 함께 중심안정화에 중요한 코어 근육으로, 허리엉치 영역에서 가장 잘 발달된 근육은?', c: ['돌림근(rotatores)', '뭇갈래근(multifidus)', '가시사이근(interspinales)', '엉덩갈비근(iliocostalis)', '배곧은근(rectus abdominis)'], a: 1, ex: '뭇갈래근 특징.' },
    { id: 'L9-28', src: LIKE, like: 'TB9-30', unit: 'abdomen', m: [], q: '시상면에서 골반의 중립 위치로 옳은 것은?', c: ['양쪽 ASIS를 잇는 선이 지면과 평행할 때', 'ASIS와 두덩결합을 잇는 선이 지면과 수직일 때', 'ASIS와 PSIS를 잇는 선이 지면과 수직일 때', '두덩결합이 ASIS보다 앞에 있을 때', '양쪽 엉덩뼈능선이 지면과 수직일 때'], a: 1, ex: '시상면 중립 = ASIS–두덩결합 선이 지면과 수직. (이마면 중립 = 양쪽 ASIS 선이 평행)' },
    { id: 'L9-29', src: LIKE, like: 'TB9-29', unit: 'abdomen', m: [], q: '이마면에서 골반의 중립 위치로 옳은 것은?', c: ['양쪽 ASIS를 잇는 선이 지면과 평행할 때', 'ASIS와 두덩결합을 잇는 선이 지면과 수직일 때', 'ASIS와 PSIS를 잇는 선이 지면과 수직일 때', '두덩결합이 ASIS보다 앞에 있을 때', '양쪽 엉덩뼈능선이 지면과 수직일 때'], a: 0, ex: '이마면 중립 = 양쪽 ASIS 선이 지면과 평행.' },

    // ================= 자작 · 연습문제 유사 (10장) =================
    { id: 'L10-01', src: LIKE, like: 'TB10-01', unit: 'hip', m: [], q: '볼기뼈의 세 뼈가 만나 넙다리뼈머리를 받는 오목한 곳은?', c: ['폐쇄구멍(obturator foramen)','큰궁둥패임(greater sciatic notch)','엉덩뼈오목(iliac fossa)','절구(acetabulum)','두덩결합(pubic symphysis)'], a: 3, ex: '엉덩뼈·궁둥뼈·두덩뼈가 절구에서 만난다.' },
    { id: 'L10-02', src: LIKE, like: 'TB10-02', unit: 'hip', m: [], q: '엉덩관절의 자유도(움직임 축의 수)는?', c: ['0', '1', '2', '3', '4'], a: 3, ex: '절구관절 = 자유도 3 (굽힘·폄 / 벌림·모음 / 안쪽·가쪽돌림).' },
    { id: 'L10-04', src: LIKE, like: 'TB10-04', unit: 'thigh', m: ['vastusMed'], q: '넙다리네갈래근 중 정면에서 볼 때 잘 발달하면 물방울처럼 보이며, 무릎 고정 시 위축이 가장 빠른 근육은?', c: ['넙다리곧은근(rectus femoris)', '가쪽넓은근(vastus lateralis)', '안쪽넓은근(vastus medialis)', '중간넓은근(vastus intermedius)', '넙다리빗근(sartorius)'], a: 2, ex: '안쪽넓은근 특징.' },
    { id: 'L10-04b', src: LIKE, like: 'TB10-04', unit: 'thigh', m: ['vastusInt'], q: '넙다리네갈래근 중 넙다리곧은근 바로 밑에 위치하는 근육은?', c: ['넙다리곧은근(rectus femoris)', '가쪽넓은근(vastus lateralis)', '안쪽넓은근(vastus medialis)', '중간넓은근(vastus intermedius)', '반막근(semimembranosus)'], a: 3, ex: '중간넓은근은 촉진 시 넙다리곧은근과 구별이 쉽지 않다.' },
    { id: 'L10-05', src: LIKE, like: 'TB10-05', unit: 'hip', m: ['sartorius'], q: '넙다리빗근(sartorius)의 이는곳은?', c: ['위앞엉덩뼈가시', '아래앞엉덩뼈가시', '두덩결합', '궁둥뼈결절', '엉덩뼈능선'], a: 0, ex: '넙다리빗근: 위앞엉덩뼈가시(ASIS). 넙다리곧은근: 아래앞엉덩뼈가시(AIIS).' },
    { id: 'L10-05b', src: LIKE, like: 'TB10-05', unit: 'thigh', m: ['rectusFemoris'], q: '넙다리곧은근(rectus femoris)의 이는곳은?', c: ['위앞엉덩뼈가시', '아래앞엉덩뼈가시', '두덩결합', '궁둥뼈결절', '엉덩뼈능선'], a: 1, ex: '넙다리곧은근: 아래앞엉덩뼈가시.' },
    { id: 'L10-06', src: LIKE, like: 'TB10-06', unit: 'hip', m: ['sartorius', 'adductorLongus'], q: '넙다리삼각의 가쪽 경계를 이루는 근육은?', c: ['넙다리빗근', '긴모음근', '두덩근', '엉덩허리근', '넙다리근막긴장근'], a: 0, ex: '넙다리삼각: 가쪽 = 넙다리빗근, 안쪽 = 긴모음근.' },
    { id: 'L10-07', src: LIKE, like: 'TB10-07', unit: 'hip', m: ['sartorius', 'gracilis', 'semitendinosus'], q: '거위발힘줄(pes anserine tendon)이 닿는 곳은?', c: ['정강뼈 몸쪽 앞·안쪽', '종아리뼈머리 가쪽면', '정강뼈거친면', '넙다리뼈 큰돌기', '정강뼈 가쪽관절융기'], a: 0, ex: '정강뼈의 몸쪽 앞·안쪽에 있는 거위발힘줄.' },
    { id: 'L10-07b', src: LIKE, like: 'TB10-07', unit: 'hip', m: ['sartorius', 'gracilis', 'semitendinosus'], q: '거위발힘줄을 이루는 근육들이 무릎관절의 안쪽 안정성을 제공하여 손상을 예방하는 인대는?', c: ['안쪽곁인대', '가쪽곁인대', '앞십자인대', '뒤십자인대', '무릎인대'], a: 0, ex: '프린트: 거위발근육 → 안쪽곁인대 손상 예방.' },
    { id: 'L10-08', src: LIKE, like: 'TB10-08', unit: 'hip', m: ['quadFemoris'], q: '[근육의 부착 부위 짝짓기] 넙다리의 돌기사이능선', c: ['큰볼기근', '두덩근', '큰모음근', '궁둥구멍근', '넙다리네모근'], a: 4, ex: '넙다리네모근: 궁둥뼈거친면의 가쪽면 → 넙다리의 돌기사이능선.' },
    { id: 'L10-09', src: LIKE, like: 'TB10-11', unit: 'hip', m: ['piriformis'], q: '[근육의 부착 부위 짝짓기] 넙다리뼈의 큰돌기 위쪽', c: ['큰볼기근', '두덩근', '큰모음근', '궁둥구멍근', '넙다리네모근'], a: 3, ex: '궁둥구멍근의 닿는곳.' },
    { id: 'L10-10', src: LIKE, like: 'TB10-10', unit: 'hip', m: ['gluteusMax'], q: '[근육의 부착 부위 짝짓기] 엉덩정강근막띠와 넙다리뼈 볼기근거친면', c: ['큰볼기근', '두덩근', '큰모음근', '궁둥구멍근', '넙다리네모근'], a: 0, ex: '큰볼기근의 닿는곳.' },
    { id: 'L10-11', src: LIKE, like: 'TB10-08', unit: 'hip', m: ['pectineus'], q: '[근육의 부착 부위 짝짓기] 넙다리뼈의 두덩근선', c: ['큰볼기근', '두덩근', '큰모음근', '궁둥구멍근', '넙다리네모근'], a: 1, ex: '두덩근: 두덩뼈의 두덩근선 → 넙다리뼈의 두덩근선.' },
    { id: 'L10-12', src: LIKE, like: 'TB10-12', unit: 'hip', m: ['adductorMagnus'], q: '[근육의 부착 부위 짝짓기] 넙다리뼈의 거친선과 안쪽 위관절융기선', c: ['큰볼기근', '두덩근', '큰모음근', '궁둥구멍근', '넙다리네모근'], a: 2, ex: '큰모음근의 닿는곳.' },
    { id: 'L10-13', src: LIKE, like: 'TB10-13', unit: 'hip', m: ['gluteusMin'], q: '[근육의 작용 짝짓기] 엉덩관절 안쪽돌림, 벌림', c: ['큰볼기근', '두덩정강근', '작은볼기근', '넙다리곧은근', '궁둥구멍근'], a: 2, ex: '작은볼기근(gluteus minimus)의 작용.' },
    { id: 'L10-14', src: LIKE, like: 'TB10-14', unit: 'thigh', m: ['rectusFemoris'], q: '[근육의 작용 짝짓기] 엉덩관절 굽힘, 무릎관절 폄, 골반의 앞쪽기울임', c: ['큰볼기근', '두덩정강근', '작은볼기근', '넙다리곧은근', '궁둥구멍근'], a: 3, ex: '넙다리곧은근(rectus femoris)의 작용.' },
    { id: 'L10-15', src: LIKE, like: 'TB10-15', unit: 'hip', m: ['gracilis'], q: '[근육의 작용 짝짓기] 엉덩관절 모음·굽힘, 무릎관절 굽힘', c: ['큰볼기근', '두덩정강근', '작은볼기근', '넙다리곧은근', '궁둥구멍근'], a: 1, ex: '두덩정강근(gracilis): 모음근 중 유일한 두 관절 근육.' },
    { id: 'L10-16', src: LIKE, like: 'TB10-16', unit: 'hip', m: ['gluteusMax'], q: '[근육의 작용 짝짓기] 엉덩관절 폄, 가쪽돌림, 골반의 뒤쪽기울임', c: ['큰볼기근', '두덩정강근', '작은볼기근', '넙다리곧은근', '궁둥구멍근'], a: 0, ex: '큰볼기근(gluteus maximus)의 작용.' },
    { id: 'L10-17', src: LIKE, like: 'TB10-13', unit: 'hip', m: ['piriformis'], q: '[근육의 작용 짝짓기] 엉덩관절 가쪽돌림, 엉덩관절 완전 굽힘 시 안쪽돌림', c: ['큰볼기근', '두덩정강근', '작은볼기근', '넙다리곧은근', '궁둥구멍근'], a: 4, ex: '궁둥구멍근(piriformis)의 작용.' },
    { id: 'L10-18', src: LIKE, like: 'TB10-18', unit: 'hip', m: ['gluteusMed'], q: '한쪽 중간볼기근이 약화되면 반대쪽의 어느 근육 손상을 초래하여 허리통증을 만드는가?', c: ['같은쪽 허리네모근','반대쪽 배곧은근','반대쪽 큰볼기근','같은쪽 궁둥구멍근','반대쪽 허리네모근'], a: 4, ex: '프린트 중간볼기근 약화.' },
    { id: 'L10-18b', src: LIKE, like: 'TB10-18', unit: 'hip', m: ['gluteusMed'], q: '지갑을 뒷주머니에 넣고 다니면 압력이 집중되어 "신용카드 지갑 궁둥신경통"을 일으킬 수 있는 근육은?', c: ['큰볼기근(gluteus maximus)', '중간볼기근(gluteus medius)', '작은볼기근(gluteus minimus)', '궁둥구멍근(piriformis)', '넙다리네모근(quadratus femoris)'], a: 1, ex: '프린트 중간볼기근 특징.' }
  ];
  // 내가 만든 비슷한 문제(L…)만 정답 번호를 고르게 (교과서 문제는 원래 순서 그대로)
  function bal(q,t){var s=(q.a-t+5)%5;q.c=q.c.slice(s).concat(q.c.slice(0,s));q.a=t;}
  var k = 0; add.forEach(function (q) { if (/^L\d/.test(q.id) && q.type !== 'short' && q.c) bal(q, k++ % 5); });
  window.PT_DATA.questions = (window.PT_DATA.questions || []).concat(add);
})();
