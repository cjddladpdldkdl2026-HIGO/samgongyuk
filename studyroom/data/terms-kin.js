/* 임상운동학(뉴만 5~8장) 용어 영어 병기 목록 (2026-12-16)
   - 멍청이들 문제(data/dumb.js)에서 data/terms-en.js 의 기능해부학 용어와 합쳐 씀 (window.TERM_EN_MAKE)
   - 한글은 대한의사협회 6판 용어, 영어는 뉴만 교과서 원어 */
window.KIN_TERMS = [
  // 관절
  ['어깨가슴관절', 'scapulothoracic joint'], ['접시위팔관절', 'glenohumeral joint'], ['봉우리빗장관절', 'acromioclavicular joint'],
  ['위팔노관절', 'humeroradial joint'], ['위팔자관절', 'humeroulnar joint'], ['몸쪽노자관절', 'proximal radioulnar joint'], ['먼쪽노자관절', 'distal radioulnar joint'],
  ['노손목관절', 'radiocarpal joint'], ['손목뼈중간관절', 'midcarpal joint'], ['손목손허리관절', 'carpometacarpal joint'], ['어깨복합체', 'shoulder complex'],
  // 인대·막
  ['부리빗장인대', 'coracoclavicular ligament'], ['갈비빗장인대', 'costoclavicular ligament'], ['빗장사이인대', 'interclavicular ligament'],
  ['부리위팔인대', 'coracohumeral ligament'], ['원뿔인대', 'conoid ligament'], ['마름인대', 'trapezoid ligament'], ['앞복장빗장인대', 'anterior sternoclavicular ligament'],
  ['아래접시위팔인대', 'inferior glenohumeral ligament'], ['머리띠인대', 'annular ligament'], ['네모인대', 'quadrate ligament'], ['가로손목인대', 'transverse carpal ligament'],
  ['빗띠인대', 'oblique retinacular ligament'], ['세모인대', 'triangular ligament'], ['제지고삐인대', 'check-rein ligament'], ['손바닥쪽판', 'palmar plate'],
  ['폄근육지지띠', 'extensor retinaculum'], ['뼈사이막', 'interosseous membrane'], ['빗끈', 'oblique cord'],
  // 구조
  ['겨드랑주머니', 'axillary pouch'], ['봉우리밑주머니', 'subacromial bursa'], ['접시테두리', 'glenoid labrum'], ['부리봉우리활', 'coracoacromial arch'],
  ['봉우리돌기', 'acromion'], ['접시위결절', 'supraglenoid tubercle'], ['접시아래결절', 'infraglenoid tubercle'], ['부리돌기', 'coracoid process'],
  ['큰결절', 'greater tubercle'], ['작은결절', 'lesser tubercle'], ['가시아래오목', 'infraspinous fossa'], ['접시오목', 'glenoid fossa'],
  ['손목굴', 'carpal tunnel'], ['엄지두덩', 'thenar eminence'], ['새끼두덩', 'hypothenar eminence'], ['물갈퀴 공간', 'web space'],
  ['해부학적 코담배갑', 'anatomic snuffbox'], ['중심띠', 'central band'], ['가쪽띠', 'lateral band'], ['종말힘줄', 'terminal tendon'],
  ['등쪽덮개', 'dorsal hood'], ['가로섬유', 'transverse fibers'], ['빗섬유', 'oblique fibers'], ['갈고리뼈갈고리', 'hook of the hamate'], ['도르래파임', 'trochlear notch'],
  // 뼈
  ['반달뼈', 'lunate'], ['세모뼈', 'triquetrum'], ['콩알뼈', 'pisiform'], ['손배뼈', 'scaphoid'], ['알머리뼈', 'capitate'], ['갈고리뼈', 'hamate'],
  ['큰마름뼈', 'trapezium'], ['작은마름뼈', 'trapezoid'], ['손허리뼈', 'metacarpal'],
  // 근육
  ['앞톱니근', 'serratus anterior'], ['마름근', 'rhomboids'], ['큰원근', 'teres major'], ['작은원근', 'teres minor'], ['가시위근', 'supraspinatus'],
  ['가시아래근', 'infraspinatus'], ['어깨밑근', 'subscapularis'], ['위팔근', 'brachialis'], ['위팔노근', 'brachioradialis'], ['원엎침근', 'pronator teres'],
  ['네모엎침근', 'pronator quadratus'], ['손뒤침근', 'supinator'], ['위팔세갈래근', 'triceps brachii'], ['팔꿈치근', 'anconeus'],
  ['위등세모근', 'upper trapezius'], ['중간등세모근', 'middle trapezius'], ['아래등세모근', 'lower trapezius'],
  ['짧은노쪽손목폄근', 'extensor carpi radialis brevis'], ['긴노쪽손목폄근', 'extensor carpi radialis longus'], ['자쪽손목폄근', 'extensor carpi ulnaris'],
  ['자쪽손목굽힘근', 'flexor carpi ulnaris'], ['노쪽손목굽힘근', 'flexor carpi radialis'], ['긴손바닥근', 'palmaris longus'], ['손가락폄근', 'extensor digitorum'],
  ['집게폄근', 'extensor indicis'], ['긴엄지폄근', 'extensor pollicis longus'], ['짧은엄지폄근', 'extensor pollicis brevis'], ['긴엄지벌림근', 'abductor pollicis longus'],
  ['깊은손가락굽힘근', 'flexor digitorum profundus'], ['얕은손가락굽힘근', 'flexor digitorum superficialis'], ['긴엄지굽힘근', 'flexor pollicis longus'],
  ['엄지맞섬근', 'opponens pollicis'], ['엄지모음근', 'adductor pollicis'], ['짧은엄지벌림근', 'abductor pollicis brevis'], ['짧은엄지굽힘근', 'flexor pollicis brevis'],
  ['새끼벌림근', 'abductor digiti minimi'], ['새끼굽힘근', 'flexor digiti minimi'], ['새끼맞섬근', 'opponens digiti minimi'], ['첫째벌레근', 'first lumbrical'], ['벌레근', 'lumbricals'],
  ['첫째등쪽뼈사이근', 'first dorsal interosseus'], ['등쪽뼈사이근', 'dorsal interossei'], ['손바닥쪽뼈사이근', 'palmar interossei'], ['뼈사이근', 'interossei'],
  // 신경
  ['정중신경', 'median nerve'], ['자신경', 'ulnar nerve'], ['노신경', 'radial nerve'], ['근육피부신경', 'musculocutaneous nerve'], ['겨드랑신경', 'axillary nerve'], ['긴가슴신경', 'long thoracic nerve'],
  // 움직임·자세·변형
  ['위쪽돌림', 'upward rotation'], ['아래쪽돌림', 'downward rotation'], ['내밈', 'protraction'], ['뒤당김', 'retraction'], ['축돌림', 'axial rotation'],
  ['바깥돌림', 'external rotation'], ['엎침', 'pronation'], ['뒤침', 'supination'], ['맞섬', 'opposition'], ['가쪽휨', 'valgus'], ['안쪽휨', 'varus'], ['안굽이', 'varus'],
  ['자쪽치우침', 'ulnar deviation'], ['노쪽치우침', 'radial deviation'], ['과다폄', 'hyperextension'], ['스핀', 'spin'], ['구르기', 'roll'], ['미끄러짐', 'slide'],
  ['어깨위팔리듬', 'scapulohumeral rhythm'], ['짝힘', 'force-couple'], ['모멘트팔', 'moment arm'], ['운반각', 'carrying angle'],
  ['안쪽휜팔꿈치', 'cubitus varus'], ['가쪽휜팔꿈치', 'cubitus valgus'], ['날개어깨뼈', 'winging scapula'], ['갈퀴손', 'claw hand'], ['갈퀴손가락', 'claw finger'],
  ['백조목변형', 'swan-neck deformity'], ['단추구멍변형', 'boutonnière deformity'], ['자쪽이동', 'ulnar drift'], ['손목처짐', 'wrist drop'],
  ['모음구축', 'adduction contracture'], ['내재성-플러스위치', 'intrinsic-plus position'], ['너클벤더', 'knuckle bender'],
  ['몸쪽가로활', 'proximal transverse arch'], ['먼쪽가로활', 'distal transverse arch'], ['세로활', 'longitudinal arch'], ['쐐기돌', 'keystone'],
  ['강력한 잡기', 'power grip'], ['갈고리식 잡기', 'hook grip'], ['정밀한 집기', 'precision pinch'], ['손끝 집기', 'tip-to-tip pinch'], ['손가락패드 집기', 'pad-to-pad pinch'],
  ['강력한 (열쇠) 집기', 'key pinch'], ['원통잡기', 'cylindrical grip'], ['구형잡기', 'spherical grip'],
  ['개머리판변형', 'gunstock deformity'], ['노쪽이동', 'radial drift'], ['들임', 'retrusion'], ['반대치우침', 'contralateral deviation'], ['치우침', 'lateral deviation'],
  ['가쪽기울임', 'lateral tilt'], ['옆굽음', 'scoliosis'], ['안쪽번짐', 'inversion'], ['가쪽번짐', 'eversion'], ['발등굽힘', 'dorsiflexion'], ['발바닥쪽굽힘', 'plantar flexion'],
  ['나사집 돌림기전', 'screw-home mechanism'], ['토마스 검사', 'Thomas test'], ['해부학적 등자', 'anatomic stirrup'], ['편평발', 'flat foot'], ['망치발가락', 'hammer toe'],
  ['편심성', 'eccentric'], ['동심성', 'concentric'], ['등척성', 'isometric'], ['속폐쇄근', 'obturator internus'], ['바깥폐쇄근', 'obturator externus'],
  ['발목굴증후군', 'tarsal tunnel syndrome'], ['오스굿-슐라터병', 'Osgood-Schlatter disease'], ['신용카드 지갑 궁둥신경통', 'credit-card-wallet sciatica'],
  ['손목굴증후군', 'carpal tunnel syndrome'], ['테니스팔꿈치', 'tennis elbow'], ['드 퀘르뱅 힘줄윤활막염', 'de Quervain tenosynovitis']
];
