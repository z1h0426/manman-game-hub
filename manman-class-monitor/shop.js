(() => {
  'use strict';
  const coins = [10, 5, 1]; // 用角计算，避免小数舍入。
  const amounts = ['1元', '5角', '1角'];
  const money = n => (n >= 10 ? Math.floor(n / 10) + '元' : '') + (n % 10 ? n % 10 + '角' : '') || '0元';
  const sum = (v, weights = [1, 1, 1]) => v.reduce((n, x, i) => n + x * weights[i], 0);
  function ways(wallet, target, count = null) {
    const result = [];
    for (let a = 0; a <= wallet[0]; a++) for (let b = 0; b <= wallet[1]; b++) {
      const c = target - 10 * a - 5 * b;
      if (c >= 0 && c <= wallet[2] && (count === null || a + b + c === count)) result.push([a, b, c]);
    }
    return result;
  }
  const goods = [
    ['彩纸', '<path fill="#c67860" d="m11 20 32-10 7 29-32 9z"/><path fill="#f2bb62" d="m9 15 34-3 3 29-34 4z"/><path fill="#82b6ae" d="m12 8 31 5-4 30-31-5z"/><path fill="none" d="m16 16 18 3m-19 2 11 2"/>'],
    ['胶棒', '<g transform="rotate(18 28 27)"><rect fill="#7687ae" x="17" y="5" width="19" height="11" rx="3"/><path fill="#f8e9bc" d="M18 16h17v27H18z"/><path fill="#85b9a5" d="M18 23h17v12H18z"/><path fill="#eca47f" d="M17 43h19v6H17z"/><path fill="none" d="M22 10h10m-10 17h9"/></g>'],
    ['星星贴纸', '<path fill="#f6d0ab" d="m11 6 33 4-5 36-33-4z"/><path fill="#f6bd53" d="m23 12 2 4 5 1-4 3 1 5-5-3-4 2 1-5-3-4h5z"/><path fill="#eb927b" d="m31 29 2 3 4 1-3 2v5l-3-2-4 1 1-4-3-3h4z"/><circle fill="#7fb4ac" cx="17" cy="31" r="3"/>'],
    ['铅笔', '<g transform="rotate(32 27 27)"><path fill="#e7a08a" d="M21 7a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v6H21z"/><path fill="#a6c5be" d="M21 12h12v5H21z"/><path fill="#f1ba54" d="M21 17h12v22l-6 11-6-11z"/><path fill="#f3d4ac" d="m21 39 6 11 6-11z"/><path fill="#455549" d="m25 46 2 4 2-4z"/><path fill="none" d="M26 19v17"/></g>'],
    ['花纹胶带', '<ellipse fill="#d48a79" cx="27" cy="29" rx="18" ry="13"/><path fill="#efd49b" d="M9 24v7c0 8 9 13 19 13s17-6 17-13v-7z"/><ellipse fill="#93bdaf" cx="27" cy="24" rx="18" ry="13"/><ellipse fill="#fff5dc" cx="27" cy="24" rx="8" ry="6"/><path fill="none" d="m14 34 4 4m4-2 4 5m5-6 3 4"/>']
  ];
  const css = `
    .station-shop{color:inherit}
    .shop-shelf,.shop-wallet{display:grid;gap:8px;margin:8px 0 12px}
    .shop-shelf{grid-template-columns:repeat(auto-fit,minmax(105px,1fr))}
    .shop-product{display:flex;align-items:center;gap:8px;justify-content:center;border-bottom:3px solid #d6b791;border-radius:12px 12px 4px 4px;background:#f7eddc;padding:7px 4px}
    .shop-product svg{width:44px;height:44px;flex:0 0 auto}
    .shop-product strong,.shop-product small{display:block;line-height:1.4}.shop-product small{color:#744924;font-weight:700;font-size:14px}
    .shop-order{background:#fff7dc;border:1px dashed #c5a66e;border-radius:10px;padding:8px 12px;line-height:1.6;margin:10px 0;font-size:.94rem}
    .shop-wallet{grid-template-columns:repeat(3,minmax(0,1fr))}
    .shop-stack{display:grid;gap:4px;text-align:center;align-content:start}
    .shop-stack button{font:inherit;cursor:pointer}
    .shop-give{border:1px solid #c9d6cb;background:#f6f8ed;color:#334a41;border-radius:13px;padding:8px 2px 6px;display:grid;justify-items:center;gap:5px;min-height:74px}
    .shop-give:hover:not(:disabled){background:#eaf2e7}
    .shop-give:disabled,.shop-back:disabled{opacity:.48;cursor:default}
    .shop-coin{display:grid;place-items:center;border:2px solid #aaa999;outline:1px solid #dddac5;outline-offset:-5px;border-radius:50%;width:44px;height:44px;color:#4d524e;font-size:17px;font-weight:800;background:linear-gradient(135deg,#fffdf0,#d0d0bf);box-shadow:0 2px 0 #aaa999}
    .shop-stack:nth-child(2) .shop-coin{border-color:#b28f44;outline-color:#dfc277;background:linear-gradient(130deg,#fff2ba,#e0b65e);color:#654921;box-shadow:0 2px 0 #ad8944}
    .shop-give small{font-size:12px;font-weight:600}
    .shop-back{font-size:13px!important;background:none;color:#496055;border:1px dashed #b9c8bd;border-radius:8px;min-height:34px;white-space:nowrap}
    .shop-paid{border-left:4px solid #699d88;border-radius:5px;background:#eaf3e8;padding:8px 12px;margin:10px 0;font-size:.96rem}.shop-paid strong{color:#276149}
    @media(max-width:420px){.shop-shelf,.shop-wallet{gap:5px}.shop-product{gap:2px}.shop-product svg{width:35px;height:35px}.shop-back{font-size:12px!important}}
  `;
  function shop(host, ctx) {
    const level = ctx.level;
    const pick = arr => arr[Math.floor(ctx.rng() * arr.length)];
    const goodsCount = level === 1 ? 1 : 2;
    const pool = [...goods], order = [];
    for (let i = 0; i < goodsCount; i++) order.push(pool.splice(Math.floor(ctx.rng() * pool.length), 1)[0]);
    const wallet = [2 + Math.floor(ctx.rng() * 2), 2 + Math.floor(ctx.rng() * 3), 5 + Math.floor(ctx.rng() * 4)];
    const candidates = [];
    for (let n = level === 1 ? 6 : level === 2 ? 13 : 18; n <= (level === 1 ? 18 : level === 2 ? 28 : 35); n++) {
      const solutions = ways(wallet, n);
      if (!solutions.length) continue;
      if (level === 1) candidates.push([n, null]);
      else for (const count of new Set(solutions.map(v => sum(v)))) {
        if (count >= 3 && count <= (level === 2 ? 6 : 8)) candidates.push([n, count]);
      }
    }
    const [target, count] = pick(candidates);
    const coupon = level === 3 ? pick([5, 10]) : 0;
    const first = goodsCount === 1 ? target : pick(Array.from({length: target + coupon - 9}, (_, i) => 5 + i));
    const price = [first, target + coupon - first];
    const paid = [0, 0, 0];
    let finished = false;
    const scene = ['韩乐凡要给手工角做一张小招牌，请你帮忙买材料。', '赵若妍正在装饰班级留言板，请你买齐这两样文具。', '满满和同学们要做一张立体贺卡。店主送了一张优惠券！'][level - 1];
    host.innerHTML = `<section class="station-shop"><style>${css}</style><p class="puzzle-intro">${scene}</p>
      <div class="shop-shelf">${order.map(([label, art], i) => `<div class="shop-product" data-price="${price[i]}"><svg aria-hidden="true" viewBox="0 0 54 54"><g stroke="#42564b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${art}</g></svg><div><strong>${label}</strong><small>${money(price[i])}</small></div></div>`).join('')}</div>
      <p class="shop-order" data-coupon="${coupon}" data-count="${count ?? ''}"><strong>购物单：</strong>${goodsCount === 1 ? '买 1 件' : '两件各买 1 个'}${coupon ? '，总价减去 <b>' + money(coupon) + '</b>' : ''}。付的钱要正好${count === null ? '。' : '，还要正好用 <b>' + count + ' 枚</b>硬币。'}</p>
      <div class="shop-wallet" aria-label="零钱袋">${amounts.map((name, i) => `<div class="shop-stack"><button type="button" class="shop-give" data-give="${i}" aria-label="付一枚${name}硬币"><span class="shop-coin">${name}</span><small></small></button><button type="button" class="shop-back" data-back="${i}" aria-label="收回一枚${name}硬币"></button></div>`).join('')}</div>
      <div class="shop-paid" aria-live="polite"></div><div class="actions"><button type="button" class="primary shop-submit">交给店主</button></div></section>`;
    const gives = [...host.querySelectorAll('.shop-give')], backs = [...host.querySelectorAll('.shop-back')];
    const tally = host.querySelector('.shop-paid'), submit = host.querySelector('.shop-submit');
    const update = () => {
      gives.forEach((el, i) => {
        el.disabled = paid[i] >= wallet[i] || finished;
        el.querySelector('small').textContent = '＋付一枚 · 剩' + (wallet[i] - paid[i]);
        backs[i].textContent = '－收回 · 已付' + paid[i];
        backs[i].disabled = paid[i] === 0 || finished;
      });
      tally.innerHTML = '柜台上：<strong>' + money(sum(paid, coins)) + '</strong>，共 <b>' + sum(paid) + ' 枚</b>硬币。';
    };
    gives.forEach((el, i) => { el.onclick = () => { if (!finished && paid[i] < wallet[i]) { paid[i]++; update(); } }; });
    backs.forEach((el, i) => { el.onclick = () => { if (!finished && paid[i] > 0) { paid[i]--; update(); } }; });
    const solutions = ways(wallet, target, count);
    const hint = () => {
      const total = sum(paid, coins), used = sum(paid);
      if (total === target && (count === null || used === count)) return '金额和购物单都对上啦，把硬币交给店主吧。';
      if (!used && level > 1) return '先把两张价签相加' + (coupon ? '，再减去优惠券的' + money(coupon) : '') + '。这次要付' + money(target) + '。记得数硬币！';
      const distance = v => sum(v.map((x,i) => Math.abs(x - paid[i])));
      const best = solutions.reduce((a, b) => distance(a) <= distance(b) ? a : b);
      const excess = paid.findIndex((x,i) => x > best[i]);
      if (excess >= 0) return '试试先收回一枚' + amounts[excess] + '硬币，给别的组合留个位置。';
      const needed = best.findIndex((x,i) => x > paid[i]);
      return '离' + money(target) + '还差' + money(target - total) + '。可以先付一枚' + amounts[needed] + '硬币。';
    };
    ctx.setHint(hint);
    submit.onclick = () => {
      if (finished) return;
      const diff = target - sum(paid, coins), used = sum(paid);
      if (diff !== 0) return ctx.feedback(diff > 0 ? '还少了' + money(diff) + '。看看零钱袋，可以补哪种硬币？' : '多付了' + money(-diff) + '。点「收回」拿回一枚，再试试。');
      if (count !== null && used !== count) return ctx.feedback('金额正好！现在有' + used + '枚，购物单要' + count + '枚。试试把' + (used > count ? '几枚小硬币换成大硬币' : '大硬币换成几枚小硬币') + '。');
      finished = true; submit.disabled = true; update();
      ctx.win('你用' + used + '枚硬币付清了' + money(target) + '，把' + order.map(x => x[0]).join('和') + '带回了手工角。');
    };
    update();
  }
  (window.Puzzles ||= {}).shop = shop;
})();
