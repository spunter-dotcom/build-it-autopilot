// edit.jsx: Egyptian mud-brick grain silos.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 65.6;

const def = { site: 0, work: 0, wall: 0, dome: 0, hole: 0, steps: 0, carry: 0, pour: 0, fill: 0, door: 0, spill: 0, scribe: 0, sacks: 0, more: 0, heap: 0, rot: 0, mice: 0, harv: 0, brick: 1, cut: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

const SILO = { wall: 1, dome: 1 };
const OPEN = { ...SILO, hole: 1, steps: 1 };
const FULL = { ...OPEN, carry: 1, fill: 0.75 };
const DONE = { ...FULL, door: 1, spill: 0.6, scribe: 1, sacks: 1, more: 1, harv: 1 };
const G = { ground: 3 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("your wheat"), c2 = C("so you pile"), c3 = C("but mice"), c4 = C("so you make"), c5 = C("so you lay"),
    c6 = C("then you curve"), c7 = C("but now how"), c8 = C("so you leave"), c9 = C("workers carry"), c10 = C("this is a silo"),
    c11 = C("but grain poured"), c12 = C("so you cut"), c13 = C("but how much"), c14 = C("so a scribe"), c15 = C("so you build more"),
    c16 = C("at edfu"), c17 = C("each up to"), c18 = C("built over"), c19 = C("this is a granary"), c20 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      <Scene t0={0} t1={c1} set={{ ...G, ...DONE }} anims={{ ang: [[0, 0.5], [c1, 0.15]], dist: [[0, 40], [c1, 35]], h: [[0, 15], [c1, 12]], ty: [[0, 2], [c1, 2]], tz: [[0, -10], [c1, -10]], lens: [[0, 1.0], [c1, 1.0]] }}>
        <Card s={0} t0={0.3} t1={c1} title="ANCIENT EGYPT" sub="FEEDING A WHOLE VILLAGE" />
      </Scene>
      <Scene t0={c1} t1={c2} set={{ ground: 0, work: 1 }} anims={{ harv: [[K("cut") - 0.2, 0], [K("all"), 1]], ang: [[c1, 1.35], [c2, 1.05]], dist: [[c1, 15], [c2, 13]], h: [[c1, 5], [c2, 4]], tx: [[c1, 17], [c2, 16]], ty: [[c1, 0.6], [c2, 0.6]], tz: [[c1, 6], [c2, 6]], lens: [[c1, 1.1], [c2, 1.1]] }} />
      <Scene t0={c2} t1={c3} set={{ ...G, harv: 1, work: 1 }} anims={{ heap: [[K("pile"), 0], [K("ground") + 0.2, 1]], ang: [[c2, -0.3], [c3, 0.15]], dist: [[c2, 11], [c3, 9]], h: [[c2, 3.5], [c3, 2.8]], ty: [[c2, 0.7], [c3, 0.7]], lens: [[c2, 1.1], [c2, 1.1]] }} />
      <Scene t0={c3} t1={c4} set={{ ...G, harv: 1, heap: 1, mice: 1 }} anims={{ rot: [[K("damp"), 0], [K("it", 1) + 0.3, 1]], ang: [[c3, 0.3], [c4, 0.65]], dist: [[c3, 10], [c4, 9]], h: [[c3, 3.2], [c4, 2.6]], ty: [[c3, 0.5], [c4, 0.5]], lens: [[c3, 1.2], [c4, 1.2]] }} />
      <Scene t0={c4} t1={c5} set={{ ...G, harv: 1 }} anims={{ brick: [[K("bricks"), 0], [K("sun"), 1]], ang: [[c4, 0.55], [c5, 0.2]], dist: [[c4, 8], [c5, 6.5]], h: [[c4, 3], [c5, 2.4]], tx: [[c4, -14.8], [c5, -14.5]], ty: [[c4, 0.3], [c5, 0.3]], tz: [[c4, 5.5], [c5, 5.5]], lens: [[c4, 1.2], [c5, 1.2]] }} />
      <Scene t0={c5} t1={c6} set={{ ...G, harv: 1, work: 1 }} anims={{ wall: [[K("lay"), 0], [K("higher", 1) + 0.3, 1]], ang: [[c5, 0.8], [c6, 0.4]], dist: [[c5, 14], [c6, 12]], h: [[c5, 5], [c6, 4]], ty: [[c5, 1.5], [c6, 1.8]], lens: [[c5, 1.0], [c6, 1.0]] }} />
      <Scene t0={c6} t1={c7} set={{ ...G, harv: 1, wall: 1, work: 1 }} anims={{ dome: [[K("curve"), 0], [K("closes") + 0.3, 1]], ang: [[c6, 0.25], [c7, -0.15]], dist: [[c6, 13], [c7, 11]], h: [[c6, 6], [c7, 5]], ty: [[c6, 3], [c7, 3]], lens: [[c6, 1.0], [c7, 1.0]] }} />
      <Scene t0={c7} t1={c8} set={{ ...G, harv: 1, ...SILO }} anims={{ ang: [[c7, -0.7], [c8, -0.45]], dist: [[c7, 10], [c8, 9]], h: [[c7, 6], [c8, 5]], ty: [[c7, 4], [c8, 4]], lens: [[c7, 1.0], [c8, 1.0]] }} />
      <Scene t0={c8} t1={c9} set={{ ...G, harv: 1, ...SILO }} anims={{ hole: [[K("hole"), 0], [K("very") + 0.3, 1]], steps: [[K("build"), 0], [K("side") + 0.3, 1]], ang: [[c8, -0.8], [c9, -1.2]], dist: [[c8, 13], [c9, 12]], h: [[c8, 7], [c9, 5]], tx: [[c8, -2], [c9, -2.5]], ty: [[c8, 3], [c9, 2.5]], lens: [[c8, 1.0], [c9, 1.0]] }} />
      <Scene t0={c9} t1={c10} set={{ ...G, harv: 1, ...OPEN, cut: 1 }} anims={{ carry: [[c9, 0], [K("pour") - 0.1, 1]], pour: [[K("pour") - 0.1, 0], [K("pour") + 0.3, 1]], fill: [[c9, 0.1], [c10, 0.45]], ang: [[c9, 0.25], [c10, 0.0]], dist: [[c9, 17], [c10, 15]], h: [[c9, 3.5], [c10, 3]], tx: [[c9, -1.5], [c10, -0.8]], ty: [[c9, 3], [c10, 3]], lens: [[c9, 1.0], [c10, 1.0]] }} />
      <Scene t0={c10} t1={c11} set={{ ...G, harv: 1, ...FULL }} anims={{ ang: [[c10, -0.75], [c11, -0.4]], dist: [[c10, 11], [c11, 9.5]], h: [[c10, 0.6], [c11, 1.2]], ty: [[c10, 3], [c11, 3]], lens: [[c10, 1.0], [c11, 1.0]] }}>
        <Label s={c10} t0={K("silo")} t1={c11} text="SILO" />
      </Scene>
      <Scene t0={c11} t1={c12} set={{ ...G, harv: 1, ...FULL, cut: 1, pour: 1 }} anims={{ fill: [[c11, 0.6], [c12, 0.8]], ang: [[c11, 0.15], [c12, 0.45]], dist: [[c11, 10], [c12, 8.5]], h: [[c11, 1.5], [c12, 2.2]], ty: [[c11, 2], [c12, 2]], lens: [[c11, 1.0], [c12, 1.0]] }} />
      <Scene t0={c12} t1={c13} set={{ ...G, harv: 1, ...FULL }} anims={{ door: [[K("door"), 0], [K("base") + 0.3, 1]], spill: [[K("open"), 0], [K("out", 1) + 0.3, 1]], ang: [[c12, 1.55], [c13, 1.25]], dist: [[c12, 8], [c13, 7]], h: [[c12, 1.0], [c13, 1.4]], tx: [[c12, 2], [c13, 2]], ty: [[c12, 1.0], [c13, 1.0]], lens: [[c12, 1.1], [c13, 1.1]] }} />
      <Scene t0={c13} t1={c14} set={{ ...G, harv: 1, ...FULL, door: 1, spill: 1, cut: 1 }} anims={{ fill: [[c13, 0.75], [c14, 0.5]], ang: [[c13, 0.55], [c14, 0.75]], dist: [[c13, 10], [c14, 9]], h: [[c13, 2.5], [c14, 2]], ty: [[c13, 2], [c14, 2]], lens: [[c13, 1.0], [c14, 1.0]] }} />
      <Scene t0={c14} t1={c15} set={{ ...G, harv: 1, ...FULL, door: 1, spill: 0.6 }} anims={{ scribe: [[K("scribe"), 0], [K("sits") + 0.3, 1]], sacks: [[K("writes"), 0], [K("sack") + 0.3, 1]], ang: [[c14, 1.1], [c15, 0.8]], dist: [[c14, 8], [c15, 7]], h: [[c14, 2.0], [c15, 1.6]], tx: [[c14, 3.6], [c15, 3.6]], ty: [[c14, 0.9], [c15, 0.9]], tz: [[c14, 1.0], [c15, 1.0]], lens: [[c14, 1.1], [c15, 1.1]] }} />
      <Scene t0={c15} t1={c16} set={{ ...G, ...DONE, more: 0 }} anims={{ more: [[K("build", 1), 0], [K("courtyard") + 0.3, 1]], ang: [[c15, 0.3], [c16, 0.05]], dist: [[c15, 32], [c16, 29]], h: [[c15, 20], [c16, 17]], ty: [[c15, 1], [c16, 1]], tz: [[c15, -10], [c16, -10]], lens: [[c15, 1.0], [c16, 1.0]] }} />
      <Scene t0={c16} t1={c17} set={{ ...G, ...DONE }} anims={{ ang: [[c16, 2.6], [c17, 2.2]], dist: [[c16, 26], [c17, 23]], h: [[c16, 11], [c17, 10]], ty: [[c16, 2], [c17, 2]], tz: [[c16, -10], [c17, -10]], lens: [[c16, 1.0], [c17, 1.0]] }}>
        <Card s={c16} t0={K("edfu")} t1={c17} title="EDFU" sub="AT LEAST 7 SILOS" />
      </Scene>
      <Scene t0={c17} t1={c18} set={{ ...G, ...DONE }} anims={{ ang: [[c17, -0.4], [c18, -0.1]], dist: [[c17, 14], [c18, 13]], h: [[c17, 9], [c18, 10]], ty: [[c17, 3], [c18, 3]], tz: [[c17, -1], [c18, -1]], lens: [[c17, 1.0], [c18, 1.0]] }}>
        <Card s={c17} t0={K("each")} t1={c18} title="UP TO 6.5 M" sub="WIDE" />
      </Scene>
      <Scene t0={c18} t1={c19} set={{ ...G, ...DONE }} anims={{ ang: [[c18, 2.9], [c19, 3.4]], dist: [[c18, 20], [c19, 18]], h: [[c18, 4], [c19, 3.5]], ty: [[c18, 2.5], [c19, 2.5]], tz: [[c18, -10], [c19, -10]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("built", 0)} t1={c19} title="1630–1520 BC" sub="17TH DYNASTY" />
      </Scene>
      <Scene t0={c19} t1={c20} set={{ ...G, ...DONE }} anims={{ ang: [[c19, -0.6], [c20, -0.3]], dist: [[c19, 34], [c20, 31]], h: [[c19, 16], [c20, 14]], ty: [[c19, 1.5], [c20, 1.5]], tz: [[c19, -10], [c20, -10]], lens: [[c19, 1.0], [c20, 1.0]] }}>
        <Label s={c19} t0={K("granary")} t1={c20} text="GRANARY" />
      </Scene>
      <Scene t0={c20} t1={DUR} set={{ ...G, ...DONE }} anims={{ ang: [[c20, 0.15], [DUR, 0.55]], dist: [[c20, 14], [DUR, 12]], h: [[c20, 1.5], [DUR, 2.5]], ty: [[c20, 3], [DUR, 3]], lens: [[c20, 1.0], [DUR, 1.0]] }}>
        <Label s={c20} t0={K("you have built")} t1={DUR} text="EGYPTIAN GRAIN SILO" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
