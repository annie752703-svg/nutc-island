export const HEX_R = 2.02;
export const HEX_SPACING = 2.34;

export const ISLANDS = [
  {
    id: 'zhongzheng',
    num: '01',
    name: '中正大樓',
    subtitle: 'ZHONGZHENG BUILDING',
    district: '三民校區・中軸',
    category: '教學大樓',
    q: 0,
    r: 0,
    accentColor: '#c85a32',
    deckColor: '#efe6d5',
    transit: '三民路三段正門、台中客運/統聯多線公車（臺中科技大學站）',
    summary: '國立臺中科技大學三民校區的精神地標與教學中軸，紅磚與現代玻璃帷幕交織，設有國際會議廳與多媒體階梯教室。',
    items: [
      { title: '1F 迎賓大廳與穿堂', tag: '校園中軸', desc: '連接三民路校門與校園內部的核心動線，常設學生作品展。' },
      { title: '8F 國際會議廳', tag: '學術交流', desc: '舉辦全校性講座、產學論壇與畢業典禮的重要場域。' },
      { title: '多媒體與專業教室', tag: '核心教學', desc: '配備雙投影與同步錄播系統的現代化階梯教室。' }
    ]
  },
  {
    id: 'changming',
    num: '02',
    name: '昌明樓',
    subtitle: 'CHANGMING BUILDING',
    district: '三民校區・東側',
    category: '教學大樓',
    q: 1,
    r: 0,
    accentColor: '#d97742',
    deckColor: '#f2e8da',
    transit: '緊鄰一中街側門、步行 2 分鐘即達一中商圈',
    summary: '設計學院與商業經營系的重要據點，充滿創意氛圍與設計工作室，也是通往一中街商圈最便捷的校園門戶。',
    items: [
      { title: '設計學院專業工坊', tag: '創意實作', desc: '商業設計、室內設計與多媒體設計系所的實作與評圖空間。' },
      { title: '頂樓天空露台', tag: '休憩視野', desc: '可遠眺一中街屋頂與台中市區天際線的隱藏版放鬆角落。' },
      { title: '一中側門連通道', tag: '生活機能', desc: '下課後秒衝一中街買飲料、吃午餐的黃金捷徑。' }
    ]
  },
  {
    id: 'info',
    num: '03',
    name: '資訊樓',
    subtitle: 'INFORMATION BUILDING',
    district: '三民校區・西側',
    category: '教學大樓',
    q: -1,
    r: 0,
    accentColor: '#3b7ea1',
    deckColor: '#e4ecf0',
    transit: '靠近三民路與錦南街口、YouBike 站點步行 3 分鐘',
    summary: '資訊與流通學院大本營，聚集資工、資管與流管系所，擁有高規格電腦教室、AI 運算實驗室與創客空間。',
    items: [
      { title: 'AI 與大數據實驗室', tag: '前瞻研發', desc: '支援深度學習、雲端運算與智慧商務專題的專業機房。' },
      { title: '24H 專題開發室', tag: '程式馬拉松', desc: '資工與資管系學生趕專題、寫 Code 的熱血基地。' },
      { title: '物流與供應鏈模擬室', tag: '產學實務', desc: '結合智慧零售與自動化倉儲教學的特色實驗場域。' }
    ]
  },
  {
    id: 'zhongshang',
    num: '04',
    name: '中商大樓',
    subtitle: 'ZHONGSHANG BUILDING',
    district: '三民校區・北側',
    category: '教學大樓',
    q: 0,
    r: -1,
    accentColor: '#2f8f83',
    deckColor: '#e5efec',
    transit: '鄰近中友百貨與三民路公車站、步行 4 分鐘',
    summary: '承襲「台中商專」百年商學底蘊的旗艦教學大樓，匯聚國貿、財稅、會計資訊與企業管理等商管科系。',
    items: [
      { title: '智慧金融與證券模擬室', tag: '商管實務', desc: '即時串接財經資訊看板，進行投資組合與外匯實務演練。' },
      { title: '百年商專校史走廊', tag: '歷史傳承', desc: '記錄從台中商專到臺中科大的百年商學教育軌跡。' },
      { title: '大型階梯講堂', tag: '跨系共學', desc: '容納百人以上共同必修與企業實務講座的核心講堂。' }
    ]
  },
  {
    id: 'hongye',
    num: '05',
    name: '弘業樓',
    subtitle: 'HONGYE BUILDING',
    district: '三民校區・東北側',
    category: '教學大樓',
    q: 1,
    r: -1,
    accentColor: '#8c62aa',
    deckColor: '#ede8f2',
    transit: '靠近中友百貨與育才北路出口',
    summary: '語文學院與通識教育中心所在地，提供英語、日語情境教室與多元跨領域通識課程，培養國際溝通力。',
    items: [
      { title: '外語情境模擬教室', tag: '國際視野', desc: '結合英日語會話、口譯訓練與多媒體視聽的互動空間。' },
      { title: '通識藝文展覽廳', tag: '人文素養', desc: '定期舉辦攝影、書法與地方創生主題特展。' },
      { title: '數位自學中心', tag: '語言檢定', desc: '提供多益、日檢模擬測驗與線上學習資源。' }
    ]
  },
  {
    id: 'library',
    num: '06',
    name: '圖書館',
    subtitle: 'NUTC LIBRARY',
    district: '三民校區・西南側',
    category: '行政與圖資',
    q: -1,
    r: 1,
    accentColor: '#b57c3c',
    deckColor: '#f2eadc',
    transit: '三民校區內部步行動線核心',
    summary: '融合靜謐閱讀與數位協作的知識殿堂，擁有豐富商管與設計館藏、討論室與考前一位難求的 K 書中心。',
    items: [
      { title: '24H 溫書與自習區', tag: '期中期末', desc: '考前全校學生最常報到的專注空間，燈火通明。' },
      { title: '多媒體視聽與討論室', tag: '小組協作', desc: '可預約團體報告討論室，配備白板與投影螢幕。' },
      { title: '商管設計特色館藏', tag: '知識寶庫', desc: '涵蓋全球設計年鑑、財經資料庫與電子期刊。' }
    ]
  },
  {
    id: 'admin',
    num: '07',
    name: '行政大樓與紀念堂',
    subtitle: 'ADMINISTRATION & HALL',
    district: '三民校區・南側',
    category: '行政與圖資',
    q: 0,
    r: 1,
    accentColor: '#7a6354',
    deckColor: '#ece5df',
    transit: '三民校區中央廣場旁',
    summary: '學校行政運作中樞，包含教務處、學務處、研發處與中正紀念堂，也是校園重要典禮與社團博覽會的舉辦地。',
    items: [
      { title: '教務與學務聯合櫃檯', tag: '學生服務', desc: '辦理選課、成績單申請、獎助學金與就學貸款的窗口。' },
      { title: '中正紀念堂', tag: '大型集會', desc: '承載無數屆校友共同記憶的校內大禮堂。' },
      { title: '中央林蔭廣場', tag: '社團博覽', desc: '新生週社團擺攤、校慶園遊會最熱鬧的戶外場域。' }
    ]
  },
  {
    id: 'gym',
    num: '08',
    name: '體育館與操場',
    subtitle: 'GYMNASIUM & FIELD',
    district: '三民校區・東南側',
    category: '學生活動',
    q: 1,
    r: 1,
    accentColor: '#3f915e',
    deckColor: '#e4efe8',
    transit: '鄰近雙十路一段與台中公園',
    summary: '全校師生揮灑汗水的運動基地，包含室內綜合球場、健身房與紅色 PU 跑道操場，傍晚總是充滿慢跑人潮。',
    items: [
      { title: '室內綜合體育館', tag: '球類競技', desc: '舉辦系際盃籃球、排球與羽球賽的標準室內場館。' },
      { title: '200m PU 跑道操場', tag: '日常慢跑', desc: '傍晚微風徐徐，學生與附近居民散步慢跑的熱門去處。' },
      { title: '體適能健身中心', tag: '健康生活', desc: '提供重訓器材與有氧設備的校內專屬健身空間。' }
    ]
  },
  {
    id: 'activity',
    num: '09',
    name: '學生活動中心',
    subtitle: 'STUDENT ACTIVITY CENTER',
    district: '三民校區・西南角',
    category: '學生活動',
    q: -1,
    r: 2,
    accentColor: '#d45b7a',
    deckColor: '#f3e6ea',
    transit: '三民路與錦新街交界附近',
    summary: '學生社團與自治組織的創意基地，包含熱音社、熱舞社練團室、學生會辦公室與平價美味的學生餐廳。',
    items: [
      { title: '社團辦公室與練團室', tag: '青春社團', desc: '下課後吉他聲與音樂節拍不斷的社團排練空間。' },
      { title: '學生餐廳與便利商店', tag: '校園美食', desc: '提供高 CP 值自助餐、簡餐與咖啡飲品的校內補給站。' },
      { title: '韻律與表演排練廳', tag: '成果發表', desc: '各類舞蹈、戲劇與迎新晚會節目排練的專屬鏡面教室。' }
    ]
  },
  {
    id: 'minsheng',
    num: '10',
    name: '民生校區（誠敬樓）',
    subtitle: 'MINSHENG CAMPUS',
    district: '西區・民生路',
    category: '民生校區',
    q: 0,
    r: 2,
    accentColor: '#2d8c9e',
    deckColor: '#e3eff2',
    transit: '三民路一段與民生路口、校車接駁車往返三民校區約 10 分鐘',
    summary: '中護健康學院所在地，前身為臺中護專，擁有全台頂尖的護理、老人服務事業管理與美容系專業實作場域。',
    items: [
      { title: '高擬真護理實作中心', tag: '臨床模擬', desc: '模擬醫院病房、產房與急診室環境，強化臨床照護能力。' },
      { title: '美容與芳香療法教室', tag: '健康美學', desc: '結合專業彩妝、護膚與芳療實務的特色教學空間。' },
      { title: '跨校區接駁專車', tag: '雙校區連結', desc: '每日定時往返三民校區與民生校區，方便學生跨區修課。' }
    ]
  },
  {
    id: 'minsheng_dorm',
    num: '11',
    name: '民生學生宿舍',
    subtitle: 'MINSHENG DORMITORY',
    district: '西區・民生校區旁',
    category: '民生校區',
    q: 1,
    r: 2,
    accentColor: '#5b7bb2',
    deckColor: '#e6ebf3',
    transit: '步行 2 分鐘即達民生校區教學區、鄰近台中教育大學生活圈',
    summary: '提供外縣市新生與護理學院學生溫馨安全住宿環境的校內宿舍，設有交誼廳、自習室與完善門禁管理。',
    items: [
      { title: '溫馨四人雅房與套房', tag: '校園生活', desc: '採光良好的住宿空間，建立大學四年最深厚的室友情誼。' },
      { title: '公共交誼與簡易廚房', tag: '宵夜時光', desc: '期中考週一起泡麵、討論報告的溫暖交流角落。' },
      { title: '24H 安全門禁管理', tag: '安心居住', desc: '刷卡進出與舍監值班制度，讓家長與學生都放心。' }
    ]
  },
  {
    id: 'yizhong',
    num: '12',
    name: '一中街商圈',
    subtitle: 'YIZHONG STREET',
    district: '北區・育才街/一中街',
    category: '周邊商圈',
    q: 2,
    r: 0,
    accentColor: '#e0633c',
    deckColor: '#f5e7e0',
    transit: '緊鄰臺中科大昌明樓側門、步行 1 分鐘即達',
    summary: '與臺中科大幾乎零距離的台中指標學生商圈！白天是平價午餐天堂，入夜後化身熱鬧非凡的觀光夜市。',
    items: [
      { title: '一中豐仁冰 & 雞排', tag: '必吃經典', desc: '陪伴無數中科大學生度過夏天的古早味酸梅冰與排隊炸物。' },
      { title: '育才街平價服飾與文創', tag: '學生逛街', desc: '充滿年輕潮流選物店、飾品攤位與拍貼機的活力街區。' },
      { title: '水利大樓補習與美食', tag: '生活日常', desc: '集結各式異國料理、手搖飲與學生日常採買的核心地標。' }
    ]
  },
  {
    id: 'chungyo',
    num: '13',
    name: '中友百貨',
    subtitle: 'CHUNGYO DEPT. STORE',
    district: '北區・三民路三段',
    category: '周邊商圈',
    q: 2,
    r: -1,
    accentColor: '#c94c6d',
    deckColor: '#f3e5e9',
    transit: '距離三民校區北側僅一條馬路、步行 3 分鐘',
    summary: '中科大學生最熟悉的「學校後花園」，擁有 A/B/C 三棟連通百貨、誠品書店、主題廁所與 B3 美食街。',
    items: [
      { title: '誠品書店中友店', tag: '文青閱讀', desc: '課餘時間吹冷氣、翻閱設計雜誌與挑選文具的好去處。' },
      { title: 'B3F 美食街與主題餐廳', tag: '聚餐首選', desc: '社團慶功、期末聚餐與吹冷氣喝下午茶的便利據點。' },
      { title: '經典主題洗手間', tag: '特色打卡', desc: '曾獲國際設計獎項肯定的創意主題廁所文化。' }
    ]
  },
  {
    id: 'taichung_park',
    num: '14',
    name: '台中公園（湖心亭）',
    subtitle: 'TAICHUNG PARK',
    district: '北區・雙十路一段',
    category: '周邊商圈',
    q: 2,
    r: 1,
    accentColor: '#4c8e67',
    deckColor: '#e5efe9',
    transit: '沿雙十路步行約 6 分鐘、台中火車站步行 10 分鐘',
    summary: '擁有百年歷史的台中城市綠肺，雙併尖頂「湖心亭」矗立於日月湖畔，是學生散心、寫生與划船的經典地標。',
    items: [
      { title: '百年湖心亭與日月湖', tag: '城市地標', desc: '1908 年落成的市定古蹟，紅白相間倒映湖面極具詩意。' },
      { title: '綠蔭步道與寫生草地', tag: '設計寫生', desc: '設計學院學生常來此進行戶外速寫與攝影取景。' },
      { title: '雙十路文化綠園道', tag: '散步走廊', desc: '串聯臺中科大、一中商圈與台中圖書館舊館的林蔭大道。' }
    ]
  },
  {
    id: 'ntus',
    num: '15',
    name: '國立臺灣體育運動大學',
    subtitle: 'NTUS CAMPUS',
    district: '北區・雙十路一段',
    category: '周邊商圈',
    q: 2,
    r: 2,
    accentColor: '#3a7ca5',
    deckColor: '#e5ecf2',
    transit: '雙十路一段與力行路口、鄰近一中商圈與台中公園',
    summary: '與臺中科大比鄰而居的體育名校，擁有歷史悠久的台中棒球場與田徑場，共同構成北區最具活力的校園生活圈。',
    items: [
      { title: '臺中棒球場', tag: '熱血賽事', desc: '舉辦大專棒球聯賽與重要體育賽事的經典球場。' },
      { title: '跨校聯盟資源共享', tag: '中區大專', desc: '與臺中科大地理位置相近，共享周邊一中與雙十路生活機能。' },
      { title: '田徑場與體育園區', tag: '運動活力', desc: '週末與傍晚充滿運動氣息的開放式運動場域。' }
    ]
  }
];

