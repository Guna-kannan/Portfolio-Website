import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export function stage(steps, reduced) {
  const canvas = document.querySelector("canvas"),
    renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-8, 8, 5, -5, 0.1, 90);
  camera.position.z = 40;
  scene.add(new T.HemisphereLight(0xfffaff, 0xcac4ee, 1.55));
  for (const [x, y, z, p] of [
    [-6, 9, 6, 2.15],
    [4, 3, -5, 2.7],
    [4, 1, 4, 0.48],
  ]) {
    const l = new T.DirectionalLight(0xfff6e5, p);
    l.position.set(x, y, z);
    scene.add(l);
  }
  const ink = 0x181820,
    shoe = 0x17171b,
    pants = 0x202338,
    skin = 0xffe1ce,
    hair = 0x211922,
    white = 0xf8f5ea,
    violet = 0x7740f8,
    lime = 0xd5fc49,
    pink = 0xff536d;
  const mats = new Map(),
    sphere = new T.SphereGeometry(1, 24, 16);
  function add(parent, obj, x = 0, y = 0, z = 0) {
    parent.add(obj);
    obj.position.set(x, y, z);
    return obj;
  }
  function group(parent = scene, ...xyz) {
    return add(parent, new T.Group(), ...xyz);
  }
  function mesh(parent, geo, c, ...xyz) {
    if (!mats.has(c))
      mats.set(
        c,
        c.isMaterial
          ? c
          : new T.MeshStandardMaterial({ color: c, roughness: 0.55 }),
      );
    return add(parent, new T.Mesh(geo, mats.get(c)), ...xyz);
  }
  function box(p, c, w, h, d, x = 0, y = 0, z = 0, r = 0.045) {
    return mesh(p, new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z);
  }
  function ball(p, c, w, h, d, ...xyz) {
    const m = mesh(p, sphere, c, ...xyz);
    m.scale.set(w, h, d);
    return m;
  }
  function label(p, text, c, w, h, x, y, z) {
    const cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 256;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = c;
    ctx.font = "900 196px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 138, 500);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    return mesh(
      p,
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
      x,
      y,
      z,
    );
  }
  function tube(p, c, pts, r) {
    return mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((a) => new T.Vector3(...a))),
        36,
        r,
        10,
      ),
      c,
    );
  }
  function cap(c, letter) {
    const g = group();
    const m = box(g, c, 2.45, 1.03, 2.2, 0, -0.02, 0, 0.17);
    const pos = m.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const k = 1 - pos.getY(i) * 0.32;
      pos.setX(i, pos.getX(i) * k);
      pos.setZ(i, pos.getZ(i) * k);
    }
    m.geometry.computeVertexNormals();
    box(
      g,
      new T.Color(c).multiplyScalar(0.43),
      2.18,
      0.26,
      1.94,
      0,
      -0.59,
      0,
      0.1,
    );
    if (letter)
      label(
        g,
        letter,
        c === ink ? "white" : "#16151a",
        2.1,
        1.1,
        0,
        0.503,
        0,
      ).rotation.x = -Math.PI / 2;
    return g;
  }
  // The hips are the pivot for sitting, walking and standing poses.
  const actor = group(),
    body = group(actor),
    head = group(body, 0, 2.42, 0);
  box(body, ink, 1.13, 1.63, 0.69, 0, 1.03, 0, 0.24);
  ball(body, ink, 0.69, 0.32, 0.365, 0, 1.63, 0);
  box(actor, pants, 1.05, 0.65, 0.72, 0, 0.1, 0, 0.26);
  ball(body, skin, 0.23, 0.44, 0.23, 0, 1.94, 0);
  box(head, skin, 1.03, 1.13, 0.98, 0, 0, 0, 0.38);
  ball(head, hair, 0.57, 0.39, 0.53, 0, 0.4, -0.045);
  ball(head, hair, 0.54, 0.5, 0.35, 0, 0.14, -0.24);
  for (let i = 0; i < 8; i++)
    ball(
      head,
      hair,
      0.21,
      0.17,
      0.2,
      (i - 3.5) * 0.115,
      0.49 + 0.06 * Math.sin(i * 0.78),
      0.29,
    ).rotation.z = 0.3;
  ball(head, skin, 0.08, 0.09, 0.1, 0, -0.083, 0.51);
  tube(
    head,
    0x561d19,
    [
      [-0.11, -0.25, 0.491],
      [0, -0.28, 0.49],
      [0.11, -0.24, 0.49],
    ],
    0.018,
  );
  box(head, ink, 0.15, 0.033, 0.05, 0, 0.04, 0.557);
  const limbs = [];
  for (const s of [-1, 1]) {
    ball(head, skin, 0.11, 0.16, 0.105, s * 0.51, -0.04, 0);
    ball(head, hair, 0.041, 0.071, 0.025, s * 0.216, 0.02, 0.498);
    ball(head, white, 0.012, 0.014, 0.01, s * 0.21, 0.047, 0.52);
    box(head, hair, 0.21, 0.036, 0.033, s * 0.22, 0.16, 0.5).rotation.z =
      s * 0.08;
    const rim = mesh(
      head,
      new T.TorusGeometry(0.185, 0.024, 8, 36),
      ink,
      s * 0.223,
      0.025,
      0.551,
    );
    rim.scale.x = 1.11;
    box(head, ink, 0.04, 0.04, 0.5, s * 0.437, 0.055, 0.32);
    ball(head, ink, 0.135, 0.255, 0.235, s * 0.565, -0.04, -0.012);
    ball(head, 0x423878, 0.075, 0.17, 0.16, s * 0.652, -0.04, -0.012);
    const thigh = group(actor, s * 0.281, 0, 0),
      leg = group(thigh, 0, -1.3, 0),
      arm = group(body, s * 0.64, 1.65, 0),
      fore = group(arm, 0, -0.88, 0);
    box(thigh, pants, 0.52, 1.65, 0.59, 0, -0.57, 0, 0.23);
    box(leg, pants, 0.45, 1.34, 0.49, 0, -0.56, 0, 0.2);
    box(leg, shoe, 0.46, 0.36, 0.81, 0, -1.25, 0.12, 0.15);
    box(leg, white, 0.48, 0.11, 0.85, 0, -1.404, 0.12, 0.05);
    box(arm, ink, 0.425, 0.76, 0.55, 0, -0.18, 0, 0.17);
    ball(arm, skin, 0.166, 0.42, 0.174, 0, -0.61, 0);
    box(fore, skin, 0.29, 0.9, 0.31, 0, -0.34, 0, 0.14);
    ball(fore, skin, 0.158, 0.22, 0.125, 0, -0.848, 0);
    ball(fore, skin, 0.078, 0.12, 0.073, -s * 0.13, -0.78, 0.05);
    limbs.push({ s, thigh, leg, arm, fore });
  }
  tube(
    head,
    ink,
    [
      [-0.59, 0, 0],
      [-0.57, 0.52, 0],
      [0, 0.82, 0],
      [0.57, 0.52, 0],
      [0.59, 0, 0],
    ],
    0.06,
  );
  const laptop = group(actor, 0, 0.46, 1);
  box(laptop, 0xb6b3c8, 1.74, 0.075, 1.05);
  const lid = group(laptop, 0, 0, 0.5);
  lid.rotation.x = 0.24;
  box(lid, 0xc6c3d3, 1.76, 1.12, 0.068, 0, 0.54, 0, 0.034);
  label(lid, "GK", "#7155cd", 0.51, 0.23, 0, 0.54, 0.04);
  const seat = cap(violet),
    end = cap(lime, "↵"),
    letters = ["G", "U", "N", "A", "<", "K", "/", ">", "✦"],
    caps = letters.map((l, i) =>
      cap(i === 4 ? ink : i === 8 ? lime : white, l),
    );
  const desk = group();
  box(desk, white, 5.8, 0.16, 2.28, 0, 0.38, 1.93);
  for (const x of [-2.65, 2.65])
    for (const z of [1.04, 2.84]) box(desk, ink, 0.1, 2.3, 0.1, x, -0.81, z);
  box(desk, ink, 0.15, 0.9, 0.15, 0, 0.88, 2.62);
  box(desk, ink, 3.82, 1.85, 0.18, 0, 1.88, 2.69);
  box(desk, 0x242338, 3.66, 1.67, 0.045, 0, 1.88, 2.585);
  for (let i = 0; i < 12; i++) {
    const w = 0.55 + Math.sin(i * 45) * 0.4;
    box(
      desk,
      [violet, lime, pink, white][i % 4],
      w,
      0.035,
      0.03,
      1.5 - w / 2,
      2.54 - i * 0.12,
      2.55,
    );
  }
  box(desk, white, 1.75, 1.47, 0.05, -0.8, 1.88, 2.55);
  box(desk, violet, 1.52, 0.64, 0.03, -0.8, 1.52, 2.52);
  box(desk, ink, 1.2, 0.15, 0.03, -0.7, 2.31, 2.52);
  box(desk, ink, 1.65, 0.1, 0.65, 0, 0.5, 1.48);
  box(desk, pink, 0.4, 0.48, 0.4, 2, 0.69, 1.67, 0.12);
  box(desk, ink, 1.46, 2.64, 0.39, 0, 0.84, -0.56, 0.19);
  label(desk, "GK", "#b4a7ff", 0.7, 0.3, 0, 1.64, -0.765).rotation.y = Math.PI;
  box(desk, ink, 1.48, 0.24, 1.39, 0, -0.34, 0);
  box(desk, ink, 0.2, 1.5, 0.2, 0, -1.2, 0);
  for (let i = 0; i < 5; i++) {
    const leg = group(desk);
    leg.rotation.y = i * 1.257;
    box(leg, ink, 0.13, 0.11, 1, 0, -1.84, 0.5);
    ball(leg, ink, 0.13, 0.13, 0.13, 0, -1.94, 1);
  }
  const icons = ["</>", "✓", "C++", "✦", "◎", "AI"].map((text, i) => {
    const g = group();
    box(g, [violet, lime, pink][i % 3], 1, 0.89, 0.45, 0, 0, 0, 0.16);
    label(g, text, i % 3 === 1 ? "#17161a" : "white", 0.84, 0.47, 0, 0, 0.23);
    return g;
  });
  const path = group();
  box(path, violet, 38, 0.067, 0.08);
  rolesPath();
  function rolesPath() {
    for (let i = -4; i <= 10; i++) {
      const x = i * 3.6;
      ball(path, white, 0.16, 0.16, 0.16, x, 0, 0);
      mesh(path, new T.TorusGeometry(0.18, 0.04, 8, 32), violet, x, 0, 0);
      box(path, white, 0.067, 2.54, 0.07, x + 1.2, 1.4, -1);
      box(
        path,
        [pink, violet, 0x58e0ef, lime][(i + 4) % 4],
        0.86,
        0.86,
        0.32,
        x + 1.2,
        2.7,
        -1,
        0.09,
      ).rotation.z = 0.785;
    }
  }
  const shadow = ball(
    scene,
    new T.MeshBasicMaterial({
      color: 0x342052,
      transparent: true,
      opacity: 0.14,
    }),
    1,
    0.14,
    0.15,
    0,
    0,
    -7,
  );
  // Original enamel medallions, not reproductions of vendor seals.
  const medals = [0xffab44, 0x9574ff, 0x40b8f8].map((color, index) => {
    const medal = group();
    for (const side of [-1, 1]) {
      box(
        medal,
        color,
        0.72,
        1.6,
        0.14,
        side * 0.54,
        -1.43,
        -0.32,
        0.07,
      ).rotation.z = side * 0.32;
    }
    for (const [r, z, c] of [
      [1.64, 0, ink],
      [1.55, 0.12, color],
      [1.36, 0.19, ink],
    ]) {
      mesh(
        medal,
        new T.CylinderGeometry(r, r, 0.25, 6),
        c,
        0,
        0,
        z,
      ).rotation.x = Math.PI / 2;
    }
    label(
      medal,
      ["AWS", "AI", "AZ"][index],
      "white",
      1.84,
      0.77,
      0,
      0.04,
      0.33,
    );
    for (const side of [-1, 1])
      for (let n = -1; n <= 1; n++) {
        box(
          medal,
          color,
          0.14,
          0.14,
          0.07,
          n * 0.32,
          side * 0.72,
          0.33,
          0.02,
        ).rotation.z = Math.PI / 4;
      }
    for (let n = 0; n < 5; n++) {
      const angle = (n * 2 * Math.PI) / 5 + 0.3;
      mesh(
        medal,
        new T.OctahedronGeometry(0.11 + n * 0.016),
        n % 2 ? white : color,
        2.13 * Math.cos(angle),
        2.1 * Math.sin(angle),
        0.2,
      );
    }
    return medal;
  });
  let W,
    mobile,
    p = 0,
    raf = 0,
    last = 0,
    mouse = 0,
    look = 0;
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    mobile = w <= h || w <= 760;
    W = (10 * w) / h;
    camera.left = -W / 2;
    camera.right = W / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    paint(performance.now());
  }
  const mix = T.MathUtils.lerp;
  function paint(now) {
    const t = reduced.matches ? 0 : now * 0.001,
      a = Math.floor(p),
      b = Math.min(steps.length - 1, a + 1),
      u = p - a,
      q = u * u * (3 - 2 * u),
      i = steps[a].i,
      k = steps[b].i;
    const get = (values) => mix(values[i], values[k], q),
      weight = (n) => mix(Number(i === n), Number(k === n), q);
    const home = weight(0),
      keys = weight(1),
      about = weight(2),
      craft = weight(3) + weight(4),
      work = weight(5),
      walk = weight(6),
      awards = weight(7),
      bye = weight(8),
      sit = home + keys + about + bye,
      typing = home + about + keys,
      phase =
        i === k ? mix(steps[a].j, steps[b].j, q) : i >= 6 ? steps[a].j : 0;
    const grid = Math.min(W / 15.8, 1);
    const firstKey = (-5.68 * grid) / W;
    const x =
        W *
        get(
          mobile
            ? [0, firstKey, 0.1, -0.08, -0.08, -0.37, -0.12, -0.35, 0.05]
            : [
                0,
                firstKey,
                -0.183,
                -0.034,
                -0.034,
                -0.343,
                -0.18,
                -0.37,
                0.225,
              ],
        ),
      s = get(
        mobile
          ? [0.66, 0.25, 0.57, 0.69, 0.69, 0.43, 0.64, 0.42, 0.59]
          : [1.02, 0.49, 1.16, 0.94, 0.94, 0.94, 0.87, 0.85, 0.89],
      );
    const float = Math.sin(t * 1.5) * 0.075 * (home + keys + bye),
      y =
        get(
          mobile
            ? [
                1.87,
                0.53 + grid * 0.6,
                2.02,
                1.58,
                1.13,
                1.19,
                1.04,
                1.12,
                0.74,
              ]
            : [0.41, 1.04, -0.57, -0.55, -0.55, -0.47, -0.72, -0.7, -1.22],
        ) +
        float +
        Math.sin(Math.PI * sit) * 0.82;
    look += (mouse - look) * 0.13;
    const yaw =
      get([-0.51, -0.08, -2.43, 0, 0, 0.12, 1.27, 0.35, 0]) + look * 0.12;
    function place(obj, v, x, y, z, size, rx = 0, ry = 0, rz = 0) {
      obj.visible = v > 0.002;
      if (!obj.visible) return;
      obj.position.set(x, y, z);
      obj.scale.setScalar(size * v);
      obj.rotation.set(rx, ry, rz);
    }
    place(actor, 1, x, y, 0, s, 0.19 * typing + 0.06 * bye, yaw);
    medals.forEach((m, n) => {
      const delta = n - (i === 7 ? phase : 0);
      place(
        m,
        awards * Math.max(0, 1 - Math.abs(delta)),
        W * (mobile ? 0.1 : -0.108),
        (mobile ? 1.46 : 0.25) + Math.sin(t * 2) * 0.09 + delta,
        1,
        mobile ? 0.59 : 1,
        0.08,
        look * 0.45 + delta * 2,
        0.055 * Math.sin(t),
      );
    });
    place(desk, about, x, y, 0, s, 0.19, yaw);
    laptop.visible = typing > 0.02;
    laptop.scale.setScalar(typing);
    laptop.position.y = 0.46 + 0.16 * about;
    body.rotation.x = 0.13 * typing + 0.017 * Math.sin(t * 2);
    head.rotation.x = 0.33 * typing + 0.04 * Math.sin(t * 1.7);
    head.rotation.y = look * 0.3 + 0.21 * craft * Math.sin(t * 1.3);
    const stride = Math.sin(phase * Math.PI * 3 + t * 2.4) * walk;
    for (const { s: side, arm, fore, thigh, leg } of limbs) {
      const wave = side < 0 ? bye : 0,
        present = side > 0 ? work + craft + awards : 0;
      thigh.rotation.x = -1.48 * sit + stride * side * 0.48;
      thigh.rotation.z = side * 0.066;
      leg.rotation.x = 1.44 * sit + 0.49 * Math.max(0, -stride * side);
      arm.rotation.x = -0.39 * typing - 0.38 * stride * side;
      arm.rotation.z =
        side * (0.11 + 0.13 * typing + 0.98 * present + 1.97 * wave);
      fore.rotation.x =
        -1.13 * typing + 0.08 * typing * Math.sin(t * 12 + side * 2) - 0.12;
      fore.rotation.z =
        side *
        (-0.37 * typing +
          present * 0.68 +
          wave * (0.59 + 0.38 * Math.sin(t * 5)));
    }
    const blend = keys / (home + keys || 1);
    place(
      seat,
      home + keys,
      mix(x, -5.68 * grid, blend),
      mix(y - 0.91 * s, 0.53, blend),
      -0.27,
      mix(1.13 * s, grid, blend),
      0.37 + 0.28 * blend,
      -0.43 * (1 - blend),
    );
    place(end, bye, x, y - 0.91 * s, -0.18, 1.38 * s, 0.37, 0.16);
    const loose = [
      [0.214, 3.48, 0.8],
      [0.406, 5.16, 0.69],
      [0.967, 3.79, 0.68],
      [0.086, 1.53, 0.59],
      [0.227, 1.68, 1.29],
      [0.922, 1.68, 0.93],
      [0.54, -2.27, 0.86],
      [0.65, 5.47, 0.88],
      [0.86, 5.18, 0.94],
    ];
    caps.forEach((m, n) => {
      const [px, py, r] = loose[n],
        row = n < 4 ? 0 : 1;
      const side = n % 2 ? 1 : -1;
      const gx = (n < 4 ? n - 1 : n - 6) * 2.84 * grid;
      const gy = 0.53 - row * 2.14 * grid;
      const move = Math.sin(t * 1.22 + n * 7);
      place(
        m,
        home + keys,
        mix((px - 0.5) * W, gx, blend),
        mix(
          py + move * 0.12 + (mobile ? (n === 6 ? 2.35 : 0.38) : 0),
          gy,
          blend,
        ),
        n === 6 ? -3 : -1,
        mix(r * (mobile ? 0.29 : 0.72), grid, blend),
        mix(0.58 + move * 0.14, 0.65, blend),
        side * (0.33 + 0.16 * move) * (1 - blend),
        side * (n === 4 ? 0.06 : 0.26 + 0.14 * move) * (1 - blend),
      );
    });
    shadow.visible = craft + about + work + walk + awards > 0.01;
    shadow.position.set(
      x - 0.44,
      y - (about ? mix(2.76, 2.16, about) : 2.76) * s,
      -7,
    );
    shadow.scale.set(s * (1.95 + about), s * 0.158, 0.1);
    shadow.material.opacity = 0.14 * (craft + about + work + walk + awards);
    icons.forEach((g, n) => {
      let w = weight(n < 3 ? 3 : 4),
        ang = ((n % 3) - phase) * 2.094;
      const active = (1 + Math.cos(ang)) / 2;
      place(
        g,
        w,
        x + s * (2.42 * Math.cos(ang)),
        y + s * (2.38 + Math.sin(ang) * 1.47 + 0.11 * Math.sin(t * 2 + n)),
        1,
        s * (0.6 + 0.56 * active),
        0.1,
        0.4 * Math.sin(t + n),
        0.13 * Math.sin(t * 2 + n),
      );
    });
    place(path, walk, x - phase * 3.6 * s, y - 2.73 * s, -1, s);
    renderer.render(scene, camera);
  }
  function tick(now) {
    raf = 0;
    if (document.hidden) return;
    if (now - last > 32 || reduced.matches) {
      paint(now);
      last = now;
    }
    if (!reduced.matches) raf = requestAnimationFrame(tick);
  }
  function request() {
    if (!raf) raf = requestAnimationFrame(tick);
  }
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", request);
  reduced.addEventListener("change", () => {
    mouse = look = 0;
    request();
  });
  window.addEventListener("pointermove", (e) => {
    if (!reduced.matches) mouse = (e.clientX / innerWidth) * 2 - 1;
  });
  resize();
  request();
  return (v) => {
    p = reduced.matches ? Math.round(v) : v;
    if (reduced.matches) paint(0);
    else request();
  };
}
