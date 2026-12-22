{
const SHOP = typeof MOCKOR === 'object' ? MOCKOR : null; // chỉ có ở bản đưa lên mạng
SHOP?.apply(COMBOS, PRODUCTS);
const STYLES = [['ruou-vang', 'Rượu vang'], ['dem-noel', 'Đêm Noel'], ['sac-mau', 'Sắc màu'], ['toi-gian', 'Tối giản']];
const WHO = { me: ['Tặng mẹ', 'Cho mẹ', 'bộ quà tặng mẹ'], yeu: ['Tặng vợ, người yêu', 'Cho vợ, người yêu', 'bộ quà tặng vợ, người yêu'], ban: ['Tặng bạn bè, đồng nghiệp', 'Cho bạn bè, đồng nghiệp', 'bộ quà tặng bạn bè, đồng nghiệp'] };
const hot = window.claude?.hot;
const S = Object.assign({ cart: {}, f: '', all: false, menu: false, added: '', pay: 'cod', form: {}, err: {}, done: null }, hot?.data || {});
hot?.snapshot?.(() => ({ cart: S.cart, f: S.f, pay: S.pay, form: S.form }));
let style = 'ruou-vang', view = '', last = '';
const HERO = [['002', '#F8D2CC'], ['001', '#C4DFEC'], ['004', '#F9D98C'], ['003', '#CFE3AE']].filter(([id]) => COMBOS.some((c) => c.id === id));
if (!HERO.length) HERO.push(['', '#F8D2CC']);
let hi = 0, play = true;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (q) => document.querySelector(q);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const vnd = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
const off = (c) => Math.round((1 - c.price / c.old) * 100);
const find = (id) => COMBOS.find((x) => x.id === id) || PRODUCTS.find((x) => x.id === id);
const img = (x) => x.img || `img/${x.items ? 'c' : ''}${x.id}.jpg`;
const to = (v) => '#' + style + (v ? '-' + v : '');
const by = (k) => COMBOS.filter((c) => c.to === k);
const lines = () => Object.entries(S.cart).map(([id, q]) => ({ x: find(id), q })).filter((l) => l.x);
const total = () => lines().reduce((a, l) => a + l.x.price * l.q, 0);
const count = () => lines().reduce((a, l) => a + l.q, 0);

const ico = (d, s = 24) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  menu: '<path d="M4 8h16M4 16h16"/>', bag: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M15 5l-7 7 7 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', pause: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5.500v13l10-6.500z"/>', ok: '<path d="M5 12.5l4.5 4.500L19 7.500"/>',
  web: '<path d="M4 6h16v12H4zM4 10h16M8 14h3"/>', call: '<path d="M6 3h4l1.500 5L9 9.500a12 12 0 0 0 5.500 5.500L16 12.500l5 1.500v4a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2Z"/>', ship: '<path d="M3 6h11v10H3zM14 9h4l3 3.500V16h-7z"/><circle cx="7.500" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>',
};
const price = (x) => `<span class="pr">${vnd(x.price)}</span>${x.old ? `<span class="ol"><s>${vnd(x.old)}</s> <b>giảm ${off(x)}%</b></span>` : ''}`;
const tile = (x) => `<a class="t${x.items ? '' : ' p'}" href="${to(x.items ? 'combo-' + x.id : x.id)}" ${x.tone ? `style="--tone:${x.tone}"` : ''}><span class="pic"><img src="${img(x)}" alt="" loading="lazy"></span><span class="nm">${esc(x.name)}</span>${price(x)}</a>`;

