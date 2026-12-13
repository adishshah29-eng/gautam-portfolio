/* LEGO-style minifigure, upper body, of Gautam Mewada.
   Shared by tools/lego/viewer.html (colour preview, GLB download) and tools/lego/bake.cjs (the site's dot head).
   Units: head diameter 0.6; front is +z, up is +y; the eyes sit near y 0.03.
   Every mesh carries userData.colorAt(p) -> [r,g,b] (0..1) for its printed colours, p in figure space. */
(function (root) {
  'use strict';
  function hex(h) { return [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255]; }
  var COL = {
    skin: hex(0xd29a72), skinShade: hex(0xb9805c),
    hair: hex(0x4a2e1c), hairHi: hex(0x6e4529), hairDark: hex(0x2e1c11),
    beard: hex(0x35241a), brow: hex(0x2a1b12), lips: hex(0x99594a),
    eye: hex(0x141010), eyeHi: hex(0xffffff),
    tee: hex(0x30323f), teeDark: hex(0x22232d), teeHi: hex(0x3b3d4c),
    chain: hex(0xc9cdd3), wire: hex(0x111111), frame: hex(0xdcc8a4)
  };
  var smooth = function (a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function distSeg(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }

  /* ---------- printed face, on the head cylinder ---------- */
  function faceColor(p) {
    var th = Math.atan2(p.x, p.z), u = th * 0.3, v = p.y;       // u: arc length across the face
    if (Math.abs(th) > 1.9) return COL.skin;
    // eyes
    for (var s = -1; s <= 1; s += 2) {
      var ex = (u - s * 0.088) / 0.021, ey = (v - 0.03) / 0.027;
      if (ex * ex + ey * ey < 1) {
        var hx = (u - s * 0.088 - 0.007) / 0.007, hy = (v - 0.04) / 0.007;
        return hx * hx + hy * hy < 1 ? COL.eyeHi : COL.eye;
      }
      // eyebrows: thick, slightly arched
      var bu = u - s * 0.09, by = 0.088 - 1.6 * bu * bu + (s * bu > 0 ? -0.004 : 0);
      if (Math.abs(bu) < 0.05 && Math.abs(v - by) < 0.011) return COL.brow;
    }
    // nose: a small shaded hook
    if (Math.abs(v + 0.018) < 0.006 && Math.abs(u) < 0.022) return COL.skinShade;
    // lips inside the beard
    if (Math.abs(u) < 0.05 && Math.abs(v + 0.093) < 0.011) return COL.lips;
    // moustache and full beard along the jaw
    var beardTop = -0.048 + 0.045 * smooth(0.06, 0.26, Math.abs(u));
    if (v < beardTop && Math.abs(th) < 1.75) {
      if (Math.abs(u) < 0.07 && v > -0.08 && v < -0.045) return COL.beard;   // moustache
      return COL.beard;
    }
    return COL.skin;
  }

  /* ---------- printed tee: collar, chain, earphone wires ---------- */
  function teeColor(p) {
    if (p.z < 0.15) return p.y > -0.35 ? COL.teeDark : COL.tee;
    var x = p.x, y = p.y;
    if (y > -0.31 && Math.abs(x) < 0.17) return COL.teeDark;                    // crew neck
    for (var s = -1; s <= 1; s += 2) {
      if (distSeg(x, y, s * 0.12, -0.29, s * 0.015, -0.70) < 0.009) return COL.chain;   // chain
      if (distSeg(x, y, s * 0.16, -0.30, s * 0.10, -0.95) < 0.008) return COL.wire;     // neckband wires
    }
    return COL.tee;
  }

  function hairColor(p) {
    var th = Math.atan2(p.x, p.z);
    if (p.y > 0.2 && Math.abs(p.x) < 0.008 && p.z > 0) return COL.hairDark;      // centre parting
    var strand = 0.5 + 0.5 * Math.sin(th * 46 + Math.sin(p.y * 7) * 2.2);
    return strand > 0.78 ? COL.hairHi : (strand < 0.12 ? COL.hairDark : COL.hair);
  }

  function solid(c) { return function () { return c; }; }

  function build(THREE) {
    var g = new THREE.Group();
    g.name = 'Gautam minifigure';
    function mesh(geo, colorAt, name) {
      var m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.0, side: THREE.DoubleSide }));
      m.name = name; m.userData.colorAt = colorAt; return m;
    }

    /* head: a cylinder with rounded top and bottom edges */
    var prof = [], R = 0.3, Hh = 0.18, rc = 0.05, i;
    prof.push(new THREE.Vector2(0, -Hh));
    for (i = 0; i <= 8; i++) { var a = -Math.PI / 2 + i / 8 * Math.PI / 2; prof.push(new THREE.Vector2(R - rc + rc * Math.cos(a), -Hh + rc + rc * Math.sin(a))); }
    for (i = 1; i < 70; i++) prof.push(new THREE.Vector2(R, -Hh + rc + i / 70 * (2 * (Hh - rc))));
    for (i = 0; i <= 8; i++) { var b = i / 8 * Math.PI / 2; prof.push(new THREE.Vector2(R - rc + rc * Math.cos(b), Hh - rc + rc * Math.sin(b))); }
    prof.push(new THREE.Vector2(0, Hh));
    g.add(mesh(new THREE.LatheGeometry(prof, 360), faceColor, 'head'));
    // neck stud
    var neck = new THREE.CylinderGeometry(0.15, 0.15, 0.07, 48); neck.translate(0, -0.215, 0);
    g.add(mesh(neck, solid(COL.skin), 'neck'));

    /* glasses: octagonal clear frames with a double bridge, temples back to the ears */
    var frameMat = function (geo, name) { return mesh(geo, solid(COL.frame), name); };
    for (var s = -1; s <= 1; s += 2) {
      var ring = new THREE.TorusGeometry(0.066, 0.0075, 6, 8);
      ring.rotateZ(Math.PI / 8);
      ring.scale(1.12, 0.9, 1);
      ring.rotateY(s * 0.29);
      ring.translate(s * 0.088, 0.03, 0.302);
      g.add(frameMat(ring, 'glasses'));
      var temple = new THREE.CylinderGeometry(0.006, 0.006, 0.27, 6);
      temple.rotateX(Math.PI / 2); temple.rotateY(-s * 0.46);
      temple.translate(s * 0.235, 0.045, 0.13);
      g.add(frameMat(temple, 'glasses'));
    }
    [[0.085, 0.07], [0.052, 0.034]].forEach(function (bar) {           // top bar and nose bridge
      var br = new THREE.CylinderGeometry(0.006, 0.006, bar[1] * 2, 6);
      br.rotateZ(Math.PI / 2); br.translate(0, bar[0], 0.315);
      g.add(frameMat(br, 'glasses'));
    });

    /* hair: a dome on top, a long wavy curtain round the sides and back to the shoulders */
    var cap = new THREE.SphereGeometry(0.338, 96, 40, 0, Math.PI * 2, 0, Math.PI * 0.5);
    cap.scale(1, 0.58, 1.02); cap.translate(0, 0.135, -0.004);
    var kp = cap.attributes.position;
    for (i = 0; i < kp.count; i++) {
      var cx = kp.getX(i), cy = kp.getY(i), cz = kp.getZ(i), rr = Math.hypot(cx, cz) || 1;
      var front = smooth(0.15, 0.95, cz / rr), low = 1 - Math.min(1, (cy - 0.135) / 0.196);
      cy += front * low * (0.05 + 0.022 * Math.exp(-cx * cx / 0.006));
      kp.setY(i, cy);
    }
    cap.computeVertexNormals();
    g.add(mesh(cap, hairColor, 'hair'));
    var cur = new THREE.CylinderGeometry(0.338, 0.41, 0.66, 160, 40, true, 0.92, Math.PI * 2 - 1.84);
    var cp = cur.attributes.position;
    for (i = 0; i < cp.count; i++) {
      var x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), th = Math.atan2(x, z), t = (0.33 - y) / 0.66;
      var r = Math.hypot(x, z);
      r += 0.045 * Math.sin(t * Math.PI) * smooth(0.1, 0.5, t);                  // volume at cheek height
      r += 0.018 * Math.sin(th * 9 + t * 7) * t;                                  // waves
      var yy = y + 0.03 * Math.sin(th * 7) * smooth(0.85, 1, t);                  // wavy ends
      cp.setXYZ(i, Math.sin(th) * r, yy, Math.cos(th) * r);
    }
    cur.translate(0, 0.135 - 0.33, 0);
    cur.computeVertexNormals();
    g.add(mesh(cur, hairColor, 'hair'));

    /* torso: the minifig trapezoid, tee with the printed chain and wires */
    var tor = new THREE.BoxGeometry(1, 1, 1, 220, 140, 6), tp = tor.attributes.position;
    for (i = 0; i < tp.count; i++) {
      var tx = tp.getX(i), ty = tp.getY(i), tz = tp.getZ(i), tt = 0.5 - ty;
      var w = 0.9 + (1.2 - 0.9) * tt, Y = -0.25 - tt * 0.77;
      var d = 0.47 - 0.04 * Math.abs(tx * 2) * (1 - tt);                         // shoulders slope back a little
      tp.setXYZ(i, tx * w, Y, tz * d);
    }
    tor.computeVertexNormals();
    g.add(mesh(tor, teeColor, 'torso'));
    // pendant ring on the chain
    var pend = new THREE.TorusGeometry(0.034, 0.009, 10, 32); pend.translate(0, -0.74, 0.245);
    g.add(mesh(pend, solid(COL.chain), 'pendant'));

    /* arms: sleeve at the top, skin below, C-shaped hands */
    for (var side = -1; side <= 1; side += 2) {
      var curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.44, -0.33, 0), new THREE.Vector3(side * 0.56, -0.5, 0.03),
        new THREE.Vector3(side * 0.62, -0.72, 0.08), new THREE.Vector3(side * 0.62, -0.9, 0.14)]);
      var arm = new THREE.TubeGeometry(curve, 60, 0.105, 32, false);
      g.add(mesh(arm, function (p) { return p.y > -0.56 ? COL.tee : COL.skin; }, 'arm'));
      var hand = new THREE.TorusGeometry(0.06, 0.032, 12, 24, Math.PI * 1.45);
      hand.rotateX(Math.PI / 2); hand.translate(side * 0.62, -0.99, 0.15);
      g.add(mesh(hand, solid(COL.skin), 'hand'));
    }

    /* paint vertex colours from the print functions */
    g.updateMatrixWorld(true);
    var v = new THREE.Vector3();
    g.children.forEach(function (m) {
      var pos = m.geometry.attributes.position, col = new Float32Array(pos.count * 3);
      for (var k = 0; k < pos.count; k++) {
        v.fromBufferAttribute(pos, k).applyMatrix4(m.matrixWorld);
        var c = m.userData.colorAt(v); col[k * 3] = c[0]; col[k * 3 + 1] = c[1]; col[k * 3 + 2] = c[2];
      }
      m.geometry.setAttribute('color', new THREE.BufferAttribute(col, 3));
    });
    return g;
  }
  root.buildLegoGautam = build;
})(typeof window !== 'undefined' ? window : globalThis);
