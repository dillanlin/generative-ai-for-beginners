/* 胡志明市 5天4夜 · 2026/12/01–12/05（高雄出發）★ 機票已開票
 *
 * 航班依實際訂位（Trip.com 訂單 1616333532545830）：
 *   去程 12/1 越捷 VJ885  KHH 12:45 → SGN T2 14:55  訂位代號 M46HDV   託運 20kg/人
 *   回程 12/5 越南航空 VN580 SGN T2 17:50 → KHH 21:50 訂位代號 DU9GP8 託運 23kg×1/人
 *
 * 住宿：第一郡「濱城市場 ↔ 阮惠」走廊上（訂好後補名稱與座標）。
 *
 * 交通標示（每個停點的第一個 meta）：
 *   🚶 走路   = 第一郡景點群互相都在 5–15 分鐘腳程內
 *   🚈 捷運   = 一號線（2024/12 通車）05:00–23:30，一日券 40,000 VND 吃到飽
 *   📱 Grab   = 單程叫車（市區多在 40,000–80,000 VND）
 *   🚌 團車   = 已含在一日遊團費內，飯店門口接送
 */
window.TRIP_DATA = {
  meta: {
    id: 'hochiminh-2026-12',
    rev: 17,                        // ★ 改完這個檔案就把 rev 加一號，手機重開才會吃到新版
    title: '胡志明市 5天4夜',
    subtitleEn: 'HO CHI MINH CITY · VIETNAM',
    rangeLabel: '12/1 – 12/5',
    startDate: '2026-12-01',
    endDate: '2026-12-05',
    members: ['我', '旅伴'],
    currency: { from: 'VND', to: 'TWD', rate: 0.0012 },
    center: [10.7780, 106.6980],
    zoom: 13,
    footerNote: 'SAIGON · 東方小巴黎'
  },

  flights: {
    airline: '越南航空 Vietnam Airlines（去回程都是）',
    legs: [
      { tag: '去程 · 12/1（二）· 重訂', no: 'VN581', depTime: '07:30', depCode: 'KHH', depName: '高雄', arrTime: '09:35', arrCode: 'SGN', arrName: '胡志明市 T2' },
      { tag: '回程 · 12/5（六）· DU9GP8', no: 'VN580', depTime: '17:45', depCode: 'SGN', depName: '胡志明市 T2', arrTime: '21:45', arrCode: 'KHH', arrName: '高雄' }
    ],
    note: '⚠️ 去程已重訂：原 VJ885 被航空公司改到 12/2，已退票（退 TWD 6,214），改買越航 VN581（TWD 8,530）· 回程 VN580 沿用原訂單 DU9GP8、票號 738-4864808237／238 · 表定皆為當地時間（越南比台灣慢 1 小時）· ⭐ 改成早班機後 09:35 就落地，Day1 整天都能用，但 04:30 就要出門 · 行李額度兩程都是越航國際線經濟艙，確切公斤數以 Trip.com 訂單為準 · ⚠️ 入境越南本土需要 e-visa'
  },

  car: {
    title: '交通 · 住宿',
    rows: [
      ['住宿', '★ Jovia Hotel · 132 Lý Tự Trọng, 第一郡（3 星 · 頂樓泳池）'],
      ['位置', '走廊西北端：統一宮 2 分、戰爭遺跡博物館 4 分、濱城市場 9 分、郵局書街 7 分'],
      ['⚠️ 入住時要求', '指定高樓層 —— 評論最多的抱怨是隔音（電梯、早餐餐盤、外面人聲），低樓層特別嚴重'],
      ['⚠️ 帶耳塞', '門偏薄，走廊與早餐區的聲音會傳進房間'],
      ['早餐', '含在房價；桌子不多會擠，建議避開 07:30–08:30 尖峰'],
      ['頂樓泳池', '有日落 view，但池子小，偶有夜間關閉的情況'],
      ['入住 / 退房', '12/1 約 11:00 寄行李、17:45 正式入住 · 12/5 12:40 退房後行李寄櫃檯 ·（共 4 晚）'],
      ['機場 ↔ 第一郡', 'Grab 約 30–45 分（下午尖峰可能 60 分）· 150,000–250,000 VND'],
      ['🚈 捷運一號線', '2024/12 通車 · 05:00–23:30 · 單程 7,000 VND 起、一日券 40,000 VND 吃到飽'],
      ['捷運怎麼買票', '一日券只能用「HCMC Metro」APP 買，外國人只能刷信用卡 —— 出發前先下載註冊好'],
      ['用得到的站', 'Bến Thành（濱城市場，出口直通）· Nhà hát Thành phố（歌劇院／阮惠／高島屋）· Tân Cảng（Landmark 81）· Thảo Điền（Fanci Club）'],
      ['⚠️ 計程車', '只搭 Vinasun（白）或 Mai Linh（綠），其他車跳表很兇；最保險就是全程用 Grab'],
      ['⚠️ 治安', '手機不要邊走邊滑、包包背身體內側 —— 機車搶案是胡志明最常見的問題'],
      ['⚠️ 過馬路', '車不會停，要「穩定慢速直線走」，不要突然停下或跑'],
      ['現金', '越南盾大鈔零錢都要備；注意 20,000 與 500,000 顏色很像'],
      ['電壓', '220V，兩孔圓／扁插都能用']
    ],
    tel: ''
  },

  weather: {
    lat: 10.7780, lon: 106.6980,
    title: '行程天氣（12/01–12/05）',
    note: '資料：Open-Meteo 即時預報。12 月是胡志明市乾季，白天約 31–33°C、晚上 23–25°C，幾乎不下雨，是一年中最舒服的時候。日落約 17:30。',
    fallback: []
  },

  shopping: [
    {
      id: 'booking', icon: 'ticket', tone: 'purple',
      title: '★ 預訂進度 · 訂好就打勾',
      items: [
        { id: 'bk-1', name: '🔴 e-visa（兩人）', note: '官網 evisa.gov.vn · 25 USD／人 · 審核約 3 個工作天 · ⚠️ 最晚 11/17 前送件（出發前兩週）· 沒辦就上不了飛機' },
        { id: 'bk-2', name: '🔴 Day3 湄公河一日遊', note: 'KKday／Klook · 約 NT$350–900／人 · 訂時填 Jovia Hotel（132 Lý Tự Trọng）就有免費接送 · ⚠️ 這天不是自由行，一定要跟團' },
        { id: 'bk-3', name: '🔴 Day4 西貢河日落遊船', note: '12/4（五）17:00 開船 · Klook 買一送一 · 兩人約 NT$894 · ⚠️ 訂前確認開船時間與「自行前往」不含接送 · 碼頭 Bến Bạch Đằng' },
        { id: 'bk-5', name: '🟢 Blank Sky Lounge 訂位（備案）', note: '⭐ Day4 晚上主要去守添河濱公園（免費），這間是下雨或想坐著喝一杯的備案 · Landmark 81 · 75F · 免觀景台門票，點飲料入場 · ⚠️ 有服裝規定，別穿拖鞋短褲' },
        { id: 'bk-6', name: '🟡 Day4 晚餐訂位（12/4 19:15）', note: '下船後在碼頭／同起街一帶 · 週五晚上好餐廳會滿 · Secret Garden／Propaganda／Quán Bụi Garden 擇一' },
        { id: 'bk-7b', name: '✅ Rose Spa DAKAO（12/4 12:30 已預約）', note: '已訂 · Combo 5「massage trị liệu + gội dưỡng sinh」按摩+洗頭各 1 小時 799,000 VND · ⚠️ 出發前再私訊 @rosespa_dakao 確認門市地址（36 Trần Quang Khải 還是 19A Mai Thị Lựu）' },
        { id: 'bk-7', name: '🟡 Day2 按摩訂位（12/2 20:00）', note: '第一郡 · 60 分鐘約 300,000–500,000 VND · 找 Google 4.5★ 以上、有明確標價的店 · 逛街日當晚，解腳酸用' },
        { id: 'bk-8', name: '🟢 HCMC Metro APP 註冊綁卡', note: '捷運一日券 40,000 VND 只能在 APP 買，外國人只能刷信用卡 · 出發前先弄好' },
        { id: 'bk-9', name: '🟢 下載 Grab 並綁卡', note: '叫車、叫機車、外送都靠它' },
        { id: 'bk-10', name: '🟢 飯店備註要高樓層', note: 'Jovia 最多人抱怨隔音 · 可以先在訂房平台留言，或 check-in 當場講' },
        { id: 'bk-12', name: '🟡 Day1 雙層觀光巴士（12/1 18:00）', note: '夜間單圈 · 線上約 7 USD、現場 145,000 VND · 歌劇院前紅色票亭兌票 · ⚠️ 先排先上制，線上買也不保證班次 —— 行程已預留 17:30–18:00 整整 30 分鐘排隊' },
        { id: 'bk-11', name: '🟢 列印行程單 + e-visa 紙本', note: '⚠️ 去程已重訂（VN581），要印的是「新的那張」· 回程 VN580 代號 DU9GP8 · 舊的 VJ885 那張已退票別帶錯' }
      ]
    },
    {
      id: 'spec', icon: 'bottle', tone: 'amber',
      title: '越南必買',
      items: [
        { id: 'hcm-p1', name: '中原 G7 即溶咖啡', note: '超市成盒買最划算，濱城市場開價高很多' },
        { id: 'hcm-p2', name: '滴漏咖啡壺 + 咖啡粉', note: '回家自己沖越式煉乳咖啡' },
        { id: 'hcm-p3', name: '腰果 Hạt điều', note: '帶皮烘烤的最香，超市真空包好帶' },
        { id: 'hcm-p4', name: '椰子糖 / 榴槤糖', note: '檳椥產的最經典，Day3 湄公河那天就是產地' },
        { id: 'hcm-p5', name: '河粉 / 米線調理包', note: 'Vifon、Acecook 的都好吃' },
        { id: 'hcm-p6', name: '越式醬料（沙嗲醬、魚露）', note: '魚露必須託運' },
        { id: 'hcm-p7', name: 'd\'Annam 香水', note: 'Blume（185 Võ Văn Tần）有賣，越南本土香水品牌' },
        { id: 'hcm-p8', name: '★ MAROU 手工巧克力', note: 'Maison Marou 旗艦店 167–169 Calmette（Day5 早上）· 單片約 USD 3–4 · ⚠️ 怕熱，最後一天再買' }
      ]
    },
    {
      id: 'aodai', icon: 'bag', tone: 'teal',
      title: '★ 奧黛訂製 · 時程與注意',
      items: [
        { id: 'hcm-a1', name: 'Day1 17:00 量身下訂', note: '濱城市場 HÀ Fashion Shop，市場 18:00 關門，這是 Day1 唯一有硬時限的事' },
        { id: 'hcm-a2', name: '下訂時就約好取件時間', note: '講明「12/4 早上要」，不要只聽 MAKE IN ONE DAY' },
        { id: 'hcm-a3', name: '問清楚訂金與尾款', note: '通常先付一半；價格先談定，含不含褲子／內襯要問' },
        { id: 'hcm-a4', name: '布料自己挑', note: '絲質最貴最好看，雪紡便宜但透；蕾絲款拍照效果好' },
        { id: 'hcm-a5', name: 'Day4 07:45 取件試穿', note: '市場 06:00 就開，取完直接換上去拍照' },
        { id: 'hcm-a6', name: 'Day5 09:00 拿修改版', note: '⚠️ 這是最後機會，當天下午就要去機場' },
        { id: 'hcm-a7', name: '拍照配件', note: '奧黛通常不含斗笠／扇子，市場旁邊就有賣' }
      ]
    },
    {
      id: 'food', icon: 'snack', tone: 'teal',
      title: '必吃清單',
      items: [
        { id: 'hcm-f1', name: '越式法國麵包 Bánh mì', note: 'Bánh Mì Huỳnh Hoa（濱城附近）最有名' },
        { id: 'hcm-f2', name: '河粉 Phở', note: 'Phở Lệ、Phở Hòa Pasteur 都是老字號' },
        { id: 'hcm-f3', name: '越式煉乳咖啡 Cà phê sữa đá', note: '咖啡公寓、Cộng Cà Phê 都能喝到' },
        { id: 'hcm-f4', name: '蛋咖啡 Cà phê trứng', note: '河內來的，胡志明也很多店有' },
        { id: 'hcm-f5', name: '春捲 / 生春捲 Gỏi cuốn', note: '路邊攤就很好吃' },
        { id: 'hcm-f6', name: '碎米飯 Cơm tấm', note: '西貢的招牌，配烤豬排' }
      ]
    },
    {
      id: 'pack-doc', icon: 'plane', tone: 'blue',
      title: '🧳 行李 ① 證件 · 錢 · 3C',
      items: [
        { id: 'pd-1', name: '護照（兩本）', note: '⚠️ 效期要到 2027/06 之後 · 越南要求離境日起算六個月' },
        { id: 'pd-2', name: 'e-visa 紙本 ×2', note: '⚠️ 一定要印出來 · 落地櫃台和航空公司都會看紙本' },
        { id: 'pd-3', name: '機票行程單（新的那張）', note: '去程 VN581 12/1 07:30 · 回程 VN580 12/5 17:45（DU9GP8）· ⚠️ 舊的 VJ885 已退票，別印錯' },
        { id: 'pd-4', name: '飯店訂房確認單', note: 'Jovia Hotel 132 Lý Tự Trọng · 給 Grab 司機看最快' },
        { id: 'pd-5', name: '旅遊平安險／不便險', note: '手機存電子檔就好' },
        { id: 'pd-6', name: '信用卡（兩張不同家）', note: 'Grab 和 HCMC Metro APP 都只能刷卡 · 一張被鎖還有備援' },
        { id: 'pd-7', name: '台幣現金（換越南盾）', note: '⭐ 機場只換夠搭車的錢，市區金店（濱城市場附近）匯率好很多 · 兩人五天抓 NT$6,000–8,000' },
        { id: 'pd-8', name: '手機腳架／自拍棒', note: '★ 這趟一定要帶 —— Day4 穿奧黛要自己拍，沒腳架只能互拍沒有合照' },
        { id: 'pd-9', name: '行動電源', note: '⚠️ 只能放隨身行李，托運會被攔 · 一天靠 Grab 和 Google Maps 很耗電' },
        { id: 'pd-10', name: '充電線 · 插頭', note: '越南電壓 220V，插座跟台灣的扁頭通用，不用轉接頭 · 帶個一分三比較省插座' },
        { id: 'pd-11', name: 'eSIM／網路卡', note: '落地才開通 · 沒網路叫不到 Grab' }
      ]
    },
    {
      id: 'pack-wear', icon: 'bag', tone: 'teal',
      title: '🧳 行李 ② 衣物 · 鞋 · 盥洗',
      items: [
        { id: 'pw-1', name: '短袖短裙短褲 ×5 套', note: '12 月是乾季 · 白天 31–33°C，日夜溫差不大' },
        { id: 'pw-2', name: '薄外套／長袖一件', note: '晚上 23–25°C 不冷，但室內和巴士冷氣很強' },
        { id: 'pw-3', name: '好走的鞋', note: '★ Day2 一整天逛街走路 · 這趟最該帶的不是美鞋是好鞋' },
        { id: 'pw-4', name: '一套可以弄髒的衣服 + 涼鞋', note: '★ Day3 湄公河 · 上下小船會濕、泥巴地' },
        { id: 'pw-5', name: '泳衣 ×2', note: 'Jovia 有頂樓泳池' },
        { id: 'pw-6', name: '不是拖鞋的鞋一雙', note: '⚠️ 萬一改去 Blank Sky Lounge（Landmark 81）有服裝規定' },
        { id: 'pw-7', name: '盥洗用品 · 保養品', note: '⚠️ 100ml 以上要托運 · 飯店通常只有沐浴乳洗髮乳' },
        { id: 'pw-8', name: '薄毛巾／手帕', note: '很會流汗' },
        { id: 'pw-9', name: '墨鏡 · 帽子', note: '中午太陽很烈' }
      ]
    },
    {
      id: 'pack-care', icon: 'pill', tone: 'amber',
      title: '🧳 行李 ③ 藥品 · 防護 · 這趟特別要帶的',
      items: [
        { id: 'pc-1', name: '腸胃藥 · 止瀉藥', note: '★ 最重要的一項 · 路邊攤和冰塊是最常出事的地方' },
        { id: 'pc-2', name: '防蚊液', note: '★ Day3 湄公河果園蚊子很多' },
        { id: 'pc-3', name: 'SPF50+ 防曬', note: 'Day3 整天在船上和戶外' },
        { id: 'pc-4', name: '耳塞', note: '★ Jovia 最多人抱怨的就是隔音 · 一對耳塞省掉一晚睡不好' },
        { id: 'pc-5', name: '感冒藥 · 止痛藥 · 腸胃散', note: '台灣帶習慣的比較安心' },
        { id: 'pc-6', name: '可折疊購物袋 ×2', note: '★ Day2 是逛街日，東西會比想像的多' },
        { id: 'pc-7', name: '放奧黛的袋子（紙袋或防塵套）', note: '★ Day4 取件後要提一整天 · 訂做的奧黛折到會皺' },
        { id: 'pc-8', name: '行李秤', note: '⚠️ 回程 VN580 托運有重量上限，買太多會在機場現場加錢' },
        { id: 'pc-9', name: '前背式小包／有拉鍊的斜背包', note: '⚠️ 胡志明市飛車搶包是真的 · 手機不要邊走邊拿在手上' },
        { id: 'pc-10', name: '面紙 · 濕紙巾', note: '路邊攤和公廁常常沒有' },
        { id: 'pc-11', name: '回程托運 vs 隨身 分清楚', note: '⚠️ 托運：魚露、醬料、香水、MAROU 巧克力（怕熱，用衣服包）· 隨身：行動電源、證件、相機' }
      ]
    },
    {
      id: 'notice', icon: 'alert', tone: 'navy',
      title: '行前提醒 · 出發前一晚檢查',
      items: [
        { id: 'hcm-n3', name: '護照效期 6 個月以上', note: '' },
        { id: 'hcm-n2', name: '健康申報表', note: '入境越南前線上填寫（抵達前再填就好）' },
        { id: 'hcm-n7', name: '越南盾現金', note: '建議每人 300–500 萬 VND；機場匯率差，市區金店換最好' },
        { id: 'hcm-n15', name: '耳塞', note: 'Jovia 隔音是最多人抱怨的點，帶一副有備無患' },
        { id: 'hcm-n11', name: '防蚊液 + 防曬', note: 'Day3 湄公河那天特別需要' },
        { id: 'hcm-n12', name: '腸胃藥', note: '路邊攤吃不慣的話備著' },
        { id: 'hcm-n16', name: '托特包 + 防塵袋', note: 'Day4 奧黛要穿到中午再換，便服跟奧黛都得帶著走' },
        { id: 'hcm-n17', name: '行李秤過再出門', note: '去回程都改成越航了，額度以 Trip.com 訂單上顯示的為準' },
        { id: 'hcm-n10', name: '⚠️ 05:30 到小港機場', note: 'VN581 07:30 起飛 · 04:30 就要出門，前一晚務必早睡' }
      ]
    }
  ],

  days: [
    {
      n: 1, date: '2026-12-01', title: '抵達 · 訂奧黛 · 第一郡暖身',
      items: [
        { id: 'hcm1-1', time: '05:30', cat: '機場', title: '高雄小港機場報到', subtitle: '越南航空 VN581 · 07:30 起飛',
          lat: 22.5771, lng: 120.3498,
          meta: [{ icon: 'clock', text: '⚠️ 04:30 就要出門（票上建議起飛前 3 小時）' }, { icon: 'ticket', text: '越航國際線經濟艙 · 額度以訂單為準' }],
          tip: '⚠️ 這是全程最硬的一段 —— 前一晚早睡，行李前一天就打包好。e-visa 印一份紙本備用。\n⭐ 好消息：換成早班機之後，今天整天都能用' },
        { id: 'hcm1-2', time: '09:35', cat: '機場', title: '新山一國際機場 T2 落地', subtitle: '當地時間 · 入境查驗 e-visa · 領行李',
          lat: 10.8188, lng: 106.6520,
          meta: [{ icon: 'car', text: '📱 Grab（出航廈到指定叫車區）' }, { icon: 'clock', text: '出關約 40 分' }],
          tip: '出關後先換一點越南盾。⚠️ 機場外會有人主動問「taxi?」，一律不要理，走到 Grab 指定上車點' },
        { id: 'hcm1-3', time: '11:00', cat: '住宿', title: 'Jovia Hotel 寄行李', subtitle: '132 Lý Tự Trọng · 下午才能 check-in',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'car', text: '📱 Grab · 機場約 30–45 分／150,000–250,000 VND' }],
          tip: '⭐ 先寄行李出門，傍晚回來再正式 check-in 並要求高樓層（這間最多人抱怨隔音）' },
        { id: 'hcm1-4', time: '11:45', cat: '購物', title: '★ 濱城市場 · HÀ Fashion 量身訂奧黛 + 午餐', subtitle: '市場內 · MAKE IN ONE DAY · 老闆會英文',
          lat: 10.7725, lng: 106.6980, booked: '★ 今日必辦',
          meta: [{ icon: 'walk', text: '🚶 飯店走路 9 分' }, { icon: 'clock', text: '市場 06:00–18:00' }],
          photos: [{ src: 'photos/aodai-ha-fashion.jpg', caption: 'HÀ Fashion Shop（濱城市場內）· 奧黛訂製、一天可完成、老闆會英文' }],
          tip: '⭐ 改成早班機之後，中午就能下訂 —— 到 12/4 早上取件有整整 3 天，非常充裕。\n⭐ 下訂時直接講明「12/4 早上 07:45 要取件」，問清楚訂金、尾款、含不含褲子。\n順便在熟食區吃午餐' },
        { id: 'hcm1-5', time: '13:45', cat: '景點', title: '統一宮 Dinh Độc Lập', subtitle: '南越總統府舊址 · 1975 年坦克撞門處',
          lat: 10.7772, lng: 106.6955,
          meta: [{ icon: 'walk', text: '🚶 濱城市場走路 10 分' }, { icon: 'ticket', text: '約 65,000 VND' }, { icon: 'clock', text: '08:00–16:30' }],
          tip: '地下作戰指揮所跟通訊室是精華，別只逛樓上',
          alts: { label: '附近備案（1 個）', items: [
            { name: '金龍水上木偶劇院', note: '55B Nguyễn Thị Minh Khai · 走路 5 分 · 傳統水上木偶戲約 50 分鐘' }
          ] } },
        { id: 'hcm1-6', time: '15:00', cat: '景點', title: '戰爭遺跡博物館', subtitle: '越戰主題 · 館藏震撼',
          lat: 10.7797, lng: 106.6922,
          meta: [{ icon: 'walk', text: '🚶 統一宮走路 8 分（離飯店只有 4 分）' }, { icon: 'ticket', text: '約 40,000 VND' }, { icon: 'clock', text: '07:30–17:30' }],
          tip: '⚠️ 三樓的橙劑（落葉劑）展區照片非常沉重，心理準備一下。館外的戰機、坦克是免費區' },
        { id: 'hcm1-7', time: '16:10', cat: '購物', title: 'Blume 香水', subtitle: '185 Võ Văn Tần · d\'Annam 越南本土香水',
          lat: 10.7793, lng: 106.6858,
          meta: [{ icon: 'walk', text: '🚶 博物館沿 Võ Văn Tần 走 10 分' }],
          photos: [{ src: 'photos/blume.jpg', caption: 'Blume 香水 · 185 Võ Văn Tần —— 跟戰爭遺跡博物館（28 Võ Văn Tần）同一條街' }],
          tip: '小瓶裝好帶又好送人；店員會幫你試香，不用急著決定' },
        { id: 'hcm1-8', time: '16:50', cat: '住宿', title: '回飯店 Check-in · 放東西', subtitle: '⚠️ 記得要求高樓層 · 快速進出',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'car', text: '📱 Grab · Blume 約 5 分' }, { icon: 'clock', text: '⏱ 25 分鐘 · 17:15 一定要出門' }],
          tip: '⭐ Check-in 時直接開口要高樓層（越高越好）。\n⚠️ 17:15 務必出門叫車 —— 叫車等 5 分 + 車程 6 分，才趕得上 17:30 到售票亭' },
        { id: 'hcm1-9', time: '17:30', cat: '交通', title: '歌劇院售票亭 · 兌票排隊', subtitle: 'City Sightseeing 紅色票亭（歌劇院前）',
          lat: 10.7769, lng: 106.7030,
          meta: [{ icon: 'car', text: '📱 Grab · 飯店 6 分 + 叫車等 5 分（17:15 出門）' }, { icon: 'clock', text: '⏱ 預留 30 分鐘排隊' }, { icon: 'ticket', text: '夜間單圈 145,000 VND（線上 7 USD）' }],
          tip: '⚠️ 這 30 分鐘是純排隊用的 —— 先排先上制，線上買票也不保證搭得上指定班次，尖峰時段有人排到 50 分鐘。\n⭐ 如果很快就兌完票，旁邊就是歌劇院跟同起街，隨便晃都很好拍，不會浪費。\n⚠️ 另一家 Hop On Hop Off 的售票亭在西貢中央郵局裡（走路 5 分），紅色票亭這家排太長可以過去問' },
        { id: 'hcm1-10', time: '18:00', cat: '景點', title: '★ 雙層敞篷觀光巴士（夜間單圈）', subtitle: '約 50–60 分鐘 · 不可中途下車',
          lat: 10.7769, lng: 106.7030, booked: '★ 建議線上先買',
          meta: [{ icon: 'clock', text: '夜間路線 16:30–21:00' }, { icon: 'ticket', text: '約 NT$174–225／人' }],
          tip: '⭐ 為什麼是 18:00 不是 17:30：日落 17:30，但從市區街道的巴士上其實看不到太陽本身（四周都是大樓）。真正好看的是日落之後的藍調時刻（17:45–18:15）加上街燈陸續亮起 —— 18:00 發車正好整段吃到。\n⭐ 這也是今天唯一「坐著」的一小時，04:30 起床到現在剛好休息。\n⚠️ 夜間班次是單圈不能中途下車；要隨上隨下得買日間票（09:00–16:30）' },
        { id: 'hcm1-11', time: '19:30', cat: '晚餐', title: '濱城夜市 Bến Thành Street Food', subtitle: '白天的市場，晚上外面街上變夜市',
          lat: 10.7716, lng: 106.6960,
          meta: [{ icon: 'walk', text: '🚶 巴士下車點走路 10 分' }, { icon: 'clock', text: '18:00–23:00' }],
          tip: '⚠️ 一定要先看菜單價格再坐下，有些攤會事後加價。海鮮先問清楚是「一公斤」還是「一份」',
          alts: { label: '餐廳備案（3 間 · Google 高評價）', items: [
            { name: 'Bánh Mì Huỳnh Hoa', note: '4.4★ · 全市最有名的越式法國麵包，走路 8 分' },
            { name: 'Nhà Hàng Ngon 138', note: '4.2★ · 一次吃遍越南小吃，觀光客友善' },
            { name: 'Phở Hòa Pasteur', note: '4.3★ · 老字號河粉' }
          ] } },
        { id: 'hcm1-12', time: '20:45', cat: '咖啡', title: '阮惠步行街 · 市政廳夜景 · 咖啡公寓', subtitle: '三個點走路 5 分內',
          lat: 10.7743, lng: 106.7040,
          meta: [{ icon: 'walk', text: '🚶 夜市走路 12 分' }, { icon: 'clock', text: '咖啡廳多開到 22:00 後' }],
          tip: '咖啡公寓搭電梯要付 3,000–5,000 VND，或走樓梯。挑有陽台的那幾間才拍得到街景。\n⚠️ 這裡看不到夕陽 —— 陽台面向步行街，西邊被 Bitexco 擋住。夕陽留給 Day4 的遊船與 Landmark 81。\n⭐ 這一帶是 Day4 穿奧黛自己拍的主場地，今天先探好角度' },
        { id: 'hcm1-13', time: '22:00', cat: '住宿', title: '回飯店休息', subtitle: '明天是逛街日，要走很多路',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'walk', text: '🚶 走路 13 分／📱 Grab 5 分' }] }
      ]
    },
    {
      n: 2, date: '2026-12-02', title: '★ 逛街日 · 從平盛郡掃回第一郡',
      items: [
        { id: 'hcm2-1', time: '09:30', cat: '早餐', title: '飯店早餐 · 穿好走的鞋', subtitle: '今天會走很多路，分成四個區塊掃',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'clock', text: '⭐ 睡飽再出門 —— 這一帶的店多半 10:00 才開' }],
          tip: '⭐ 今天的路線是「東北 → 西北 → 回第一郡」單向一圈，不會來回跑。\n⭐ 09:30 才開始剛好 —— 西貢的 local brand 選品店（Viery、Vincom B1 那些）普遍 10:00 才開門，太早到也進不去。\n⭐ 大件戰利品可以先寄回飯店再繼續' },
        { id: 'hcm2-2', time: '10:15', cat: '購物', title: 'The Highball Garment Store', subtitle: '48/2/1 Mê Linh, 平盛郡 · 5.0★ · 美日工裝風男裝',
          lat: 10.7925, lng: 106.7075,
          meta: [{ icon: 'car', text: '📱 Grab · 飯店約 12 分' }, { icon: 'clock', text: '⏱ 抓 40 分鐘' }],
          tip: '⭐ Google 5.0★（214 則）—— 美式／日系 Ametora 工裝與古著，格紋襯衫、丹寧外套、帽子為主。這是男裝店' },
        { id: 'hcm2-3', time: '11:05', cat: '購物', title: 'JUBIN STUDIO（速逛）', subtitle: '4B Phan Kế Bính, Đa Kao · 嬌小女生取向',
          lat: 10.7912, lng: 106.6963,
          meta: [{ icon: 'car', text: '📱 Grab · 約 10 分' }, { icon: 'clock', text: '⏱ 抓 20–30 分鐘，看完就走' }],
          photos: [{ src: 'photos/jubin-studio.jpg', caption: 'JUBIN STUDIO · 4B Phan Kế Bính —— The perfect wardrobe for Petite Girls' }],
          tip: '⭐ 速逛點 —— 有喜歡再細看，沒有就直接往下一站' },
        { id: 'hcm2-4', time: '11:45', cat: '購物', title: '★ Trần Quang Diệu 服飾街', subtitle: '⭐ Viery（14 號）· BunnyHill（25 號）· WARDROBE ARC',
          lat: 10.7903, lng: 106.6793,
          meta: [{ icon: 'car', text: '📱 Grab · 約 10 分' }, { icon: 'clock', text: '抓 1 小時 45 分' }],
          photos: [
            { src: 'photos/bunnyhill-concept.jpg', caption: 'BunnyHill Concept · 25 Trần Quang Diệu —— oversized 剪裁' },
            { src: 'photos/bunnyhill-map-q3.jpg', caption: '三郡逛街地圖 —— 這條街整條都是 local brand 選品店' }
          ],
          tip: '⭐ 必逛 Viery（14 Trần Quang Diệu, 10:00–22:00）—— 當代女裝、洋裝與套裝。\n⭐ 這條街延伸到 Trần Huy Liệu，整條都是選品店，是今天彈性最大的一段。\n❌ Tiemmem 不用去' },
        { id: 'hcm2-5', time: '13:30', cat: '午餐', title: '第三郡午餐', subtitle: '綠蔭多、觀光客少、價格實在',
          lat: 10.7890, lng: 106.6820,
          meta: [{ icon: 'walk', text: '🚶 服飾街周邊' }] },
        { id: 'hcm2-6', time: '14:20', cat: '購物', title: 'Chautfifth（第三郡店）', subtitle: '288A7 Nam Kỳ Khởi Nghĩa, Xuân Hòa · 時裝配飾',
          lat: 10.7880, lng: 106.6872,
          meta: [{ icon: 'car', text: '📱 Grab · 約 6 分' }, { icon: 'clock', text: '⏱ 抓 30–40 分鐘' }],
          photos: [{ src: 'photos/chautfifth-takashimaya.jpg', caption: 'Chautfifth · 螢光綠門面的包款與配件店。⚠️ 這是第三郡的獨立店，高島屋裡還有一個小櫃' }],
          tip: '⭐ 這間是獨立店，款式比高島屋那個小櫃齊全很多。晚上在高島屋就不用特地再找' },
        { id: 'hcm2-7', time: '15:05', cat: '購物', title: 'into.eight', subtitle: '306/18 Nguyễn Thị Minh Khai, 第三郡 · 4.9★',
          lat: 10.7725, lng: 106.6845,
          meta: [{ icon: 'car', text: '📱 Grab · 約 8 分' }, { icon: 'clock', text: '⏱ 抓 30 分鐘' }],
          tip: '⭐ 越南小眾設計女裝，評價極高（4.9★）。\n⚠️ 地址 306/18 是巷子裡 —— Grab 可能只到巷口 306 號，要走一小段進去' },
        { id: 'hcm2-8', time: '15:50', cat: '購物', title: '★ The New Playground（Vincom B1）', subtitle: 'HELIOS · Push Push · Hades 等數十個越南 local brand',
          lat: 10.7790, lng: 106.7020,
          meta: [{ icon: 'car', text: '📱 Grab · 約 12 分' }, { icon: 'clock', text: '約 10:00–22:00' }],
          tip: '⭐ Vincom Center Đồng Khởi（72 Lê Thánh Tôn）地下 B1，2025 年 6 月開幕的 local brand 聚落，一次逛幾十家。\n⚠️ 入口在地下樓層，搭手扶梯下去找「The New Playground」招牌。\n⚠️ Push Push 在 20 Nguyễn Văn Nguyễn 另有獨立店。\n⭐ 順便：Rue Miche L\'édition 在 Union Square（171 Đồng Khởi），離這裡走路 5 分鐘。\n⚠️ 網路上另有一個「26 Lý Tự Trọng」的 The New Playground（就在飯店這條街上）—— 出門前用 Google Maps 確認今天要去哪一個' },
        { id: 'hcm2-9', time: '17:20', cat: '購物', title: '★ 42 Tôn Thất Thiệp 老公寓 + Saigon Kitsch', subtitle: '老公寓每層約 10 間 local brand · 對面 43 號是 Saigon Kitsch',
          lat: 10.7730, lng: 106.7020,
          meta: [{ icon: 'walk', text: '🚶 Vincom 走路 9 分' }, { icon: 'clock', text: '老公寓 08:30–21:00' }],
          photos: [
            { src: 'photos/ton-that-thiep-42.jpg', caption: '42 Tôn Thất Thiệp · 兩幢前後都要逛；附近還有古著店 culcat thrift mama 與調香店' },
            { src: 'photos/fanci-club.jpg', caption: '延伸選項：Fanci Club · 186 Nguyễn Văn Hưởng, Thảo Điền —— ⭐ 可搭捷運到 Thảo Điền 站，不用塞車 30 分' }
          ],
          tip: '⭐ Saigon Kitsch（Cửa Hàng Hòa Hoa）就在 43 號，隔一條馬路 —— 越南宣傳畫風格的筆記本、漆器、托特包、磁鐵，買伴手禮最好逛的一間，4.0★（321 則）。\n⭐ 這一帶正對 Saigon Centre／高島屋，走路 2 分鐘' },
        { id: 'hcm2-10', time: '19:00', cat: '購物', title: '高島屋 Takashimaya（= Saigon Centre）· 超市採買', subtitle: '65 Lê Lợi · G7 咖啡、腰果、調理包一次補齊',
          lat: 10.7729, lng: 106.7005,
          meta: [{ icon: 'walk', text: '🚶 老公寓走路 2 分' }, { icon: 'clock', text: '09:30–22:00' }],
          tip: '⭐ 高島屋就在 Saigon Centre 這棟樓裡（65 Lê Lợi），兩個是同一個地方 —— 網路清單常常分開寫，其實一次就逛完。\n⭐ 樓上是連鎖品牌專櫃區（Vascara、Juno、Charles & Keith 這類），腳酸的時候比走街省力，冷氣也夠。\n⭐ 超市價格透明不用殺價，是買伴手禮最省事的地方。\n⚠️ 魚露、醬料必須託運',
          alts: { label: '走路 5 分內的延伸（腳還行再去）', items: [
            { name: 'Saigon Square（77–89 Nam Kỳ Khởi Nghĩa）', note: '⭐ 冷氣室內市集，便宜成衣／包／鞋，要殺價 · 約 09:00–21:00 · 濱城市場旁邊，離高島屋走路 5 分' },
            { name: 'Vincom Đồng Khởi（72 Lê Thánh Tôn）', note: '就是下午 The New Playground 那棟 · 樓上有連鎖品牌專櫃' }
          ] } },
        { id: 'hcm2-11', time: '19:50', cat: '手作', title: '★ 越式按摩 / SPA', subtitle: '走了一整天的犒賞 · 60 分鐘',
          lat: 10.7760, lng: 106.7000,
          meta: [{ icon: 'walk', text: '🚶 高島屋周邊走路 5 分' }, { icon: 'ticket', text: '60 分鐘約 300,000–500,000 VND' }],
          tip: '⭐ 排在吃飯前：剛逛完腳最酸，按完再去吃飯、回飯店直接睡。\n找 Google 4.5★ 以上、有明確標價的店；小費另計約 50,000–100,000 VND。⭐ 先訂位，晚上很滿。\n⚠️ 跟 Day4 的 Rose Spa 性質不同 —— 這場是解腳酸的一般按摩，那場是中草藥按摩＋洗頭' },
        { id: 'hcm2-12', time: '21:00', cat: '晚餐', title: '第一郡晚餐', subtitle: '逛一整天，吃頓好的犒賞',
          lat: 10.7745, lng: 106.7020,
          meta: [{ icon: 'walk', text: '🚶 高島屋周邊' }],
          alts: { label: '餐廳備案（3 間）', items: [
            { name: 'Secret Garden', note: '4.4★ · 頂樓花園越菜，氣氛好' },
            { name: 'Propaganda Bistro', note: '4.3★ · 文青越式小館' },
            { name: 'Quán Bụi Garden', note: '4.4★ · 道地又乾淨' }
          ] } },
        { id: 'hcm2-13', time: '22:15', cat: '住宿', title: '回飯店休息', subtitle: '今天走最多的一天',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'walk', text: '🚶 走路 13 分／📱 Grab 5 分' }],
          tip: '明天 08:00 團車就來接了，早點睡' }
      ]
    },
    {
      n: 3, date: '2026-12-03', title: '湄公河三角洲一日遊',
      items: [
        { id: 'hcm3-1', time: '07:30', cat: '早餐', title: '飯店早餐 · 團車 08:00 來接', subtitle: '⚠️ 這天必須先訂一日遊（不是自由行）',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'car', text: '🚌 團車接送（已含團費，飯店門口接）' }],
          tip: '⚠️ 美拖 Mỹ Tho 離市區 70 公里、車程 2 小時，而且重點是搭船遊河 —— 沒有「自己搭車去」的實際做法，一定要在 KKday／Klook 先訂一日遊。\n帶：防曬、帽子、薄外套（船上風大）、暈船藥、拖鞋。⚠️ 全天行程，18:00 左右才回到市區' },
        { id: 'hcm3-2', time: '10:00', cat: '景點', title: '美拖 Mỹ Tho · 搭大船遊湄公河', subtitle: '四聖獸島 · 蜜蜂園喝蜂蜜茶',
          lat: 10.3600, lng: 106.3600, booked: '★ 需先訂票',
          meta: [{ icon: 'car', text: '🚌 團車 · 車程約 2 小時' }, { icon: 'ticket', text: '一日遊約 NT$350–900／人' }],
          tip: '⭐ 便宜的當地團 NT$350 有找就含午餐；KKday／Klook 的中文團約 NT$700–900，差在導遊語言跟團體大小' },
        { id: 'hcm3-3', time: '12:30', cat: '午餐', title: '島上越式午餐', subtitle: '象耳魚（招牌）· 含在團費裡',
          lat: 10.3400, lng: 106.3750 },
        { id: 'hcm3-4', time: '14:00', cat: '水上', title: '★ 手搖船遊椰林水道', subtitle: '戴斗笠坐小船穿過水椰林 · 全程精華',
          lat: 10.3380, lng: 106.3780,
          meta: [{ icon: 'walk', text: '🚶 碼頭上船' }],
          tip: '這段是整個湄公河行程最經典的畫面，相機準備好。船夫通常會期待一點小費（20,000–50,000 VND）。\n⚠️ 一日遊團的固定路線通常還包含椰子糖工廠與果園聽歌，不想去就在車上或碼頭等' },
        { id: 'hcm3-5', time: '18:00', cat: '交通', title: '回到第一郡', subtitle: '團車送回飯店',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'car', text: '🚌 團車 · 車程約 2 小時' }] },
        { id: 'hcm3-6', time: '19:30', cat: '晚餐', title: '飯店附近晚餐', subtitle: '坐一整天車，今天吃輕鬆的',
          lat: 10.7730, lng: 106.6985,
          meta: [{ icon: 'walk', text: '🚶 走路' }] },
        { id: 'hcm3-7', time: '21:00', cat: '住宿', title: '回飯店 · 早點休息', subtitle: '明天 07:00 起床穿奧黛',
          lat: 10.7785, lng: 106.6950,
          tip: '⭐ 按摩已經移到昨晚了，今天坐一整天車，回來洗個澡早點睡。\n明天是奧黛外拍＋日落遊船，這趟最美的一天' }
      ]
    },
    {
      n: 4, date: '2026-12-04', title: '★ 奧黛外拍 · 日落遊船',
      items: [
        { id: 'hcm4-1', time: '09:00', cat: '早餐', title: '飯店早餐 · 妝髮先弄好', subtitle: '今天是這趟最美的一天 · 睡飽再出門',
          lat: 10.7785, lng: 106.6950,
          tip: '⭐ 帶一個托特包：裡面放一套便服 + 奧黛的防塵袋。\n⚠️ 今天 12:30 的 Spa 是硬時間，早餐別拖到 09:30 以後' },
        { id: 'hcm4-2', time: '09:45', cat: '購物', title: '★ 濱城市場取奧黛 · 換上', subtitle: 'HÀ Fashion Shop · 市場 06:00 就開',
          lat: 10.7725, lng: 106.6980, booked: '★ 取件',
          meta: [{ icon: 'walk', text: '🚶 飯店走路 9 分' }, { icon: 'clock', text: '⏱ 試穿＋換裝抓 30 分' }],
          photos: [{ src: 'photos/aodai-ha-fashion.jpg', caption: 'HÀ Fashion Shop · 取件時當場試穿，有問題今天就要提，明天早上是最後修改機會' }],
          tip: '⚠️ 一定要當場穿上檢查：袖長、腰身、下擺長度。要修改就今天講，明天 09:00 還能來拿' },
        { id: 'hcm4-3', time: '10:20', cat: '景點', title: '★ 自己拍 · 法式建築群', subtitle: '郵局 → 書街 → 歌劇院 → 市政廳',
          lat: 10.7799, lng: 106.6999,
          meta: [{ icon: 'walk', text: '🚶 濱城市場走路 8 分' }, { icon: 'clock', text: '⏱ 45 分鐘 · 11:05 要往花咖移動' }],
          tip: '⭐ 自己拍的好處：不用配合攝影師的時間，想重拍幾次都行。記得帶手機腳架或自拍棒。\n⭐ 這四個點圍成一圈，走路 5 分鐘內，一路拍過去最省時 —— 時間不夠就捨棄市政廳（晚上雙層巴士已經經過）。\n⚠️ 聖母大教堂還在整修（鷹架包住），不用特地繞過去。\n⭐ 如果之後還是想找跟拍：市面上有正規平台（KKday／Klook 的旅拍行程）可以訂，比私訊不認識的帳號安全' },
        { id: 'hcm4-4', time: '11:15', cat: '咖啡', title: '★ Nhâm Coffee 花咖（奧黛）· 兼早午餐', subtitle: '195/10/2 Điện Biên Phủ · 平盛郡 · 24 小時',
          lat: 10.7995, lng: 106.7115,
          meta: [{ icon: 'car', text: '📱 Grab · 市政廳約 12 分' }, { icon: 'clock', text: '⏱ 50 分鐘 · ⚠️ 12:05 一定要上車' }],
          photos: [{ src: 'photos/nham-coffee.jpg', caption: 'Nhâm Coffee 花咖 · ⚠️ 花的佈置是季節性會換的；另有第十郡 Hoà Hưng 與 Thảo Điền 分店，長相完全不同，別走錯' }],
          tip: '⭐ 奧黛配整牆鮮花，白天拍最好看。\n⚠️ 在這裡順便吃點東西 —— 接下來是兩小時按摩，正式午餐要等到 15:20，空腹進去會不舒服。\n⚠️ 認明「平盛郡 Điện Biên Phủ」這家才是花咖' },
        { id: 'hcm4-5', time: '12:30', cat: '手作', title: '★ Rose Spa DAKAO · 中草藥按摩 + 越式洗頭', subtitle: '36 Trần Quang Khải, Tân Định · 4.8★（271 則）',
          lat: 10.7918, lng: 106.6905, booked: '✅ 已預約 12:30',
          meta: [{ icon: 'car', text: '📱 Grab · 花咖約 12 分' }, { icon: 'clock', text: '⏱ 2 小時 · 約 14:30 結束' }, { icon: 'ticket', text: 'Combo 5：按摩 1h + 洗頭 1h = 799,000 VND（約 NT$959）' }],
          tip: '✅ 已預約 12:30 —— 今天唯一不能遲到的一站，Grab 抓 12 分鐘，12:05 從花咖出發。\n⭐ 穿著奧黛直接過來，在店裡換下來、按摩床下方就是 locker；做完再換回奧黛去拍教堂 —— 剛洗完頭吹整好，頭髮狀態最好。\n⭐ 按摩前會請你填「要用指甲還是指腹」，洗頭時想舒服就勾指腹。\n⚠️ 網路上另有一個地址 19A Mai Thị Lựu（Đa Kao）—— 預約時順便確認是哪一間門市' },
        { id: 'hcm4-6', time: '14:40', cat: '景點', title: '新定教堂（粉紅教堂）Tân Định', subtitle: '📸 全粉紅色教堂 · 穿奧黛自己拍',
          lat: 10.7897, lng: 106.6905,
          meta: [{ icon: 'walk', text: '🚶 Rose Spa 走路 4 分（230 公尺）' }, { icon: 'clock', text: '📸 抓 30 分鐘' }],
          tip: '⭐ 西貢最有名的奧黛拍照牆，剛洗完頭來拍最漂亮。\n⭐ 最佳取景點在教堂「對面的人行道」，退遠一點才拍得到整面粉紅外牆 —— ⚠️ 那條路車很多，過馬路小心，別站到車道上。\n⭐ 下午的光從西邊打過來，粉紅色會比上午更飽和' },
        { id: 'hcm4-7', time: '15:20', cat: '午餐', title: '新定市場一帶午餐 · 換回便服', subtitle: '粉紅教堂旁邊，走路就到',
          lat: 10.7899, lng: 106.6893,
          meta: [{ icon: 'walk', text: '🚶 粉紅教堂走路 3 分' }, { icon: 'clock', text: '⏱ 到 16:15' }],
          tip: '⚠️ 這是今天的正式午餐，吃晚了但接下來要上船兩小時。\n⭐ 在餐廳廁所換回便服，奧黛收進防塵袋 —— 不回飯店了，直接帶著去碼頭（所以防塵袋一定要帶）' },
        { id: 'hcm4-8', time: '16:25', cat: '交通', title: '白藤碼頭 Bến Bạch Đằng', subtitle: '西貢河畔 · 遊船上船處',
          lat: 10.7735, lng: 106.7065,
          meta: [{ icon: 'car', text: '📱 Grab · 新定市場約 12 分' }, { icon: 'clock', text: '提早 35 分到 · 奧黛袋子帶著上船' }],
          tip: '⭐ 今天不回飯店，省掉一趟來回 —— 奧黛裝在防塵袋裡一路帶著，上船、去河濱公園都提著。\n碼頭邊本身就是河濱公園，早到可以先在岸邊晃晃' },
        { id: 'hcm4-9', time: '17:00', cat: '水上', title: '★ 西貢河日落遊船', subtitle: 'Saigon Signature · 約 2 小時',
          lat: 10.7730, lng: 106.7070, booked: '★ 需先訂票',
          meta: [{ icon: 'ticket', text: 'Klook 買一送一 · 兩人約 NT$894' }, { icon: 'clock', text: '17:00 開船 · 日落約 17:30' }],
          tip: '⭐ 水面平視看日落，跟高樓俯瞰完全不同的視角。買一送一等於一人 NT$447。\n⚠️ 訂票時務必再確認開船時間，並看清楚是「自行前往」不含接送' },
        { id: 'hcm4-10', time: '19:15', cat: '晚餐', title: '★ 最後一晚好好吃一頓', subtitle: '下船後 · 碼頭／同起街一帶',
          lat: 10.7740, lng: 106.7050,
          meta: [{ icon: 'walk', text: '🚶 碼頭周邊' }],
          tip: '⭐ 建議先訂位，週五晚上好餐廳會滿',
          alts: { label: '餐廳備案（3 間）', items: [
            { name: 'Secret Garden', note: '4.4★ · 頂樓花園越菜，氣氛好' },
            { name: 'Propaganda Bistro', note: '4.3★ · 文青越式小館' },
            { name: 'Quán Bụi Garden', note: '4.4★ · 道地又乾淨' }
          ] } },
        { id: 'hcm4-11', time: '20:45', cat: '景點', title: '★ 守添西貢河濱公園（免費夜景）', subtitle: 'Công viên bờ sông Sài Gòn, Thủ Thiêm · 隔河正對第一郡天際線',
          lat: 10.7785, lng: 106.7105,
          meta: [{ icon: 'car', text: '📱 Grab · 過守添隧道約 10 分' }, { icon: 'ticket', text: '完全免費 · 無服裝規定 · 不限時' }, { icon: 'clock', text: '戶外公園，晚上也開放' }],
          tip: '⭐ 這就是你想拍的那個點 —— 2023 年底才開的新公園，20 公頃、沿河 600 公尺，從 Ba Son 橋一路到守添隧道。隔著西貢河正對 Bitexco、白藤碼頭、整排第一郡天際線。\n⭐ 為什麼放今天：遊船就停在白藤碼頭，這個公園**就在正對岸** —— 下船吃完飯 Grab 10 分鐘就到，而且你白天剛從水上看過一次，晚上換對岸的角度看第二次。\n⭐ 免費、沒有服裝規定、空間大可以慢慢架手機，比高空酒吧好拍太多。\n⚠️ 那一帶有好幾個相鄰的點（河濱公園、守添隧道觀景堤），出發前在地圖上把確切位置釘好。\n⚠️ Ba Son 橋的人行道不確定是否開放，用 Grab 走隧道最保險；捷運 Ba Son 站在對岸（第一郡側），走過去不一定通',
          alts: { label: '替代方案：想上高空就改這個', items: [
            { name: 'Blank Sky Lounge（Landmark 81 · 75F）', note: '461m 高空 · 免觀景台門票，點一杯飲料就能上（兩人約省 NT$1,400）· ⚠️ 有服裝規定，別穿拖鞋短褲 · 捷運 Tân Cảng 站' }
          ] } },
        { id: 'hcm4-12', time: '22:15', cat: '住宿', title: '回飯店 · 收行李', subtitle: '明天只剩半天',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'car', text: '📱 Grab · 約 15 分' }] }
      ]
    },
    {
      n: 5, date: '2026-12-05', title: '奧黛修改 · 最後採買 · 回程',
      items: [
        { id: 'hcm5-1', time: '08:00', cat: '早餐', title: '飯店早餐 · 行李先收好', subtitle: '今天下午才走，還有半天',
          lat: 10.7785, lng: 106.6950,
          tip: '⚠️ 魚露、醬料、香水、巧克力務必放託運' },
        { id: 'hcm5-2', time: '09:00', cat: '購物', title: '★ 濱城市場 · 拿奧黛修改版 + 補貨', subtitle: '⚠️ 這是最後機會',
          lat: 10.7725, lng: 106.6980, booked: '★ 最後取件',
          meta: [{ icon: 'walk', text: '🚶 飯店走路 9 分' }, { icon: 'clock', text: '06:00–18:00' }],
          photos: [{ src: 'photos/aodai-ha-fashion.jpg', caption: 'HÀ Fashion Shop · 最後一次取件，當場再穿一次確認' }],
          tip: '⚠️ 今天下午就飛，有問題現在不解決就帶不回去了。奧黛摺好放託運或用防塵套提上飛機' },
        { id: 'hcm5-3', time: '10:00', cat: '購物', title: '★ LSOUL 旗艦店', subtitle: '257B Nguyễn Trãi, Cầu Ông Lãnh · 4.8★（1,241 則）',
          lat: 10.7648, lng: 106.6862,
          meta: [{ icon: 'car', text: '📱 Grab · 濱城市場約 7 分' }, { icon: 'clock', text: '⏱ 抓 45 分鐘' }],
          photos: [{ src: 'photos/lsoul.jpg', caption: 'LSOUL · 257B Nguyễn Trãi —— 這趟所有店裡評價最高的（4.8★／1,241 則）' }],
          tip: '⭐ 評價最高的一間，所以特地排進最後一天的黃金時段。\n⚠️ Nguyễn Trãi 是第一郡的服飾街，這一帶還有不少店，逛不完就設鬧鐘 10:50 一定要走' },
        { id: 'hcm5-4', time: '11:00', cat: '購物', title: '★ Maison Marou · 手工巧克力', subtitle: '167–169 Calmette, 第一郡 · 旗艦店兼咖啡廳',
          lat: 10.7680, lng: 106.6960,
          meta: [{ icon: 'car', text: '📱 Grab · LSOUL 約 5 分' }, { icon: 'clock', text: '平日 09:00–22:00' }],
          tip: '⭐ 越南最有名的 bean-to-bar 手工巧克力，店裡看得到可可豆烘焙到做成巧克力片的全程。單片約 USD 3–4，包裝精美最適合當伴手禮。\n⭐ 同時是咖啡廳＋甜點坊，可以坐下來吃個早午餐。\n⚠️ 巧克力怕熱 —— 放最後一天買是對的，買完直接進冷氣房' },
        { id: 'hcm5-5', time: '12:00', cat: '咖啡', title: '咖啡公寓（白天版）', subtitle: '42 Nguyễn Huệ · 白天拍建築本體',
          lat: 10.7743, lng: 106.7040,
          meta: [{ icon: 'car', text: '📱 Grab · Marou 約 6 分' }, { icon: 'clock', text: '⏱ 抓 30 分鐘' }],
          tip: '⭐ Day1 晚上看的是燈光夜景，白天再來一次看的是建築本身 —— 斑駁老公寓外牆、每一戶不同的店面裝潢' },
        { id: 'hcm5-6', time: '12:40', cat: '住宿', title: '回飯店 · 退房 · 行李寄放', subtitle: '順路買個 Bánh mì 在飯店吃',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'car', text: '📱 Grab · 約 6 分' }],
          tip: '把越南盾零錢花掉，或留著在機場買水' },
        { id: 'hcm5-7', time: '13:45', cat: '交通', title: '取行李 · 前往機場', subtitle: '⚠️ 下午尖峰，塞車可能 60 分',
          lat: 10.7785, lng: 106.6950,
          meta: [{ icon: 'car', text: '📱 Grab · 30–60 分（請櫃檯代叫比較快）' }],
          tip: '⚠️ 胡志明下午的交通很可怕，13:45 出發才安全。⚠️ 別搭捷運去機場 —— 一號線不到機場' },
        { id: 'hcm5-8', time: '14:45', cat: '機場', title: '新山一機場 T2 報到', subtitle: '越南航空 VN580 · 訂位代號 DU9GP8',
          lat: 10.8188, lng: 106.6520,
          meta: [{ icon: 'clock', text: '票上建議起飛前 3 小時' }, { icon: 'ticket', text: '票號 738-4864808237 / …238' }],
          tip: '⚠️ 剩下的越南盾在機場花掉或換回來，帶回台灣很難換' },
        { id: 'hcm5-9', time: '17:45', cat: '機場', title: 'VN580 起飛 → 高雄 21:45', subtitle: '直飛約 3 小時 · 台灣時間 +1 小時',
          lat: 10.8188, lng: 106.6520 }
      ]
    }
  ]
};
