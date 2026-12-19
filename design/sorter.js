/**
 * Sorter: a desk letter rack, three grooves of four envelopes. The envelope
 * under the pointer rises out of its slot and takes the bright edge; the
 * others file down into theirs, staggered outwards from it on the 700ms lift
 * curve. At rest the rack is uneven, tallest at the back, and one envelope
 * stands bright. The slider is the stagger, in ms.
 *
 * Hit test: static parallelograms over each envelope's REST face, nearest
 * first, so an envelope rising or sinking never moves the choice.
 */
const {
  Cam, facing, fit, open, poly, prism, proj, ringAt, rings, rrect, run, seg,
  tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const COLS = 4, ROWS = 3, PX = 30, PY = 20, EW = 24, ET = 2.4, LIFT = 16, SINK = 0.62;
const X0 = -5, X1 = COLS * PX + 5, Y0 = -3, Y1 = ROWS * PY + 3, RH = 12;
const REST = [[30, 42, 27, 34], [24, 31, 22, 28], [18, 23, 26, 20]];
const MARK = [0, 1];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.92);
  fit(C, [[X0, Y0, -RH], [X1, Y1, -RH], [X1, Y0, -RH], [X0, Y1, -RH], [X0, Y0, 42 + LIFT], [X1, Y0, 34 + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [br, bi] = rings(X0, Y0, X1, Y1, 6, 2);
  put(solid(g), prism(P, front, br, bi, -RH, 0));

  const env = [];
  for (let r = 0; r < ROWS; r++) {
    const ym = r * PY + PY / 2, slot = rrect(-1.5, ym - 2.6, COLS * PX + 1.5, ym + 2.6, 2.2, 4);
    mk("path", { d: poly(ringAt(P, slot, 0)), class: "nf lo" }, g);
    for (let c = 0; c < COLS; c++) {
      const x0 = c * PX + (PX - EW) / 2, y0 = ym - ET / 2;
      const [ring, inner] = rings(x0, y0, x0 + EW, y0 + ET, 1.1, 0.5);
      const el = solid(g), flap = mk("path", { class: "nf lo" }, el.g);
      env.push({ r, c, x0, y0, ring, inner, el, flap, h0: REST[r][c], h: tween(REST[r][c]), drawn: NaN });
    }
    // the groove's near lip, over the feet of its own envelopes
    mk("path", { d: open(ringAt(P, run(slot, front), 0)), class: "nf" }, g);
  }

  function draw(e, h) {
    if (h === e.drawn) return;
    e.drawn = h;
    put(e.el, prism(P, front, e.ring, e.inner, 0, h));
    const yf = e.y0 + ET, xm = e.x0 + EW / 2, v = Math.min(9, h * 0.32);
    e.flap.setAttribute("d", seg(P(e.x0 + 1.6, yf, h - 1.2), P(xm, yf, h - v)) + seg(P(xm, yf, h - v), P(e.x0 + EW - 1.6, yf, h - 1.2)));
  }

  // Hit regions: each envelope's rest face, one pitch wide, never redrawn.
  const regions = env.map((e) => {
    const ym = e.y0 + ET, xa = e.c * PX, xb = xa + PX;
    const A = P(xa, ym, 0), B = P(xb, ym, 0), D = P(xa, ym, e.h0 + 4);
    const u = [B[0] - A[0], B[1] - A[1]], w = [D[0] - A[0], D[1] - A[1]], det = u[0] * w[1] - u[1] * w[0];
    return { A, u, w, det };
  });
  function hit([x, y]) {
    for (let i = env.length - 1; i >= 0; i--) {
      const { A, u, w, det } = regions[i], qx = x - A[0], qy = y - A[1];
      const s = (qx * w[1] - qy * w[0]) / det, t = (u[0] * qy - u[1] * qx) / det;
      if (s >= 0 && s <= 1 && t >= 0 && t <= 1) return i;
    }
    return -1;
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const e of env) { draw(e, tval(e.h, now)); if (!tdone(e.h, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  const markIdx = MARK[0] * COLS + MARK[1];
  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : markIdx;
    act = a;
    env.forEach((e, i) => {
      const f = env[from], dist = Math.max(Math.abs(e.r - f.r), Math.abs(e.c - f.c));
      const to = a < 0 ? e.h0 : i === a ? e.h0 + LIFT : e.h0 * SINK;
      tset(e.h, to, now, dist * stag);
      e.el.sil.classList.toggle("hi", a < 0 ? i === markIdx : i === a);
    });
    read.textContent = a < 0 ? "rest" : `slot ${env[a].r + 1}·${env[a].c + 1}`;
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "sorter",
  means: "A letter rack: the envelope under the pointer rises from its slot while the rest file down around it.",
  rules: [1, 2, 5, 6],
  range: [0, 45, 100],
  tour: [[110, 165], [219, 185], [287, 172], null],
  mount,
});
