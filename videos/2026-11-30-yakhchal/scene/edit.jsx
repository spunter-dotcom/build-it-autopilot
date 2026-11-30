// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 70.2; // voice 68.7 s + 1.5 s

const def = { site: 0, ground: 3, pool: 0, fill: 0, ice: 0, qanat: 0, wall: 0, blocks: 0, bmelt: 0, work: 0, dig: 0, cut: 0, pack: 0, dome: 0, heaps: 0, drain: 0, air: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("so you wait"), c2 = C("you dig long"), c3 = C("this is a qanat"), c4 = C("the low winter sun");
  const c5 = C("so you build"), c6 = C("now every night"), c7 = C("you add more"), c8 = C("then you cut");
  const c9 = C("but by spring"), c10 = C("so you dig a pit"), c11 = C("but the sun still"), c12 = C("so you raise");
  const c13 = C("from a mortar"), c14 = C("this is sarooj"), c15 = C("at the base"), c16 = C("at the top a");
  const c17 = C("and in the hottest"), c18 = C("congratulations");
  const pool = { tx: 2, ty: 0.3, tz: 14.5 };
  const dome = { tx: -14, tz: 2 };
  const done = { pool: 1, fill: 1, wall: 1, qanat: 1 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      <Scene t0={0} t1={c1} set={{ tx: 26, ty: 1.5, tz: -6 }} anims={{ ang: [[0, 0.9], [c1, 0.6]], dist: [[0, 24], [c1, 20]], h: [[0, 7], [c1, 6]] }}>
        <Card s={0} t0={0.3} t1={c1} title="PERSIA" sub="AS EARLY AS 400 BCE" />
      </Scene>
      <Scene t0={c1} t1={c2} set={{ ...pool }} anims={{ night: [[c1, 0], [c1 + 2.5, 0.85]], ang: [[c1, 1.9], [c2, 1.45]], dist: [[c1, 22], [c2, 17]], h: [[c1, 8], [c2, 6]] }} />
      <Scene t0={c2} t1={c3} set={{ ...pool, night: 0.75, work: 1 }} anims={{ pool: [[c2 + 0.1, 0], [c2 + 1.8, 1]], fill: [[c2 + 2.3, 0], [c3 - 0.6, 1]], ang: [[c2, 2.6], [c3, 2.25]], dist: [[c2, 16], [c3, 12.5]], h: [[c2, 6], [c3, 4.5]] }} />
      <Scene t0={c3} t1={c4} set={{ pool: 1, fill: 1, tx: 24, ty: 0, tz: 14.5 }} anims={{ qanat: [[c3, 0], [c3 + 1.2, 1]], ice: [[c3, 0], [c4, 0.3]], night: [[c3, 0.75], [c4, 0.2]], ang: [[c3, 2.05], [c4, 1.75]], dist: [[c3, 15], [c4, 13]], h: [[c3, 7], [c4, 6]] }}>
        <Label s={c3} t0={K("qanat")} t1={c4} text="QANAT" />
      </Scene>
      <Scene t0={c4} t1={c5} set={{ pool: 1, fill: 1, qanat: 1, ...pool }} anims={{ ice: [[c4, 0.3], [c5 - 0.4, 0]], ang: [[c4, 0.95], [c5, 0.6]], dist: [[c4, 14], [c5, 11]], h: [[c4, 5], [c5, 4]] }} />
      <Scene t0={c5} t1={c6} set={{ pool: 1, fill: 1, qanat: 1, ...pool }} anims={{ wall: [[c5 + 0.3, 0], [c5 + 3.2, 1]], ang: [[c5, -1.75], [c6, -2.1]], dist: [[c5, 21], [c6, 18]], h: [[c5, 8], [c6, 9]] }} />
      <Scene t0={c6} t1={c7} set={{ ...done, tx: 0, ty: 0.2, tz: 14.5, lens: 1.3 }} anims={{ night: [[c6, 0], [c6 + 0.9, 0.8]], ice: [[c6 + 0.8, 0], [c7, 0.25]], ang: [[c6, 2.2], [c7, 1.95]], dist: [[c6, 7], [c7, 6]], h: [[c6, 2.5], [c7, 2.2]] }} />
      <Scene t0={c7} t1={c8} set={{ ...done, ...pool, work: 1 }} anims={{ night: [[c7, 0.8], [c7 + 1, 0.3], [c7 + 1.8, 0.8], [c7 + 2.8, 0.3], [c8, 0.7]], ice: [[c7, 0.25], [c8, 1]], ang: [[c7, 1.6], [c8, 1.2]], dist: [[c7, 10], [c8, 8.5]], h: [[c7, 3.5], [c8, 3]] }}>
        <Card s={c7} t0={K("half a") - 0.2} t1={c8} title="50 CM" sub="OF ICE" />
      </Scene>
      <Scene t0={c8} t1={c9} set={{ ...done, ice: 1, night: 0.3, work: 1, tx: -0.2, ty: 0.3, tz: 11.5, lens: 1.3 }} anims={{ blocks: [[c8 + 0.2, 0], [c9 - 0.2, 1]], ang: [[c8, 2.75], [c9, 2.5]], dist: [[c8, 7], [c9, 6]], h: [[c8, 3], [c9, 2.6]] }} />
      <Scene t0={c9} t1={c10} set={{ ...done, ice: 0, blocks: 1, tx: -0.2, ty: 0.2, tz: 11.3, lens: 1.3 }} anims={{ bmelt: [[c9 + 0.3, 0], [c10, 0.7]], ang: [[c9, 3.25], [c10, 3.55]], dist: [[c9, 6], [c10, 5.2]], h: [[c9, 2.5], [c10, 2]] }} />
      <Scene t0={c10} t1={c11} set={{ ...done, cut: 1, ...dome }} anims={{ dig: [[c10 + 0.2, 0], [c10 + 2.0, 1]], pack: [[c10 + 2.3, 0], [c11 - 0.2, 1]], ty: [[c10, -2.5], [c11, -3]], ang: [[c10, 0.35], [c11, 0.1]], dist: [[c10, 19], [c11, 16]], h: [[c10, 10], [c11, 8]] }}>
        <Card s={c10} t0={K("five metres")} t1={c11} title="5 M" sub="DEEP" />
      </Scene>
      <Scene t0={c11} t1={c12} set={{ ...done, dig: 1, pack: 1, ...dome, ty: -1 }} anims={{ ang: [[c11, 1.0], [c12, 1.4]], dist: [[c11, 12], [c12, 10]], h: [[c11, 16], [c12, 17]] }} />
      <Scene t0={c12} t1={c13} set={{ ...done, dig: 1, pack: 1, ...dome }} anims={{ dome: [[c12 + 0.2, 0], [c13 - 0.4, 1]], ty: [[c12, 4], [c13, 6]], ang: [[c12, 1.2], [c13, 0.8]], dist: [[c12, 30], [c13, 34]], h: [[c12, 4], [c13, 6]] }}>
        <Card s={c12} t0={K("18 metres") - 0.2} t1={c13} title="18 M" sub="TALL" />
      </Scene>
      <Scene t0={c13} t1={c14} set={{ ...done, dig: 1, pack: 1, dome: 1, work: 1, tx: -6.5, ty: 1.2, tz: 4.2, lens: 1.3 }} anims={{ heaps: [[c13, 0], [K("sand") - 0.1, 0.2], [K("clay") - 0.1, 0.4], [K("lime") - 0.1, 0.6], [K("ash") - 0.1, 0.8], [K("goat") - 0.1, 1]], ang: [[c13, 1.45], [c14, 1.0]], dist: [[c13, 7], [c14, 6]], h: [[c13, 1.8], [c14, 1.4]] }} />
      <Scene t0={c14} t1={c15} set={{ ...done, dig: 1, pack: 1, dome: 1, heaps: 1, ...dome }} anims={{ ty: [[c14, 5], [c15, 5]], ang: [[c14, 0.95], [c15, 0.7]], dist: [[c14, 26], [c15, 24]], h: [[c14, 3], [c15, 4]] }}>
        <Label s={c14} t0={K("sarooj")} t1={c15} text="SAROOJ" />
      </Scene>
      <Scene t0={c15} t1={c16} set={{ ...done, dig: 1, pack: 1, dome: 1, cut: 1, ...dome }} anims={{ ty: [[c15, 3], [c16, 3]], ang: [[c15, 0.25], [c16, 0.05]], dist: [[c15, 28], [c16, 25]], h: [[c15, 2], [c16, 3]] }}>
        <Card s={c15} t0={K("two metres") - 0.2} t1={c16} title="2 M" sub="THICK AT THE BASE" />
      </Scene>
      <Scene t0={c16} t1={c17} set={{ ...done, dig: 1, pack: 1, dome: 1, cut: 1, air: 1, ...dome }} anims={{ drain: [[K("melt water") - 0.1, 0], [c17, 1]], ty: [[c16, 11], [K("melt water"), 8], [c17, -2]], ang: [[c16, -0.1], [c17, 0.2]], dist: [[c16, 16], [c17, 26]], h: [[c16, 2], [c17, 2]] }} />
      <Scene t0={c17} t1={c18} set={{ ...done, dig: 1, pack: 1, dome: 1, heaps: 1, air: 1, tx: 2, ty: 3, tz: 0 }} anims={{ ang: [[c17, 2.3], [c18, 2.7]], dist: [[c17, 42], [c18, 37]], h: [[c17, 9], [c18, 7]] }} />
      <Scene t0={c18} t1={DUR} set={{ ...done, dig: 1, pack: 1, dome: 1, heaps: 1, air: 1, ...dome }} anims={{ ty: [[c18, 6], [DUR, 6]], ang: [[c18, 0.8], [DUR, 1.5]], dist: [[c18, 31], [DUR, 27]], h: [[c18, 4], [DUR, 6]] }}>
        <Label s={c18} t0={K("you have built") + 0.5} t1={DUR} text="YAKHCHAL" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
