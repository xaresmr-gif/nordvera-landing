/* Ficha del recorrido 3D: Apartamento · Centro de Córdoba (propuesta de diseño).
   Medidas en metros. x = largo de la vivienda, z = ancho según el croquis.
   «espejo» da la vuelta al plano para que, al entrar, el salón quede a la izquierda y el baño a la derecha. */
NVVisor.registrar({
  titulo: 'Apartamento · Centro de Córdoba',
  subtitulo: 'Propuesta de diseño',
  meta: 'Estancia 7,22 × 1,90 m · Baño 2,14 × 1,20 m · Techo 2,74 m',
  detalles: [
    'Cocina lineal de 2,20 m: lavadora, frigorífico bajo encimera, inducción de 2 zonas, campana y microondas',
    'Sofá recto de 2,50 m y TV de 43″ con brazo entre ventanas',
    'Cama de 120 × 190 cm, armario empotrado y aire acondicionado',
    'Cajoneras a medida en los huecos de ventana y mesa abatible con 2 sillas',
    'Baño: ducha de 120 × 70 con mampara negra, inodoro, lavabo de roble de 50 cm, termo de 50 L y puerta corredera',
    'Dos ventiladores de ratán de Ø132 y suelo vinílico SPC en tono roble',
  ],
  nota: 'Diseño orientativo basado en las medidas tomadas. Las posiciones se confirman en el replanteo de obra.',
  alto: 2.74, largo: 9.57, ancho: 2.45, espejo: 2.33,
  limites: [0, 9.57, 0, 2.33],
  centro: [4.8, 1.07],
  sol: { pos: [2.8, 6.5, 9], obj: [4.8, 0, 1] },
  planta: [[0, 1.97, 0, 2.14], [1.97, 2.35, .5, 1.63], [2.35, 9.57, 0, 1.90], [2.35, 3.20, 1.90, 2.33], [5.45, 6.27, 1.90, 2.33]],
  inicio: { x: 1.62, z: 1.95, yaw: 0 },
  estancias: [
    { n: 'Entrada', x: 1.62, z: 1.95, yaw: 0, lx: 1.62, lz: 1.2 },
    { n: 'Baño', x: .85, z: 1.45, yaw: Math.PI / 2 + .3, lx: .6, lz: 1.1 },
    { n: 'Cocina', x: 3.5, z: 1.2, yaw: .15, lx: 3.45, lz: .3 },
    { n: 'Salón', x: 5.9, z: 1.45, yaw: .1, lx: 5.9, lz: .9 },
    { n: 'Dormitorio', x: 7.2, z: 1.5, yaw: -Math.PI / 2 + .35, lx: 8.6, lz: .6 },
  ],

  construir(a) {
    const { T, scene, mat: m, M, Z, H, L, box, cyl, W, plane, ventana, ventilador, luz, techo, sol, addM, cuadro, fachada } = a;
    const HB = 2.58; // techo del baño

    function hueco(x0, x1, v0, v1) { W(x0, x1, 1.90, 2.33, 2.45, H, false); W(x0, v0, 2.33, 2.45); W(v1, x1, 2.33, 2.45); W(v0, v1, 2.33, 2.45, 0, 1.10); W(v0, v1, 2.33, 2.45, 2.35, H); ventana(v0, v1, 1.10, 2.35, 2.30); }

    /* suelos y techos */
    plane(60, 60, 4.8, -.02, 1, M(0xd9d3c8, { roughness: 1 }));
    plane(L, 2.45, L / 2, 0, 1.225, m.suelo);
    techo(L - 2.35, 1.9, (L + 2.35) / 2, .95);
    techo(1.97, 2.14, .985, 1.07, HB);

    /* paredes */
    fachada('l'); W(-.12, 0, -.12, 2.26);
    fachada('b'); W(-.12, L + .12, -.12, 0);
    fachada('r'); W(L, L + .12, -.12, 2.45);
    fachada('t');
    W(-.12, 1.20, 2.14, 2.26); W(1.20, 1.30, 2.14, 2.26); W(1.95, 1.97, 2.14, 2.26); W(1.30, 1.95, 2.14, 2.26, 2.05, H, false);
    box(1.30, 1.95, 0, 2.05, 2.16, 2.21, m.blanco, { solid: 'w' }); box(1.84, 1.88, 1.0, 1.03, 2.14, 2.16, m.negro, { cast: false });
    W(3.20, 5.45, 1.90, 2.45); W(6.27, 8.52, 1.90, 2.45); W(9.52, L, 1.90, 2.45);
    hueco(2.35, 3.20, 2.41, 3.14); hueco(5.45, 6.27, 5.51, 6.21);
    W(8.52, 9.52, 2.33, 2.45); W(8.52, 9.52, 1.90, 2.33, 1.84, H, false);
    fachada(null);
    // tabique baño / entrada con paso de 0,63 m
    W(1.20, 1.28, 0, 1.45); W(1.20, 1.28, 2.08, 2.14); W(1.20, 1.28, 1.45, 2.08, 2.05, H, false);
    // arco de paso (1,13 m libres)
    W(1.97, 2.35, 0, .50); W(1.97, 2.35, 1.63, 2.45);
    { const s = new T.Shape(); const u0 = Z(1.63), u1 = Z(.50); s.moveTo(u0, 1.95); s.lineTo(u0, H); s.lineTo(u1, H); s.lineTo(u1, 1.95); s.absarc((u0 + u1) / 2, 1.95, .565, 0, Math.PI, false);
      const me = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .38, bevelEnabled: false, curveSegments: 24 }), m.pared); me.rotation.y = -Math.PI / 2; me.position.x = 2.35; me.castShadow = me.receiveShadow = true; scene.add(me); }
    // rodapié y moldura
    [[1.28, 1.97, 0, .012], [2.35, 4.65, 0, .012], [3.20, 5.45, 1.888, 1.90], [6.27, 8.52, 1.888, 1.90]].forEach((s) => box(s[0], s[1], 0, .08, s[2], s[3], m.blanco, { cast: false }));
    box(2.35, L, 2.66, H, 0, .07, m.blanco, { cast: false }); box(2.35, L, 2.66, H, 1.83, 1.90, m.blanco, { cast: false }); box(L - .07, L, 2.66, H, 0, 1.90, m.blanco, { cast: false });
    box(1.955, 1.97, 1.6, 1.95, 1.72, 2.04, M(0xeeeeee, { roughness: .3 }), { cast: false });

    /* entrada */
    box(1.29, 1.96, 0, 2.20, 0, .40, m.blanco, { solid: 'f' }); box(1.62, 1.625, .05, 2.15, .40, .405, M(0xdddddd), { cast: false }); box(1.56, 1.58, .9, 1.3, .405, .42, m.negro, { cast: false });
    box(1.29, 1.33, 2.08, 2.12, .74, 2.12, m.negro, { cast: false }); box(1.29, 1.32, 0, 2.08, .76, 1.46, m.blanco); box(1.32, 1.34, .9, 1.3, 1.40, 1.42, m.negro, { cast: false });

    /* baño */
    box(.004, .012, 0, HB, .012, .70, m.azulejo, { cast: false }); box(0, 1.20, 0, HB, .004, .012, m.azulejo, { cast: false }); box(1.188, 1.196, 0, HB, .012, .70, m.azulejo, { cast: false });
    box(0, 1.20, 0, .04, 0, .70, m.brillo, { cast: false }); box(.56, .64, .04, .045, .3, .38, m.acero, { cast: false });
    box(0, .66, .04, 2.0, .693, .70, m.vidrio, { solid: 'g', cast: false }); box(.04, .68, .04, 2.0, .713, .72, m.vidrio, { cast: false });
    box(0, 1.20, 1.99, 2.02, .69, .725, m.negro, { cast: false }); box(0, 1.20, .04, .06, .69, .725, m.negro, { cast: false }); box(.66, .68, .04, 2.0, .712, .722, m.negro, { cast: false });
    cyl(.30, .04, .015, .9, 2.12, m.negro); box(.29, .31, 2.1, 2.12, .04, .28, m.negro, { cast: false }); cyl(.30, .27, .12, 2.08, 2.1, m.negro); box(.24, .36, 1.0, 1.08, .012, .06, m.negro, { cast: false });
    box(0, .18, 0, .78, .86, 1.20, m.brillo, { solid: 'f' }); { const b = cyl(.40, 1.03, .17, 0, .40, m.brillo, { rt: .19 }); b.scale.set(1.3, 1, 1); } box(.18, .60, .40, .43, .87, 1.19, m.brillo);
    sol(0, .62, .86, 1.20, 'f');
    cyl(.21, 1.03, .19, 1.55, 2.22, m.brillo); cyl(.16, 1.03, .012, 1.42, 1.55, m.acero); cyl(.26, 1.03, .012, 1.42, 1.55, m.acero);
    box(0, .45, .38, .84, 1.55, 2.05, m.roble, { solid: 'f' }); box(.43, .452, .6, .62, 1.6, 2.0, M(0xa88456), { cast: false }); box(0, .47, .84, .87, 1.54, 2.06, m.brillo);
    { const b = cyl(.25, 1.80, .17, .865, .872, M(0xdfe3e5, { roughness: .2 }), { cast: false }); b.scale.set(.85, 1, 1.2); } box(.04, .06, .87, 1.08, 1.79, 1.81, m.negro); box(.04, .16, 1.06, 1.08, 1.79, 1.81, m.negro);
    box(.004, .012, 1.10, 1.74, 1.48, 2.12, m.lampara, { cast: false }); box(.012, .022, 1.12, 1.72, 1.50, 2.10, M(0xe7eef2, { metalness: .95, roughness: .04 }), { cast: false });
    box(1.165, 1.18, 1.32, 1.34, 1.0, 1.42, m.negro, { cast: false }); box(1.12, 1.165, .85, 1.33, 1.03, 1.39, m.azulejo);
    cyl(.6, 1.25, .07, HB - .01, HB, m.lampara, { cast: false }); box(.25, .45, HB - .012, HB, 1.4, 1.6, M(0xdddddd), { cast: false });

    /* cocina */
    box(2.35, 4.55, 0, .10, 0, .52, m.negro, { cast: false });
    box(2.36, 2.95, .10, .86, 0, .60, m.blanco, { solid: 'f' }); { const d = cyl(2.655, .605, .17, 0, .02, m.pantalla, { cast: false }); d.rotation.x = Math.PI / 2; d.position.y = .55; const r = cyl(2.655, .61, .2, 0, .01, m.acero, { cast: false }); r.rotation.x = Math.PI / 2; r.position.y = .55; }
    box(2.95, 3.42, .10, .86, 0, .60, m.blanco, { solid: 'f' }); box(2.97, 3.40, .47, .48, .60, .605, M(0xdcdcdc), { cast: false });
    box(3.42, 4.02, .10, .86, 0, .60, m.blanco, { solid: 'f' }); box(3.44, 4.00, .80, .81, .60, .605, M(0xdcdcdc), { cast: false });
    box(4.02, 4.55, .10, .86, 0, .60, m.blanco, { solid: 'f' });
    box(2.35, 4.55, .86, .90, 0, .62, m.roble);
    box(3.0, 3.38, .86, .905, .10, .46, m.acero, { cast: false }); box(3.17, 3.20, .90, 1.15, .06, .09, m.negro, { cast: false }); box(3.17, 3.20, 1.13, 1.15, .06, .22, m.negro, { cast: false });
    box(4.07, 4.50, .90, .905, .08, .52, m.pantalla, { cast: false });
    box(2.35, 4.55, 1.50, 2.30, 0, .35, m.blanco); box(2.95, 3.45, 1.55, 1.85, .35, .352, m.pantalla, { cast: false });
    box(4.06, 4.52, 1.46, 1.50, .05, .42, m.acero, { cast: false }); box(2.38, 4.52, 1.495, 1.50, .02, .33, m.lampara, { cast: false });
    cyl(3.95, .18, .07, .90, 1.05, M(0x8aa37d));

    /* salón */
    box(4.65, 7.15, .10, .43, 0, .85, m.sofa, { solid: 'f' }); box(4.65, 7.15, .43, .86, 0, .22, m.sofa); box(4.65, 4.82, .43, .64, 0, .85, m.sofa); box(6.98, 7.15, .43, .64, 0, .85, m.sofa);
    [[4.83, 5.53], [5.55, 6.26], [6.28, 6.97]].forEach((c) => { box(c[0], c[1], .43, .55, .22, .84, m.cojin); box(c[0], c[1], .5, .84, .22, .36, m.cojin); });
    box(5.0, 5.35, .55, .85, .30, .40, M(0xb59a74)); box(6.55, 6.9, .55, .85, .30, .40, m.lino); box(6.3, 6.75, .56, .6, .15, .8, m.manta);
    [[4.68, .05], [7.10, .05], [4.68, .78], [7.10, .78]].forEach((p) => box(p[0], p[0] + .04, 0, .1, p[1], p[1] + .04, m.negro));
    [[5.3, 30], [6.12, 200]].forEach((c) => { box(c[0], c[0] + .5, 1.25, 1.88, .002, .03, m.roble, { cast: false }); box(c[0] + .04, c[0] + .46, 1.29, 1.84, .03, .032, M(0xffffff, { map: cuadro(c[1]), roughness: .9 }), { cast: false }); });
    box(4.95, 5.05, 1.05, 1.25, 1.80, 1.90, m.negro, { cast: false });
    { const g = new T.Group(); g.position.set(5.0, 1.15, Z(1.64)); g.rotation.y = Math.PI + .45; scene.add(g); addM(new T.Mesh(new T.BoxGeometry(.97, .57, .05), m.negro), { parent: g }); const sc = new T.Mesh(new T.PlaneGeometry(.93, .53), m.pantalla); sc.rotation.y = Math.PI; sc.position.z = -.026; g.add(sc);
      const arm = new T.Mesh(new T.BoxGeometry(.04, .04, .18), m.negro); arm.scale.z = 1.45; arm.position.set(0, 0, .13); g.add(arm); }
    sol(4.5, 5.5, 1.42, 1.90, 'f');
    cyl(7.40, .32, .14, 0, .03, m.negro); cyl(7.40, .32, .012, .03, 1.42, m.negro); cyl(7.40, .32, .2, 1.42, 1.68, m.lampara, { rt: .16, cast: false }); sol(7.26, 7.54, .18, .46, 'f');

    /* cajoneras en los huecos de ventana */
    [[2.35, 3.20], [5.45, 6.27]].forEach((r) => { box(r[0] + .02, r[1] - .02, 0, .08, 1.95, 2.30, m.blanco, { cast: false }); box(r[0] + .02, r[1] - .02, .08, .88, 1.92, 2.32, m.roble, { solid: 'f' });
      [.34, .61].forEach((y) => box(r[0] + .03, r[1] - .03, y, y + .01, 1.915, 1.92, M(0x9e7b52), { cast: false })); box(r[0] + .01, r[1] - .01, .88, .91, 1.91, 2.33, m.blanco); });
    cyl(2.62, 2.12, .09, .91, 1.10, m.maceta); { const p = new T.Mesh(new T.SphereGeometry(.16, 14, 10), m.planta); p.position.set(2.62, 1.22, Z(2.12)); p.castShadow = true; scene.add(p); }
    cyl(5.95, 2.12, .05, .91, 1.15, M(0xcfc3ad, { roughness: .4 }), { rt: .03 });

    /* mesa abatible y 2 sillas plegables */
    const tFold = new T.Group(), tOpen = new T.Group(); scene.add(tFold, tOpen);
    box(3.45, 4.25, .30, 1.08, 1.86, 1.90, m.roble, { parent: tFold });
    box(3.45, 4.25, .72, .75, 1.40, 1.90, m.roble, { parent: tOpen }); box(3.83, 3.87, .30, .72, 1.80, 1.90, m.negro, { parent: tOpen });
    function silla(x, z) { box(x - .2, x + .2, .44, .47, z - .2, z + .2, m.roble, { parent: tOpen }); box(x - .2, x + .2, .62, .92, z - .22, z - .19, m.roble, { parent: tOpen });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach((p) => box(x + p[0] * .18 - .012, x + p[0] * .18 + .012, 0, p[1] < 0 ? .92 : .44, z + p[1] * .19 - .012, z + p[1] * .19 + .012, m.negro, { parent: tOpen })); }
    silla(3.65, 1.18); silla(4.05, 1.18); tOpen.visible = false;
    const tableSolids = [sol(3.45, 4.25, 1.40, 1.90, 'f', { off: true }), sol(3.43, 4.27, .96, 1.40, 'f', { off: true })];

    /* dormitorio */
    box(7.67, L - .04, .05, .32, .02, 1.20, m.cabecero, { solid: 'f' }); box(7.69, L - .06, .32, .54, .04, 1.18, m.lino); box(7.66, 9.12, .54, .60, .01, 1.21, m.lino);
    box(7.66, 8.10, .55, .63, 0, 1.22, m.manta); box(9.10, 9.48, .54, .70, .08, .58, m.lino); box(9.10, 9.48, .54, .70, .62, 1.12, m.lino); box(8.98, 9.12, .55, .76, .2, 1.0, m.manta);
    box(L - .06, L, .30, 1.15, 0, 1.22, m.cabecero, { solid: 'f' });
    box(L - .22, L, 2.28, 2.56, .50, 1.40, m.brillo); box(L - .225, L - .22, 2.30, 2.33, .52, 1.38, M(0xdddddd), { cast: false });
    box(8.52, 9.52, 0, 1.84, 1.90, 2.33, m.blanco, { solid: 'f' }); box(8.53, 9.51, .08, .88, 1.895, 1.90, m.roble, { cast: false });
    [.34, .61].forEach((y) => box(8.54, 9.50, y, y + .01, 1.892, 1.895, M(0x9e7b52), { cast: false })); box(9.017, 9.023, .92, 1.82, 1.892, 1.90, M(0xd9d9d9), { cast: false });
    box(8.96, 8.98, 1.25, 1.5, 1.875, 1.892, m.negro, { cast: false }); box(9.06, 9.08, 1.25, 1.5, 1.875, 1.892, m.negro, { cast: false });

    /* ventiladores y luces */
    ventilador(3.55, .95); ventilador(8.40, .95);
    luz(.6, 1.25, .45, 2.35); luz(1.62, 1.3, .3, 2.35); luz(5.9, 1.1, .25, 2.45); luz(7.40, .32, .3, 1.5);

    return {
      botones: [{ texto: 'Abrir mesa', textoOn: 'Plegar mesa', accion: (on) => { tOpen.visible = on; tFold.visible = !on; tableSolids.forEach((s) => s.off = !on); } }],
    };
  },
});