const header = () => `<header class="hd"><div class="w"><div><button class="ib mb" data-a="menu" aria-label="Mở menu" aria-expanded="${S.menu}">${ico(I.menu, 26)}</button><nav aria-label="Chính"><a href="${to()}" data-j="bo">Bộ quà</a><a href="${to()}" data-j="le">Mua lẻ</a><a href="${to()}" data-j="si">Hỏi giá sỉ</a></nav></div><a class="lg" href="${to()}" data-j="top" aria-label="MOCKOR, về trang chủ"><img src="img/logo.png" alt="" width="56" height="56"></a><a class="ib r" href="${to('gio')}" aria-label="Giỏ hàng, ${count()} món">${ico(I.bag, 26)}${count() ? `<span class="ct">${count()}</span>` : ''}</a></div>${S.menu ? `<div class="mn"><a href="${to()}" data-j="bo">Bộ quà</a><a href="${to()}" data-j="le">Mua lẻ</a><a href="${to()}" data-j="si">Hỏi giá sỉ</a></div>` : ''}</header>`;
const footer = () => `<footer class="ft" id="si"><div class="w"><img src="img/logo.png" alt="MOCKOR" width="80" height="80"><div><p>Mua sỉ, hỏi giá qua Zalo của shop.</p><p>Xem thêm trên Facebook của shop.</p></div><p class="ln">Giao hàng, đổi trả và bảo mật: nội dung sẽ thêm sau.</p></div></footer>`;
const steps = () => `<section class="hw"><div class="w"><h2 class="h2">Đặt và nhận hàng</h2><ul>${[[I.web, 'Đặt trên web', 'Chọn quà, để lại tên, số điện thoại và địa chỉ. Không cần tạo tài khoản.'], [I.call, 'Shop gọi cho bạn', 'Shop xác nhận đơn và báo phí giao hàng.'], [I.ship, 'Nhận hàng', 'Trả tiền mặt cho người giao, hoặc chuyển khoản.']].map(([i, a, b]) => `<li>${ico(i, 26)}<div><strong>${a}</strong><p class="mu">${b}</p></div></li>`).join('')}</ul></div></section>`;
const picks = () => Object.keys(WHO).map((k) => `<button data-f="${k}" aria-pressed="${S.f === k}">${WHO[k][0]}<span class="n">${by(k).length} bộ</span></button>`).join('');
const listOf = () => (S.f ? by(S.f) : COMBOS);
const listHead = () => `<div class="sh"><h2 class="h2">${S.f ? listOf().length + ' ' + WHO[S.f][2] : COMBOS.length + ' bộ quà Giáng sinh'}</h2>${S.f ? `<button class="tx" data-f="">Xem cả ${COMBOS.length} bộ</button>` : ''}</div>`;
const singles = () => `<section class="sc w" id="le"><div class="sh"><h2 class="h2">Mua lẻ từng món</h2></div><div class="g n4 row${S.all ? ' all' : ''}">${PRODUCTS.map(tile).join('')}</div>${S.all ? '' : `<button class="b o mr" data-a="all">Xem cả ${PRODUCTS.length} món</button>`}</section>`;
const c5 = () => find('005');
const from = () => COMBOS.length ? ' từ ' + vnd(Math.min(...COMBOS.map((c) => c.price))) : '';

