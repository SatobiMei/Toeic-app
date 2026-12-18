/* ---- 12/18 追加30語（第5弾）：「絵づくりチェックリスト（12/16版）」に沿って描く ---- */
(function () {
  if (typeof document === "undefined" || document.getElementById("add5css")) return;
  const s = document.createElement("style"); s.id = "add5css";
  s.textContent = `
.x-stamp,.x-mark,.x-gate,.x-go,.x-arm,.x-hand,.x-tilt,.x-clear,.x-pass,.x-loop,.x-sw,.x-dim,.x-badge{animation-duration:3.4s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.x-stamp{animation-name:xstamp}@keyframes xstamp{0%{transform:translateY(-22px);opacity:0}8%{transform:translateY(-22px);opacity:1}28%,34%{transform:none}46%,85%{transform:translateY(-14px);opacity:1}100%{transform:translateY(-14px);opacity:0}}
.x-mark{animation-name:xmark}@keyframes xmark{0%,30%{opacity:0}34%,88%{opacity:1}100%{opacity:0}}
.x-gate{animation-name:xgate}@keyframes xgate{0%{transform:none;opacity:0}8%,40%{transform:none;opacity:1}54%,100%{transform:translateY(-26px);opacity:0}}
.x-go{animation-name:xgo}@keyframes xgo{0%{transform:none;opacity:0}8%,50%{transform:none;opacity:1}78%,88%{transform:translateX(var(--tx));opacity:1}100%{transform:translateX(var(--tx));opacity:0}}
.x-pass{animation-name:xpass}@keyframes xpass{0%{transform:none;opacity:0}8%,36%{transform:none;opacity:1}70%,86%{transform:translateX(var(--tx));opacity:1}100%{transform:translateX(var(--tx));opacity:0}}
.x-arm{transform-box:fill-box;transform-origin:left center;animation-name:xarm}@keyframes xarm{0%{transform:scaleX(.3);opacity:0}8%,14%{transform:scaleX(.3);opacity:1}36%,52%{transform:scaleX(1)}74%,88%{transform:scaleX(.3);opacity:1}100%{transform:scaleX(.3);opacity:0}}
.x-hand{animation-name:xhand}@keyframes xhand{0%{transform:translateX(var(--tx));opacity:0}8%,14%{transform:translateX(var(--tx));opacity:1}36%,52%{transform:none}74%,88%{transform:translateX(var(--tx));opacity:1}100%{transform:translateX(var(--tx));opacity:0}}
.x-tilt{transform-box:view-box;animation-name:xtilt}@keyframes xtilt{0%{transform:rotate(-12deg);opacity:0}8%,44%{transform:rotate(-12deg);opacity:1}64%,88%{transform:none;opacity:1}100%{transform:none;opacity:0}}
.x-clear{animation-name:xclear}@keyframes xclear{0%{transform:none;opacity:0}8%,14%{transform:none;opacity:1}34%,100%{transform:translate(var(--tx),var(--ty));opacity:0}}
.x-loop{animation-name:xloop}@keyframes xloop{0%{transform:none;opacity:0}8%{transform:none;opacity:1}24%{transform:translate(var(--ax),var(--ay))}40%,50%{transform:translate(var(--bx),var(--by))}66%{transform:translate(var(--cx),var(--cy))}82%,88%{transform:none;opacity:1}100%{transform:none;opacity:0}}
.x-sw{animation-name:xsw}@keyframes xsw{0%,34%{transform:translateX(var(--tx));opacity:0}42%{opacity:1}66%,88%{transform:none;opacity:1}100%{transform:none;opacity:0}}
.x-dim{animation-name:xdim}@keyframes xdim{0%{opacity:0}8%,44%{opacity:1}56%,100%{opacity:0}}
.x-badge{animation-name:xbadge}@keyframes xbadge{0%{transform:none;opacity:0}8%,18%{transform:none;opacity:1}50%,88%{transform:translate(var(--tx),var(--ty));opacity:1}100%{transform:translate(var(--tx),var(--ty));opacity:0}}
.x-o1,.x-o2,.x-o3,.x-stop{animation-duration:3.4s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.x-o1{animation-name:xo1}@keyframes xo1{0%{opacity:0}8%,22%{opacity:1}28%,100%{opacity:0}}
.x-o2{animation-name:xo2}@keyframes xo2{0%{opacity:0}8%,38%{opacity:1}44%,100%{opacity:0}}
.x-o3{animation-name:xo3}@keyframes xo3{0%{opacity:0}8%,54%{opacity:1}60%,100%{opacity:0}}
.x-stop{animation-name:xstop}@keyframes xstop{0%,36%{opacity:0}40%,52%{opacity:1}58%,100%{opacity:0}}
.x2-shake,.x2-trem,.x2-run,.x2-visit,.x2-bow,.x2-guide,.x2-against{animation-duration:3.4s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.x2-shake{animation-name:x2shake}@keyframes x2shake{0%,37%{transform:none}39%,43%,47%,51%{transform:translateX(1.6px)}41%,45%,49%{transform:translateX(-1.6px)}53%,100%{transform:none}}
.x2-trem{animation-name:x2trem}@keyframes x2trem{0%,37%{opacity:0}40%,54%{opacity:1}60%,100%{opacity:0}}
.x2-run{animation-name:x2run}@keyframes x2run{0%,36%{opacity:0}42%,66%{opacity:1}72%,100%{opacity:0}}
.x2-visit{animation-name:x2visit}@keyframes x2visit{0%,36%{opacity:0}40%,58%{opacity:1}66%,100%{opacity:0}}
.x2-bow{transform-box:view-box;animation-name:x2bow}@keyframes x2bow{0%,18%{transform:none}30%,44%{transform:rotate(28deg)}56%,100%{transform:none}}
.x2-guide{animation-name:x2guide}@keyframes x2guide{0%,54%{opacity:0}60%,88%{opacity:1}100%{opacity:0}}
.x2-against{animation-name:x2against;animation-timing-function:linear}@keyframes x2against{0%{transform:none;opacity:0}6%{transform:translate(-8px,0);opacity:1}26%{transform:translate(-38px,-5px)}48%{transform:translate(-70px,0)}70%{transform:translate(-102px,-5px)}92%{transform:translate(-132px,0);opacity:1}100%{transform:translate(-142px,0);opacity:0}}
.x2-flow{animation:x2flow 1.7s linear infinite}@keyframes x2flow{from{transform:none}to{transform:translateX(40px)}}
@media (prefers-reduced-motion: reduce){.an{animation:none!important}}`;
  document.head.appendChild(s);
})();

