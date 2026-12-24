// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 63.8; // voice ends 62.26 s + 1.5

const A0 = 2.535; // sweep angle that parks the horse next to the hand quern
const def = { site: 0, a0: A0, turn: 0, go: 0, post: 0, beam: 0, wheel: 0, horse: 0, pin: 0, plat: 0, hop: 0, feed: 0, flour: 0, sacks: 0,
  saddle: 0, rub: 0, quern: 0, qspin: 0, qlift: 0, qflour: 0, man: 0, work: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// the sweep turns at 0.3 rad/s once the horse starts walking
const T0 = K("walks in");
const tr = (t) => 0.3 * Math.max(0, t - T0);
// sampled every ~0.4 s because the kit eases between keys
const TURN = (a, b) => {
  const n = Math.max(2, Math.ceil((b - a) / 0.4)), k = [];
  for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; k.push([t, tr(t)]); }
  return k;
};
// follow the horse: target on the horse, camera outside the circle, a little ahead
const follow = (a, b, dist, h, ahead) => {
  const tx = [], tz = [], ang = [], d = [];
  for (let i = 0; i <= 8; i++) {
    const t = a + ((b - a) * i) / 8, A = A0 + tr(t);
    tx.push([t, 4.3 * Math.cos(A)]); tz.push([t, 4.3 * Math.sin(A)]);
    ang.push([t, Math.PI / 2 - A + ahead]); d.push([t, dist - 0.4 * i / 8]);
  }
  return { tx, tz, ang, dist: d, h: [[a, h], [b, h]], ty: [[a, 1.2], [b, 1.2]], lens: [[a, 1.2], [b, 1.2]] };
};
// finished mill
const MILL = { post: 1, beam: 1, wheel: 1, horse: 1, go: 1, pin: 1, plat: 1, hop: 1, feed: 1, man: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you have wheat"), c2 = C("so you rub"), c3 = C("but one loaf"), c4 = C("so you stack"), c5 = C("this is a runner"),
    c6 = C("it turns on"), c7 = C("but your arm"), c8 = C("so you stand"), c9 = C("you hitch"), c10 = C("but a horse walks"),
    c11 = C("so you fix"), c12 = C("they push"), c13 = C("this is a lantern"), c14 = C("each lap"), c15 = C("then you raise"),
    c16 = C("flour spills"), c16b = C("and you sweep"), c17 = C("animal mills"), c18 = C("and some kentucky"), c19 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished mill turning */}
      <Scene t0={0} t1={c1} set={{ ...MILL, flour: 1, sacks: 1 }} anims={{ turn: [[0, 0], [c1 / 2, 0.5], [c1, 1.0]], ang: [[0, -0.55], [c1, -0.85]], dist: [[0, 17], [c1, 15]], h: [[0, 5.0], [c1, 4.2]], tx: [[0, -0.5], [c1, -0.5]], ty: [[0, 2.2], [c1, 2.2]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* wheat and two flat stones */}
      <Scene t0={c1} t1={c2} set={{ saddle: 1, man: 1 }} anims={{ ang: [[c1, 0.9], [c2, 0.6]], dist: [[c1, 4.2], [c2, 3.6]], h: [[c1, 1.6], [c2, 1.4]], tx: [[c1, -6.4], [c2, -6.4]], ty: [[c1, 0.4], [c2, 0.4]], tz: [[c1, 4.4], [c2, 4.4]], lens: [[c1, 1.2], [c2, 1.2]] }} />
      {/* rub the grain */}
      <Scene t0={c2} t1={c3} set={{ saddle: 1, man: 1, rub: 1, work: 1 }} anims={{ ang: [[c2, 0.25], [c3, 0.45]], dist: [[c2, 2.6], [c3, 2.3]], h: [[c2, 1.1], [c3, 1.0]], tx: [[c2, -6.5], [c3, -6.5]], ty: [[c2, 0.3], [c3, 0.3]], tz: [[c2, 4.5], [c3, 4.5]], lens: [[c2, 1.3], [c3, 1.3]] }} />
      {/* one loaf takes all morning: the light goes */}
      <Scene t0={c3} t1={c4} set={{ saddle: 1, man: 1, rub: 1, work: 1 }} anims={{ night: [[c3, 0], [c4, 0.45]], ang: [[c3, -0.3], [c4, 0.0]], dist: [[c3, 4.5], [c4, 4.0]], h: [[c3, 2.0], [c4, 1.8]], tx: [[c3, -6.3], [c4, -6.3]], ty: [[c3, 0.5], [c4, 0.5]], tz: [[c3, 4.5], [c4, 4.5]], lens: [[c3, 1.1], [c4, 1.1]] }} />
      {/* stack two round stones and spin */}
      <Scene t0={c4} t1={c5} set={{ man: 1, work: 1 }} anims={{ quern: [[K("stack") - 0.2, 0], [K("stack") + 0.6, 1]], qspin: [[K("spin") - 0.01, 0], [K("spin"), 1]], ang: [[c4, 0.7], [c5, 0.4]], dist: [[c4, 3.4], [c5, 2.8]], h: [[c4, 1.5], [c5, 1.2]], tx: [[c4, -6.4], [c5, -6.4]], ty: [[c4, 0.35], [c5, 0.35]], tz: [[c4, 4.5], [c5, 4.5]], lens: [[c4, 1.2], [c5, 1.2]] }} />
      {/* this is a runner stone */}
      <Scene t0={c5} t1={c6} set={{ man: 1, work: 1, quern: 1, qspin: 1 }} anims={{ ang: [[c5, 0.1], [c6, -0.2]], dist: [[c5, 1.8], [c6, 1.6]], h: [[c5, 0.6], [c6, 0.55]], tx: [[c5, -6.5], [c6, -6.5]], ty: [[c5, 0.25], [c6, 0.25]], tz: [[c5, 4.5], [c6, 4.5]], lens: [[c5, 1.3], [c6, 1.3]] }}>
        <Label s={c5} t0={K("runner stone")} t1={c6} text="RUNNER STONE" />
      </Scene>
      {/* lift the runner: furrows on the bedstone, flour */}
      <Scene t0={c6} t1={c7} set={{ man: 1, quern: 1, qspin: 1 }} anims={{ qlift: [[K("still bedstone"), 0], [K("still bedstone") + 0.8, 1], [K("into flour") - 0.3, 1], [K("into flour") + 0.3, 0]], qflour: [[K("into flour") - 0.2, 0], [c7, 1]], ang: [[c6, -0.6], [c7, -0.3]], dist: [[c6, 2.0], [c7, 2.2]], h: [[c6, 1.6], [c7, 1.5]], tx: [[c6, -6.5], [c7, -6.5]], ty: [[c6, 0.2], [c7, 0.2]], tz: [[c6, 4.5], [c7, 4.5]], lens: [[c6, 1.2], [c7, 1.2]] }} />
      {/* your arm tires, a horse doesn't */}
      <Scene t0={c7} t1={c8} set={{ man: 1, quern: 1, qflour: 1 }} anims={{ horse: [[K("doesn't") - 0.4, 0], [K("doesn't") + 0.3, 1]], ang: [[c7, -0.35], [c8, -0.5]], dist: [[c7, 7.5], [c8, 6.8]], h: [[c7, 2.2], [c8, 2.0]], tx: [[c7, -4.6], [c8, -4.6]], ty: [[c7, 0.9], [c8, 0.9]], tz: [[c7, 3.6], [c8, 3.6]], lens: [[c7, 1.1], [c8, 1.1]] }} />
      {/* oak post and long beam */}
      <Scene t0={c8} t1={c9} set={{ man: 1, quern: 1, qflour: 1, horse: 1 }} anims={{ post: [[K("oak post") - 0.2, 0], [K("oak post") + 0.9, 1]], beam: [[K("long beam") - 0.3, 0], [K("long beam") + 0.4, 1]], ang: [[c8, 1.3], [c9, 1.0]], dist: [[c8, 10], [c9, 9]], h: [[c8, 3.0], [c9, 2.6]], tx: [[c8, -1.2], [c9, -1.2]], ty: [[c8, 1.6], [c9, 1.6]], tz: [[c8, 1.2], [c9, 1.2]], lens: [[c8, 1.0], [c9, 1.0]] }} />
      {/* hitch the horse, it walks in circles */}
      <Scene t0={c9} t1={c10} set={{ man: 1, quern: 1, qflour: 1, horse: 1, post: 1, beam: 1 }} anims={{ turn: TURN(c9, c10), go: [[T0 - 0.01, 0], [T0, 1]], ang: [[c9, 0.8], [c10, 0.4]], dist: [[c9, 13], [c10, 12]], h: [[c9, 5.5], [c10, 5.0]], tx: [[c9, 0], [c10, 0]], ty: [[c9, 1.2], [c10, 1.2]], tz: [[c9, 0], [c10, 0]], lens: [[c9, 1.0], [c10, 1.0]] }} />
      {/* a horse walks slowly */}
      <Scene t0={c10} t1={c11} set={{ man: 1, quern: 1, qflour: 1, horse: 1, post: 1, beam: 1, go: 1 }} anims={{ turn: TURN(c10, c11), ...follow(c10, c11, 4.4, 0.6, 0.9) }} />
      {/* a huge wooden wheel with teeth */}
      <Scene t0={c11} t1={c12} set={{ man: 1, quern: 1, qflour: 1, horse: 1, post: 1, beam: 1, go: 1 }} anims={{ turn: TURN(c11, c12), wheel: [[K("huge") - 0.2, 0], [K("huge") + 0.6, 1]], ang: [[c11, 1.15], [c12, 1.3]], dist: [[c11, 7.5], [K("teeth"), 5.5], [c12, 4.6]], h: [[c11, 2.0], [c12, 1.2]], tx: [[c11, 0.8], [c12, 1.4]], ty: [[c11, 2.8], [c12, 2.8]], tz: [[c11, 0], [c12, 0]], lens: [[c11, 1.0], [c12, 1.1]] }} />
      {/* a cage of rods */}
      <Scene t0={c12} t1={c13} set={{ man: 1, quern: 1, qflour: 1, horse: 1, post: 1, beam: 1, go: 1, wheel: 1 }} anims={{ turn: TURN(c12, c13), pin: [[K("cage") - 0.3, 0], [K("cage") + 0.5, 1]], ang: [[c12, 1.0], [c13, 1.2]], dist: [[c12, 5.5], [c13, 4.6]], h: [[c12, 1.2], [c13, 0.9]], tx: [[c12, 2.25], [c13, 2.25]], ty: [[c12, 3.0], [c13, 2.9]], tz: [[c12, 0], [c13, 0]], lens: [[c12, 1.05], [c13, 1.05]] }} />
      {/* this is a lantern pinion */}
      <Scene t0={c13} t1={c14} set={{ man: 1, quern: 1, qflour: 1, horse: 1, post: 1, beam: 1, go: 1, wheel: 1, pin: 1 }} anims={{ turn: TURN(c13, c14), ang: [[c13, 1.45], [c14, 1.75]], dist: [[c13, 2.5], [c14, 2.3]], h: [[c13, 0.45], [c14, 0.4]], tx: [[c13, 2.15], [c14, 2.15]], ty: [[c13, 2.85], [c14, 2.85]], tz: [[c13, 0], [c14, 0]], lens: [[c13, 1.2], [c14, 1.2]] }}>
        <Label s={c13} t0={K("lantern pinion")} t1={c14} text="LANTERN PINION" />
      </Scene>
      {/* each lap spins the stones many times */}
      <Scene t0={c14} t1={c15} set={{ man: 1, quern: 1, qflour: 1, horse: 1, post: 1, beam: 1, go: 1, wheel: 1, pin: 1 }} anims={{ turn: TURN(c14, c15), ang: [[c14, 0.85], [c15, 1.15]], dist: [[c14, 11], [c15, 10]], h: [[c14, 3.2], [c15, 2.8]], tx: [[c14, 1.4], [c15, 1.4]], ty: [[c14, 2.0], [c15, 2.0]], tz: [[c14, 0], [c15, 0]], lens: [[c14, 1.0], [c15, 1.0]] }} />
      {/* stones up on a platform, hopper, grain */}
      <Scene t0={c15} t1={c16} set={{ man: 1, qflour: 1, horse: 1, post: 1, beam: 1, go: 1, wheel: 1, pin: 1 }} anims={{ turn: TURN(c15, c16), plat: [[K("platform") - 0.6, 0], [K("platform") + 0.2, 1]], hop: [[K("hopper") - 0.3, 0], [K("hopper") + 0.4, 1]], feed: [[K("the grain") - 0.1, 0], [K("the grain") + 0.4, 1]], ang: [[c15, 1.1], [c16, 1.35]], dist: [[c15, 6.0], [c16, 5.0]], h: [[c15, 1.6], [c16, 2.0]], tx: [[c15, 2.25], [c16, 2.25]], ty: [[c15, 4.2], [c16, 4.3]], tz: [[c15, 0], [c16, 0]], lens: [[c15, 1.05], [c16, 1.05]] }} />
      {/* flour spills out round the edge */}
      <Scene t0={c16} t1={c16b} set={{ ...MILL }} anims={{ turn: TURN(c16, c16b), flour: [[c16, 0], [c16b, 1]], ang: [[c16, 1.7], [c16b, 1.45]], dist: [[c16, 4.2], [c16b, 3.8]], h: [[c16, 1.9], [c16b, 1.8]], tx: [[c16, 2.25], [c16b, 2.25]], ty: [[c16, 4.1], [c16b, 4.1]], tz: [[c16, 0], [c16b, 0]], lens: [[c16, 1.2], [c16b, 1.2]] }} />
      {/* sweep it into sacks */}
      <Scene t0={c16b} t1={c17} set={{ ...MILL, flour: 1 }} anims={{ turn: TURN(c16b, c17), sacks: [[K("sacks") - 0.4, 0], [K("sacks") + 0.2, 1]], ang: [[c16b, 2.0], [c17, 1.8]], dist: [[c16b, 4.5], [c17, 4.0]], h: [[c16b, 1.4], [c17, 1.2]], tx: [[c16b, 3.9], [c17, 3.9]], ty: [[c16b, 0.6], [c17, 0.6]], tz: [[c16b, -6.6], [c17, -6.6]], lens: [[c16b, 1.1], [c17, 1.1]] }} />
      {/* over two thousand years */}
      <Scene t0={c17} t1={c18} set={{ ...MILL, flour: 1, sacks: 1 }} anims={{ turn: TURN(c17, c18), ang: [[c17, -0.4], [c18, 0.05]], dist: [[c17, 17], [c18, 15]], h: [[c17, 7.0], [c18, 6.0]], tx: [[c17, 0.5], [c18, 0.5]], ty: [[c17, 1.6], [c18, 1.6]], tz: [[c17, 0], [c18, 0]], lens: [[c17, 1.0], [c18, 1.0]] }}>
        <Card s={c17} t0={K("animal mills") + 0.2} t1={c18} title="4TH CENTURY BC" sub="CARTHAGE" />
      </Scene>
      {/* still grinding in Kentucky */}
      <Scene t0={c18} t1={c19} set={{ ...MILL, flour: 1, sacks: 1, night: 0.3 }} anims={{ turn: TURN(c18, c19), ang: [[c18, 2.4], [c19, 2.1]], dist: [[c18, 13], [c19, 12]], h: [[c18, 3.0], [c19, 2.6]], tx: [[c18, 1.0], [c19, 1.0]], ty: [[c18, 2.0], [c19, 2.0]], tz: [[c18, 0], [c19, 0]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("kentucky")} t1={c19} title="STILL GRINDING" sub="KENTUCKY, USA" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c19} t1={DUR} set={{ ...MILL, flour: 1, sacks: 1 }} anims={{ turn: TURN(c19, DUR), ang: [[c19, 0.3], [DUR, 0.95]], dist: [[c19, 12], [DUR, 14]], h: [[c19, 3.5], [DUR, 4.5]], tx: [[c19, 0.8], [DUR, 0.8]], ty: [[c19, 2.2], [DUR, 2.2]], tz: [[c19, 0], [DUR, 0]], lens: [[c19, 1.0], [DUR, 1.0]] }}>
        <Label s={c19} t0={K("horse mill")} t1={DUR} text="HORSE MILL" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