const deco = () => {
  const star = '<path d="M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500 12 23.500l-9-8L15 14z"/>';
  const ball = '<path d="M17 4h6v6h-6z" fill="#fff"/><circle cx="20" cy="23" r="13"/><path d="M8 20c8 5 16 5 24 0" fill="none" stroke="#fff" stroke-width="3"/>';
  const box = '<rect x="5" y="15" width="30" height="21" rx="3"/><path d="M20 15v21M5 22h30" stroke="#fff" stroke-width="4"/><path d="M20 15c-9 0-10-10-4-10 4 0 4 6 4 10 0-4 0-10 4-10 6 0 5 10-4 10z" fill="none" stroke="#fff" stroke-width="3"/>';
  return `<div class="deco" aria-hidden="true">${[[star, '#FBDD8B'], [ball, '#7CC0DA'], [box, '#F490A8'], [star, '#F8C9D3'], [ball, '#9CC96B'], [star, '#FBDD8B']].map(([d, c]) => `<svg viewBox="0 0 40 40" fill="${c}">${d}</svg>`).join('')}</div>`;
};
const cap = () => { const x = find(HERO[hi][0]); if (!x) return ''; return `Trong ảnh: <a href="${to('combo-' + x.id)}">${esc(x.name)}, ${vnd(x.price)}</a>`; };
const HOME = {
  'ruou-vang': () => `<section class="hero" style="--g:${HERO[hi][1]}"><div class="im">${HERO.map(([id], i) => `<img src="img/c${id || '002'}.jpg" alt="${i === hi ? esc(find(id)?.name || '') : ''}"${i === hi ? ' class="on"' : ''}>`).join('')}</div><div class="pn"><h1 class="h1">Quà Giáng sinh, chọn sẵn cho từng người</h1></div><div class="ac"><p>${COMBOS.length} bộ mỹ phẩm${from()}, bán đến hết 31/12.</p><button class="b go" data-j="tang">Chọn quà ${ico(I.go, 22)}</button><p class="cap" id="cap">${cap()}</p><div class="th">${HERO.filter(([id]) => id).map(([id], i) => `<button data-h="${i}" aria-pressed="${i === hi}" aria-label="Xem ảnh ${esc(find(id).name)}"><img src="img/c${id}.jpg" alt=""></button>`).join('')}<button class="ib" data-a="play" id="play" aria-label="${play ? 'Dừng đổi ảnh' : 'Tự đổi ảnh'}">${ico(play ? I.pause : I.play)}</button></div></div></section>
<section class="dog" id="tang"><div class="w"><div class="tp"><div><h2 class="h2">Bạn tặng ai?</h2><p>Chọn người nhận để xem bộ quà hợp.</p></div><img src="img/cho.png" alt="Chú chó trong logo MOCKOR"></div><div class="pk">${picks()}</div></div></section>
<section class="sc w" id="bo">${listHead()}<div class="g k${listOf().length}">${listOf().map(tile).join('')}</div></section>
${c5() ? `<section class="fe"><img class="im" src="img/c005.jpg" alt="Kem nâng cơ Anua, kem chống nhăn Lancôme và kem dưỡng Dr.Jart+ trên bục trắng"><div class="pn"><h2 class="h2">Bộ nâng cơ</h2><p>Kem nâng cơ Anua, kem chống nhăn Lancôme và kem dưỡng Dr.Jart+.</p><p>${price(c5())}</p><a class="b" href="${to('combo-005')}">Xem bộ quà ${ico(I.go, 22)}</a></div></section>` : ''}${singles()}${steps()}`,

  'dem-noel': () => `<section class="hero"><img class="im" src="img/c005.jpg" alt="Kem nâng cơ Anua, kem chống nhăn Lancôme và kem dưỡng Dr.Jart+ dưới vệt sáng hồng"><span class="glow" aria-hidden="true"></span><canvas class="roi" aria-hidden="true"></canvas><div class="ac"><h1 class="h1"><i>Đêm Giáng sinh</i> có quà đẹp</h1><p>${COMBOS.length} bộ mỹ phẩm${from()}, bán đến hết 31/12.</p><button class="b go" data-j="bo">Chọn quà ${ico(I.go, 22)}</button></div></section>
<div class="den" aria-hidden="true"><i></i><i></i></div>
<div id="bo">${Object.keys(WHO).map((k) => `<section class="gr gr-${k}"><div class="w sh"><h2 class="h2">${WHO[k][1]}</h2><span class="mu nw">${by(k).length} bộ</span></div><div class="rail" tabindex="0" aria-label="${WHO[k][1]}, vuốt ngang để xem">${by(k).map(tile).join('')}</div></section>`).join('')}</div>${singles()}${steps()}`,

  'sac-mau': () => `<section class="ask" id="tang">${deco()}<div class="w"><div class="say"><h1 class="h1">Giáng sinh này bạn tặng ai?</h1><p>${COMBOS.length} bộ mỹ phẩm${from()}, bán đến hết 31/12.</p><div class="pk">${picks()}</div></div><img src="img/cho.png" data-a="dog" alt="Chú chó trong logo MOCKOR"></div></section>
<div class="nen"><section class="sc w" id="bo">${listHead()}<div class="g k${listOf().length}">${listOf().map(tile).join('')}</div></section></div>${singles()}${steps()}`,

  'toi-gian': () => `<section class="top w" id="bo"><div class="in0"><h1 class="h1">Quà Giáng sinh${from()}</h1><p class="mu">Xem ngay trong bộ có gì, bấm dấu cộng để thêm vào giỏ. Bán đến hết 31/12.</p><div class="ch"><button data-f="" aria-pressed="${!S.f}">Tất cả</button>${Object.keys(WHO).map((k) => `<button data-f="${k}" aria-pressed="${S.f === k}">${WHO[k][0]}</button>`).join('')}</div></div>
<ul class="ls">${listOf().map((x) => `<li class="${S.cart[x.id] ? 'co1' : ''}${S.just === x.id ? ' moi' : ''}" style="--tone:${x.tone};view-transition-name:t-${x.id}"><a href="${to('combo-' + x.id)}"><img src="${img(x)}" alt="" loading="lazy"><span class="tt"><span class="nm">${esc(x.name)}</span><span class="mu">${x.items.map((i) => esc(i.n)).join(', ')}</span>${price(x)}</span></a><button class="ad" data-add="${x.id}" aria-label="${S.cart[x.id] ? 'Đã có ' + S.cart[x.id] + ', thêm một ' : 'Thêm vào giỏ: '}${esc(x.name)}">${S.cart[x.id] ? `<b>${S.cart[x.id]}</b>` : ico(I.plus, 24)}</button></li>`).join('')}</ul></section>${singles()}${steps()}`,
};

