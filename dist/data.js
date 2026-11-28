const house = (id, time) => `https://www.shugiintv.go.jp/jp/index.php?ex=VL&deli_id=${id}${time ? '&time=' + time : ''}`;
const minutes = (day, issue) => `https://www.shugiin.go.jp/Internet/itdb_kaigiroku.nsf/html/kaigiroku/0097222${day}${issue}.htm`;
const youtube = id => 'https://www.youtube.com/watch?v=' + id;
const suppliedVideo = 'https://www.youtube.com/live/odHVwYbPfd8?si=O4TPR2M_mW8m8u3n';
const themes = [
  '診療報酬・病院経営', '医療保険・医療費助成', '医薬品・薬価・創薬', '地域医療・医師不足',
  '医療DX・AI', '介護', '少子化・周産期医療', '難病', '災害医療', 'B型肝炎被害者救済', '歯科・再生医療'
];
const sources = [
  ['衆議院 審議中継','https://www.shugiintv.go.jp/jp/'],
  ['参議院 審議中継','https://www.webtv.sangiin.go.jp/webtv/index.php'],
  ['国会会議録検索システム','https://kokkai.ndl.go.jp/'],
  ['厚労省 中央社会保険医療協議会','https://www.mhlw.go.jp/stf/shingi/shingi-chuo_128154.html']
];
const lower = '衆議院・厚生労働委員会';
const upper = '参議院・厚生労働委員会';
const record23 = minutes('20261023','002');
const record30 = minutes('20261030','004');
const bill = 'https://www.shugiin.go.jp/internet/itdb_gian.nsf/HTML/gian/keika/1DE34CE.htm';
const questions = [
  {
    id:'castleman', date:'2026-11-11', committee:lower, member:'岩崎比菜', themes:[7,4,1],
    title:'難病の診断支援と医療費負担',
    summary:'キャッスルマン病を手がかりに、AIによる診断支援の推進と現状、高額療養費制度や難病の医療費助成を確認するための視聴項目です。',
    note:'自由民主党・無所属の会。9時00分開始、約20分。テーマはご提供情報に基づき、発言と答弁の詳細は確認中。',
    links:[['岩崎議員の質疑から再生',house(56518,'1227.5')],['提供されたYouTube動画',suppliedVideo],
      ['厚労省 高額療養費制度','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/juuyou/kougakuiryou/index.html'],
      ['厚労省 難病の医療費助成','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/nanbyou/'],
      ['キャッスルマン病の資料','https://www.nanbyou.or.jp/entry/5751']]
  },
  {
    id:'yamauchi', date:'2026-11-12', committee:upper, member:'山内佳菜子', themes:[9,1],
    title:'B型肝炎給付金の格差と救済手続き',
    summary:'発症から20年を経過すると生じる給付額の差や、提訴・資料収集の負担を取り上げ、救済の拡充を求めた。',
    note:'政党の公開資料をもとに整理。',
    links:[['立憲民主党公開動画',youtube('MeVlFt_igUA')],['質疑の公開資料','https://www00-np.cdp-japan.jp/news/20261112_0746'],['公式審査経過',bill]]
  },
  {
    id:'toyoda-nov', date:'2026-11-11', committee:lower, member:'豊田真由子', themes:[0,4,5,1],
    title:'医療機関の消費税負担と診療報酬',
    summary:'診療報酬による消費税負担の補填に施設間で差が生じる点を質問。医療機関へのサイバー攻撃対策、介護・障害福祉の報酬、高齢者の負担も取り上げた。',
    note:'政党の公開資料をもとに整理。',
    links:[['参政党公開動画',youtube('Q9BmjdCUdNs')],['豊田議員の質疑から再生',house(56518,'15601.1')],['質疑の公開資料','https://note.com/sanseito_pr/n/n755edeace2f1']]
  },
  {
    id:'numazaki-dental', date:'2026-11-11', committee:lower, member:'沼崎満子', themes:[10],
    title:'歯科再生医療とフッ化物洗口液の規制',
    summary:'歯科再生医療とフッ化物洗口液の規制を取り上げた。フッ化ナトリウムなどのフッ化化合物を含む洗口液について、医薬部外品としての扱いが視聴時の確認ポイント。',
    note:'9時40分開始、約26分。公式録画の会派表記は「中道」。論点は動画の公開資料と提供情報をもとに整理。医薬部外品に関する質問・答弁の詳細は確認中。',
    links:[['沼崎議員の質疑から再生',house(56518,'3618.3')],
      ['字幕付き動画',youtube('btBK3glVHWs')],
      ['動画の公開資料','https://note.com/kokkaimiyou7968/n/n28c4456f1d5c'],
      ['厚労省 フッ化物洗口の解説','https://kennet.mhlw.go.jp/information/information/teeth/h-02-009.html'],
      ['PMDA 医薬部外品の承認制度','https://www.pmda.go.jp/review-services/drug-reviews/about-reviews/q-drugs/0006.html']]
  },
  {
    id:'hayashi', date:'2026-11-11', committee:lower, member:'林拓海', themes:[4,5],
    title:'医療・介護のサイバー対策とG-MIS',
    summary:'被害実態を調査するよう提案し、医療機関等情報支援システム（G-MIS）の利用者別アカウントや多要素認証を求めた。厚労省は調査項目の追加を、大臣は次期システムでの認証強化を検討すると答えた。',
    note:'13時26分開始、約20分。チームみらい公開の書き起こしをもとに整理。',
    links:[['林議員の質疑から再生',house(56518,'17180.5')],['チームみらい書き起こし','https://note.com/team_mirai_log/n/n0c08a002699e'],['提供されたYouTube動画',suppliedVideo]]
  },
  {
    id:'budget-medical', date:'2026-10-16', committee:'参議院・予算委員会', member:'山内佳菜子', themes:[1],
    title:'高額療養費の自己負担と治療への影響',
    summary:'自己負担上限の引き上げによる受診や家計への影響を調べるよう求め、保険者変更時に多数回該当の算定が引き継がれない問題も取り上げた。',
    links:[['ANN公開動画・午前の部',youtube('6A7nZoA2X2o')],['質疑の公開資料','https://note.com/cdpj/n/n5a9e4a29d826']]
  },
  {
    id:'okano', date:'2026-10-23', committee:lower, member:'岡野純子', themes:[2,3],
    title:'医薬品の安定供給と障害のある人の受診',
    summary:'便秘治療薬の供給不足を取り上げ、安定供給に向けた対応を質問。障害のある人の手術や精神疾患と身体合併症に対応する医療体制も取り上げた。',
    links:[['質疑から再生',house(56467,'19220.1')],['公式会議録',record23]]
  },
  {
    id:'furukawa', date:'2026-10-23', committee:lower, member:'古川あおい', themes:[4,5],
    title:'医療・介護でのAI活用と情報保護',
    summary:'医療機関のサイバー対策、医療・介護分野へのAI導入、個人情報の取扱いについて政府に確認した。',
    links:[['質疑から再生',house(56467,'23103.4')],['公式会議録',record23]]
  },
  {
    id:'toyoda-oct', date:'2026-10-23', committee:lower, member:'豊田真由子', themes:[0,3,8],
    title:'災害医療と地域の医療提供体制',
    summary:'災害時の医療・介護・福祉の支援、DMATの活動、病院の経営支援や粒子線がん治療設備の更新を取り上げた。',
    links:[['質疑から再生',house(56467,'20459.9')],['公式会議録・発言箇所','https://kokkai.ndl.go.jp/txt/122204260X00220261023/196'],['参政党公開動画',youtube('8_OjEBcIYEw')]]
  }
];
const videos = [
  {date:'2026-11-19', committee:'衆議院・災害対策特別委員会', title:'災害・防災対策全般', duration:'3時間10分', type:'関連委員会', note:'医療関連箇所は確認中。', links:[['公式録画を見る',house(56528)]]},
  {date:'2026-11-12', committee:upper, title:'B型肝炎給付金特措法改正案', type:'政党公開', note:'山内佳菜子議員の質疑。', links:questions[1].links},
  {date:'2026-11-11', committee:lower, title:'厚生労働行政の一般質疑', duration:'4時間12分', type:'公式録画', note:'岩崎比菜、豊田真由子、林拓海ほか。', links:[['公式録画を見る',house(56518)],['提供されたYouTube動画',suppliedVideo]]},
  {date:'2026-10-30', committee:lower, title:'B型肝炎給付金特措法改正案', duration:'2時間39分', type:'公式録画', note:'集団予防接種に伴う被害者への給付制度を審議。', links:[['公式録画を見る',house(56499)],['公式会議録',record30],['公式審査経過',bill]]},
  {date:'2026-10-30', committee:'衆議院・財務金融委員会', title:'消費税・社会保険料負担をめぐる審議', duration:'4時間12分', type:'関連委員会', links:[['公式録画を見る',house(56498)]]},
  {date:'2026-10-23', committee:lower, title:'厚生労働行政の一般質疑', duration:'6時間16分', type:'公式録画', note:'医薬品供給、病院経営、医療DXなど。公式録画の発言者一覧から頭出しできます。', links:[['公式録画を見る',house(56467)],['公式会議録',record23]]},
  {date:'2026-10-23', committee:'衆議院・財務金融委員会', title:'社会保険料・消費税・給付制度', duration:'7時間22分', type:'関連委員会', links:[['公式録画を見る',house(56466)]]}
];

const individualVideos = questions.map(entry => ({
  ...entry,
  id: undefined,
  type: '議員別動画',
  links: entry.links.filter(([, url]) => /shugiintv|youtube/.test(url))
})).filter(entry => entry.links.length);
videos.push(...individualVideos.filter(entry => entry.member !== '山内佳菜子' || entry.date !== '2026-11-12'));