const ADD5 = (() => {
  const GRN = "#7C9A6B"; const B = "#2F5BEA", O = "#F08A24", N = "#1A2238", G = "#8A96AB", L = "#B8C1CE", P = "#9DB3E6", BG = "#E6ECF4", SK = "#E9B98F", W = "#FFFFFF", PALE = "#DCE4F0", WOOD = "#C9A77E", SL = "#5D6B86", RED = "#E5484D";
  const f = n => Math.round(n * 10) / 10;
  const HEAD = (x, y, a, w = 3, c = O) => { const h = 7, s = 0.6; return `<path d="M${f(x - h * Math.cos(a - s))} ${f(y - h * Math.sin(a - s))}L${x} ${y}L${f(x - h * Math.cos(a + s))} ${f(y - h * Math.sin(a + s))}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const AR = (x1, y1, x2, y2, w = 3, c = O) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>` + HEAD(x2, y2, Math.atan2(y2 - y1, x2 - x1), w, c);
  const PS = (cx, b, s, col, sk = SK) => `<path d="M${f(cx - 14 * s)} ${b}q0 ${f(-24 * s)} ${f(14 * s)} ${f(-24 * s)}q${f(14 * s)} 0 ${f(14 * s)} ${f(24 * s)}Z" fill="${col}"/><circle cx="${cx}" cy="${f(b - 34 * s)}" r="${f(9 * s)}" fill="${sk}"/>`;
  const COIN = (cx, cy, r, col = N, ink = W) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/><text x="${cx}" y="${f(cy + r * 0.42)}" text-anchor="middle" font-size="${f(r * 1.2)}" font-weight="700" fill="${ink}" font-family="sans-serif">¥</text>`;
  const CHECK = (cx, cy, r = 8, col = B) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/><path d="M${f(cx - r * .45)} ${cy}l${f(r * .3)} ${f(r * .3)} ${f(r * .55)} ${f(-r * .6)}" fill="none" stroke="${W}" stroke-width="${f(r * .25)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const TXT = (x, y, t, s = 12, c = N, w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="${w}" fill="${c}" font-family="sans-serif">${t}</text>`;
  const BUB = (x, y, w, h, tx, ty, col = W, st = G) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${col}" stroke="${st}" stroke-width="1.5"/><path d="M${tx - 4} ${y + h - 1}L${tx} ${ty}L${tx + 5} ${y + h - 1}" fill="${col}" stroke="${st}" stroke-width="1.5" stroke-linejoin="round"/><path d="M${tx - 3} ${y + h - 1.5}h7" stroke="${col}" stroke-width="2.5"/>`;
  const DOTS = (cx, cy, col = G) => [-6, 0, 6].map(d => `<circle cx="${cx + d}" cy="${cy}" r="2" fill="${col}"/>`).join("");
  const ENV = (x, y, w = 24, col = W, st = N) => `<rect x="${x}" y="${y}" width="${w}" height="${f(w * .66)}" rx="2" fill="${col}" stroke="${st}" stroke-width="1.6"/><path d="M${x} ${y}L${x + w / 2} ${f(y + w * .38)}L${x + w} ${y}" fill="none" stroke="${st}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const BLDG = (x, y, w, h, col, win = W) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/>`; for (let yy = y + 8; yy < y + h - 14; yy += 14) for (let xx = x + 6; xx < x + w - 8; xx += 12) s += `<rect x="${xx}" y="${yy}" width="6" height="6" fill="${win}" opacity=".7"/>`; return s; };
  const HOUSE = (x, b, w, h, fill, extra = "") => `<path d="M${x} ${b}V${b - h * 0.6}L${x + w / 2} ${b - h}L${x + w} ${b - h * 0.6}V${b}Z" fill="${fill}" ${extra}/>`;
  const HAND = (x, y, s = 1) => `<rect x="${f(x - 6 * s)}" y="${f(y - 5 * s)}" width="${f(13 * s)}" height="${f(10 * s)}" rx="${f(5 * s)}" fill="${SK}"/>`;
  const PAPER = (x, y, w, h, st = G, lines = L) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${W}" stroke="${st}" stroke-width="1.6"/>` + [0, 1, 2].filter(i => y + 7 + i * 7 < y + h - 3).map(i => `<rect x="${x + 4}" y="${y + 6 + i * 7}" width="${w - 8}" height="2.5" rx="1.2" fill="${lines}"/>`).join("");
  const GROUND = (y, x1 = 6, x2 = 154) => `<path d="M${x1} ${y}H${x2}" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>`;
  const C = svg => ({vb: "0 0 160 160", svg});
  const S = svg => ({vb: "0 0 200 130", svg});
  const room = `<rect width="200" height="130" fill="#DCE5F1"/><rect y="104" width="200" height="26" fill="#B9C6D8"/>`;
  const sky = `<rect width="200" height="130" fill="#DDEBF7"/><rect y="108" width="200" height="22" fill="#B9C6D8"/>`;
  const bg = `<rect width="160" height="160" fill="${BG}"/>`;
  const v = (k, x = 0, y = 0) => `class="an ${k}" style="--tx:${x}px;--ty:${y}px"`;
  const PHONE = (x, y, col = N, scr = P) => `<rect x="${x}" y="${y}" width="12" height="20" rx="2.5" fill="${col}"/><rect x="${x + 2}" y="${y + 3}" width="8" height="13" rx="1" fill="${scr}"/>`;
  const LAPTOP = (x, y, w = 56) => `<rect x="${x}" y="${y}" width="${w}" height="${f(w * .62)}" rx="3" fill="${N}"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${f(w * .62 - 8)}" rx="1.5" fill="${W}"/><path d="M${x - 6} ${f(y + w * .62 + 2)}H${x + w + 6}" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`;
  const FLAG = (x, b, h = 30, col = O) => `<path d="M${x} ${b}V${b - h}" stroke="${N}" stroke-width="2.5"/><path d="M${x} ${b - h}H${x + 18}L${x + 13} ${b - h + 7}H${x}Z" fill="${col}"/>`;
  const SHIELD = (cx, cy, s = 1, col = B) => `<path d="M${cx} ${f(cy - 16 * s)}L${f(cx + 13 * s)} ${f(cy - 11 * s)}V${f(cy + 1 * s)}Q${f(cx + 13 * s)} ${f(cy + 12 * s)} ${cx} ${f(cy + 17 * s)}Q${f(cx - 13 * s)} ${f(cy + 12 * s)} ${f(cx - 13 * s)} ${f(cy + 1 * s)}V${f(cy - 11 * s)}Z" fill="${col}"/>`;
  const WARN = (cx, b, s = 1) => `<path d="M${cx} ${f(b - 26 * s)}L${f(cx + 15 * s)} ${b}H${f(cx - 15 * s)}Z" fill="${O}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M${cx} ${f(b - 18 * s)}V${f(b - 9 * s)}" stroke="${W}" stroke-width="${f(3 * s)}" stroke-linecap="round"/><circle cx="${cx}" cy="${f(b - 4.5 * s)}" r="${f(1.7 * s)}" fill="${W}"/>`;
  const GEAR = (cx, cy, r, col) => { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r : r * 1.28; d += (i ? "L" : "M") + f(cx + rr * Math.cos(a)) + " " + f(cy + rr * Math.sin(a)); } return `<path d="${d}Z" fill="${col}"/><circle cx="${cx}" cy="${cy}" r="${f(r * .4)}" fill="${W}"/>`; };
  /* 名札のバッジ（人のマーク＋チェック）：endorse で使う */
  const BADGE = (cx, cy, r = 13) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}" stroke="${N}" stroke-width="2"/><circle cx="${cx}" cy="${f(cy - r * .3)}" r="${f(r * .22)}" fill="${N}"/><path d="M${f(cx - r * .38)} ${f(cy + r * .38)}q0 ${f(-r * .42)} ${f(r * .38)} ${f(-r * .42)}q${f(r * .38)} 0 ${f(r * .38)} ${f(r * .42)}Z" fill="${N}"/>${CHECK(f(cx + r * .72), f(cy + r * .62), f(r * .42))}`;

  /* comply の形（決まりの形） */
  const SH = (x, b, w, a) => `<path d="M${x} ${b}V${f(b - w * .7)}H${f(x + w / 3)}V${f(b - w * .92)}H${f(x + w * 2 / 3)}V${f(b - w * .7)}H${x + w}V${b}Z" ${a}/>`;
  const img = {
    /* ===== 動詞（コアイメージ） ===== */
    /* acknowledge：届いたもの（封筒）を受け取り、「受け取ったよ」とチェックの吹き出しで相手に示す */
    c_acknowledge: C(`${GROUND(146)}${PS(26, 146, 0.95, SL)}${PS(132, 146, 1.05, B)}
      <g ${v("k-mv", 70, 0)}>${ENV(34, 112, 24, W, N)}</g>
      <g class="an k-in2">${BUB(40, 40, 64, 34, 96, 96, W, B)}${ENV(52, 49, 22, W, N)}${CHECK(88, 57, 9)}</g>`),
    /* authorize：一段高い所の人がハンコを押すと、閉じていた門が開き、青が進めるようになる */
    c_authorize: C(`${GROUND(146)}<rect x="110" y="64" width="44" height="82" fill="${PALE}" stroke="${N}" stroke-width="2"/>${PS(132, 64, 0.95, N)}
      ${PAPER(84, 66, 22, 28)}<g class="an x-mark"><circle cx="95" cy="86" r="6" fill="none" stroke="${B}" stroke-width="2.5"/></g>
      <g class="an x-stamp"><rect x="89" y="48" width="12" height="10" rx="2" fill="${N}"/><rect x="92" y="40" width="6" height="9" rx="2" fill="${N}"/></g>
      <rect x="60" y="104" width="6" height="42" fill="${N}"/>
      <g class="an x-gate"><rect x="66" y="112" width="38" height="6" rx="2" fill="${G}"/></g>
      <g ${v("x-go", 70, 0)}>${PS(30, 146, 0.95, B)}</g>`),
    /* restore：欠けてグレーになった形が、元の形（点線）どおりに埋まって、青い形に戻る */
    c_restore: C(`<rect x="44" y="44" width="72" height="72" rx="8" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="5 4"/>
      <g class="an y-fo2"><path d="M52 44H86L74 64L88 78L70 96L80 116H52A8 8 0 0 1 44 108V52A8 8 0 0 1 52 44Z" fill="${L}"/><path d="M86 44L74 64L88 78L70 96L80 116" fill="none" stroke="${G}" stroke-width="2" stroke-linejoin="round"/></g>
      <g class="an y-fi2"><rect x="44" y="44" width="72" height="72" rx="8" fill="${B}"/></g>`),
    /* accompany：主になる人（紺）が進むのに、青い人がすぐ横にぴったり付いていっしょに進む */
    c_accompany: C(`${GROUND(140)}
      <g ${v("k-mv", 62, 0)}>${PS(22, 140, 1.0, B)}${PS(46, 140, 1.05, N)}</g>
      <g class="an k-on">${AR(20, 58, 112, 58)}</g>`),
    /* refrain：押したいボタン（吹き出し）に手が伸びるが、手前で止まり、ぷるぷる震えながらがまんして引っこめる */
    c_refrain: C(`${GROUND(144)}${PS(34, 144, 1.15, B)}
      <g class="an k-on">${BUB(16, 30, 44, 40, 34, 92, W, G)}<rect x="27" y="54" width="22" height="8" rx="2" fill="${N}"/><path d="M30 54a8 8 0 0 1 16 0Z" fill="${O}"/></g>
      <rect x="118" y="124" width="34" height="20" rx="3" fill="${N}"/><path d="M122 124a13 13 0 0 1 26 0Z" fill="${O}"/><rect x="120" y="121" width="30" height="5" rx="2.5" fill="${SL}"/>
      <g class="an x2-shake"><rect class="an x-arm" x="42" y="118" width="54" height="7" rx="3.5" fill="${B}"/>
      <g ${v("x-hand", -38, 0)}>${HAND(98, 121.5, 1.1)}</g></g>
      <g class="an x2-trem"><path d="M93 110q4 -4 8 0M93 133q4 4 8 0" fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round"/><path d="M50 96q4 6 0 9q-4 -3 0 -9Z" fill="#8EC3F0"/></g>`),
    /* enroll：外にいた人が枠（講座・グループ）の中に入り、名簿の空いていた行に名前が入る */
    c_enroll: C(`<rect x="44" y="70" width="70" height="70" rx="6" fill="${PALE}" stroke="${N}" stroke-width="2.5"/>
      ${PS(58, 132, .7, L)}${PS(100, 132, .7, L)}
      <g ${v("k-mv", 61, 0)}>${PS(18, 132, .7, B)}</g>
      <rect x="122" y="70" width="32" height="44" rx="2" fill="${W}" stroke="${N}" stroke-width="1.8"/>${[0, 1].map(i => `<rect x="127" y="${78 + i * 9}" width="22" height="4" rx="2" fill="${G}"/>`).join("")}
      <rect x="127" y="96" width="22" height="4" rx="2" fill="none" stroke="${L}" stroke-width="1" stroke-dasharray="2 2"/><g class="an k-in2"><rect x="127" y="96" width="22" height="4" rx="2" fill="${B}"/></g>`),
    /* endorse：人が青い品物に手を向けて「これ、いいよ」（グッドの吹き出し）とすすめると、まわりの人が品物に集まってくる */
    c_endorse: C(`${GROUND(144)}${PS(30, 144, 1.1, N)}
      <g class="an k-on">${BUB(8, 30, 44, 40, 26, 94, W, N)}<rect x="16" y="51" width="5" height="12" rx="1.5" fill="${B}"/><rect x="23" y="49" width="17" height="15" rx="4" fill="${B}"/><rect x="23" y="38" width="8" height="15" rx="4" fill="${B}"/><path d="M32 54h7M32 59h7" stroke="${W}" stroke-width="1.5" stroke-linecap="round"/></g>
      <rect x="82" y="88" width="40" height="56" rx="4" fill="${B}"/>
      <path d="M42 124L66 114" stroke="${N}" stroke-width="7" stroke-linecap="round"/><ellipse cx="71" cy="112" rx="7" ry="3.5" fill="${SK}" transform="rotate(-22 71 112)"/>
      <g ${v("x-go", -18, 0)}>${PS(148, 144, .7, L)}</g><g ${v("x-go", -10, 0)}>${PS(136, 144, .6, L)}</g>`),
    /* comply：掲示板に貼られた決まりの形に、ほかのみんなはもう合わせている。丸かった青も形を変えて、空いた枠にぴったり収まる */
    c_comply: C(`<path d="M32 70V148" stroke="${SL}" stroke-width="4" stroke-linecap="round"/><rect x="8" y="12" width="48" height="60" rx="3" fill="${W}" stroke="${N}" stroke-width="2.5"/><circle cx="14" cy="18" r="2.2" fill="${N}"/><circle cx="50" cy="18" r="2.2" fill="${N}"/>
      ${SH(18, 48, 28, `fill="none" stroke="${N}" stroke-width="2"`)}<rect x="16" y="54" width="32" height="3" rx="1.5" fill="${L}"/><rect x="16" y="61" width="24" height="3" rx="1.5" fill="${L}"/>
      ${SH(62, 146, 28, `fill="${L}"`)}${SH(94, 146, 28, `fill="${L}"`)}
      ${SH(126, 146, 28, `fill="${W}" stroke="${G}" stroke-width="2" stroke-dasharray="4 3"`)}
      <g class="an y-fo2"><circle ${v("k-mv", 30, 58)} cx="110" cy="72" r="13" fill="${B}"/></g>
      <g class="an y-fi2">${SH(126, 146, 28, `fill="${B}"`)}</g>
      <g class="an z-late">${CHECK(150, 104, 8)}</g>`),
    /* substitute：入っていたもの（グレー）が抜け、同じ場所に別のもの（青）が代わりに入る */
    c_substitute: C(`<rect x="50" y="60" width="60" height="60" rx="6" fill="${W}" stroke="${N}" stroke-width="2.5"/>
      <g class="an y-gate"><rect x="62" y="72" width="36" height="36" rx="4" fill="${L}"/></g>
      <g ${v("x-sw", 70, 0)}><circle cx="80" cy="90" r="19" fill="${B}"/></g>
      <g class="an k-in">${AR(146, 90, 120, 90)}</g>`),
    /* outsource：会社（太い壁）の中にあった仕事（青い箱）を、壁の外の別の会社へ出す */
    c_outsource: C(`${GROUND(140)}<rect x="10" y="50" width="62" height="90" fill="${PALE}" stroke="${N}" stroke-width="5"/><path d="M6 50L41 28L76 50" fill="none" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="72" y="112" width="5" height="28" fill="${BG}"/>${BLDG(116, 76, 36, 64, L)}
      ${PS(24, 140, .7, SL)}
      <g ${v("k-mv", 86, 0)}><rect x="38" y="116" width="22" height="22" rx="3" fill="${B}"/></g>
      <g class="an k-on">${AR(56, 66, 128, 66)}</g>`),

    /* ===== 名詞 ===== */
    /* incentive：止まっている人。ゴール（旗の点線）の先にごほうび（プレゼント）が置かれると、それに向かって進み始める */
    n_incentive: C(`${GROUND(140)}<path d="M112 92V140" stroke="${G}" stroke-width="2" stroke-dasharray="4 4"/>${FLAG(112, 92, 24, O)}
      <g class="an y-s2"><rect x="122" y="112" width="30" height="28" rx="3" fill="${B}"/><rect x="118" y="104" width="38" height="10" rx="2" fill="${B}"/><path d="M137 104V140" stroke="${W}" stroke-width="3"/><path d="M137 104q-10 -12 -14 -4q2 6 14 4q10 -12 14 -4q-2 6 -14 4" fill="none" stroke="${B}" stroke-width="3"/>
        <path d="M124 92l4 -6M140 84v-8M156 92l-4 -6" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></g>
      <g ${v("x-pass", 62, 0)}>${PS(30, 140, 1, N)}
        <g class="an x2-run"><path d="M2 114h8M0 122h8M4 130h6" stroke="${G}" stroke-width="2.5" stroke-linecap="round"/></g></g>`),
    /* compensation：天秤の片側（使った時間・失ったもの）に、青いお金が置かれて、つり合う */
    n_compensation: C(`${GROUND(146)}${PS(80, 146, 1.2, N)}<rect x="66" y="122" width="28" height="8" rx="3" fill="${SK}"/>
      ${[[40, "x-o1", "y-s2"], [80, "x-o2", "y-s3"], [120, "x-o3", "y-s4"]].map(([x, o, i]) => `<g class="an ${o}"><circle cx="${x}" cy="50" r="15" fill="${W}" stroke="${G}" stroke-width="2.5"/><path d="M${x} 50V41M${x} 50h7" stroke="${G}" stroke-width="2.5" stroke-linecap="round"/></g><g class="an ${i}">${COIN(x, 50, 15, B)}</g>`).join("")}`),
    /* asset：人が、自分の持ち物（建物・書類）を両腕で後ろから回してだきかかえている。持ち物から¥が生まれてくる */
    n_asset: C(`${PS(80, 146, 1.2, N)}
      <path d="M68 122C44 112 18 126 26 134" fill="none" stroke="${SK}" stroke-width="6" stroke-linecap="round"/><path d="M92 122C116 112 142 126 134 134" fill="none" stroke="${SK}" stroke-width="6" stroke-linecap="round"/>
      ${BLDG(32, 94, 30, 52, B)}<rect x="98" y="112" width="30" height="34" rx="2" fill="${B}"/><path d="M103 120h20M103 127h20M103 134h14" stroke="${W}" stroke-width="2"/>
      <circle cx="31" cy="133" r="4.5" fill="${SK}"/><circle cx="129" cy="133" r="4.5" fill="${SK}"/>
      ${GROUND(146)}
      <g class="an y-steam">${COIN(47, 78, 7, O)}</g><g class="an y-steam" style="animation-delay:-1.7s">${COIN(113, 96, 7, O)}</g>`),
    /* clearance：道をふさいでいたもの（グレーの箱）がどけられ、空いた道を青が通っていく */
    n_clearance: C(`<rect x="0" y="92" width="160" height="40" fill="${PALE}"/><path d="M0 92H160M0 132H160" stroke="${N}" stroke-width="2.5"/>
      ${[[66, 98, 30, 22], [90, 104, 30, 30], [74, 110, 34, 32]].map(([x, y, tx, ty]) => `<g ${v("x-clear", tx, ty)}><rect x="${x}" y="${y}" width="22" height="22" rx="2" fill="${G}" stroke="${L}" stroke-width="1.5"/></g>`).join("")}
      <g ${v("x-pass", 110, 0)}><rect x="10" y="100" width="24" height="24" rx="3" fill="${B}"/></g>`),
    /* excursion：人が、楽しい所（観覧車）まで出かけ、少し遊んで、また戻ってくる短い外出 */
    n_excursion: C(`${GROUND(140)}<path d="M102 140L120 84L138 140" fill="none" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="120" cy="84" r="28" fill="none" stroke="${N}" stroke-width="2.5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4, x = f(120 + 28 * Math.cos(a)), y = f(84 + 28 * Math.sin(a)); return `<path d="M120 84L${x} ${y}" stroke="${G}" stroke-width="1.5"/><rect x="${f(x - 5)}" y="${f(y - 2)}" width="10" height="9" rx="2.5" fill="${[O, B, P, GRN][i % 4]}"/>`; }).join("")}<circle cx="120" cy="84" r="4" fill="${N}"/>
      <g class="an x2-visit"><path d="M84 74l-5 -5M94 66v-8M76 88h-7" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/></g>
      <g class="an k-fetch" style="--tx:54px;--ty:0px">${PS(26, 140, .85, B)}</g>`),
    /* commission：売れた分のお金の山から、取り分（青い1枚）が、売った人に渡る */
    n_commission: C(`${GROUND(146)}${PS(140, 146, 1.05, N)}
      <circle cx="54" cy="96" r="34" fill="${L}"/>${TXT(46, 104, "¥", 22, W)}
      <g ${v("k-mv", 30, 8)}><path d="M58 92L90 78A34 34 0 0 1 90 106Z" fill="${B}"/>${TXT(80, 97, "%", 12, W)}</g>`),
    /* outlet：入れ物の中にあるもの（青）が、1つの口から外へ出ていく */
    n_outlet: C(`<rect x="14" y="44" width="80" height="80" rx="6" fill="${PALE}" stroke="${N}" stroke-width="3"/><rect x="91" y="74" width="6" height="22" fill="${PALE}"/><path d="M94 74H108M94 96H108" stroke="${N}" stroke-width="3" stroke-linecap="round"/>
      ${[[34, 64], [56, 100], [40, 98], [66, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${B}" opacity=".55"/>`).join("")}
      ${[["y-p1", 66], ["y-p2", 52], ["y-p3", 38]].map(([k, d]) => `<g class="an ${k}" style="--tx:${d}px;--ty:0px"><circle cx="${86}" cy="85" r="7" fill="${B}"/></g>`).join("")}
      <g class="an k-on">${AR(112, 62, 148, 62)}</g>`),
    /* banquet：大勢を招いて、正式に食事をふるまう会（長いテーブルに料理と人） */
    n_banquet: C(`<path d="M62 18H98M80 18V28" stroke="${N}" stroke-width="2"/><path d="M64 36Q80 24 96 36" fill="none" stroke="${G}" stroke-width="2"/>${[66, 80, 94].map(x => `<circle cx="${x}" cy="38" r="3" fill="${G}"/>`).join("")}
      ${[22, 48, 74, 100, 126].map(x => PS(x + 6, 100, .75, x === 74 ? N : SL)).join("")}
      <rect x="8" y="98" width="144" height="12" rx="2" fill="${W}" stroke="${B}" stroke-width="2.5"/><rect x="8" y="108" width="144" height="26" fill="${B}"/>
      ${[20, 48, 76, 104, 132].map(x => `<ellipse cx="${x + 8}" cy="98" rx="9" ry="3" fill="${L}"/>`).join("")}<path d="M44 92h20v6H44z" fill="${WOOD}"/><path d="M98 90q8 -6 16 0v8h-16z" fill="${WOOD}"/>`),
    /* manuscript：本や記事になる前の、書いたもの（手書きの紙の束）。矢印の先に、あとでできる本（うすく） */
    n_manuscript: C(`<rect x="12" y="36" width="64" height="90" rx="2" fill="${W}" stroke="${N}" stroke-width="1.5" transform="rotate(-4 44 81)"/><rect x="8" y="32" width="64" height="90" rx="2" fill="${W}" stroke="${B}" stroke-width="2.5"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path class="an k-draw" pathLength="300" stroke-dasharray="300 320" d="M16 ${48 + i * 12}q5 -4 10 0t10 0t10 0t10 0t8 0" fill="none" stroke="${B}" stroke-width="1.8" stroke-linecap="round"/>`).join("")}
      <path d="M62 120L84 92" stroke="${N}" stroke-width="5" stroke-linecap="round"/><path d="M62 120l-3 6 6 -3" fill="${N}"/>
      <g class="an k-in">${AR(84, 66, 106, 66)}</g>
      <g class="an k-in2" opacity=".55"><path d="M116 44H148V96H116Z" fill="${G}"/><path d="M116 44h7V96h-7Z" fill="${SL}"/><path d="M148 46h4V98H118V96H148Z" fill="${W}" stroke="${L}" stroke-width="1"/><rect x="127" y="56" width="16" height="10" rx="1.5" fill="${W}"/></g>`),
    /* utilities：家に、電気・ガス（炎）・水（しずく）がつながっている。その料金（¥） */
    n_utilities: C(`${GROUND(140)}${HOUSE(84, 140, 64, 64, N)}<rect x="106" y="112" width="20" height="28" fill="${W}" opacity=".85"/>${COIN(140, 60, 10, G)}
      <path d="M38 46H70V100H84M38 84H66V112H84M38 122H84" fill="none" stroke="${L}" stroke-width="3"/>
      <path d="M26 34L18 48H26L22 60L34 42H26L30 34Z" fill="${B}"/>
      <path d="M26 72Q16 84 22 92Q26 98 30 92Q36 84 26 72Z" fill="${B}"/><path d="M26 84Q22 89 25 93Q29 91 26 84Z" fill="${W}"/>
      <path d="M26 110Q16 122 18 128A8 8 0 0 0 34 128Q36 122 26 110Z" fill="${B}"/>`),
    /* precaution：悪いこと（注意の三角）が起きる前に、人が手前に先に青い盾を立てておく */
    n_precaution: C(`${GROUND(140)}${PS(26, 140, 1.05, N)}${WARN(132, 140, 1.15)}
      <g class="an k-dn">${SHIELD(76, 114, 1.4)}</g>`),
    /* subsidiary：大きな親会社（紺）の下に線でつながる、別の小さな会社（青） */
    n_subsidiary: C(`${BLDG(56, 14, 48, 62, N)}<path d="M80 76V96M38 96H122M38 96V108M122 96V108" stroke="${L}" stroke-width="3" fill="none"/>
      ${BLDG(22, 108, 32, 40, B)}${BLDG(106, 108, 32, 40, L)}${GROUND(148, 10, 150)}`),

    /* ===== 形容詞（動かさない。4つ並べて、その1つだけ青） ===== */
    /* inclement：4つの空のうち、青の空だけ、外に出にくいほどの雨と強い風 */
    a_inclement: C(`${bg}${[6, 44, 82, 120].map((x, i) => `<rect x="${x}" y="40" width="34" height="76" rx="4" fill="${i === 2 ? "#C9D3E6" : W}" stroke="${i === 2 ? B : L}" stroke-width="2"/><rect x="${x}" y="104" width="34" height="12" fill="${i === 2 ? P : PALE}"/>`).join("")}
      <circle cx="23" cy="60" r="8" fill="${L}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4; return `<path d="M${f(23 + 11 * Math.cos(a))} ${f(60 + 11 * Math.sin(a))}L${f(23 + 14 * Math.cos(a))} ${f(60 + 14 * Math.sin(a))}" stroke="${L}" stroke-width="1.5"/>`; }).join("")}
      <ellipse cx="61" cy="60" rx="11" ry="6" fill="${L}"/><circle cx="133" cy="58" r="6" fill="${L}"/><ellipse cx="142" cy="64" rx="9" ry="5" fill="${L}"/>
      <ellipse cx="99" cy="56" rx="14" ry="8" fill="${N}"/>${[88, 94, 100, 106, 112].map(x => `<path d="M${x} 68l-5 14" stroke="${B}" stroke-width="2" stroke-linecap="round"/>`).join("")}<path d="M102 62l-4 8h5l-3 8" fill="none" stroke="#FFD66B" stroke-width="2" stroke-linejoin="round"/>
      <path d="M92 104q2 -10 10 -14" fill="none" stroke="${N}" stroke-width="2.5"/><path d="M102 90l8 -2M101 94l7 2" stroke="${GRN}" stroke-width="3" stroke-linecap="round"/>
      ${[[12, 104], [50, 104], [126, 104]].map(([x, b]) => `<path d="M${x + 11} ${b}v-12" stroke="${N}" stroke-width="2"/><circle cx="${x + 11}" cy="${b - 14}" r="4" fill="${GRN}"/>`).join("")}`),
    /* lucrative：4つの店（箱）のうち、青からだけ、入ってくるお金が山盛り */
    a_lucrative: C(`${bg}${[[8, 1], [46, 1], [84, 6], [122, 2]].map(([x, n], i) => { const c = i === 2 ? B : L, cc = i === 2 ? B : G; return `<rect x="${x}" y="100" width="30" height="24" rx="2" fill="${c}"/><path d="M${x - 2} 100h34l-4 -8h-26z" fill="${i === 2 ? N : G}"/>` + Array.from({length: n}, (_, k) => `<ellipse cx="${x + 15}" cy="${86 - k * 6}" rx="10" ry="4" fill="${cc}" stroke="${BG}" stroke-width="1.5"/>`).join(""); }).join("")}
      ${[[86, 28], [99, 22], [112, 28]].map(([x, y]) => AR(x, y, x + (99 - x) * .3, y + 18, 2.5)).join("")}${TXT(99, 18, "¥", 12, B)}
      <path d="M4 124H156" stroke="${G}" stroke-width="2"/>`),
    /* meticulous：お手本の円（点線）をなぞった線。グレーはずれ、青だけ細かい目盛りまでぴったり */
    a_meticulous: C(`${bg}${[6, 44, 82, 120].map((x, i) => { const blue = i === 2; let r = `<rect x="${x}" y="52" width="34" height="62" rx="2" fill="${W}" stroke="${blue ? B : L}" stroke-width="2"/>`;
      const miss = [[1, 4], [2], [0, 3, 5]][i > 2 ? 2 : i];
      for (let k = 0; k < 6; k++) { const bx = x + 6, by = 58 + k * 9; r += `<rect x="${bx}" y="${by}" width="6" height="6" rx="1" fill="none" stroke="${blue ? B : G}" stroke-width="1.2"/><rect x="${bx + 9}" y="${by + 2}" width="${blue ? 14 : 12}" height="2.5" rx="1" fill="${L}"/>`;
        if (blue) r += `<path d="M${bx + 1} ${by + 3}l2 2 3.5 -4" fill="none" stroke="${B}" stroke-width="1.6" stroke-linecap="round"/>`;
        else if (!miss.includes(k)) r += `<path d="M${bx - 1} ${by + 2}l3 4 6 -8" fill="none" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/>`; }
      return r; }).join("")}<path d="M4 120H156" stroke="${G}" stroke-width="2"/>`),
    /* adverse：みんな（グレー）が右へ流れていく中、青だけが流れに逆らって、人のあいだを縫うように左へ進む（動く絵） */
    a_adverse: C(`${bg}<path d="M4 142H156" stroke="${G}" stroke-width="2"/>
      ${[24, 64, 104].map(x => AR(x, 24, x + 18, 24, 2.5, G)).join("")}
      <g class="an x2-flow">${[-30, 10, 50, 90, 130, 170].map(x => PS(x, 142, .72, L)).join("")}</g>
      <g class="an x2-against">${PS(150, 142, .82, B)}${AR(158, 96, 142, 96, 2.5, B)}</g>`),
    /* dedicated：4人のうち、グレーは線（気持ち・時間）がばらばらの所へ。青だけ全部が1つの旗に向かう */
    a_dedicated: C(`${bg}${[22, 60, 98, 136].map((x, i) => {
      const p = PS(x, 126, .62, i === 2 ? B : L);
      if (i === 2) return p + `<path d="M${x - 6} 98L${x} 72M${x} 98V72M${x + 6} 98L${x} 72" stroke="${B}" stroke-width="2" stroke-linecap="round"/><rect x="${x - 8}" y="56" width="16" height="16" rx="3" fill="${B}"/>`;
      return p + `<path d="M${x - 4} 98L${x - 12} 76M${x} 98V70M${x + 4} 98L${x + 12} 78" stroke="${L}" stroke-width="2" stroke-linecap="round"/><circle cx="${x - 13}" cy="72" r="4" fill="${G}"/><path d="M${x} 58l5 8h-10z" fill="${G}"/><rect x="${x + 9}" y="70" width="7" height="7" fill="${G}"/>`;
    }).join("")}<path d="M4 126H156" stroke="${G}" stroke-width="2"/>`),
    /* overdue：締め切りの線（紺）。グレーは線の手前で終わってチェック。青だけ線を越えて、まだ終わっていない */
    a_overdue: C(`${bg}<path d="M104 46V136" stroke="${N}" stroke-width="2.5"/><circle cx="104" cy="34" r="11" fill="${W}" stroke="${N}" stroke-width="2.5"/><path d="M104 34V27M104 34h5" stroke="${N}" stroke-width="2" stroke-linecap="round"/>
      ${[0, 1, 3].map(i => `<rect x="10" y="${52 + i * 22}" width="${[66, 80, 0, 56][i]}" height="12" rx="6" fill="${L}"/>${CHECK(20 + [66, 80, 0, 56][i], 58 + i * 22, 6, G)}`).join("")}
      <rect x="10" y="96" width="118" height="12" rx="6" fill="${B}"/><path d="M132 102h5M142 102h4" stroke="${B}" stroke-width="3" stroke-linecap="round"/>${WARN(146, 92, .6)}`),
    /* courteous：4人のうち、青だけが相手に向かって軽くおじぎをする（動く絵） */
    a_courteous: C(`${bg}${[20, 58, 96, 134].map((x, i) => {
      if (i === 2) return `<rect x="${x - 10.5}" y="109" width="21" height="9" fill="${B}"/><ellipse cx="${x}" cy="111" rx="10.5" ry="7" fill="${B}"/><g class="an x2-bow" style="transform-origin:${x}px 111px"><path d="M${x - 10.5} 111v-5q0 -6 10.5 -6q10.5 0 10.5 6v5Z" fill="${B}"/><circle cx="${x}" cy="92.5" r="6.8" fill="${SK}"/></g>` + `<g class="an k-on">` + BUB(x - 16, 34, 34, 24, x + 2, 66, W, B) + `<circle cx="${x - 5}" cy="44" r="1.8" fill="${B}"/><circle cx="${x + 5}" cy="44" r="1.8" fill="${B}"/><path d="M${x - 6} 49q6 6 12 0" fill="none" stroke="${B}" stroke-width="2" stroke-linecap="round"/></g>`;
      return PS(x, 118, .75, L) + BUB(x - 14, 40, 28, 18, x, 66, W, L) + `<path d="M${x - 6} 49h12" stroke="${G}" stroke-width="2" stroke-linecap="round"/>`;
    }).join("")}<path d="M4 118H156" stroke="${G}" stroke-width="2"/>`),

    /* ===== 接続副詞の記号 ===== */
    /* くわしく（specifically）：Aの中の一部（青）を、Bで大きく広げて、中身をくわしく見せる */
    j_specifically: C(`<circle cx="40" cy="78" r="26" fill="${N}"/><circle cx="52" cy="66" r="7" fill="${B}"/>${TXT(40, 136, "A", 16, N)}
      <g class="an k-in"><path d="M56 60L84 42M56 72L84 114" stroke="${L}" stroke-width="2"/><circle cx="114" cy="78" r="34" fill="${B}"/>${[[102, 66], [124, 66], [104, 90], [126, 90]].map(([x, y]) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="3" fill="${W}"/>`).join("")}${TXT(114, 136, "B", 16, B)}</g>`),

    /* ===== 動詞（場面） ===== */
    /* acknowledge 1：メールが届き、「受け取りました」と返信する */
    s_reply: S(`${room}<rect x="70" y="76" width="110" height="8" fill="${WOOD}"/>${LAPTOP(96, 40, 60)}${PS(60, 104, 1, B)}
      <g class="an k-on">${ENV(112, 50, 28, W, N)}</g>
      <g class="an k-in">${BUB(20, 8, 64, 22, 56, 52, W, B)}${CHECK(36, 19, 7)}<rect x="48" y="16" width="28" height="5" rx="2.5" fill="${L}"/></g>`),
    /* acknowledge 2：CEOが誤りを認めて、記者・お客様の前で頭を下げる */
    s_apology: S(`${room}<rect x="76" y="62" width="48" height="42" fill="${N}"/><rect x="82" y="68" width="36" height="6" fill="${W}" opacity=".5"/>
      <g class="an k-in" style="transform-box:view-box;transform-origin:100px 62px"><g transform="rotate(24 100 62)">${PS(100, 62, 1, B)}</g></g><g class="an k-out">${PS(100, 62, 1, B)}</g>
      ${PAPER(128, 30, 26, 32, N)}<path d="M134 52l10 8M144 52l-10 8" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
      ${[20, 44, 156, 180].map(x => PS(x, 128, .7, SL)).join("")}`),
    /* authorize 1：1,000ドルを超える支払いの紙に、部長がサインをして許可する */
    s_payment: S(`${room}<rect x="30" y="80" width="140" height="8" fill="${WOOD}"/>${PS(160, 104, 1, N)}
      ${PAPER(70, 30, 50, 46, N)}${TXT(95, 72, "$1,200", 10, N)}
      <g class="an k-draw2"><path pathLength="300" stroke-dasharray="300 320" d="M78 64q6 -8 10 0t10 0t10 -4" fill="none" stroke="${B}" stroke-width="2.5" stroke-linecap="round"/></g>
      <g class="an k-in2">${CHECK(126, 34, 9)}</g><path d="M146 64L124 74" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`),
    /* authorize 2：銀行（建物）が、パクさんに会社の書類にサインしてよい権限（ペン）を渡す */
    s_bank: S(`${sky}<path d="M14 40L56 20L98 40Z" fill="${N}"/>${[22, 40, 58, 76].map(x => `<rect x="${x}" y="44" width="8" height="58" fill="${L}"/>`).join("")}<rect x="14" y="40" width="84" height="6" fill="${N}"/><rect x="12" y="102" width="88" height="6" fill="${N}"/>
      ${PS(160, 108, 1, B)}${PAPER(176, 70, 20, 26, N)}
      <g ${v("k-mv", 62, 6)}><path d="M80 64L98 58" stroke="${B}" stroke-width="5" stroke-linecap="round"/><path d="M98 58l5 -2 -3 4z" fill="${N}"/></g>
      <g class="an k-in2">${CHECK(140, 40, 9)}</g>`),
    /* restore 1：嵐のあと、消えていた家の電気がまた点く */
    s_power: S(`${sky}<g class="an k-out"><ellipse cx="160" cy="24" rx="26" ry="12" fill="${G}"/><path d="M150 38l-4 10M162 38l-4 10M174 38l-4 10" stroke="${G}" stroke-width="2"/></g>
      ${HOUSE(40, 108, 90, 72, N)}${[[56, 66], [92, 66], [56, 86]].map(([x, y]) => `<rect x="${x}" y="${y}" width="20" height="14" fill="${SL}"/><rect class="an k-in" x="${x}" y="${y}" width="20" height="14" fill="#FFD66B"/>`).join("")}<rect x="94" y="84" width="16" height="24" fill="${W}"/>
      <path d="M150 108V40M140 46H160" stroke="${N}" stroke-width="3"/><path d="M150 46Q120 60 120 66" fill="none" stroke="${N}" stroke-width="1.5"/>`),
    /* restore 2：古くなって欠けていた劇場が、元のデザインどおりに直される */
    s_theater: S(`${sky}<rect x="40" y="40" width="120" height="68" fill="${L}"/><path d="M34 40L100 14L166 40Z" fill="${G}"/>${[56, 84, 112, 140].map(x => `<rect x="${x - 4}" y="48" width="8" height="60" fill="${W}" opacity=".7"/>`).join("")}
      <g class="an k-out"><path d="M120 40L150 40L166 40L146 30Z" fill="${BG}"/><path d="M138 70l10 6l-6 8" stroke="${N}" stroke-width="1.5" fill="none"/></g>
      <g class="an k-in"><rect x="40" y="40" width="120" height="68" fill="${B}" opacity=".9"/><path d="M34 40L100 14L166 40Z" fill="${N}"/>${[56, 84, 112, 140].map(x => `<rect x="${x - 4}" y="48" width="8" height="60" fill="${W}" opacity=".8"/>`).join("")}</g>
      <rect x="88" y="80" width="24" height="28" fill="${N}"/>`),
    /* accompany 1：子どもに大人が付き添い、手をつないでいっしょに歩く */
    s_child: S(`${sky}<g ${v("k-mv", 70, 0)}>${PS(30, 108, .7, SL)}${PS(52, 108, 1.15, B)}<path d="M38 86L46 82" stroke="${SK}" stroke-width="4" stroke-linecap="round"/></g><g class="an k-on">${AR(20, 30, 100, 30)}</g>`),
    /* accompany 2：工場見学で、お客様（主）に佐藤さん（青）が付いて案内する */
    s_tour: S(`${room}${GEAR(150, 34, 14, L)}${GEAR(176, 54, 10, L)}<rect x="120" y="70" width="70" height="34" fill="${G}"/><rect x="126" y="76" width="18" height="10" fill="${W}" opacity=".6"/>
      <g ${v("k-mv", 48, 0)}>${PS(46, 104, .95, SL)}${PS(66, 104, .95, SL)}${PS(24, 104, .95, B)}<path d="M30 78L38 70" stroke="${B}" stroke-width="3" stroke-linecap="round"/></g>`),
    /* refrain 1：映画の上映中、携帯を使いかけて、自分でしまう */
    s_movie: S(`<rect width="200" height="130" fill="${N}"/><rect x="30" y="10" width="140" height="62" fill="#3A4766"/><rect x="30" y="10" width="140" height="62" fill="none" stroke="${SL}" stroke-width="2"/>
      ${[30, 66, 134, 170].map(x => PS(x, 130, .9, SL, "#4A587A")).join("")}${PS(100, 130, .9, B, SK)}
      <g class="an x-dim">${PHONE(112, 88, "#000", "#9FE3FF")}<path d="M128 90l6 -4M130 98h6" stroke="#9FE3FF" stroke-width="1.5"/></g>`),
    /* refrain 2：会議で、ほかの人が話し終えるまで、伊藤さん（青）は意見を言わずに待つ */
    s_opinion: S(`${room}<rect x="40" y="76" width="120" height="8" rx="2" fill="${WOOD}"/>${PS(28, 104, 1, B)}${PS(100, 76, .8, SL)}${PS(130, 76, .8, SL)}${PS(172, 104, 1, SL)}
      <g class="an y-s1">${BUB(84, 22, 30, 16, 98, 44)}${DOTS(99, 30)}</g><g class="an y-s2">${BUB(118, 18, 30, 16, 130, 42)}${DOTS(133, 26)}</g><g class="an y-s3">${BUB(150, 30, 30, 16, 170, 58)}${DOTS(165, 38)}</g>
      <g class="an k-on"><path d="M22 52h12" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/></g><g class="an z-late">${BUB(6, 18, 34, 18, 24, 46, W, B)}${DOTS(23, 27, B)}</g>`),
    /* enroll 1：英語講座の教室に、社員が次々と入っていく */
    s_course: S(`${room}<rect x="96" y="14" width="96" height="90" fill="${PALE}" stroke="${N}" stroke-width="2.5"/><rect x="108" y="22" width="72" height="26" fill="${GRN}"/>${TXT(144, 40, "ENGLISH", 11, W)}
      ${PS(140, 104, .7, SL)}${PS(162, 104, .7, SL)}${PS(184, 104, .7, SL)}
      <rect x="96" y="60" width="4" height="44" fill="#DCE5F1"/>
      <g ${v("k-mv", 84, 0)}>${PS(32, 104, .8, B)}</g>`),
    /* enroll 2：3月1日までに、オンラインでプログラムに申し込む */
    s_online: S(`${room}<rect x="20" y="80" width="160" height="8" fill="${WOOD}"/>${LAPTOP(40, 40, 68)}
      ${[0, 1, 2].map(i => `<rect x="50" y="${50 + i * 10}" width="34" height="5" rx="2" fill="${L}"/>`).join("")}<rect x="88" y="70" width="12" height="7" rx="2" fill="${B}"/>
      <g class="an k-in">${CHECK(100, 56, 8)}</g>
      <rect x="140" y="20" width="44" height="44" rx="3" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="140" y="20" width="44" height="12" fill="${RED}"/>${TXT(162, 30, "MAR", 9, W)}${TXT(162, 56, "1", 20, N)}`),
    /* endorse 1：有名シェフ（青）が、テレビで新しい包丁を「よい」と推薦する */
    s_chef: S(`${room}<rect x="30" y="10" width="140" height="88" rx="6" fill="${N}"/><rect x="38" y="18" width="124" height="72" fill="#F2F5FA"/><rect x="92" y="98" width="16" height="8" fill="${N}"/>
      ${PS(74, 90, 1.1, B)}<rect x="66" y="40" width="16" height="8" rx="2" fill="${W}"/>
      <path d="M110 56H146" stroke="${G}" stroke-width="6" stroke-linecap="round"/><path d="M98 56H112" stroke="${N}" stroke-width="7" stroke-linecap="round"/>
      <g class="an k-in">${BADGE(140, 40, 11)}</g>`),
    /* endorse 2：新聞が、ブラウン氏の記事に「この人がよい」と支持のしるしをつける */
    s_newspaper: S(`${room}<rect x="40" y="10" width="120" height="94" rx="2" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="48" y="18" width="104" height="10" fill="${N}"/>
      <rect x="50" y="36" width="44" height="50" fill="${PALE}"/>${PS(72, 86, .95, B)}
      ${[0, 1, 2, 3, 4].map(i => `<rect x="102" y="${38 + i * 9}" width="48" height="4" rx="2" fill="${L}"/>`).join("")}
      <g class="an k-in">${BADGE(92, 40, 11)}</g>`),
    /* comply 1：製品（箱）が、安全規則の紙のとおりに作られていて、チェックがつく */
    s_safety: S(`${room}${PAPER(20, 18, 50, 70, N)}${SHIELD(45, 70, .8, G)}
      <rect x="100" y="48" width="64" height="56" rx="3" fill="${WOOD}"/><path d="M100 64H164" stroke="#8A6A48" stroke-width="2"/>
      <g class="an k-in">${SHIELD(132, 84, .8, B)}</g><g class="an k-in2">${CHECK(170, 38, 10)}</g>`),
    /* comply 2：新しいシステムが、最新の個人情報保護の規則に合わせて作られている */
    s_privacy: S(`${room}${PAPER(16, 16, 46, 64, N)}<rect x="30" y="54" width="18" height="14" rx="2" fill="${G}"/><path d="M33 54v-5a6 6 0 0 1 12 0v5" fill="none" stroke="${G}" stroke-width="2.5"/>
      ${LAPTOP(96, 30, 80)}<g class="an k-in"><rect x="126" y="52" width="20" height="16" rx="2" fill="${B}"/><path d="M130 52v-6a6 6 0 0 1 12 0v6" fill="none" stroke="${B}" stroke-width="3"/></g><g class="an k-in2">${CHECK(180, 24, 9)}</g>`),
    /* substitute 1：コーヒーに入れる牛乳（グレー）の代わりに、豆乳（青）を入れる */
    s_soymilk: S(`${room}<rect x="40" y="90" width="120" height="8" fill="${WOOD}"/><path d="M84 60H124L120 90H88Z" fill="${W}" stroke="${N}" stroke-width="2"/><path d="M124 66q12 4 0 14" fill="none" stroke="${N}" stroke-width="2"/><rect x="88" y="64" width="32" height="6" fill="#7A5236"/>
      <g class="an y-gate"><rect x="30" y="48" width="24" height="40" rx="2" fill="${L}"/><path d="M30 48L42 38L54 48" fill="${L}"/></g>
      <g ${v("x-sw", 120, 0)}><rect x="30" y="48" width="24" height="40" rx="2" fill="${B}"/><path d="M30 48L42 38L54 48" fill="${B}"/><ellipse cx="42" cy="68" rx="6" ry="4" fill="${W}"/></g>`),
    /* substitute 2：今日の会議、リーさんの席（点線）に、代わりに加藤さん（青）が出る */
    s_meeting: S(`${room}<rect x="40" y="76" width="120" height="8" rx="2" fill="${WOOD}"/>${PS(172, 104, 1, SL)}${PS(130, 76, .8, SL)}
      <g class="an y-gate"><path d="M14 104q0 -24 14 -24q14 0 14 24Z" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="28" cy="70" r="9" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="3 3"/></g>
      <g ${v("x-sw", -40, 0)}>${PS(28, 104, 1, B)}</g>`),
    /* outsource 1：会社の顧客サービスの仕事を、海の向こう（マニラ）の会社に出す */
    s_callcenter: S(`${sky}<rect x="0" y="92" width="200" height="16" fill="#A9C7E8"/>${BLDG(10, 30, 44, 78, N)}${BLDG(148, 40, 40, 68, L)}
      <g ${v("k-mv", 116, -8)}><rect x="40" y="60" width="22" height="18" rx="3" fill="${B}"/><path d="M45 66a6 6 0 0 1 12 0" fill="none" stroke="${W}" stroke-width="2"/></g>
      <g class="an k-on">${AR(66, 30, 140, 30)}</g>`),
    /* outsource 2：ウェブサイトのデザインの仕事（画面）を、外部の会社へ出す */
    s_web: S(`${sky}<rect x="8" y="30" width="62" height="78" fill="${PALE}" stroke="${N}" stroke-width="4"/>${BLDG(140, 40, 48, 68, L)}
      <g ${v("k-mv", 104, 0)}><rect x="22" y="50" width="34" height="26" rx="2" fill="${W}" stroke="${B}" stroke-width="2"/><rect x="22" y="50" width="34" height="6" fill="${B}"/><rect x="26" y="60" width="12" height="12" fill="${P}"/><rect x="41" y="61" width="12" height="3" fill="${L}"/><rect x="41" y="67" width="10" height="3" fill="${L}"/></g>
      <g class="an k-on">${AR(76, 24, 132, 24)}</g>`),
  };

  const V = (id, level, mean, core, parts, group, ex) => ({id, w: id, type: "verb", pos: "動", level, mean, core, parts, img: "c_" + id, group, ex});
  const Nn = (id, level, mean, en, ja) => ({id, w: id, type: "noun", pos: "名", level, mean, img: "n_" + id, ex: [{en, ja}]});
  const A = (id, level, mean, en, ja) => ({id, w: id, type: "adj", pos: "形", level, mean, img: "a_" + id, ex: [{en, ja}]});
  const words = [
    V("acknowledge", 730, "（受け取ったこと・事実を）認める", "届いたものや事実を、ちゃんと受け止めたと相手に示す", [["ac", "〜へ"], ["knowledge", "知っていること"]], "認める", [
      {en: "Please {acknowledge} receipt of this email by replying today.", ja: "今日中に返信して、このメールを受け取ったことを知らせてください。", scene: "s_reply"},
      {en: "The CEO {acknowledged} the mistake and apologized to customers.", ja: "CEOは誤りを認め、お客様に謝罪した。", scene: "s_apology"}]),
    V("authorize", 730, "許可する、権限を与える", "上の立場の人が、正式に「してよい」と認める", [["author", "生み出す人・権威"], ["ize", "〜にする"]], "渡す", [
      {en: "Only the manager can {authorize} payments over $1,000.", ja: "1,000ドルを超える支払いを許可できるのは部長だけだ。", scene: "s_payment"},
      {en: "The bank {authorized} Ms. Park to sign documents for the company.", ja: "銀行はパクさんに、会社の代わりに書類に署名する権限を与えた。", scene: "s_bank"}]),
    V("restore", 730, "元に戻す、復旧する", "くずれたものを、もとのよい状態に戻す", [["re", "もとへ"], ["store", "立てる"]], "質が変わる", [
      {en: "Power was {restored} about two hours after the storm.", ja: "嵐から約2時間後に電気が復旧した。", scene: "s_power"},
      {en: "The old theater was carefully {restored} to its original design.", ja: "その古い劇場は、元のデザインに丁寧に戻された。", scene: "s_theater"}]),
    V("accompany", 730, "同行する、付き添う", "主になるものに、ぴったり付いていっしょに進む", [["ac", "〜へ"], ["company", "仲間"]], "動かす", [
      {en: "Children under 12 must be {accompanied} by an adult.", ja: "12歳未満のお子様は大人の同伴が必要です。", scene: "s_child"},
      {en: "Ms. Sato will {accompany} the clients on their tour of the factory.", ja: "佐藤さんが顧客の工場見学に同行する。", scene: "s_tour"}]),
    V("refrain", 860, "控える", "したくなることを、自分でぐっと止める", [["re", "うしろへ"], ["frain", "手綱で引く"]], "止める・続ける", [
      {en: "Please {refrain} from using your phone during the movie.", ja: "映画の上映中は携帯電話の使用をお控えください。", scene: "s_movie"},
      {en: "Mr. Ito {refrained} from giving his opinion until everyone else had spoken.", ja: "伊藤さんは、ほかの全員が話し終えるまで意見を言うのを控えた。", scene: "s_opinion"}]),
    V("enroll", 730, "登録する、入学する", "名簿に名前を入れて、正式に一員になる", [["en", "中へ"], ["roll", "名簿"]], "集める", [
      {en: "More than 50 employees have {enrolled} in the English course.", ja: "50人を超える社員が英語講座に登録した。", scene: "s_course"},
      {en: "You can {enroll} in the program online until March 1.", ja: "3月1日まで、オンラインでプログラムに申し込めます。", scene: "s_online"}]),
    V("endorse", 860, "支持する、推薦する", "自分の名前をかけて「これはよい」と後押しする", [["en", "上に"], ["dorse", "背中（書類の裏にサインする）"]], "認める", [
      {en: "The famous chef {endorsed} the new kitchen knife on TV.", ja: "その有名シェフはテレビで新しい包丁を推薦した。", scene: "s_chef"},
      {en: "The newspaper {endorsed} Ms. Brown as the best candidate for mayor.", ja: "その新聞は、ブラウン氏を市長に最もふさわしい候補として支持した。", scene: "s_newspaper"}]),
    V("comply", 730, "従う", "決められたルールの形に、自分を合わせる", [["com", "すっかり"], ["ply", "満たす"]], "止める・続ける", [
      {en: "All products must {comply} with safety rules.", ja: "すべての製品は安全規則に従わなければならない。", scene: "s_safety"},
      {en: "Our new system {complies} with the latest privacy regulations.", ja: "新しいシステムは最新の個人情報保護の規則に対応している。", scene: "s_privacy"}]),
    V("substitute", 730, "代わりに使う、代わりを務める", "もとのものを外して、同じ場所に別のものを入れる", [["sub", "下に・代わりに"], ["stitute", "置く"]], "渡す", [
      {en: "You can {substitute} soy milk for regular milk in this coffee.", ja: "このコーヒーは、普通の牛乳の代わりに豆乳にできます。", scene: "s_soymilk"},
      {en: "Mr. Kato will {substitute} for Ms. Lee at today's meeting because she is sick.", ja: "リーさんが体調不良なので、今日の会議は加藤さんが代わりに出る。", scene: "s_meeting"}]),
    V("outsource", 730, "外部に委託する", "自分の会社でしていた仕事を、外の会社に出す", [["out", "外の"], ["source", "出どころ"]], "渡す", [
      {en: "The company {outsourced} its customer service to a firm in Manila.", ja: "その会社は顧客サービスをマニラの会社に外注した。", scene: "s_callcenter"},
      {en: "We {outsourced} the design of our website to an outside company.", ja: "ウェブサイトのデザインを外部の会社に委託した。", scene: "s_web"}]),
    Nn("incentive", 730, "動機づけ、報奨金", "The company offers a cash {incentive} to employees who reach their sales goals.", "会社は、売上目標を達成した社員に報奨金を出している。"),
    Nn("compensation", 860, "報酬、補償", "The workers asked for fair {compensation} for their extra hours.", "従業員たちは、残業に見合った報酬を求めた。"),
    Nn("asset", 730, "資産、強み", "Her language skills are a great {asset} to our team.", "彼女の語学力は、チームにとって大きな強みだ。"),
    Nn("clearance", 860, "在庫一掃、許可", "Everything in the store is 50% off during the winter {clearance} sale.", "冬の在庫一掃セールの間、店内の全品が50%引きになる。"),
    Nn("excursion", 860, "小旅行、遠足", "Guests can join a half-day {excursion} to the old castle.", "宿泊客は、古城への半日ツアーに参加できる。"),
    Nn("commission", 860, "手数料、歩合", "Salespeople earn a 5% {commission} on every car they sell.", "販売員は、車を1台売るごとに5%の歩合を受け取る。"),
    Nn("outlet", 730, "コンセント、直販店、はけ口", "Is there a power {outlet} near this desk? My laptop battery is low.", "この机の近くにコンセントはありますか？ノートパソコンの電池が少ないんです。"),
    Nn("banquet", 730, "宴会、晩餐会", "The award {banquet} will be held at a hotel in Osaka.", "授賞の晩餐会は大阪のホテルで開かれる。"),
    Nn("manuscript", 860, "原稿", "The writer sent the {manuscript} of her new novel to the publisher.", "作家は新しい小説の原稿を出版社に送った。"),
    Nn("utilities", 730, "公共料金（電気・ガス・水道）", "The rent is $900 a month, including {utilities} such as water and electricity.", "家賃は月900ドルで、水道や電気などの公共料金を含む。"),
    Nn("precaution", 860, "予防策、用心", "As a {precaution}, please save your work often.", "念のため、作業はこまめに保存してください。"),
    Nn("subsidiary", 860, "子会社", "ABC Foods is a {subsidiary} of a large Japanese company.", "ABCフーズは、日本の大企業の子会社だ。"),
    A("inclement", 860, "（天候が）荒れた", "The outdoor event was moved inside because of {inclement} weather.", "悪天候のため、屋外のイベントは屋内に移された。"),
    A("lucrative", 860, "もうかる", "Selling coffee online was so {lucrative} that she made $1 million in a year.", "ネットでのコーヒー販売はとてももうかり、彼女は1年で100万ドル稼いだ。"),
    A("meticulous", 860, "細かいところまで丁寧な", "Ms. Ono is a {meticulous} editor who checks every comma.", "小野さんは、コンマ一つまで確かめる、細かいところまで丁寧な編集者だ。"),
    A("adverse", 860, "不利な、悪い", "Heavy rain had an {adverse} effect on sales at the beach shop.", "大雨が海辺の店の売上に悪い影響を与えた。"),
    A("dedicated", 730, "献身的な、専用の", "The company has a {dedicated} team that works only on customer support.", "その会社には、顧客サポートだけを担当する専任のチームがある。"),
    A("overdue", 730, "期限を過ぎた", "This library book is two weeks {overdue}. Please return it soon.", "この図書館の本は2週間返却期限を過ぎています。早めに返してください。"),
    A("courteous", 730, "礼儀正しい", "The hotel staff were very {courteous} and always greeted us with a smile.", "ホテルの従業員はとても礼儀正しく、いつも笑顔であいさつしてくれた。"),
    {id: "specifically", w: "specifically", type: "conj", pos: "副", level: 730, mean: "具体的には", rel: "くわしく", img: "j_specifically", ex: [{en: "The hotel needs to improve one thing. {Specifically}, guests want faster Wi-Fi in their rooms.", ja: "そのホテルには改善すべき点が1つある。具体的には、客室のWi-Fiをもっと速くしてほしいという声だ。"}]},
  ];
  const cloze = {
    acknowledge: [["submit", "fluctuate", "relocate"], ["accumulate", "fluctuate", "relocate"]],
    authorize: [["fluctuate", "convene", "attach"], ["delegate", "fluctuate", "retrieve"]],
    restore: [["deteriorate", "reimburse", "convene"], ["enhance", "reimburse", "fluctuate"]],
    accompany: [["reimburse", "fluctuate", "attach"], ["fluctuate", "deteriorate", "accumulate"]],
    refrain: [["accumulate", "convene", "reimburse"], ["reimburse", "fluctuate", "relocate"]],
    enroll: [["reimburse", "fluctuate", "attach"], ["withdraw", "reimburse", "fluctuate"]],
    endorse: [["reimburse", "fluctuate", "accumulate"], ["reimburse", "deteriorate", "fluctuate"]],
    comply: [["fulfill", "fluctuate", "relocate"], ["reimburse", "convene", "relocate"]],
    substitute: [["convene", "fluctuate", "deteriorate"], ["fluctuate", "accumulate", "reimburse"]],
    outsource: [["fluctuate", "deteriorate", "accumulate"], ["fluctuate", "convene", "deteriorate"]],
    incentive: [["quota", "outage", "itinerary"]],
    compensation: [["expenditure", "outage", "brochure"]],
    asset: [["expertise", "outage", "invoice"]],
    clearance: [["agenda", "attire", "outage"]],
    excursion: [["itinerary", "invoice", "deficit"]],
    commission: [["deposit", "attire", "agenda"]],
    outlet: [["outage", "brochure", "consensus"]],
    banquet: [["venue", "deficit", "refund"]],
    manuscript: [["brochure", "outage", "tenant"]],
    utilities: [["amenity", "deadline", "consensus"]],
    precaution: [["prerequisite", "venue", "surplus"]],
    subsidiary: [["headquarters", "brochure", "deadline"]],
    inclement: [["vacant", "confidential", "versatile"]],
    lucrative: [["affordable", "fragile", "vacant"]],
    meticulous: [["punctual", "spacious", "perishable"]],
    adverse: [["eligible", "outdated", "unanimous"]],
    dedicated: [["versatile", "fragile", "perishable"]],
    overdue: [["outdated", "spacious", "eligible"]],
    courteous: [["punctual", "perishable", "defective"]],
    specifically: [["furthermore", "nevertheless", "consequently"]],
  };
  /* 例文の訳で、その単語に当たる部分（青い下線） */
  const ul = {
    "acknowledge#0": "受け取ったことを知らせて", "acknowledge#1": "認め", "authorize#0": "許可できる", "authorize#1": "権限を与えた", "restore#0": "復旧した", "restore#1": "戻された",
    "accompany#0": "同伴", "accompany#1": "同行する", "refrain#0": "お控えください", "refrain#1": "控えた", "enroll#0": "登録した", "enroll#1": "申し込めます",
    "endorse#0": "推薦した", "endorse#1": "支持した", "comply#0": "従わなければならない", "comply#1": "対応している", "substitute#0": "代わりに", "substitute#1": "代わりに出る",
    "outsource#0": "外注した", "outsource#1": "委託した",
    "incentive#0": "報奨金", "compensation#0": "報酬", "asset#0": "強み", "clearance#0": "在庫一掃", "excursion#0": "半日ツアー", "commission#0": "歩合", "outlet#0": "コンセント",
    "banquet#0": "晩餐会", "manuscript#0": "原稿", "utilities#0": "公共料金", "precaution#0": "念のため", "subsidiary#0": "子会社",
    "inclement#0": "悪天候", "lucrative#0": "もうかり", "meticulous#0": "細かいところまで丁寧な", "adverse#0": "悪い影響", "dedicated#0": "専任の", "overdue#0": "返却期限を過ぎています", "courteous#0": "礼儀正しく",
    "specifically#0": "具体的には"
  };
  const order = ["acknowledge", "incentive", "meticulous", "authorize", "compensation", "accompany", "outlet", "dedicated", "restore", "excursion", "enroll", "asset", "inclement", "refrain", "banquet", "comply", "utilities", "overdue", "endorse", "commission", "specifically", "substitute", "precaution", "lucrative", "outsource", "clearance", "manuscript", "adverse", "subsidiary", "courteous"];
  return {img, words: order.map(id => words.find(w => w.id === id)), cloze, ul, nakama: {outsource: ["delegate"], delegate: ["outsource"]}, rel: [
    {img: "j_specifically", name: "くわしく", desc: "Aの一部を、Bでくわしく言う", words: "specifically　namely"}]};
})();