const buy = (x, cls) => x.out ? `<div class="${cls}"><p class="het">Món này đang hết hàng.</p></div>` : `<div class="${cls}"><button class="b o" data-a="add">${S.added === x.id ? 'Đã thêm' : 'Thêm vào giỏ'}</button><button class="b" data-a="buy">Mua ngay <span class="mp">${vnd(x.price)}</span></button></div>`;
const detail = (x) => {
  const near = x.items ? [...by(x.to).filter((y) => y !== x), ...COMBOS.filter((y) => y.to !== x.to)].slice(0, 4) : x.inn.length ? x.inn.map(find) : PRODUCTS.filter((y) => y !== x && y.cat === x.cat).slice(0, 4);
  return `<main><div class="pd" ${x.tone ? `style="--tone:${x.tone}"` : ''}><div class="ph${x.items ? '' : ' s'}"><img src="${img(x)}" alt="${esc(x.name)}"><a class="ib bk" href="${to()}" aria-label="Quay lại">${ico(I.back)}</a>${(x.imgs || []).length > 1 ? `<div class="gl">${x.imgs.map((u, i) => `<button data-g="${i}" aria-pressed="${i === 0}" aria-label="Xem ảnh ${i + 1}"><img src="${u}" alt=""></button>`).join('')}</div>` : ''}</div><div class="in"><h1 class="hx">${esc(x.name)}</h1><p class="mu">${x.items ? `Combo ${x.id}, ${x.cnt} món` : esc(x.fact)}</p><div class="pp">${price(x)}</div>${buy(x, 'dk')}
${x.items ? `<h2 class="h3">Trong bộ có gì</h2><ul class="it">${x.items.map((i) => `<li><span class="tn" aria-hidden="true" style="background-position:${i.pos}"></span><div><strong>${esc(i.n)}</strong><span class="mu">${esc(i.d)}</span></div></li>`).join('')}</ul>` : ''}
<ul class="hl">${x.items ? `<li>${ico(I.web)}<span>Bán đến hết ${(x.end || '2026-12-31').split('-').reverse().join('/')}.</span></li>` : ''}<li>${ico(I.call)}<span>Shop gọi xác nhận đơn và báo phí giao hàng.</span></li><li>${ico(I.ship)}<span>Trả tiền khi nhận hàng, hoặc chuyển khoản.</span></li></ul></div></div>
<section class="sc w rel"><div class="sh"><h2 class="h3">${x.items ? 'Bộ quà khác' : x.inn.length ? 'Bộ quà có món này' : 'Món lẻ khác'}</h2></div><div class="g n4">${near.map(tile).join('')}</div></section></main>`;
};
const chead = (t, v) => `<div class="cd"><a class="ib" href="${to(v)}" aria-label="Quay lại">${ico(I.back)}</a><h1 class="hx">${t}</h1></div>`;
const sum = () => `<p class="su"><strong>Tiền hàng</strong><strong class="big">${vnd(total())}</strong></p>`;
const cart = () => `<main class="co">${chead('Giỏ hàng', '')}${count() ? lines().map(({ x, q }) => `<div class="li"><img src="${img(x)}" alt=""><div><strong>${esc(x.name)}${x.items ? ` (combo ${x.id})` : ''}</strong><div class="q"><button data-q="${x.id}" data-n="-1" aria-label="Bớt một ${esc(x.name)}">−</button><span>${q}</span><button data-q="${x.id}" data-n="1" aria-label="Thêm một ${esc(x.name)}">+</button></div></div><strong class="nw">${vnd(x.price * q)}</strong></div>`).join('') + `<div class="end"><p class="su mu"><span>Phí giao hàng</span><span>Shop báo khi gọi xác nhận</span></p>${sum()}<a class="b" href="${to('dat')}">Tiếp tục đặt hàng</a></div>` : `<div class="em"><h2 class="h2">Giỏ đang trống</h2><p>Chọn một bộ quà hoặc món lẻ để bắt đầu.</p><a class="b l" href="${to()}" data-j="bo">Xem bộ quà</a><img src="img/cho.png" alt=""></div>`}</main>`;
const field = (i, l, hint, type, ac) => `<div class="fd"><label for="${i}">${l}</label>${hint ? `<span class="mu" id="${i}-g">${hint}</span>` : ''}<input id="${i}" type="${type}" autocomplete="${ac}" value="${esc(S.form[i] || '')}" aria-describedby="${i}-g ${i}-l"${S.err[i] ? ' aria-invalid="true"' : ''}>${S.err[i] ? `<p class="er" id="${i}-l" role="alert">${S.err[i]}</p>` : ''}</div>`;
const form = () => `<main class="co">${chead('Thông tin nhận hàng', 'gio')}<form id="f" novalidate>${field('ten', 'Tên người nhận', '', 'text', 'off')}${field('sdt', 'Số điện thoại', 'Shop gọi số này để xác nhận đơn.', 'tel', 'off')}${field('diachi', 'Địa chỉ nhận hàng', 'Số nhà, đường, phường xã, tỉnh thành.', 'text', 'off')}${field('ghichu', 'Ghi chú (không bắt buộc)', 'Ví dụ: giao sau 18 giờ.', 'text', 'off')}<fieldset><legend>Cách trả tiền</legend>${[['cod', 'Trả tiền khi nhận hàng', 'Trả tiền mặt cho người giao hàng'], ['ck', 'Chuyển khoản', 'Chuyển sau khi shop gọi báo tổng tiền']].map(([k, a, b]) => `<label class="ra"><input type="radio" name="tra" id="tra-${k}" value="${k}"${S.pay === k ? ' checked' : ''}><span><strong>${a}</strong><span class="mu">${b}</span></span></label>`).join('')}</fieldset><div class="end">${sum()}<button class="b" type="submit">Đặt hàng</button><p class="mu">Bản xem thử: bạn điền thông tin giả cũng được, ${SHOP ? 'đơn chỉ lưu trên trình duyệt này để xem trong trang quản trị' : 'trang này không gửi hay lưu đơn'}.</p></div></form></main>`;
const done = () => `<main class="dn"><canvas class="roi giay" aria-hidden="true"></canvas><div class="co"><img src="img/cho.png" alt="" width="132"><h1 class="h1">Shop đã nhận đơn của bạn</h1><p>Shop sẽ gọi vào số bạn đã điền để xác nhận đơn và báo phí giao hàng.</p><dl><div><dt class="mu">Mã đơn</dt><dd>${S.done.id}</dd></div><div><dt class="mu">Tiền hàng</dt><dd>${vnd(S.done.total)}</dd></div><div><dt class="mu">Cách trả tiền</dt><dd>${S.done.pay === 'cod' ? 'Khi nhận hàng' : 'Chuyển khoản'}</dd></div></dl>${S.done.pay === 'ck' ? `<div class="bk2"><strong>Chuyển khoản sau khi shop gọi báo tổng tiền</strong><br>Số tài khoản của shop sẽ hiện ở đây.<br>Nội dung chuyển khoản: ${S.done.id}</div>` : ''}<p>Đây là bản xem thử nên chưa có đơn nào được gửi đi.</p>${SHOP ? '<a class="b o" href="quan-tri.html#dh">Xem đơn này ở trang quản trị</a>' : ''}<a class="b l" href="${to()}">Xem thêm bộ quà</a></div></main>`;

