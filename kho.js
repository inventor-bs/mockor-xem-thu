// Lưu thử trong trình duyệt của người xem. Không gửi dữ liệu đi đâu.
const MOCKOR = {
  key: 'mockor-xem-thu',
  read() { try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch { return {}; } },
  save(o) { try { localStorage.setItem(this.key, JSON.stringify({ ...this.read(), ...o })); return true; } catch { return false; } },
  clear() { try { localStorage.removeItem(this.key); } catch {} },
  // Đơn đặt ở trang bán hàng, để trang quản trị đọc
  order(o) {
    const k = this.read(), list = (k.orders || []).filter((x) => x.id), id = 'MK-' + (1043 + list.length), d = new Date();
    list.unshift({ id, t: String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), day: 0, ngay: d.toDateString(), who: o.who, tel: o.tel, addr: o.addr, items: o.lines.map((l) => [l.name, l.q]), sum: o.sum, pay: o.pay === 'ck' ? 'Chuyển khoản' : 'Khi nhận hàng', st: o.pay === 'ck' ? 'Chờ chuyển khoản' : 'Mới', ship: '' });
    const prods = k.prods && k.prods.map((p) => { const l = o.lines.find((x) => x.id === p.id); return l ? { ...p, stock: Math.max(0, p.stock - l.q) } : p; });
    this.save({ orders: list, ...(prods ? { prods } : {}) });
    return id;
  },
  // Đổi giá, tên, ẩn hiện ở trang bán hàng theo trang quản trị
  apply(combos, prods) {
    const k = this.read(), flat = (s) => String(s).replace(/\u00a0/g, ' '), today = new Date(); today.setHours(0, 0, 0, 0);
    const pay = (p) => { const c = p.dt === 'pct' ? p.price * p.dv / 100 : p.dt === 'vnd' ? p.dv : 0; return c >= p.price ? p.price : Math.round(p.price - c); };
    const run = (list, adm, more) => {
      if (!adm) return;
      const out = adm.filter((p) => p.price && p.show && !(p.to && new Date(p.to + 'T23:59:59') < today)).map((p) => {
        const x = list.find((y) => y.id === p.id) || { id: p.id, name: p.name, tone: '#E9DDD8', isNew: true };
        if (flat(x.name) !== p.name) x.name = p.name;
        x.price = pay(p); x.old = x.price < p.price ? p.price : 0;
        if (p.imgs) { x.img = p.img; x.imgs = p.imgs; }
        more(x, p); return x;
      });
      list.splice(0, list.length, ...out.sort((a, b) => a.price - b.price));
    };
    run(combos, k.combos, (x, p) => {
      x.to = p.who; x.end = p.to;
      if (p.ie || x.isNew) { const old = x.items || []; x.items = p.items.map((i) => { const o = old.find((y) => y.n === i.n); return { n: (i.q > 1 ? i.q + ' ' : '') + i.n, d: o ? o.d : '', pos: o ? o.pos : '' }; }); x.cnt = p.items.reduce((a, i) => a + i.q, 0); }
      if (x.isNew) x.img = p.img;
    });
    run(prods, k.prods, (x, p) => { x.out = p.stock === 0; if (x.isNew) { x.cat = p.cat; x.fact = p.cat; x.inn = []; x.img = p.img; } });
    prods.forEach((x) => { x.inn = x.inn.filter((i) => combos.some((c) => c.id === i)); });
  },
};
