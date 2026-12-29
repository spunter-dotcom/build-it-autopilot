// edit.jsx: Galician hórreo timeline.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 73.5; // take ends 72.18 s

const def = { site: 0, body: 1, lift: 1, cap: 1, rats: 0, rat: 0, slit: 1, air: 0, airy: 0, len: 0, roof: 1, cut: 0, fill: 0.5, rot: 0, maize: 0, many: 0, fx: 40 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you farm"), c2 = C("you pile"), c3 = C("but moisture"), c4 = C("so you lift"), c5 = C("air flows"),
    c6 = C("but rats"), c7 = C("they scurry"), c8 = C("so you top"), c9 = C("this is a rat"), c10 = C("a rat climbs"),
    c11 = C("but the grain inside"), c12 = C("so you build the walls"), c13 = C("wind blows"), c14 = C("then maize"),
    c15 = C("harvests grow"), c16 = C("so you make"), c17 = C("one at carnota"), c18 = C("you cap it"),
    c19 = C("this is an"), c20 = C("galicia still"), c21 = C("congratulations");
  const shed = { lift: 0, cap: 0, slit: 0, roof: 0 };
  const raised = { cap: 0, slit: 0, roof: 0 };
  const capped = { slit: 0, roof: 0 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished hórreo */}
      <Scene t0={0} t1={c1} set={{ len: 0.3, maize: 1 }} anims={{ ang: [[0, 0.9], [c1, 0.5]], dist: [[0, 17], [c1, 14]], h: [[0, 1.5], [c1, 2.5]], ty: [[0, 2.4], [c1, 2.4]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* Galicia farm, yard still empty */}
      <Scene t0={c1} t1={c2} set={{ body: 0 }} anims={{ ang: [[c1, -0.5], [c2, -0.1]], dist: [[c1, 22], [c2, 17]], h: [[c1, 8], [c2, 5]], ty: [[c1, 1.5], [c2, 1.5]], tz: [[c1, -5], [c2, -4]], lens: [[c1, 1.0], [c2, 1.0]] }} />
      {/* shed on the ground, farmer brings grain */}
      <Scene t0={c2} t1={c3} set={shed} anims={{ body: [[c2, 0], [c2 + 0.8, 1]], fx: [[c2, 5.5], [c3, 3.4]], ang: [[c2, 0.6], [c3, 0.3]], dist: [[c2, 10], [c3, 8.5]], h: [[c2, 2.5], [c3, 2]], ty: [[c2, 1.0], [c3, 1.0]] }} />
      {/* inside: rot rises from the floor */}
      <Scene t0={c3} t1={c4} set={{ ...shed, cut: 1 }} anims={{ rot: [[c3, 0], [c4 - 0.5, 0.8]], ang: [[c3, 0.25], [c4, -0.1]], dist: [[c3, 8], [c4, 7]], h: [[c3, 1.8], [c4, 1.5]], ty: [[c3, 0.9], [c4, 0.9]] }} />
      {/* lift it onto stone legs */}
      <Scene t0={c4} t1={c5} set={raised} anims={{ lift: [[c4, 0], [c5 - 0.6, 1]], ang: [[c4, -0.6], [c5, -0.3]], dist: [[c4, 10], [c5, 9]], h: [[c4, 1.0], [c5, 1.5]], ty: [[c4, 1.3], [c5, 2.0]] }} />
      {/* air flows underneath */}
      <Scene t0={c5} t1={c6} set={{ ...raised, air: 1, airy: 0 }} anims={{ ang: [[c5, 1.1], [c6, 0.7]], dist: [[c5, 6], [c6, 5]], h: [[c5, -0.4], [c6, -0.2]], ty: [[c5, 1.0], [c6, 1.0]] }} />
      {/* rats arrive at the legs */}
      <Scene t0={c6} t1={c7} set={{ ...raised, rats: 1, rat: 0 }} anims={{ ang: [[c6, 0.25], [c7, 0.1]], dist: [[c6, 5.0], [c7, 4.5]], h: [[c6, 0.5], [c7, 0.4]], tx: [[c6, -1.05], [c7, -1.05]], ty: [[c6, 0.6], [c7, 0.7]], tz: [[c6, 0.6], [c7, 0.6]], lens: [[c6, 1.2], [c7, 1.2]] }} />
      {/* rats climb the legs */}
      <Scene t0={c7} t1={c8} set={{ ...raised, rats: 1 }} anims={{ rat: [[c7, 0], [c8 - 0.3, 1.2]], ang: [[c7, -0.1], [c8, 0.05]], dist: [[c7, 4.5], [c8, 4.2]], h: [[c7, 0.3], [c8, 0.5]], tx: [[c7, -1.05], [c8, -1.05]], ty: [[c7, 0.8], [c8, 1.4]], tz: [[c7, 0.6], [c8, 0.6]], lens: [[c7, 1.2], [c8, 1.2]] }} />
      {/* rat stones drop onto every leg */}
      <Scene t0={c8} t1={c9} set={capped} anims={{ cap: [[c8, 0], [c9 - 0.8, 1]], ang: [[c8, 0.7], [c9, 0.35]], dist: [[c8, 7], [c9, 6]], h: [[c8, 0.4], [c9, 0.6]], ty: [[c8, 1.4], [c9, 1.6]] }} />
      {/* hero: the rat stone */}
      <Scene t0={c9} t1={c10} set={capped} anims={{ ang: [[c9, 0.2], [c10, 0.5]], dist: [[c9, 2.6], [c10, 2.3]], h: [[c9, -0.3], [c10, -0.2]], tx: [[c9, -2.1], [c10, -2.1]], ty: [[c9, 1.6], [c10, 1.6]], tz: [[c9, 0.5], [c10, 0.5]], lens: [[c9, 1.3], [c10, 1.3]] }}>
        <Label s={c9} t0={K("this is a rat") + 0.3} t1={c10} text="RAT STONE" />
      </Scene>
      {/* a rat climbs, hits the overhang, falls */}
      <Scene t0={c10} t1={c11} set={{ ...capped, rats: 1 }} anims={{ rat: [[c10, 0], [K("hits the") + 0.2, 1.0], [K("drops back") - 0.1, 1.0], [K("drops back") + 0.4, 0]], ang: [[c10, 0.15], [c11, 0.0]], dist: [[c10, 4.2], [c11, 4.0]], h: [[c10, 0.2], [c11, 0.3]], tx: [[c10, -1.05], [c11, -1.05]], ty: [[c10, 1.0], [c11, 1.0]], tz: [[c10, 0.6], [c11, 0.6]], lens: [[c10, 1.2], [c11, 1.2]] }} />
      {/* inside the raised store, the grain sweats */}
      <Scene t0={c11} t1={c12} set={{ ...capped, cut: 1 }} anims={{ rot: [[c11, 0], [c12 - 0.3, 0.55]], ang: [[c11, 0.1], [c12, -0.15]], dist: [[c11, 6], [c12, 5.2]], h: [[c11, 0.8], [c12, 0.8]], ty: [[c11, 2.2], [c12, 2.2]] }} />
      {/* slits open along the walls */}
      <Scene t0={c12} t1={c13} set={{ roof: 0, rot: 0.55 }} anims={{ slit: [[c12, 0], [c13 - 0.6, 1]], ang: [[c12, 0.6], [c13, 0.3]], dist: [[c12, 5.5], [c13, 4.8]], h: [[c12, 0.5], [c13, 0.6]], ty: [[c12, 2.6], [c13, 2.6]] }} />
      {/* wind blows through and dries the grain */}
      <Scene t0={c13} t1={c14} set={{ roof: 0, cut: 1, air: 1, airy: 1 }} anims={{ rot: [[c13, 0.55], [c14 - 0.4, 0]], ang: [[c13, -0.35], [c14, -0.05]], dist: [[c13, 6.5], [c14, 6]], h: [[c13, 0.9], [c14, 1.0]], ty: [[c13, 2.4], [c14, 2.4]] }} />
      {/* maize arrives */}
      <Scene t0={c14} t1={c15} set={{ roof: 0, cut: 1, maize: 1 }} anims={{ fill: [[c14, 0.3], [c15, 0.65]], fx: [[c14, 6.5], [c15, 3.0]], ang: [[c14, 0.4], [c15, 0.15]], dist: [[c14, 8], [c15, 7]], h: [[c14, 1.6], [c15, 1.6]], ty: [[c14, 2.0], [c15, 2.0]] }} />
      {/* harvests grow: the store fills */}
      <Scene t0={c15} t1={c16} set={{ roof: 0, cut: 1, maize: 1 }} anims={{ fill: [[c15, 0.65], [c16, 1.0]], ang: [[c15, -0.4], [c16, -0.25]], dist: [[c15, 5.5], [c16, 5.2]], h: [[c15, 1.4], [c16, 1.5]], ty: [[c15, 2.4], [c16, 2.4]] }} />
      {/* longer and longer */}
      <Scene t0={c16} t1={c17} set={{ roof: 0, maize: 1 }} anims={{ len: [[c16, 0], [c17 - 0.3, 1]], ang: [[c16, 0.1], [c17, 0.0]], dist: [[c16, 12], [c17, 19]], h: [[c16, 2.5], [c17, 3.5]], ty: [[c16, 2.2], [c17, 2.2]], lens: [[c16, 1.0], [c17, 1.0]] }} />
      {/* Carnota: track along the long store */}
      <Scene t0={c17} t1={c18} set={{ roof: 0, maize: 1, len: 1 }} anims={{ ang: [[c17, 0.8], [c18, 0.55]], dist: [[c17, 9], [c18, 10]], h: [[c17, 1.2], [c18, 1.8]], tx: [[c17, 6.5], [c18, -5.0]], ty: [[c17, 2.4], [c18, 2.4]], lens: [[c17, 1.0], [c18, 1.0]] }}>
        <Card s={c17} t0={K("one at carnota") + 0.3} t1={K("runs about") - 0.1} title="1768" sub="CARNOTA, GALICIA" />
        <Card s={c17} t0={K("runs about")} t1={c18} title="ABOUT 35 M" sub="LONG" />
      </Scene>
      {/* the steep tiled roof drops on */}
      <Scene t0={c18} t1={c19} set={{ maize: 1, len: 1 }} anims={{ roof: [[c18, 0], [c19 - 0.8, 1]], ang: [[c18, -0.7], [c19, -0.45]], dist: [[c18, 16], [c19, 14]], h: [[c18, 3.5], [c19, 3.0]], ty: [[c18, 2.8], [c19, 2.8]], lens: [[c18, 1.0], [c19, 1.0]] }} />
      {/* hero: the hórreo */}
      <Scene t0={c19} t1={c20} set={{ maize: 1, len: 1 }} anims={{ ang: [[c19, 0.35], [c20, 0.6]], dist: [[c19, 17], [c20, 15.5]], h: [[c19, 1.0], [c20, 1.4]], ty: [[c19, 2.6], [c20, 2.6]], lens: [[c19, 1.0], [c20, 1.0]] }}>
        <Label s={c19} t0={K("this is an") + 0.3} t1={c20} text="HÓRREO" />
      </Scene>
      {/* many more across Galicia */}
      <Scene t0={c20} t1={c21} set={{ maize: 1, len: 1 }} anims={{ many: [[c20, 0], [c20 + 1.4, 1]], ang: [[c20, 0.1], [c21, -0.15]], dist: [[c20, 26], [c21, 28]], h: [[c20, 9], [c21, 11]], ty: [[c20, 2.0], [c21, 2.0]], tz: [[c20, -6], [c21, -6]], lens: [[c20, 1.0], [c21, 1.0]] }}>
        <Card s={c20} t0={K("galicia still") + 0.3} t1={c21} title="~30,000" sub="HÓRREOS IN GALICIA" />
      </Scene>
      {/* final orbit */}
      <Scene t0={c21} t1={DUR} set={{ maize: 1, len: 1, many: 1 }} anims={{ ang: [[c21, -0.6], [DUR, 0.5]], dist: [[c21, 16], [DUR, 18]], h: [[c21, 2.5], [DUR, 4]], ty: [[c21, 2.6], [DUR, 2.6]], lens: [[c21, 1.0], [DUR, 1.0]] }} />
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
