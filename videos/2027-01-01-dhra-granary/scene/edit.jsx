// edit.jsx: Dhra' granary timeline.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 71.2; // take ends 69.64 s

const def = { site: 0, stones: 1, notch: 1, beams: 1, floor: 1, wall: 1, cont: 1, cut: 0, ring: 0, gp: 0, rot: 0, many: 0, vill: 0, hcut: 0, hp: 0, mice: 0, mouse: 0, air: 0, rows: 0, px: 40, pz: 0, pose: 0, sheaf: 0, grind: 1, crowd: 0, ground: 1, sea: 0, field: 0, bcont: 1 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you live"), c2 = C("you gather"), c3 = C("so you pile"), c4 = C("but mice"), c5 = C("so you build a store"),
    c6 = C("but the grain"), c7 = C("so you set"), c8 = C("you lay"), c9 = C("then you spread"), c10 = C("air moves"),
    c11 = C("this is a suspended"), c12 = C("so you raise"), c13 = C("but one store"), c14 = C("so you build more"),
    c14b = C("where people"), c15 = C("four of these"), c16 = C("one still held"), c17 = C("storing food"),
    c18 = C("farming villages"), c19 = C("this is a granary"), c20 = C("congratulations");
  const none = { stones: 0, notch: 0, beams: 0, floor: 0, wall: 0, cont: 0 };
  const town = { many: 1, crowd: 1 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished granary among the huts */}
      <Scene t0={0} t1={c1} set={{ sea: 1, field: 1 }} anims={{ ang: [[0, 0.8], [c1, 0.4]], dist: [[0, 11], [c1, 8.5]], h: [[0, 3], [c1, 2.2]], ty: [[0, 1.0], [c1, 1.0]], lens: [[0, 1.05], [c1, 1.05]] }} />
      {/* near the Dead Sea, 11,300 years ago */}
      <Scene t0={c1} t1={c2} set={{ ...none, sea: 1, field: 1 }} anims={{ ang: [[c1, -0.15], [c2, 0.1]], dist: [[c1, 30], [c2, 24]], h: [[c1, 8], [c2, 6]], ty: [[c1, 1.0], [c2, 1.0]], tz: [[c1, -6], [c2, -5]], lens: [[c1, 1.0], [c2, 1.0]] }}>
        <Card s={c1} t0={K("about") - 0.2} t1={c2} title="11,300 YEARS AGO" sub="NEAR THE DEAD SEA" />
      </Scene>
      {/* gathering wild barley */}
      <Scene t0={c2} t1={c3} set={{ ...none, sheaf: 1, pz: 2.4, sea: 1, field: 1 }} anims={{ px: [[c2, -10.5], [c3, -9.6]], ang: [[c2, 0.6], [c3, 0.25]], dist: [[c2, 7], [c3, 5.8]], h: [[c2, 1.6], [c3, 1.3]], tx: [[c2, -10.5], [c3, -10.0]], ty: [[c2, 0.8], [c3, 0.8]], tz: [[c2, 2.5], [c3, 2.5]], lens: [[c2, 1.1], [c3, 1.1]] }} />
      {/* the spare grain piles up in the hut */}
      <Scene t0={c3} t1={c4} set={{ ...none, hcut: 1, px: -3.6, pz: 0.6, pose: 1 }} anims={{ hp: [[c3, 0.1], [c4 - 0.3, 1]], ang: [[c3, 0.35], [c4, 0.05]], dist: [[c3, 6.5], [c4, 5.5]], h: [[c3, 1.8], [c4, 1.5]], tx: [[c3, -5], [c4, -5]], ty: [[c3, 0.6], [c4, 0.6]], tz: [[c3, -1.0], [c4, -1.0]] }} />
      {/* mice run in, damp spoils it */}
      <Scene t0={c4} t1={c5} set={{ ...none, hcut: 1, hp: 1 }} anims={{ mice: [[c4, 0], [K("and damp"), 1]], rot: [[K("and damp"), 0], [c5 - 0.2, 0.9]], ang: [[c4, 0.7], [c5, 0.45]], dist: [[c4, 4.2], [c5, 3.6]], h: [[c4, 0.9], [c5, 0.8]], tx: [[c4, -4.4], [c5, -4.8]], ty: [[c4, 0.3], [c5, 0.3]], tz: [[c4, 0.2], [c5, -0.3]], lens: [[c4, 1.2], [c5, 1.2]] }} />
      {/* mark out a circle three metres across */}
      <Scene t0={c5} t1={c6} set={{ ...none, px: 1.9, pz: 1.4, pose: 1 }} anims={{ ring: [[c5 + 0.3, 0], [K("three") + 0.2, 1]], ang: [[c5, -0.3], [c6, 0.05]], dist: [[c5, 7.5], [c6, 6.2]], h: [[c5, 4.5], [c6, 3.8]], ty: [[c5, 0.3], [c6, 0.3]] }}>
        <Card s={c5} t0={K("three") - 0.1} t1={c6} title="ABOUT 3 M" sub="ACROSS" />
      </Scene>
      {/* grain on the dirt goes bad */}
      <Scene t0={c6} t1={c7} set={{ ...none, ring: 1, gp: 1 }} anims={{ rot: [[c6, 0], [c7 - 0.2, 0.7]], ang: [[c6, 0.45], [c7, 0.2]], dist: [[c6, 4.6], [c7, 4.0]], h: [[c6, 1.3], [c7, 1.1]], ty: [[c6, 0.3], [c7, 0.3]], lens: [[c6, 1.2], [c7, 1.2]] }} />
      {/* upright stones in a ring, then notches */}
      <Scene t0={c7} t1={c8} set={{ ...none, ring: 1 }} anims={{ stones: [[c7 + 0.2, 0], [K("and cut") - 0.1, 1]], notch: [[K("cut a notch"), 0], [c8 - 0.3, 1]], ang: [[c7, -0.6], [c8, -0.3]], dist: [[c7, 6.2], [c8, 5.0]], h: [[c7, 2.6], [c8, 2.0]], ty: [[c7, 0.3], [c8, 0.35]] }} />
      {/* beams across the notches */}
      <Scene t0={c8} t1={c9} set={{ ...none, stones: 1, notch: 1 }} anims={{ beams: [[c8 + 0.3, 0], [K("so they") + 0.2, 1]], ang: [[c8, 0.7], [c9, 0.4]], dist: [[c8, 5.5], [c9, 4.8]], h: [[c8, 2.2], [c9, 1.9]], ty: [[c8, 0.4], [c9, 0.4]] }} />
      {/* mud floor over the beams */}
      <Scene t0={c9} t1={c10} set={{ ...none, stones: 1, notch: 1, beams: 1 }} anims={{ floor: [[K("spread") + 0.1, 0.05], [c10 - 0.3, 1]], ang: [[c9, -0.25], [c10, 0.15]], dist: [[c9, 5.6], [c10, 5.0]], h: [[c9, 3.0], [c10, 2.6]], ty: [[c9, 0.5], [c10, 0.5]] }} />
      {/* air underneath, a mouse can't get in */}
      <Scene t0={c10} t1={c11} set={{ wall: 0, cont: 0, air: 1, mouse: 1 }} anims={{ ang: [[c10, 0.15], [c11, -0.1]], dist: [[c10, 5.0], [c11, 4.4]], h: [[c10, 0.35], [c11, 0.3]], ty: [[c10, 0.3], [c11, 0.3]], lens: [[c10, 1.2], [c11, 1.2]] }} />
      {/* hero: the suspended floor */}
      <Scene t0={c11} t1={c12} set={{ wall: 0, cont: 0 }} anims={{ ang: [[c11, 0.55], [c12, 0.85]], dist: [[c11, 3.6], [c12, 3.2]], h: [[c11, 0.1], [c12, 0.25]], ty: [[c11, 0.5], [c12, 0.5]], lens: [[c11, 1.3], [c12, 1.3]] }}>
        <Label s={c11} t0={K("suspended") + 0.1} t1={c12} text="SUSPENDED FLOOR" />
      </Scene>
      {/* mud wall rises, containers go in */}
      <Scene t0={c12} t1={c13} set={{ cut: 1 }} anims={{ wall: [[c12 + 0.2, 0], [K("stack") - 0.1, 1]], cont: [[K("stack"), 0], [c13 - 0.3, 1]], ang: [[c12, 0.2], [c13, -0.1]], dist: [[c12, 6.0], [c13, 5.2]], h: [[c12, 2.4], [c13, 2.8]], ty: [[c12, 0.9], [c13, 0.9]] }} />
      {/* one store among the huts */}
      <Scene t0={c13} t1={c14} set={{ sea: 1, field: 1 }} anims={{ ang: [[c13, -0.5], [c14, -0.3]], dist: [[c13, 12], [c14, 10.5]], h: [[c13, 4], [c14, 3.6]], ty: [[c13, 0.8], [c14, 0.8]], tz: [[c13, -3], [c14, -3]], lens: [[c13, 1.0], [c14, 1.0]] }} />
      {/* more granaries between the huts */}
      <Scene t0={c14} t1={c14b} set={{ sea: 1, field: 1 }} anims={{ many: [[c14 + 0.2, 0], [c14b - 0.1, 1]], ang: [[c14, 0.3], [c14b, 0.15]], dist: [[c14, 18], [c14b, 16]], h: [[c14, 7], [c14b, 6]], ty: [[c14, 0.5], [c14b, 0.5]], tz: [[c14, -4.5], [c14b, -4.5]], lens: [[c14, 1.0], [c14b, 1.0]] }} />
      {/* grinding plants on stone */}
      <Scene t0={c14b} t1={c15} set={{ many: 1, bcont: 0 }} anims={{ ang: [[c14b, 0.75], [c15, 0.5]], dist: [[c14b, 3.6], [c15, 3.2]], h: [[c14b, 0.9], [c15, 0.8]], tx: [[c14b, 3.2], [c15, 3.2]], ty: [[c14b, 0.5], [c15, 0.5]], tz: [[c14b, -0.6], [c15, -0.6]], lens: [[c14b, 1.3], [c15, 1.3]] }} />
      {/* four stores found at Dhra' */}
      <Scene t0={c15} t1={c16} set={{ many: 1, sea: 1, field: 1 }} anims={{ ang: [[c15, 0.2], [c16, 0.0]], dist: [[c15, 17], [c16, 15]], h: [[c15, 12], [c16, 11]], ty: [[c15, 0.5], [c16, 0.5]], tz: [[c15, -4.5], [c16, -4.5]], tx: [[c15, -1.2], [c16, -1.2]], lens: [[c15, 1.0], [c16, 1.0]] }}>
        <Card s={c15} t0={K("four") + 0.1} t1={c16} title="4 GRANARIES" sub="DHRA', JORDAN" />
      </Scene>
      {/* inside: containers, barley husks */}
      <Scene t0={c16} t1={c17} set={{ many: 1, cut: 1, bcont: 0 }} anims={{ ang: [[c16, 0.15], [c17, -0.15]], dist: [[c16, 3.4], [c17, 2.9]], h: [[c16, 1.5], [c17, 1.3]], ty: [[c16, 0.9], [c17, 0.9]], lens: [[c16, 1.2], [c17, 1.2]] }} />
      {/* people stay in one place */}
      <Scene t0={c17} t1={c18} set={{ ...town, sea: 1 }} anims={{ ang: [[c17, -0.3], [c18, 0.0]], dist: [[c17, 10], [c18, 8.5]], h: [[c17, 2.2], [c18, 2.0]], ty: [[c17, 1.0], [c18, 1.0]], tz: [[c17, 0.5], [c18, 0.5]], lens: [[c17, 1.0], [c18, 1.0]] }} />
      {/* about a thousand years later: farming villages */}
      <Scene t0={c18} t1={c19} set={{ ...town, sea: 1, field: 1 }} anims={{ vill: [[c18 + 0.2, 0], [c19 - 0.5, 1]], rows: [[c18 + 0.2, 0], [c19 - 1.0, 1]], ang: [[c18, 0.6], [c19, 0.35]], dist: [[c18, 26], [c19, 22]], h: [[c18, 10], [c19, 9]], tx: [[c18, -4], [c19, -4]], ty: [[c18, 0.5], [c19, 0.5]], tz: [[c18, -4], [c19, -4]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("farming villages") + 0.1} t1={c19} title="~1,000 YEARS LATER" sub="FARMING VILLAGES" />
      </Scene>
      {/* hero: the granary */}
      <Scene t0={c19} t1={c20} set={{ many: 1, vill: 1, rows: 1, bcont: 0 }} anims={{ ang: [[c19, 0.9], [c20, 0.55]], dist: [[c19, 6.5], [c20, 5.5]], h: [[c19, 2.4], [c20, 2.8]], ty: [[c19, 1.0], [c20, 1.0]], lens: [[c19, 1.1], [c20, 1.1]] }}>
        <Label s={c19} t0={K("granary") + 0.1} t1={c20} text="GRANARY" />
      </Scene>
      {/* pull back */}
      <Scene t0={c20} t1={DUR} set={{ many: 1, vill: 1, rows: 1, crowd: 1, sea: 1, field: 1 }} anims={{ ang: [[c20, 0.3], [DUR, 0.9]], dist: [[c20, 9], [DUR, 16]], h: [[c20, 3], [DUR, 6]], ty: [[c20, 1.0], [DUR, 1.0]], tz: [[c20, -1.5], [DUR, -3]], lens: [[c20, 1.0], [DUR, 1.0]] }} />
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