export const FLOWS = [
  {
    id: 'F1',
    title: '雙校區接駁專線',
    from: 'zhongzheng',
    to: 'minsheng',
    color: '#2d8c9e',
    resource: '跨校區通勤',
    desc: '連接三民校區中正大樓與民生校區誠敬樓，方便跨院修課與行政往返。'
  },
  {
    id: 'F2',
    title: '下課衝一中美食線',
    from: 'changming',
    to: 'yizhong',
    color: '#e0633c',
    resource: '午餐・宵夜',
    desc: '從昌明樓側門步行 1 分鐘直達一中街商圈，解決三餐與手搖飲需求。'
  },
  {
    id: 'F3',
    title: '商管外語中友線',
    from: 'zhongshang',
    to: 'chungyo',
    color: '#c94c6d',
    resource: '書店・聚餐',
    desc: '從中商大樓與弘業樓過馬路即達中友百貨誠品書店與美食街。'
  },
  {
    id: 'F4',
    title: '資工專題 K 書線',
    from: 'info',
    to: 'library',
    color: '#3b7ea1',
    resource: '專題・自習',
    desc: '在資訊樓寫完程式專題後，轉往圖書館 24H 自習區繼續衝刺。'
  },
  {
    id: 'F5',
    title: '中軸行政服務線',
    from: 'zhongzheng',
    to: 'admin',
    color: '#7a6354',
    resource: '教務・學務',
    desc: '貫穿三民校區中正大樓與行政大樓的校園主要人行動線。'
  },
  {
    id: 'F6',
    title: '課後運動舒壓線',
    from: 'admin',
    to: 'gym',
    color: '#3f915e',
    resource: '籃球・慢跑',
    desc: '下課後前往體育館與 PU 操場運動，或繼續延伸至台中公園散步。'
  },
  {
    id: 'F7',
    title: '社團排練補給線',
    from: 'library',
    to: 'activity',
    color: '#d45b7a',
    resource: '社團・學餐',
    desc: '從圖書館前往學生活動中心練團、開社團會議與享用學生餐廳。'
  },
  {
    id: 'F8',
    title: '民生宿舍上學線',
    from: 'minsheng_dorm',
    to: 'minsheng',
    color: '#5b7bb2',
    resource: '早八通勤',
    desc: '民生校區宿舍步行 2 分鐘直達誠敬樓，護理實作早八不遲到。'
  },
  {
    id: 'F9',
    title: '設計寫生綠園道',
    from: 'changming',
    to: 'taichung_park',
    color: '#4c8e67',
    resource: '寫生・散心',
    desc: '設計學院學生常從昌明樓出發，前往台中公園湖心亭進行戶外速寫。'
  },
  {
    id: 'F10',
    title: '雙十體育園區線',
    from: 'gym',
    to: 'ntus',
    color: '#3a7ca5',
    resource: '跨校交流',
    desc: '沿雙十路串聯臺中科大體育館、台中公園與臺灣體大棒球場。'
  }
];

