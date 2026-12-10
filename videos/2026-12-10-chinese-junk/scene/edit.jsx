// edit.jsx: Chinese junk with watertight bulkheads.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 70.1;

const def = { site: 0, work: 0, keel: 0, planks: 0, bulk: 0, seam: 0, caulk: 0, deck: 0, mast: 0, sail: 0, reef: 0, rud: 0, flood: 0, flood1: 0, hole: 0, dig: 0, go: 0, rock: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

const HULL = { keel: 1, planks: 1 };
const DONE = { keel: 1, planks: 1, bulk: 1, deck: 1, mast: 1, sail: 1, rud: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you're a shipwright"), c2 = C("so you lay"), c3 = C("but one rock"), c4 = C("so you stop"),
    c5 = C("this is a bulkhead"), c6 = C("now the hull is"), c7 = C("but wood leaks"), c8 = C("so you pack"),
    c9 = C("this is a watertight"), c10 = C("now if a rock"), c11 = C("but a heavy"), c12 = C("so you raise three"),
    c13 = C("in a storm"), c14 = C("and at the stern"), c15 = C("in 1974"), c16 = C("12 walls"), c17 = C("congratulations");
  const XC = -1.69; // centre of the flooded compartment
  p.compose(
    <frame width={1080} height={1920} layout="none">
      <Scene t0={0} t1={c1} set={{ site: 2, ...DONE }} anims={{ go: [[0, -9], [c1, -2]], tx: [[0, -7], [c1, -1]], rock: [[0, 0], [2.0, 1]], ang: [[0, 0.7], [c1, 0.35]], dist: [[0, 30], [c1, 24]], h: [[0, 5], [c1, 4]], ty: [[0, 4], [c1, 3.5]], lens: [[0, 1.0], [c1, 1.0]] }} />
      <Scene t0={c1} t1={c2} set={{ site: 0, ground: 3, work: 1 }} anims={{ ang: [[c1, -0.5], [c2, 0.0]], dist: [[c1, 22], [c2, 17]], h: [[c1, 5], [c2, 4]], ty: [[c1, 1.5], [c2, 1.5]] }}>
        <Card s={c1} t0={c1 + 0.3} t1={c2} title="FUJIAN" sub="SOUTHERN CHINA" />
      </Scene>
      <Scene t0={c2} t1={c3} set={{ site: 0, ground: 3, work: 1 }} anims={{ keel: [[c2, 0], [c2 + 1.3, 1]], planks: [[c2 + 1.4, 0], [c3 - 0.3, 1]], ang: [[c2, 0.6], [c3, 0.3]], dist: [[c2, 24], [c3, 20]], h: [[c2, 8], [c3, 7]], ty: [[c2, 1.5], [c3, 2]] }} />
      <Scene t0={c3} t1={c4} set={{ site: 2, ...HULL, rock: 1 }} anims={{ hole: [[c3 + 0.4, 0], [c3 + 1.0, 1]], flood: [[c3 + 1.0, 0], [c4 - 0.3, 1]], ang: [[c3, 0.25], [c4, 0.55]], dist: [[c3, 20], [c4, 17]], h: [[c3, 12], [c4, 11]], ty: [[c3, 1], [c4, 0.5]] }} />
      <Scene t0={c4} t1={c5} set={{ site: 0, ground: 3, ...HULL, work: 1 }} anims={{ bulk: [[K("you raise"), 0], [c5 - 0.3, 1]], ang: [[c4, 0.35], [c5, -0.15]], dist: [[c4, 16], [c5, 13]], h: [[c4, 15], [c5, 13]], ty: [[c4, 2], [c5, 2]] }} />
      <Scene t0={c5} t1={c6} set={{ site: 0, ground: 3, ...HULL, bulk: 1 }} anims={{ tx: [[c5, -0.85], [c6, -0.85]], ty: [[c5, 2.2], [c6, 2.2]], ang: [[c5, 0.25], [c6, 0.5]], dist: [[c5, 6], [c6, 5]], h: [[c5, 5], [c6, 4.5]], lens: [[c5, 1.2], [c6, 1.2]] }}>
        <Label s={c5} t0={K("bulkhead")} t1={c6} text="BULKHEAD" />
      </Scene>
      <Scene t0={c6} t1={c7} set={{ site: 0, ground: 3, ...HULL, bulk: 1 }} anims={{ tx: [[c6, -5], [c7, 4]], ty: [[c6, 2], [c7, 2]], ang: [[c6, 0.05], [c7, 0.05]], dist: [[c6, 3], [c7, 3]], h: [[c6, 22], [c7, 21]], lens: [[c6, 1.0], [c7, 1.0]] }} />
      <Scene t0={c7} t1={c8} set={{ site: 0, ground: 3, ...HULL, bulk: 1, seam: 1 }} anims={{ tx: [[c7, 0.5], [c8, 1.5]], ty: [[c7, 2.2], [c8, 2.2]], tz: [[c7, 3.3], [c8, 3.3]], ang: [[c7, 0.3], [c8, 0.1]], dist: [[c7, 5], [c8, 4]], h: [[c7, 0.6], [c8, 0.4]], lens: [[c7, 1.3], [c8, 1.3]] }} />
      <Scene t0={c8} t1={c9} set={{ site: 0, ground: 3, ...HULL, bulk: 1, seam: 1, work: 1 }} anims={{ caulk: [[c8 + 0.3, 0], [c9 - 0.2, 1]], tx: [[c8, 1.5], [c9, 3.0]], ty: [[c8, 2.0], [c9, 2.0]], tz: [[c8, 3.3], [c9, 3.3]], ang: [[c8, -0.15], [c9, 0.15]], dist: [[c8, 5.5], [c9, 5]], h: [[c8, 0.5], [c9, 0.8]], lens: [[c8, 1.3], [c9, 1.3]] }} />
      <Scene t0={c9} t1={c10} set={{ site: 0, ground: 3, ...HULL, bulk: 1 }} anims={{ tx: [[c9, XC], [c10, XC]], ty: [[c9, 1.8], [c10, 1.8]], ang: [[c9, 0.1], [c10, 0.35]], dist: [[c9, 6], [c10, 5.5]], h: [[c9, 6], [c10, 5.5]], lens: [[c9, 1.2], [c10, 1.2]] }}>
        <Label s={c9} t0={K("watertight")} t1={c10} text="WATERTIGHT COMPARTMENT" />
      </Scene>
      <Scene t0={c10} t1={c11} set={{ site: 2, ...HULL, bulk: 1, rock: 1 }} anims={{ hole: [[K("tears"), 0], [K("tears") + 0.5, 1]], flood1: [[K("box open"), 0], [K("she floats"), 1]], tx: [[c10, XC], [c11, XC]], ang: [[c10, 0.35], [c11, 0.15]], dist: [[c10, 15], [c11, 13]], h: [[c10, 10], [c11, 9]], ty: [[c10, 0.5], [c11, 0.5]] }} />
      <Scene t0={c11} t1={c12} set={{ site: 0, ground: 3, ...HULL, bulk: 1, work: 1 }} anims={{ deck: [[c11 + 0.2, 0], [c12 - 0.2, 1]], ang: [[c11, -0.5], [c12, -0.2]], dist: [[c11, 22], [c12, 20]], h: [[c11, 9], [c12, 8]], ty: [[c11, 2], [c12, 2]] }} />
      <Scene t0={c12} t1={c13} set={{ site: 0, ground: 3, ...HULL, bulk: 1, deck: 1 }} anims={{ mast: [[c12 + 0.3, 0], [c12 + 1.5, 1]], sail: [[K("hang sails"), 0], [c13 - 0.3, 1]], ang: [[c12, 0.15], [c13, 0.4]], dist: [[c12, 32], [c13, 29]], h: [[c12, 2], [c13, 3]], ty: [[c12, 6], [c13, 6.5]], lens: [[c12, 1.0], [c13, 1.0]] }} />
      <Scene t0={c13} t1={c14} set={{ site: 2, ...DONE, night: 0.45 }} anims={{ reef: [[K("ease") + 0.2, 0], [c14 - 0.3, 1]], go: [[c13, -3], [c14, 2]], tx: [[c13, -3], [c14, 2]], ang: [[c13, 0.5], [c14, 0.3]], dist: [[c13, 30], [c14, 27]], h: [[c13, 3], [c14, 2.5]], ty: [[c13, 6], [c14, 5.5]], lens: [[c13, 1.0], [c14, 1.0]] }} />
      <Scene t0={c14} t1={c15} set={{ site: 0, ground: 3, ...HULL, bulk: 1, deck: 1, mast: 1, sail: 1 }} anims={{ rud: [[K("a big rudder"), 0], [K("a big rudder") + 0.8, 1]], tx: [[c14, -10], [c15, -10]], ty: [[c14, 3], [c15, 3]], ang: [[c14, -1.1], [c15, -0.75]], dist: [[c14, 10], [c15, 9]], h: [[c14, 2], [c15, 2.5]] }} />
      <Scene t0={c15} t1={c16} set={{ site: 1, ground: 1, ...HULL, bulk: 1 }} anims={{ dig: [[c15 + 0.3, 0], [c16 - 0.6, 1]], ang: [[c15, 0.45], [c16, 0.15]], dist: [[c15, 23], [c16, 20]], h: [[c15, 7], [c16, 8]], ty: [[c15, 0], [c16, 0]] }}>
        <Card s={c15} t0={c15 + 0.2} t1={K("around")} title="1974" sub="QUANZHOU" />
        <Card s={c15} t0={K("around")} t1={c16} title="C. 1275" sub="SONG DYNASTY WRECK" />
      </Scene>
      <Scene t0={c16} t1={c17} set={{ site: 1, ground: 1, ...HULL, bulk: 1, dig: 1 }} anims={{ tx: [[c16, -2], [c17, 2]], ty: [[c16, 0], [c17, 0]], ang: [[c16, 0.05], [c17, 0.05]], dist: [[c16, 3], [c17, 3]], h: [[c16, 24], [c17, 22]], lens: [[c16, 1.0], [c17, 1.0]] }}>
        <Card s={c16} t0={c16 + 0.1} t1={c17} title="12 WALLS" sub="13 COMPARTMENTS" />
      </Scene>
      <Scene t0={c17} t1={DUR} set={{ site: 2, ...DONE, rock: 0 }} anims={{ go: [[c17, -4], [DUR, 3]], tx: [[c17, -4], [DUR, 3]], ang: [[c17, 0.9], [DUR, 0.45]], dist: [[c17, 30], [DUR, 26]], h: [[c17, 4], [DUR, 3]], ty: [[c17, 5.5], [DUR, 5]], lens: [[c17, 1.0], [DUR, 1.0]] }}>
        <Label s={c17} t0={K("chinese junk")} t1={DUR} text="CHINESE JUNK" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
