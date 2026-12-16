/* ---- 12/16 追加29語（第4弾）：「絵づくりチェックリスト（12/16版）」に沿って描く ---- */
const ADD4 = (() => {
  const B = "#2F5BEA", O = "#F08A24", N = "#1A2238", G = "#8A96AB", L = "#B8C1CE", P = "#9DB3E6", BG = "#E6ECF4", SK = "#E9B98F", W = "#FFFFFF", PALE = "#DCE4F0", GRN = "#7C9A6B", WOOD = "#C9A77E";
  const f = n => Math.round(n * 10) / 10;
  const HEAD = (x, y, a, w = 3, c = O) => { const h = 7, s = 0.6; return `<path d="M${f(x - h * Math.cos(a - s))} ${f(y - h * Math.sin(a - s))}L${x} ${y}L${f(x - h * Math.cos(a + s))} ${f(y - h * Math.sin(a + s))}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const AR = (x1, y1, x2, y2, w = 3, c = O) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>` + HEAD(x2, y2, Math.atan2(y2 - y1, x2 - x1), w, c);
  const PS = (cx, b, s, col, sk = SK) => `<path d="M${f(cx - 14 * s)} ${b}q0 ${f(-24 * s)} ${f(14 * s)} ${f(-24 * s)}q${f(14 * s)} 0 ${f(14 * s)} ${f(24 * s)}Z" fill="${col}"/><circle cx="${cx}" cy="${f(b - 34 * s)}" r="${f(9 * s)}" fill="${sk}"/>`;
  const COIN = (cx, cy, r, col = N, ink = W) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/><text x="${cx}" y="${f(cy + r * 0.42)}" text-anchor="middle" font-size="${f(r * 1.2)}" font-weight="700" fill="${ink}" font-family="sans-serif">¥</text>`;
  const CHECK = (cx, cy, r = 8, col = B) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/><path d="M${f(cx - r * .45)} ${cy}l${f(r * .3)} ${f(r * .3)} ${f(r * .55)} ${f(-r * .6)}" fill="none" stroke="${W}" stroke-width="${f(r * .25)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const MARK = x => `<path d="M${x - 7} 50h14l-7 9Z" fill="${O}"/>`;
  const TXT = (x, y, t, s = 12, c = N, w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="${w}" fill="${c}" font-family="sans-serif">${t}</text>`;
  const BUB = (x, y, w, h, tx, ty, col = W, st = G) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${col}" stroke="${st}" stroke-width="1.5"/><path d="M${tx - 4} ${y + h - 1}L${tx} ${ty}L${tx + 5} ${y + h - 1}" fill="${col}" stroke="${st}" stroke-width="1.5" stroke-linejoin="round"/><path d="M${tx - 3} ${y + h - 1.5}h7" stroke="${col}" stroke-width="2.5"/>`;
  const DOTS = (cx, cy, col = G) => [-6, 0, 6].map(d => `<circle cx="${cx + d}" cy="${cy}" r="2" fill="${col}"/>`).join("");
  const ENV = (x, y, w = 24, col = W, st = N) => `<rect x="${x}" y="${y}" width="${w}" height="${f(w * .66)}" rx="2" fill="${col}" stroke="${st}" stroke-width="1.6"/><path d="M${x} ${y}L${x + w / 2} ${f(y + w * .38)}L${x + w} ${y}" fill="none" stroke="${st}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const BLDG = (x, y, w, h, col, win = W) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/>`; for (let yy = y + 8; yy < y + h - 14; yy += 14) for (let xx = x + 6; xx < x + w - 8; xx += 12) s += `<rect x="${xx}" y="${yy}" width="6" height="6" fill="${win}" opacity=".7"/>`; return s; };
  const HOUSE = (x, b, w, h, fill, extra = "") => `<path d="M${x} ${b}V${b - h * 0.6}L${x + w / 2} ${b - h}L${x + w} ${b - h * 0.6}V${b}Z" fill="${fill}" ${extra}/>`;
  const C = svg => ({vb: "0 0 160 160", svg});
  const S = svg => ({vb: "0 0 200 130", svg});
  const room = `<rect width="200" height="130" fill="#DCE5F1"/><rect y="104" width="200" height="26" fill="#B9C6D8"/>`;
  const sky = `<rect width="200" height="130" fill="#DDEBF7"/><rect y="108" width="200" height="22" fill="#B9C6D8"/>`;
  const bg = `<rect width="160" height="160" fill="${BG}"/>`;
  const v = (k, x = 0, y = 0) => `class="an ${k}" style="--tx:${x}px;--ty:${y}px"`;
  const GEAR = (cx, cy, r, col) => { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r : r * 1.28; d += (i ? "L" : "M") + f(cx + rr * Math.cos(a)) + " " + f(cy + rr * Math.sin(a)); } return `<path d="${d}Z" fill="${col}"/><circle cx="${cx}" cy="${cy}" r="${f(r * .4)}" fill="${W}"/>`; };

  const img = {
    /* ===== 動詞（コアイメージ） ===== */
    /* negotiate：吹き出しで交互に言い合うたびに、2人の位置（点）が歩み寄り、真ん中で合意（青） */
    c_negotiate: C(`${PS(26, 148, 0.95, N)}${PS(134, 148, 0.95, "#5D6B86")}
      <g class="an y-bl">${BUB(38, 82, 30, 18, 42, 106)}${DOTS(53, 91)}</g><g class="an y-br">${BUB(92, 82, 30, 18, 118, 106)}${DOTS(107, 91)}</g>
      <path d="M30 52H130" stroke="${L}" stroke-width="3" stroke-linecap="round"/>
      <circle class="an y-ml" cx="40" cy="52" r="8" fill="${N}"/><circle class="an y-mr" cx="120" cy="52" r="8" fill="#5D6B86"/>
      <g class="an y-ok">${CHECK(80, 52, 12)}</g>`),
    /* conduct：決めた手順（1・2・3）に沿って、青い点が順に進み、通った所にチェック */
    c_conduct: C(`<path d="M12 80H148" stroke="${L}" stroke-width="3" stroke-linecap="round"/>
      ${[[24, 1], [66, 2], [108, 3]].map(([x, n]) => `<rect x="${x}" y="64" width="30" height="32" rx="4" fill="${W}" stroke="${G}" stroke-width="2"/>${TXT(x + 15, 118, n, 14, G)}`).join("")}
      ${[[39, "y-c1"], [81, "y-c2"], [123, "y-c3"]].map(([x, k]) => `<g class="an ${k}">${CHECK(x, 80, 9)}</g>`).join("")}
      <circle class="an y-walk" cx="12" cy="80" r="8" fill="${B}"/>`),
    /* promote：段の上の青を、下からの力で1段上（前・上）へ押し上げる */
    c_promote: C(`<path d="M10 140H54V108H98V76H142V44" fill="none" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M10 140H54V108H98V76H142V140Z" fill="${PALE}"/>
      <rect ${v("k-mv", 44, -32)} x="62" y="82" width="26" height="26" rx="3" fill="${B}"/>
      <g class="an k-on">${AR(60, 128, 84, 112, 3.5)}</g>`),
    /* assemble：ばらばらの部品が、点線の形の枠にはまって、1つの形（青）に組み上がる */
    c_assemble: C(`${HOUSE(52, 128, 56, 64, "none", `stroke="${G}" stroke-width="2" stroke-dasharray="5 4"`)}
      <path ${v("y-p1", 54, 54)} d="M-2 35.6L26 10L54 35.6Z" fill="${P}"/>
      <rect ${v("y-p2", 40, -6)} x="12" y="95.6" width="28" height="38.4" fill="${P}"/>
      <rect ${v("y-p3", -44, -6)} x="124" y="95.6" width="28" height="38.4" fill="${P}"/>
      <g class="an k-in2">${HOUSE(52, 128, 56, 64, B)}</g>
      <path d="M20 128H140" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>`),
    /* renew：使ってきた帯（区切りまで来て少し色あせる）の先に、新しい帯が続く。時計はやめた（期限の場面に限らないため） */
    c_renew: C(`<rect x="14" y="68" width="132" height="24" rx="4" fill="none" stroke="${N}" stroke-width="2"/>
      <rect class="an y-bar1" x="16" y="70" width="62" height="20" rx="2" fill="${B}"/><rect class="an y-old" x="16" y="70" width="62" height="20" rx="2" fill="${P}"/>
      <rect class="an y-bar2" x="82" y="70" width="62" height="20" rx="2" fill="${B}"/>
      <path d="M80 60V100" stroke="${G}" stroke-width="2.5"/>
      <g class="an k-in">${AR(92, 116, 132, 116)}</g>`),
    /* waive：本来かかる料金・条件（グレーの柵）が、すっと外れて消え、そのまま通れる */
    c_waive: C(`<path d="M8 132H152" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="96" y="72" width="8" height="60" rx="2" fill="${N}"/>
      <g class="an y-gate"><rect x="56" y="82" width="48" height="10" rx="3" fill="${L}"/>${COIN(80, 70, 9, G)}<rect x="54" y="100" width="22" height="16" rx="2" fill="${W}" stroke="${G}" stroke-width="1.5"/><path d="M58 106h14M58 111h10" stroke="${G}" stroke-width="1.5"/></g>
      <g class="an y-pass">${PS(30, 132, 1, B)}</g>
      <g class="an z-late">${AR(48, 146, 120, 146)}</g>`),
    /* dispatch：基地から、目的地（旗）に向けて、青がサッと送り出される */
    c_dispatch: C(`<rect x="6" y="56" width="26" height="76" fill="${N}"/><path d="M4 132H156" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M138 132V84" stroke="${N}" stroke-width="2.5"/><path d="M138 84H156L150 92H138Z" fill="${O}"/>
      <g class="an y-zip"><rect x="34" y="104" width="28" height="28" rx="3" fill="${B}"/></g>
      <g class="an y-speed"><path d="M70 110H92M64 118H96M72 126H90" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/></g>
      <g class="an k-on">${AR(40, 72, 128, 72)}</g>`),
    /* undergo：青がアーチ（手続き・検査・工事）をくぐり抜ける。左の足の前・右の足の後ろを通る重なりで「くぐる」を見せ、受けたしるし（チェック）がつく */
    c_undergo: C(`<path d="M6 120H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="58" y="66" width="10" height="54" fill="${N}"/>
      <rect ${v("k-mv", 96, 0)} x="12" y="92" width="28" height="28" rx="3" fill="${B}"/>
      <path d="M58 66Q80 46 102 66V120H92V72Q80 60 68 72Z" fill="${N}"/>
      <g class="an y-scan"><path d="M72 80l-6 -6M80 76V68M88 80l6 -6" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></g>
      <g class="an k-in2">${CHECK(136, 82, 9)}</g>`),
    /* fulfill：求められた形（点線の穴）に、ぴったりの形がはまって満たされる */
    c_fulfill: C(`<rect x="30" y="70" width="100" height="62" rx="4" fill="${PALE}" stroke="${N}" stroke-width="2.5"/>
      <path d="M56 70V96H72V84H88V96H104V70" fill="${W}" stroke="${G}" stroke-width="2" stroke-dasharray="4 3"/>
      <path ${v("k-mv", 0, 44)} d="M56 26V52H72V40H88V52H104V26Z" fill="${B}"/>
      <g class="an k-in2">${CHECK(126, 56, 10)}</g>`),
    /* procure：必要なもの（考え中の点線の箱）を、外から手に入れて手元にそろえる */
    c_procure: C(`<path d="M6 136H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>${PS(32, 136, 1.05, N)}
      <g class="an k-on"><circle cx="44" cy="84" r="3" fill="${W}" stroke="${G}" stroke-width="1.5"/><circle cx="52" cy="74" r="4.5" fill="${W}" stroke="${G}" stroke-width="1.5"/><ellipse cx="78" cy="48" rx="30" ry="22" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="68" y="38" width="20" height="20" rx="3" fill="none" stroke="${B}" stroke-width="2" stroke-dasharray="3 2.5"/></g>
      <rect ${v("k-mv", -76, 0)} x="136" y="114" width="22" height="22" rx="3" fill="${B}"/>
      <g class="an k-in2">${CHECK(96, 32, 8)}</g>
      <g class="an k-in">${AR(128, 104, 82, 104)}</g>`),
    /* commence：スタートの合図（▶）が出て、スタートの線から青が伸び始める */
    c_commence: C(`<path d="M34 80H150" stroke="${L}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>
      <rect x="22" y="52" width="10" height="56" rx="2" fill="${N}"/>
      <g class="an z-blink"><path d="M18 32L36 42L18 52Z" fill="${O}"/></g>
      <path class="an k-draw2" pathLength="300" d="M38 80H132" stroke="${B}" stroke-width="10" stroke-dasharray="300 320" stroke-linecap="round"/>`),

    /* ===== 名詞 ===== */
    /* applicant：紙を持って並び、申し込む人（先頭の青が箱に紙を入れる） */
    n_applicant: C(`<path d="M6 140H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="122" y="96" width="30" height="44" rx="3" fill="${N}"/><rect x="126" y="100" width="22" height="4" rx="2" fill="${W}" opacity=".7"/>
      ${PS(24, 140, 0.9, L)}<rect x="32" y="104" width="12" height="15" rx="1.5" fill="${W}" stroke="${G}" stroke-width="1.2"/>
      ${PS(56, 140, 0.9, L)}<rect x="64" y="104" width="12" height="15" rx="1.5" fill="${W}" stroke="${G}" stroke-width="1.2"/>
      ${PS(92, 140, 0.95, B)}
      <g ${v("k-mv", 28, -10)}><rect x="102" y="104" width="12" height="15" rx="1.5" fill="${W}" stroke="${N}" stroke-width="1.4"/><path d="M105 109h6M105 113h5" stroke="${G}" stroke-width="1.2"/></g>`),
    /* appliance：家で使う電気の機械（冷蔵庫・電子レンジ・洗濯機）とプラグ */
    n_appliance: C(`<path d="M6 136H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="12" y="40" width="40" height="96" rx="4" fill="${B}"/><path d="M12 76H52" stroke="${W}" stroke-width="2"/><rect x="44" y="50" width="3" height="16" rx="1.5" fill="${W}"/><rect x="44" y="84" width="3" height="20" rx="1.5" fill="${W}"/>
      <rect x="62" y="96" width="44" height="40" rx="4" fill="${B}"/><circle cx="84" cy="116" r="12" fill="${PALE}"/><circle cx="84" cy="116" r="6" fill="${P}"/><rect x="66" y="100" width="10" height="4" rx="2" fill="${W}"/>
      <rect x="114" y="60" width="36" height="26" rx="3" fill="${B}"/><rect x="118" y="64" width="20" height="18" rx="2" fill="${PALE}"/><circle cx="144" cy="69" r="2" fill="${W}"/><circle cx="144" cy="77" r="2" fill="${W}"/>
      <path d="M150 74Q158 92 140 100T128 120" fill="none" stroke="${N}" stroke-width="2"/><rect x="122" y="118" width="10" height="8" rx="1.5" fill="${N}"/><path d="M124 126v5M130 126v5" stroke="${N}" stroke-width="2"/>`),
    /* correspondence：2人の間を、手紙が1通ずつ行ったり来たりする（矢印ではなく手紙そのものが動く） */
    n_correspondence: C(`${PS(22, 146, 0.95, N)}${PS(138, 146, 0.95, "#5D6B86")}
      <g class="an y-env1">${ENV(34, 70, 26, W, B)}</g>
      <g class="an y-env2">${ENV(100, 70, 26, B, B)}<path d="M100 70L113 79.9L126 70" fill="none" stroke="${W}" stroke-width="1.6"/></g>
      <path d="M40 104H120" stroke="${L}" stroke-width="2" stroke-dasharray="3 4"/>`),
    /* supervisor：一段高い所から、人の仕事を見て管理する人（青）。oversee と同じ芯 */
    n_supervisor: C(`<rect x="10" y="66" width="40" height="80" fill="${PALE}" stroke="${N}" stroke-width="2"/>${PS(30, 66, 1.1, B)}
      <path d="M44 34L148 116V146H64Z" fill="${O}" fill-opacity=".1"/>
      ${[78, 104, 130].map(x => `${PS(x, 146, 0.7, L)}<rect x="${x - 9}" y="122" width="18" height="8" rx="1.5" fill="${G}"/>`).join("")}
      <path d="M6 146H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>`),
    /* headquarters：組織の中心になる大きな建物（青）。まわりの支店とつながる */
    n_headquarters: C(`<path d="M80 80L28 46M80 80L132 46M80 80L28 128M80 80L132 128" stroke="${L}" stroke-width="2.5"/>
      ${BLDG(62, 44, 36, 72, B)}<path d="M58 44H102V38H58Z" fill="${N}"/>
      ${[[16, 30], [120, 30], [16, 112], [120, 112]].map(([x, y]) => BLDG(x, y, 24, 28, L)).join("")}`),
    /* facility：ある目的のための建物・設備（運動・会議・駐車の場所が入っている） */
    n_facility: C(`<path d="M6 144H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="18" y="38" width="124" height="106" fill="${PALE}" stroke="${B}" stroke-width="4"/><path d="M12 38H148L134 22H26Z" fill="${B}"/>
      <rect x="28" y="52" width="48" height="36" rx="3" fill="${W}"/><rect x="38" y="68" width="28" height="4" rx="2" fill="${N}"/><rect x="34" y="62" width="6" height="16" rx="2" fill="${N}"/><rect x="64" y="62" width="6" height="16" rx="2" fill="${N}"/>
      <rect x="84" y="52" width="48" height="36" rx="3" fill="${W}"/><rect x="94" y="66" width="28" height="5" rx="2" fill="${N}"/><path d="M98 71v10M118 71v10" stroke="${N}" stroke-width="2.5"/><circle cx="96" cy="61" r="3" fill="${G}"/><circle cx="108" cy="61" r="3" fill="${G}"/><circle cx="120" cy="61" r="3" fill="${G}"/>
      <rect x="28" y="96" width="48" height="36" rx="3" fill="${W}"/>${TXT(52, 121, "P", 20, B)}
      <rect x="84" y="96" width="48" height="48" fill="${N}"/><path d="M108 96V144" stroke="${W}" stroke-width="2"/>`),
    /* lease：期間を決めて借りる。鍵が人に渡り、カレンダーが1枚ずつ進む（期間）。ゲージと時計はやめた */
    n_lease: C(`<path d="M6 120H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>${BLDG(10, 50, 40, 70, L)}${PS(132, 120, 1, N)}
      <g ${v("k-mv", 48, 14)}><circle cx="56" cy="80" r="7" fill="none" stroke="${B}" stroke-width="3.5"/><path d="M63 80H78M72 80v6M77 80v5" stroke="${B}" stroke-width="3.5" stroke-linecap="round"/></g>
      ${[[44, "y-c1"], [72, "y-c2"], [100, "y-c3"]].map(([x, k]) => `<g class="an ${k}"><rect x="${x}" y="130" width="22" height="22" rx="2" fill="${W}" stroke="${N}" stroke-width="1.8"/><rect x="${x}" y="130" width="22" height="6" fill="${B}"/><path d="M${x + 5} 141h12M${x + 5} 146h8" stroke="${L}" stroke-width="2"/></g>`).join("")}`),
    /* installment：全額を4つに分けて、決まった時ごとに1つずつ払い、最後に全部そろう */
    n_installment: C(`<rect x="16" y="52" width="128" height="34" rx="4" fill="none" stroke="${N}" stroke-width="2.5"/>
      ${[0, 1, 2].map(i => `<path d="M${48 + i * 32} 54V84" stroke="${G}" stroke-width="1.5" stroke-dasharray="3 3"/>`).join("")}
      ${[0, 1, 2, 3].map(i => `<g class="an y-s${i + 1}"><rect x="${19 + i * 32}" y="55" width="26" height="28" rx="2" fill="${B}"/>${COIN(32 + i * 32, 69, 8, W, B)}</g>`).join("")}
      <path d="M16 116H144" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>${[0, 1, 2, 3].map(i => `<path d="M${32 + i * 32} 110V122" stroke="${N}" stroke-width="2.5"/>`).join("")}
      <g class="an z-late">${CHECK(144, 40, 10)}</g>`),
    /* recipient：送られてきたもの（手紙）を受け取る人（青） */
    n_recipient: C(`<path d="M6 140H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>${PS(128, 140, 1.15, B)}
      <g ${v("k-mv", 72, 40)}>${ENV(14, 60, 28, W, N)}</g>
      <rect x="104" y="118" width="16" height="10" rx="4" fill="${SK}"/>`),
    /* malfunction：動いていた歯車が止まり、注意のマークと火花が出る（機械がうまく動かない） */
    n_malfunction: C(`<rect x="30" y="50" width="100" height="86" rx="6" fill="${PALE}" stroke="${N}" stroke-width="3"/><path d="M20 136H140" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>
      <g class="an y-gear" style="transform-origin:80px 93px;transform-box:view-box">${GEAR(80, 93, 22, B)}</g>
      <g class="an z-warn"><path d="M134 14L152 44H116Z" fill="${O}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M134 24V34" stroke="${W}" stroke-width="3" stroke-linecap="round"/><circle cx="134" cy="39" r="2" fill="${W}"/>
      <path d="M112 62l8 -4-2 8 8 -3M40 118l-8 3 3 -7-8 2" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>`),
    /* quota：1人ずつに決められた目標の量（旗までの点線の枠）を、青で積み上げていく */
    n_quota: C(`<path d="M6 140H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>${PS(34, 140, 1.05, N)}
      ${[0, 1, 2, 3, 4].map(i => `<rect x="76" y="${116 - i * 22}" width="36" height="20" rx="2" fill="none" stroke="${G}" stroke-width="1.8" stroke-dasharray="4 3"/>`).join("")}
      <path d="M118 28V140" stroke="${N}" stroke-width="2"/><path d="M118 28H140L134 36H118Z" fill="${O}"/><path d="M70 28H118" stroke="${O}" stroke-width="2" stroke-dasharray="4 3"/>
      ${[0, 1, 2, 3].map(i => `<rect class="an y-s${i + 1}" x="77" y="${117 - i * 22}" width="34" height="18" rx="2" fill="${B}"/>`).join("")}`),
    /* expertise：ある1つの分野の本だけが、高く積み上がっている（深く知っている）。下向きのグラフはやめた */
    n_expertise: C(`<path d="M6 136H154" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>${PS(28, 136, 1.05, N)}
      <rect x="56" y="104" width="10" height="32" rx="1.5" fill="${L}"/><rect x="69" y="108" width="10" height="28" rx="1.5" fill="${G}"/><rect x="82" y="102" width="10" height="34" rx="1.5" fill="${L}"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="an a-ac${Math.min(i + 1, 5)}" x="${102 + (i % 2) * 3}" y="${124 - i * 13}" width="44" height="12" rx="2" fill="${B}"/><path d="M${108 + (i % 2) * 3} ${130 - i * 13}h32" stroke="${W}" stroke-width="1.5" opacity=".6"/>`).join("")}`),
    /* refreshments：休憩に出る軽い飲み物とお菓子 */
    n_refreshments: C(`<rect x="14" y="104" width="132" height="10" rx="3" fill="${WOOD}"/><path d="M28 114V146M132 114V146" stroke="${WOOD}" stroke-width="6"/>
      <path d="M34 66H72L68 104H38Z" fill="${B}"/><path d="M72 74Q86 76 82 88Q78 96 70 94" fill="none" stroke="${B}" stroke-width="4"/>
      <g class="an y-steam"><path d="M44 58q-6 -8 0 -16M54 58q-6 -8 0 -16M64 58q-6 -8 0 -16" fill="none" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/></g>
      <ellipse cx="112" cy="102" rx="30" ry="5" fill="${W}" stroke="${G}" stroke-width="1.5"/>${[[100, 92], [118, 92], [109, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#D9A55C"/><circle cx="${x - 3}" cy="${y - 2}" r="1.4" fill="#7A4B20"/><circle cx="${x + 3}" cy="${y + 2}" r="1.4" fill="#7A4B20"/>`).join("")}`),

    /* ===== 形容詞（動かさない） ===== */
    /* efficient：同じスタートから同じゴール（旗）へ。グレーは遠回り（むだ）、青だけまっすぐ着く。同時に伸び始め、青だけ先に旗へ届く（12/16 本人の案で動きをつけた）。モノ・やり方・時間のどれにも当てはまる形 */
    a_efficient: C(`${bg}${[[24, 0], [60, 0], [100, 1], [138, 0]].map(([x, b]) => `<path d="M${x} 80V62" stroke="${N}" stroke-width="2.2" stroke-linecap="round"/><path d="M${x} 62h12l-4 5 4 5H${x}Z" fill="${O}"/>${b ? `<path class="an y-dfast" pathLength="300" stroke-dasharray="300 320" d="M${x} 130V82" stroke="${B}" stroke-width="4" stroke-linecap="round"/>` : `<path class="an y-dslow" pathLength="300" stroke-dasharray="300 320" d="M${x} 130q14 -6 8 -14t-14 -10 10 -12-8 -12" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}<circle cx="${x}" cy="134" r="5" fill="${b ? B : G}"/>`).join("")}${MARK(100)}`),
    /* extensive：4つの区画のうち、青だけ区画のほとんどに広がっている（範囲が広い） */
    a_extensive: C(`${bg}${[[10, [4], L], [46, [0], L], [86, [0, 1, 2, 3, 4, 5, 7], B], [124, [8], L]].map(([x, on, c]) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${x + (i % 3) * 10}" y="${84 + Math.floor(i / 3) * 10}" width="9" height="9" rx="1.5" fill="${on.includes(i) ? (c === B ? B : G) : W}" stroke="${on.includes(i) ? "none" : L}" stroke-width="1"/>`).join("")).join("")}<path d="M4 124H156" stroke="${G}" stroke-width="2"/>${MARK(100)}`),
    /* optional：グレーの3つは外せない（鍵つきのチェック）。青だけ、チェックを入れても外してもよい（入/切がくり返される） */
    a_optional: C(`${bg}${[10, 46, 124].map(x => `<rect x="${x}" y="90" width="28" height="28" rx="4" fill="${L}"/><path d="M${x + 7} 104l5 5 9 -10" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x + 21} 86v-4a4 4 0 0 1 8 0v4" fill="none" stroke="${N}" stroke-width="1.8"/><rect x="${x + 19}" y="85" width="12" height="9" rx="2" fill="${N}"/>`).join("")}
      <rect x="86" y="90" width="28" height="28" rx="4" fill="${W}" stroke="${B}" stroke-width="3"/><g class="an y-tog"><rect x="86" y="90" width="28" height="28" rx="4" fill="${B}"/><path d="M93 104l5 5 9 -10" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
      <path d="M4 128H156" stroke="${G}" stroke-width="2"/>${MARK(100)}`),
    /* competitive：ゴール（旗）に向かって並ぶ中で、青だけ先頭に出ている（ほかに負けない） */
    a_competitive: C(`${bg}<path d="M136 64V146" stroke="${N}" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M136 40V64" stroke="${N}" stroke-width="2.5"/><path d="M136 40H156L150 47H136Z" fill="${O}"/>
      ${[[0, 96], [1, 104], [2, 118], [3, 100]].map(([i, x]) => `<path d="M8 ${84 + i * 18}H152" stroke="${L}" stroke-width="1"/><circle cx="${x}" cy="${76 + i * 18}" r="7" fill="${i === 2 ? B : L}"/>`).join("")}${MARK(118)}`),

    /* ===== 接続副詞の記号 ===== */
    /* 合わせる（accordingly）：先にAの形が変わる（丸→四角）→ そのあとBも、Aに合わせて同じ形に変わる */
    j_accordingly: C(`<circle class="an y-fo1" cx="46" cy="84" r="22" fill="${N}"/><rect class="an y-fi1" x="24" y="62" width="44" height="44" rx="5" fill="${N}"/>${TXT(46, 140, "A", 16, N)}
      <circle class="an y-fo2" cx="114" cy="84" r="22" fill="${B}"/><rect class="an y-fi2" x="92" y="62" width="44" height="44" rx="5" fill="${B}"/>${TXT(114, 140, "B", 16, B)}`),

    /* ===== 動詞（場面） ===== */
    s_talks: S(`${room}<rect x="40" y="76" width="120" height="8" rx="2" fill="${WOOD}"/><path d="M52 84V104M148 84V104" stroke="${WOOD}" stroke-width="5"/>${PS(30, 104, 1, N)}${PS(170, 104, 1, "#5D6B86")}
      <rect x="84" y="56" width="32" height="20" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/><g class="an k-out">${TXT(100, 71, "$100", 11, G)}</g><g class="an k-in">${TXT(100, 71, "$80", 11, B)}</g>
      <g class="an y-bl">${BUB(40, 26, 30, 16, 36, 50)}${DOTS(55, 34)}</g><g class="an y-br">${BUB(130, 26, 30, 16, 164, 50)}${DOTS(145, 34)}</g>`),
    s_union: S(`${room}<rect x="40" y="78" width="120" height="8" rx="2" fill="${WOOD}"/>${PS(28, 104, 1, B)}${PS(150, 104, .8, "#5D6B86")}${PS(170, 104, .8, "#5D6B86")}${PS(190, 104, .8, "#5D6B86")}
      <circle cx="100" cy="40" r="14" fill="${W}" stroke="${N}" stroke-width="2"/><path d="M100 40V31M100 40h7" stroke="${N}" stroke-width="2" stroke-linecap="round"/>
      <g class="an y-bl">${BUB(42, 22, 30, 16, 36, 46)}${DOTS(57, 30)}</g><g class="an y-br">${BUB(126, 24, 30, 16, 156, 50)}${DOTS(141, 32)}</g>`),
    s_survey: S(`${room}<rect x="70" y="14" width="64" height="86" rx="4" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="92" y="9" width="20" height="9" rx="2" fill="${N}"/>
      ${[30, 50, 70].map((y, i) => `<rect x="80" y="${y}" width="10" height="10" rx="2" fill="none" stroke="${G}" stroke-width="1.5"/><rect x="96" y="${y + 3}" width="30" height="4" rx="2" fill="${L}"/><path class="an a-ac${i + 1}" d="M81 ${y + 5}l3 3 5 -6" fill="none" stroke="${B}" stroke-width="2.2" stroke-linecap="round"/>`).join("")}
      ${PS(36, 104, 1, N)}${PS(168, 104, 1, "#7C9A6B", "#C98F65")}`),
    s_interview: S(`${room}<rect x="8" y="18" width="40" height="86" fill="${N}"/><rect x="18" y="28" width="20" height="16" rx="2" fill="${W}"/>${TXT(28, 41, "B", 13, N)}
      <rect x="74" y="74" width="80" height="8" rx="2" fill="${WOOD}"/>${PS(96, 104, 1, "#33405E")}${PS(140, 104, 1, "#5D6B86")}
      <g class="an k-in">${BUB(106, 30, 34, 16, 104, 54)}${DOTS(123, 38)}</g>`),
    s_promotion: S(`${room}<rect x="88" y="10" width="40" height="18" rx="3" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="44" y="52" width="40" height="18" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/><rect x="132" y="52" width="40" height="18" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/>
      <path d="M108 28V40M64 40H152M64 40V52M152 40V52" fill="none" stroke="${G}" stroke-width="1.5"/>
      <g ${v("k-mv", 44, -42)}>${PS(64, 92, .75, B)}</g><g class="an k-in">${AR(76, 76, 104, 48, 3)}</g>`),
    s_ad: S(`${sky}<rect x="24" y="10" width="152" height="74" rx="4" fill="${W}" stroke="${N}" stroke-width="2.5"/><path d="M60 84V108M140 84V108" stroke="${N}" stroke-width="4"/>
      ${PS(70, 80, 1.2, "#33405E")}<path d="M110 30h16v6l4 6v34h-24V42l4-6Z" fill="${B}"/><rect x="108" y="50" width="20" height="12" fill="${W}" opacity=".85"/>
      <g class="an k-in"><path d="M146 26l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="${O}"/><path d="M152 64l2 4 4 .5-3 3 .7 4-3.7-2-3.7 2 .7-4-3-3 4-.5Z" fill="${O}"/></g>`),
    s_desk: S(`${room}<path d="M18 104V70L40 60L62 70V104Z" fill="${WOOD}" opacity=".55"/><path d="M18 70L40 80L62 70" fill="none" stroke="#8A6A48" stroke-width="1.5"/>
      <g ${v("k-mv", 40, -12)}><rect x="76" y="78" width="70" height="7" rx="2" fill="${WOOD}"/></g>
      <rect x="150" y="70" width="6" height="34" fill="#8A6A48"/><rect x="176" y="70" width="6" height="34" fill="#8A6A48"/>
      <g class="an k-in2">${CHECK(166, 40, 9)}</g>`),
    s_drill: S(`${room}<rect x="80" y="8" width="40" height="14" rx="3" fill="${N}"/><g class="an z-blink"><circle cx="100" cy="15" r="4" fill="#E5484D"/></g>
      ${[[20, 104], [180, 104], [40, 128], [160, 128]].map(([x, y], i) => `<g ${v("k-mv", (100 - x) * .55, -(y - 104) * .5)}>${PS(x, y, .8, i % 2 ? "#5D6B86" : B)}</g>`).join("")}
      <ellipse cx="100" cy="100" rx="38" ry="8" fill="${P}" opacity=".5"/>`),
    s_passport: S(`${room}<rect x="46" y="20" width="56" height="78" rx="5" fill="${B}"/><circle cx="74" cy="52" r="13" fill="none" stroke="${W}" stroke-width="2"/><path d="M61 52h26M74 39v26" stroke="${W}" stroke-width="1.5"/>
      <rect x="118" y="30" width="62" height="52" rx="4" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="118" y="30" width="62" height="12" fill="${N}"/>${TXT(149, 70, "2027", 13, G)}
      <g class="an k-out"><path d="M126 66l46 -14" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></g><g class="an k-in"><rect x="122" y="56" width="54" height="20" fill="${W}"/>${TXT(149, 72, "2037", 13, B)}</g>`),
    s_membership: S(`${room}<rect x="18" y="34" width="70" height="44" rx="6" fill="${B}"/><rect x="26" y="44" width="18" height="18" rx="9" fill="${W}" opacity=".8"/><rect x="50" y="48" width="30" height="5" rx="2.5" fill="${W}" opacity=".8"/><rect x="50" y="58" width="22" height="5" rx="2.5" fill="${W}" opacity=".6"/>
      ${["2026", "2027", "2028"].map((t, i) => `<g class="an y-s${i + 1}"><rect x="${102 + i * 32}" y="40" width="28" height="30" rx="3" fill="${W}" stroke="${N}" stroke-width="1.5"/>${TXT(116 + i * 32, 60, t.slice(2), 12, B)}${CHECK(124 + i * 32, 40, 6)}</g>`).join("")}`),
    s_fee: S(`${room}<rect x="20" y="66" width="160" height="38" fill="${N}"/>${PS(46, 66, .9, "#5D6B86")}
      <rect x="118" y="20" width="56" height="40" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/>${TXT(146, 38, "¥5,000", 11, G)}<rect x="126" y="46" width="40" height="4" rx="2" fill="${L}"/>
      <g class="an k-in"><path d="M120 40L172 32" stroke="${O}" stroke-width="3" stroke-linecap="round"/>${TXT(146, 56, "¥0", 13, B)}</g>`),
    s_requirement: S(`${room}<rect x="56" y="10" width="88" height="90" rx="4" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="66" y="20" width="50" height="7" rx="3" fill="${N}"/>
      ${[38, 54, 70].map((y, i) => `<circle cx="70" cy="${y + 3}" r="3" fill="${G}"/><rect x="78" y="${y}" width="${i === 1 ? 50 : 40}" height="6" rx="3" fill="${L}"/>`).join("")}
      <g class="an k-in"><path d="M64 57H136" stroke="${O}" stroke-width="3" stroke-linecap="round"/></g>${PS(28, 104, 1, B)}`),
    s_order: S(`${sky}<rect x="8" y="38" width="64" height="70" fill="${L}"/><path d="M4 38H76L66 26H14Z" fill="${G}"/><rect x="28" y="72" width="24" height="36" fill="${N}"/>
      <g class="an y-zip2"><rect x="80" y="74" width="54" height="28" rx="3" fill="${B}"/><rect x="134" y="82" width="20" height="20" rx="3" fill="${B}"/><rect x="138" y="85" width="11" height="8" rx="1.5" fill="${W}" opacity=".8"/><circle cx="96" cy="104" r="6" fill="${N}"/><circle cx="142" cy="104" r="6" fill="${N}"/></g>
      <circle cx="176" cy="30" r="12" fill="${W}" stroke="${N}" stroke-width="2"/><path d="M176 30V22M176 30h6" stroke="${N}" stroke-width="2" stroke-linecap="round"/>`),
    s_technician: S(`${sky}${BLDG(150, 34, 44, 74, L)}<rect x="164" y="84" width="16" height="24" fill="${N}"/>
      <g ${v("k-mv", 84, 0)}><rect x="12" y="76" width="56" height="26" rx="5" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="50" y="80" width="14" height="10" rx="2" fill="${PALE}"/><path d="M20 89h22" stroke="${B}" stroke-width="4"/><circle cx="26" cy="104" r="6" fill="${N}"/><circle cx="56" cy="104" r="6" fill="${N}"/></g>
      <g class="an k-in2">${PS(132, 108, .8, B)}</g>`),
    s_repairs: S(`${sky}${BLDG(60, 22, 80, 86, L)}<path d="M52 108V16M148 108V16M52 40H148M52 66H148M52 92H148" stroke="${O}" stroke-width="2.5"/>
      <g class="an k-in">${PS(76, 66, .55, N)}${PS(124, 92, .55, N)}</g>`),
    s_checkup: S(`${room}${PS(60, 104, 1.1, B)}${PS(146, 104, 1.1, W, SK)}<path d="M146 76v10" stroke="#E5484D" stroke-width="3"/><path d="M141 81h10" stroke="#E5484D" stroke-width="3"/>
      <g class="an k-in"><path d="M128 84Q100 96 76 86" fill="none" stroke="${N}" stroke-width="2"/><circle cx="74" cy="86" r="4" fill="${N}"/></g><rect x="150" y="18" width="36" height="44" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/><path d="M158 30h20M158 40h20M158 50h14" stroke="${L}" stroke-width="3"/>`),
    s_requirements: S(`${room}<rect x="70" y="10" width="76" height="90" rx="4" fill="${W}" stroke="${N}" stroke-width="2"/>
      ${[24, 46, 68].map((y, i) => `<rect x="80" y="${y}" width="12" height="12" rx="2" fill="none" stroke="${G}" stroke-width="1.5"/><rect x="98" y="${y + 4}" width="38" height="5" rx="2.5" fill="${L}"/><path class="an a-ac${i + 1}" d="M82 ${y + 6}l3 3 6 -7" fill="none" stroke="${B}" stroke-width="2.4" stroke-linecap="round"/>`).join("")}
      ${PS(36, 104, 1.05, B)}<g class="an z-late">${CHECK(160, 20, 10)}</g>`),
    s_orders: S(`${room}<rect x="20" y="64" width="160" height="10" rx="2" fill="${G}"/>
      ${[0, 1, 2, 3].map(i => `<g class="an a-ac${i + 1}"><rect x="${120 - i * 26}" y="44" width="22" height="20" rx="2" fill="${WOOD}" stroke="#8A6A48" stroke-width="1.2"/></g>`).join("")}
      ${PS(40, 104, .9, B)}${PS(160, 104, .9, B)}<rect x="10" y="10" width="44" height="28" rx="3" fill="${W}" stroke="${G}" stroke-width="1.5"/>${[0, 1, 2].map(i => `<rect x="16" y="${16 + i * 7}" width="32" height="3" rx="1.5" fill="${L}"/>`).join("")}`),
    s_supplies: S(`${sky}${BLDG(8, 40, 50, 68, B)}${[[110, 30], [146, 48], [176, 66]].map(([x, y]) => BLDG(x, y, 22, 108 - y, L)).join("")}
      ${[[60, 98], [70, 80], [62, 62]].map(([x, y], i) => `<g ${v("k-mv", 50 + i * 18, -10 + i * 6)}><rect x="${x}" y="${y}" width="14" height="10" rx="1.5" fill="${WOOD}" stroke="#8A6A48" stroke-width="1"/></g>`).join("")}`),
    s_equipment: S(`${room}<rect x="140" y="14" width="52" height="90" fill="${W}" stroke="${N}" stroke-width="2"/><path d="M166 26v16M158 34h16" stroke="#E5484D" stroke-width="4"/>
      <g ${v("k-mv", 70, 0)}><rect x="20" y="56" width="44" height="34" rx="3" fill="${B}"/><rect x="26" y="62" width="22" height="16" rx="2" fill="${PALE}"/><path d="M28 72l4-4 4 6 4-8 4 6" fill="none" stroke="${B}" stroke-width="1.5"/><path d="M16 90H68" stroke="${N}" stroke-width="3"/><circle cx="24" cy="98" r="5" fill="${N}"/><circle cx="60" cy="98" r="5" fill="${N}"/></g>`),
    s_ceremony: S(`${room}<rect x="20" y="70" width="160" height="12" fill="${N}"/><path d="M30 60H170" stroke="${N}" stroke-width="2"/>
      <circle cx="100" cy="30" r="16" fill="${W}" stroke="${N}" stroke-width="2.5"/><path d="M100 30V20M100 30L92 30" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>${TXT(100, 58, "10:00", 10, G)}
      <path d="M40 64H160" stroke="#E5484D" stroke-width="4"/><g class="an k-in"><path d="M96 58l8 12M104 58l-8 12" stroke="${N}" stroke-width="2"/></g>
      ${[40, 70, 130, 160].map(x => PS(x, 128, .7, "#5D6B86")).join("")}`),
    s_construction: S(`${sky}<path d="M150 108V22H112M150 22H186" fill="none" stroke="${O}" stroke-width="4"/><path class="an k-gy" d="M118 22V56" stroke="${N}" stroke-width="2"/>
      <rect x="20" y="74" width="100" height="34" fill="${L}"/><rect x="20" y="66" width="100" height="8" fill="${G}"/>
      <rect x="18" y="14" width="56" height="40" rx="3" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="18" y="14" width="56" height="10" fill="${B}"/>${TXT(46, 46, "APR", 13, B)}
      <g class="an k-in"><rect x="106" y="56" width="24" height="12" fill="${B}"/></g>`),
  };

  const V = (id, level, mean, core, parts, group, ex) => ({id, w: id, type: "verb", pos: "動", level, mean, core, parts, img: "c_" + id, group, ex});
  const Nn = (id, level, mean, en, ja) => ({id, w: id, type: "noun", pos: "名", level, mean, img: "n_" + id, ex: [{en, ja}]});
  const A = (id, level, mean, en, ja) => ({id, w: id, type: "adj", pos: "形", level, mean, img: "a_" + id, ex: [{en, ja}]});
  const words = [
    V("negotiate", 600, "交渉する", "やりとりを重ねて、お互いが受け入れられる所を探す", [["neg", "〜でない"], ["otiate", "ひま"]], "やりとり", [
      {en: "After two weeks of talks, we {negotiated} a lower price with the supplier.", ja: "2週間の話し合いのあと、私たちは仕入れ先と交渉して値下げにこぎつけた。", scene: "s_talks"},
      {en: "Ms. Kim will {negotiate} with the union about working hours.", ja: "キムさんは労働時間について組合と交渉する。", scene: "s_union"}]),
    V("conduct", 730, "行う、実施する", "決めた手順に沿って、物事を進めて行う", [["con", "共に"], ["duct", "導く"]], "形にする", [
      {en: "We will {conduct} a survey to find out what customers think.", ja: "お客様の考えを知るために、調査を行います。", scene: "s_survey"},
      {en: "The interviews will be {conducted} in Conference Room B.", ja: "面接は会議室Bで行われる。", scene: "s_interview"}]),
    V("promote", 600, "昇進させる、宣伝する", "前へ・上へと押し出す", [["pro", "前へ"], ["mote", "動かす"]], "広げる", [
      {en: "Mr. Tanaka was {promoted} to sales manager last month.", ja: "田中さんは先月、営業部長に昇進した。", scene: "s_promotion"},
      {en: "The company hired a famous actor to {promote} its new drink.", ja: "その会社は新しい飲み物を宣伝するために有名な俳優を起用した。", scene: "s_ad"}]),
    V("assemble", 730, "組み立てる、集まる", "ばらばらのものを、1つの形に組み合わせる", [["as", "〜へ"], ["semble", "いっしょに"]], "集める", [
      {en: "The desk comes in a box, and you have to {assemble} it yourself.", ja: "その机は箱で届くので、自分で組み立てる必要がある。", scene: "s_desk"},
      {en: "All staff {assembled} in the lobby for the fire drill.", ja: "避難訓練のため、全スタッフがロビーに集まった。", scene: "s_drill"}]),
    V("renew", 730, "更新する", "期限が来たものを、もう一度新しく続ける", [["re", "再び"], ["new", "新しい"]], "止める・続ける", [
      {en: "I need to {renew} my passport before it expires.", ja: "期限が切れる前にパスポートを更新しないといけない。", scene: "s_passport"},
      {en: "Your membership will be {renewed} automatically every year.", ja: "会員資格は毎年自動で更新されます。", scene: "s_membership"}]),
    V("waive", 860, "免除する、（権利を）放棄する", "本来かかる料金や条件を、取らずにおく", [["waive", "手放す"]], "渡す", [
      {en: "The hotel agreed to {waive} the cancellation fee.", ja: "ホテルはキャンセル料を免除することに同意した。", scene: "s_fee"},
      {en: "The company {waived} the experience requirement for this position.", ja: "会社はこの職の経験の条件を免除した。", scene: "s_requirement"}]),
    V("dispatch", 860, "発送する、派遣する", "目的地へ向けて、すぐに送り出す", [["dis", "離れて"], ["patch", "（足かせを外して）送る"]], "渡す", [
      {en: "We will {dispatch} your order within 24 hours.", ja: "ご注文の品は24時間以内に発送します。", scene: "s_order"},
      {en: "The company {dispatched} a repair technician to our office.", ja: "会社は修理の技術者を私たちの事務所に派遣した。", scene: "s_technician"}]),
    V("undergo", 860, "（検査・変化などを）受ける", "手続きや変化の中を、身をもって通り抜ける", [["under", "下で"], ["go", "進む"]], "形にする", [
      {en: "The building will {undergo} major repairs next year.", ja: "その建物は来年、大規模な修理を受ける。", scene: "s_repairs"},
      {en: "All new employees must {undergo} a medical check.", ja: "新入社員は全員、健康診断を受けなければならない。", scene: "s_checkup"}]),
    V("fulfill", 730, "（条件・注文などを）満たす、果たす", "求められた形に、ぴったり満たす", [["ful", "いっぱいに"], ["fill", "満たす"]], "形にする", [
      {en: "Applicants must {fulfill} all the requirements listed below.", ja: "応募者は以下の条件をすべて満たさなければならない。", scene: "s_requirements"},
      {en: "We are hiring more staff to {fulfill} the large number of orders.", ja: "大量の注文に応えるため、スタッフを増やしている。", scene: "s_orders"}]),
    V("procure", 860, "調達する、手に入れる", "必要なものを、外から手に入れてそろえる", [["pro", "前もって"], ["cure", "世話する"]], "渡す", [
      {en: "The purchasing department {procures} office supplies for all branches.", ja: "購買部が全支店の事務用品を調達している。", scene: "s_supplies"},
      {en: "The hospital is trying to {procure} more medical equipment.", ja: "その病院はもっと多くの医療機器を手に入れようとしている。", scene: "s_equipment"}]),
    V("commence", 860, "始まる、始める", "スタートの線から、物事が動き始める", [["com", "強く"], ["mence", "始める"]], "止める・続ける", [
      {en: "The ceremony will {commence} at 10 a.m.", ja: "式は午前10時に始まる。", scene: "s_ceremony"},
      {en: "Construction of the new station will {commence} in April and finish in 2028.", ja: "新しい駅の工事は4月に始まり、2028年に終わる。", scene: "s_construction"}]),
    Nn("applicant", 600, "応募者、申込者", "We received over 200 {applicants} for the sales position.", "営業職に200人を超える応募があった。"),
    Nn("appliance", 730, "家電製品", "The store sells kitchen {appliances} such as refrigerators and microwaves.", "その店は冷蔵庫や電子レンジなどのキッチン家電を売っている。"),
    Nn("correspondence", 860, "手紙・メールのやりとり", "Please keep copies of all {correspondence} with the client, including emails.", "メールを含め、顧客とのやりとりはすべて控えを残してください。"),
    Nn("supervisor", 600, "上司、監督者", "If you have a problem at work, talk to your {supervisor} first.", "仕事で困ったことがあれば、まず上司に相談してください。"),
    Nn("headquarters", 600, "本社、本部", "The company's {headquarters} is in Tokyo, but it has branches all over Asia.", "その会社の本社は東京にあるが、アジア中に支店がある。"),
    Nn("facility", 600, "施設、設備", "The new sports {facility} has a pool, a gym, and tennis courts.", "新しいスポーツ施設には、プールとジムとテニスコートがある。"),
    Nn("lease", 730, "賃貸契約、リース", "We signed a three-year {lease} for the new office.", "新しい事務所の3年契約の賃貸契約を結んだ。"),
    Nn("installment", 860, "分割払い（の1回分）", "You can pay for the car in twelve monthly {installments}.", "車の代金は月々12回の分割で払える。"),
    Nn("recipient", 730, "受取人", "Please write the {recipient}'s name and address on the package.", "荷物に受取人の名前と住所を書いてください。"),
    Nn("malfunction", 860, "故障、不具合", "The flight was delayed because of an engine {malfunction}.", "エンジンの故障で、便が遅れた。"),
    Nn("quota", 860, "割り当て、ノルマ", "Each salesperson has a monthly {quota} of 50 new customers.", "営業担当者には1人ずつ、毎月50件の新規顧客のノルマがある。"),
    Nn("expertise", 730, "専門知識、専門技術", "We need someone with {expertise} in web design.", "ウェブデザインの専門知識がある人が必要だ。"),
    Nn("refreshments", 730, "軽食、飲み物", "Light {refreshments} will be served during the break.", "休憩中に軽い飲み物とお菓子が出ます。"),
    {id: "efficient", w: "efficient", type: "adj", pos: "形", level: 600, mean: "効率のよい", img: "a_efficient", ex: [
      {en: "This new washing machine is more {efficient} — it uses less water and power.", ja: "この新しい洗濯機はもっと効率がいい。水も電気も少なくてすむ。"},
      {en: "We need a more {efficient} way to handle customer orders.", ja: "お客様の注文を処理する、もっと効率のよいやり方が必要だ。"},
      {en: "Online meetings are an {efficient} use of time for teams in different cities.", ja: "オンライン会議は、別々の都市にいるチームにとって、時間のむだのない使い方だ。"}]},
    A("extensive", 730, "広範囲にわたる、幅広い", "The library has an {extensive} collection of old maps from around the world.", "その図書館には世界中の古い地図が幅広くそろっている。"),
    A("optional", 730, "任意の、自由選択の", "Attending the dinner after the seminar is {optional}, so you can go home if you like.", "セミナー後の夕食会は自由参加なので、帰りたければ帰ってかまいません。"),
    A("competitive", 730, "他に負けない、競争力のある", "We offer {competitive} salaries and good benefits to attract talented workers.", "優秀な人を集めるため、他社に負けない給与と手厚い福利厚生を用意している。"),
    {id: "accordingly", w: "accordingly", type: "conj", pos: "副", level: 860, mean: "それに合わせて、したがって", rel: "合わせる", img: "j_accordingly", ex: [{en: "The meeting time has changed to 3 p.m. Please plan {accordingly}.", ja: "会議の時間が午後3時に変わりました。それに合わせて予定を立ててください。"}]},
  ];
  const cloze = {
    negotiate: [["reduce", "fluctuate", "attach"], ["convene", "reimburse", "fluctuate"]],
    conduct: [["relocate", "fluctuate", "reimburse"], ["attach", "withdraw", "fluctuate"]],
    promote: [["relocate", "inspect", "reimburse"], ["reimburse", "convene", "fluctuate"]],
    assemble: [["consolidate", "postpone", "reimburse"], ["delegate", "reimburse", "fluctuate"]],
    renew: [["fluctuate", "convene", "delegate"], ["terminate", "inspect", "attach"]],
    waive: [["attach", "convene", "fluctuate"], ["fluctuate", "attach", "relocate"]],
    dispatch: [["submit", "fluctuate", "convene"], ["reduce", "fluctuate", "accumulate"]],
    undergo: [["conduct", "fluctuate", "reimburse"], ["attach", "relocate", "fluctuate"]],
    fulfill: [["waive", "relocate", "fluctuate"], ["convene", "reimburse", "fluctuate"]],
    procure: [["fluctuate", "convene", "postpone"], ["reimburse", "fluctuate", "delegate"]],
    commence: [["postpone", "inspect", "attach"], ["reimburse", "attach", "verify"]],
    applicant: [["tenant", "outage", "brochure"]],
    appliance: [["deadline", "invoice", "inquiry"]],
    correspondence: [["inquiry", "attire", "outage"]],
    supervisor: [["personnel", "brochure", "deficit"]],
    headquarters: [["venue", "deadline", "refund"]],
    facility: [["amenity", "invoice", "consensus"]],
    lease: [["warranty", "agenda", "outage"]],
    installment: [["subscription", "attire", "venue"]],
    recipient: [["deficit", "outage", "agenda"]],
    malfunction: [["outage", "brochure", "consensus"]],
    quota: [["deadline", "attire", "venue"]],
    expertise: [["outage", "invoice", "venue"]],
    refreshments: [["amenity", "deadline", "inventory"]],
    efficient: [["durable", "confidential", "vacant"], ["fragile", "vacant", "defective"], ["adjacent", "urgent", "eligible"]],
    extensive: [["spacious", "urgent", "defective"]],
    optional: [["mandatory", "fragile", "adjacent"]],
    competitive: [["affordable", "vacant", "fragile"]],
    accordingly: [["consequently", "nevertheless", "furthermore"]],
  };
  /* 例文の訳で、その単語に当たる部分（青い下線） */
  const ul = {
    "negotiate#0": "交渉して", "negotiate#1": "交渉する", "conduct#0": "行います", "conduct#1": "行われる", "promote#0": "昇進した", "promote#1": "宣伝する",
    "assemble#0": "組み立てる", "assemble#1": "集まった", "renew#0": "更新し", "renew#1": "更新されます", "waive#0": "免除する", "waive#1": "免除した",
    "dispatch#0": "発送します", "dispatch#1": "派遣した", "undergo#0": "受ける", "undergo#1": "受けなければならない", "fulfill#0": "満たさなければならない", "fulfill#1": "応える",
    "procure#0": "調達している", "procure#1": "手に入れよう", "commence#0": "始まる", "commence#1": "始まり",
    "applicant#0": "応募", "appliance#0": "キッチン家電", "correspondence#0": "やりとり", "supervisor#0": "上司", "headquarters#0": "本社", "facility#0": "スポーツ施設",
    "lease#0": "賃貸契約", "installment#0": "分割", "recipient#0": "受取人", "malfunction#0": "故障", "quota#0": "ノルマ", "expertise#0": "専門知識", "refreshments#0": "軽い飲み物とお菓子",
    "efficient#0": "効率がいい", "efficient#1": "効率のよい", "efficient#2": "むだのない", "extensive#0": "幅広く", "optional#0": "自由参加", "competitive#0": "他社に負けない", "accordingly#0": "それに合わせて"
  };
  const order = ["negotiate", "appliance", "efficient", "promote", "headquarters", "conduct", "supervisor", "extensive", "renew", "facility", "assemble", "applicant", "optional", "waive", "correspondence", "fulfill", "lease", "accordingly", "undergo", "installment", "competitive", "dispatch", "recipient", "procure", "malfunction", "commence", "quota", "expertise", "refreshments"];
  return {img, words: order.map(id => words.find(w => w.id === id)), cloze, ul, rel: [
    {img: "j_accordingly", name: "合わせる", desc: "Aに合わせて、Bを変える", words: "accordingly　in line with that"}]};
})();