export const DAY_PRESETS = {
  dawn: {
    label: '清晨',
    zenith: '#6488b8',
    horizon: '#f7c59f',
    ground: '#e9c7b0',
    sunPos: [30, 12, 16],
    sunColor: '#ffbe82',
    sunIntensity: 1.45,
    hemiSky: '#ffd9b8',
    hemiGround: '#7e6d68',
    hemiIntensity: 0.95,
    waterColor: '#5c9aa8',
    nightFactor: 0.15
  },
  day: {
    label: '白天',
    zenith: '#7ab9d9',
    horizon: '#f7efe3',
    ground: '#e7d9cd',
    sunPos: [20, 28, 16],
    sunColor: '#fff5e4',
    sunIntensity: 2.15,
    hemiSky: '#fffaf0',
    hemiGround: '#8b7b70',
    hemiIntensity: 1.15,
    waterColor: '#5db1b6',
    nightFactor: 0.0
  },
  dusk: {
    label: '黃昏',
    zenith: '#464d7a',
    horizon: '#ee8b68',
    ground: '#9d6a64',
    sunPos: [-28, 10, 14],
    sunColor: '#ff8e5c',
    sunIntensity: 1.55,
    hemiSky: '#ff9d78',
    hemiGround: '#51414e',
    hemiIntensity: 0.85,
    waterColor: '#48798e',
    nightFactor: 0.45
  },
  night: {
    label: '夜晚',
    zenith: '#11192e',
    horizon: '#263455',
    ground: '#161c2c',
    sunPos: [-14, 20, -16],
    sunColor: '#9ab6ff',
    sunIntensity: 0.72,
    hemiSky: '#435a8a',
    hemiGround: '#1b2030',
    hemiIntensity: 0.58,
    waterColor: '#214559',
    nightFactor: 1.0
  }
};