const read = () => {
  const h = location.hash.slice(1);
  const s = STYLES.find(([k]) => h === k || h.startsWith(k + '-'));
  style = s ? s[0] : 'ruou-vang';
  view = s ? h.slice(s[0].length + 1) : '';
};
const draw = (cls = '') => {
  document.querySelectorAll('link[data-style]').forEach((l) => { l.media = l.dataset.style === style ? 'all' : 'not all'; });
  document.documentElement.dataset.kieu = style;
  $('#sw').innerHTML = STYLES.map(([k, t]) => `<a href="#${k}${view ? '-' + view : ''}"${k === style ? ' aria-current="true"' : ''}>${t}</a>`).join('');
  const x = find(view.replace('combo-', ''));
  let body;
  if (view === 'gio') body = header() + cart();
  else if (view === 'dat' && count()) body = header() + form();
  else if (view === 'xong' && S.done) body = done();
  else if (x) body = header() + detail(x) + footer() + `<div class="bar">${buy(x, 'bb')}</div>`;
  else if (view === 'dat') body = header() + cart();
  else body = header() + '<main>' + HOME[style]() + '</main>' + footer() + (style === 'toi-gian' && count() ? `<div class="mini"><a class="b" href="${to('gio')}"><span>Xem giỏ, ${count()} món</span><span class="mp">${vnd(total())}</span></a></div>` : '');
  const act = document.activeElement, id = act && act.id, sel = act && act !== document.body && act.closest('#app') ? ['q', 'n', 'add', 'f', 'a'].filter((k) => act.dataset[k] !== undefined).map((k) => `[data-${k}="${act.dataset[k]}"]`).join('') : '';
  $('#app').className = 'mk ' + cls;
  document.documentElement.dataset.nhom = S.f;
  $('#app').innerHTML = body;
  const back = id && document.getElementById(id) || (sel && [...document.querySelectorAll(sel)].find((e) => e.offsetParent));
  if (back) back.focus({ preventScroll: true });
};
const jump = (id) => { const e = id === 'top' ? document.body : document.getElementById(id); if (e) e.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }); };
let want = '';
const pos = {};
try { history.scrollRestoration = 'manual'; } catch {}
addEventListener('scroll', () => { pos[view] = scrollY; }, { passive: true });
// Đổi cảnh: ảnh bộ quà đang bấm phóng to thành ảnh của trang chi tiết
const seen = (q) => [...document.querySelectorAll(q)].find((e) => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 60 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; });
const pic = (v) => seen('.pd .ph img') || seen(`#app a[href="${to(v)}"] img`);
const swap = (fn, before, after) => {
  if (!document.startViewTransition || calm()) { fn(); return; }
  const a = before && before();
  if (a) a.style.viewTransitionName = 'anh';
  let b;
  const t = document.startViewTransition(() => { if (a) a.style.viewTransitionName = ''; fn(); b = a && after && after(); if (b) b.style.viewTransitionName = 'anh'; });
  t.finished.finally(() => { if (b) b.style.viewTransitionName = ''; });
};
const route = () => {
  const s0 = style, v0 = view, y = { ...pos };
  read();
  const s1 = style, v1 = view;
  S.menu = false; S.just = ''; if (last !== v1) S.added = '';
  const go = () => {
    draw('vao');
    if (want) { const e = want === 'top' ? document.body : document.getElementById(want); want = ''; if (e) e.scrollIntoView(); }
    else if (s0 !== s1 || v0 !== v1) scrollTo(0, s0 === s1 && v1 === '' && v0 !== 'xong' ? y[''] || 0 : 0);
    last = v1;
  };
  style = s0;
  const item = v1 && find(v1.replace('combo-', '')) ? v1 : v0;
  const from = s0 === s1 && v0 !== v1 && find(item.replace('combo-', '')) && (() => v1 === item && v0 && find(v0.replace('combo-', '')) ? seen(`#app .rel a[href="${to(item)}"] img`) : pic(item));
  swap(() => { style = s1; go(); }, from, () => { return pic(item); });
};
const bump = (e) => e && !calm() && e.animate(e.offsetWidth > 100 ? [{ transform: 'none' }, { transform: 'scale(1.03)' }, { transform: 'none' }] : [{ transform: 'scale(1)' }, { transform: 'scale(1.35) rotate(-10deg)' }, { transform: 'scale(.92) rotate(6deg)' }, { transform: 'scale(1)' }], { duration: 480, easing: 'ease-out' });
// Ảnh món vừa thêm bay vào giỏ, chỉ khi giỏ đang ở trong màn hình
const fly = (r, src) => {
  const t = seen('.hd .r') || seen('.mini .b');
  if (calm() || !r || !t) return;
  const e = t.getBoundingClientRect(), i = new Image(), z = Math.min(r.width, 160);
  i.src = src; i.alt = ''; i.className = 'fly';
  i.style.cssText = `left:${r.left + r.width / 2 - z / 2}px;top:${r.top + r.height / 2 - z / 2}px;width:${z}px;height:${z}px`;
  document.body.append(i);
  const dx = e.left + e.width / 2 - r.left - r.width / 2, dy = e.top + e.height / 2 - r.top - r.height / 2;
  i.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .4}px,${dy * .55 - 50}px) scale(.7) rotate(-8deg)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.12) rotate(8deg)`, opacity: .5 }], { duration: 620, easing: 'cubic-bezier(.45,0,.3,1)' }).finished.finally(() => { i.remove(); bump(seen('.hd .r') || seen('.mini .b')); });
};
// Ảnh đầu trang của kiểu Rượu vang
const show = (n) => {
  hi = n;
  const h = $('.hero'); if (!h || style !== 'ruou-vang') return;
  h.style.setProperty('--g', HERO[n][1]);
  h.querySelectorAll('.im img').forEach((e, i) => { e.classList.toggle('on', i === n); e.alt = i === n ? find(HERO[n][0]).name : ''; });
  h.querySelectorAll('.th [data-h]').forEach((e, i) => e.setAttribute('aria-pressed', i === n));
  $('#cap').innerHTML = cap();
};
const playing = (v) => { play = v; const b = $('#play'); if (b) { b.innerHTML = ico(v ? I.pause : I.play); b.setAttribute('aria-label', v ? 'Dừng đổi ảnh' : 'Tự đổi ảnh'); } };
if (calm()) play = false;
setInterval(() => { if (play && !document.hidden && !view && style === 'ruou-vang' && seen('.hero .im') && !$('.hero :focus-visible')) show((hi + 1) % HERO.length); }, 4500);
// Tuyết rơi (Đêm Noel) và giấy màu (đặt xong)
const bits = Array.from({ length: 90 }, (_, i) => ({ x: Math.random(), y: Math.random(), z: .35 + Math.random() * .65, p: Math.random() * 7, c: ['#FBDD8B', '#F490A8', '#7CC0DA', '#9CC96B', '#FFFCFA'][i % 5] }));
let t0 = 0, cv0 = null, born = 0;
const tick = (t) => {
  requestAnimationFrame(tick);
  const c = $('.roi'), dt = Math.min(50, t - t0); t0 = t;
  if (!c || calm() || !c.offsetWidth) return;
  if (c !== cv0) { cv0 = c; born = t; const k = Math.min(2, devicePixelRatio); c.width = c.offsetWidth * k; c.height = c.offsetHeight * k; }
  if (c.getBoundingClientRect().bottom < 0) return;
  const g = c.getContext('2d'), W = c.width, H = c.height, k = W / c.offsetWidth, paper = c.classList.contains('giay'), age = t - born;
  g.clearRect(0, 0, W, H);
  if (paper && age > 5000) return;
  for (const b of bits) {
    const x = b.x * W + Math.sin(t / 1400 + b.p) * 18 * k * b.z;
    if (paper) {
      const y = (age / 1000 * (150 + 190 * b.z) - b.y * 420 - 20) * k;
      g.save(); g.translate(x, y); g.rotate(b.p + t / 300 * b.z); g.scale(1, Math.cos(t / 180 + b.p)); g.globalAlpha = Math.min(1, (5000 - age) / 900); g.fillStyle = b.c; g.fillRect(-5 * k, -3 * k, 10 * k, 7 * k); g.restore();
    } else {
      b.y += dt * (18 + 34 * b.z) / 1000 / c.offsetHeight; if (b.y > 1.02) { b.y = -.02; b.x = Math.random(); }
      g.globalAlpha = .25 + .6 * b.z; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, b.y * H, (.7 + 2.300 * b.z * b.z) * k, 0, 7); g.fill();
    }
  }
};
requestAnimationFrame(tick);
const put = (id, n) => { S.cart[id] = Math.max(0, (S.cart[id] || 0) + n); if (!S.cart[id]) delete S.cart[id]; };

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a],[data-f],[data-j],[data-q],[data-add],[data-h],[data-g]');
  if (!b) return;
  const d = b.dataset;
  if (d.g) { $('.pd .ph > img').src = b.querySelector('img').src; b.parentNode.querySelectorAll('button').forEach((e) => e.setAttribute('aria-pressed', e === b)); }
  else if (d.h) { show(+d.h); playing(false); }
  else if (d.a === 'play') playing(!play);
  else if (d.a === 'dog') { if (!calm()) b.animate([{ transform: 'none' }, { transform: 'translateY(-26px) rotate(-4deg)' }, { transform: 'translateY(0) scale(1.04,.96)' }, { transform: 'translateY(-10px) rotate(3deg)' }, { transform: 'none' }], { duration: 700, easing: 'ease-in-out' }); }
  else if (d.j) {
    if (b.tagName === 'A' && view) { want = d.j; return; }
    e.preventDefault(); if (S.menu) { S.menu = false; draw(); } jump(d.j);
  } else if (d.f !== undefined) { S.f = d.f; S.just = ''; if (style === 'toi-gian') swap(() => draw()); else { draw('loc'); if (d.f) jump('bo'); } }
  else if (d.q) { put(d.q, +d.n); draw(); }
  else if (d.add) { const i = b.closest('li').querySelector('img'), r = i.getBoundingClientRect(); put(d.add, 1); S.just = S.cart[d.add] === 1 ? d.add : ''; draw(S.mini ? '' : 'len'); S.mini = 1; S.just = ''; fly(r, i.src); }
  else if (d.a === 'menu') { S.menu = !S.menu; draw(); }
  else if (d.a === 'all') { S.all = true; draw(); }
  else {
    const id = view.replace('combo-', '');
    if (d.a === 'add') { const i = $('.pd .ph img'); put(id, 1); S.added = id; draw('them'); fly(seen('.pd .ph img')?.getBoundingClientRect(), i.src); }
    if (d.a === 'buy') { if (!S.cart[id]) put(id, 1); location.hash = to('gio'); }
  }
});
document.addEventListener('input', (e) => { if (e.target.name === 'tra') S.pay = e.target.value; else if (e.target.closest('#f')) S.form[e.target.id] = e.target.value; });
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = (k) => (S.form[k] || '').trim(), tel = v('sdt').replace(/[\s.-]/g, ''), err = {};
  if (!v('ten')) err.ten = 'Bạn chưa điền tên người nhận.';
  if (!tel) err.sdt = 'Bạn chưa điền số điện thoại.'; else if (!/^0\d{9}$/.test(tel)) err.sdt = 'Số điện thoại cần 10 số, bắt đầu bằng số 0.';
  if (!v('diachi')) err.diachi = 'Bạn chưa điền địa chỉ nhận hàng.';
  S.err = err;
  const bad = Object.keys(err)[0];
  if (bad) { draw(); document.getElementById(bad).focus(); return; }
  S.done = { total: total(), pay: S.pay, id: SHOP ? SHOP.order({ who: v('ten'), tel: v('sdt'), addr: v('diachi') + (v('ghichu') ? '. Ghi chú: ' + v('ghichu') : ''), pay: S.pay, sum: total(), lines: lines().map(({ x, q }) => ({ id: x.id, name: x.name.replace(/\u00a0/g, ' ') + (x.items ? ` (${x.id})` : ''), q })) }) : 'MK-1043' }; S.cart = {}; S.form = {};
  location.hash = to('xong');
});
addEventListener('hashchange', route);
if (SHOP) addEventListener('storage', () => location.reload());
read(); last = view; draw('vao');
}
