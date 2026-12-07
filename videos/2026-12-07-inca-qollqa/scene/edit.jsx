// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 67.0; // voice 65.49 s + 1.5 s

const def = { site: 0, crop: 1, die: 0, heap: 0, rot: 0, carry: 0, walls: 0, rows: 0, frame: 0, thatch: 0, big: 0, cut: 0, stale: 0, chan: 0, air: 0, layers: 0, jars: 0, spread: 0, frost: 0, stomp: 0, wet: 0, flat: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("your farms"), c2 = C("but some years"), c3 = C("so you save"), c4 = C("but down in"), c5 = C("so you carry");
  const c6 = C("you build small"), c7 = C("each one is"), c8 = C("but inside"), c9 = C("so you cut"), c9b = C("air flows");
  const c10 = C("then you thatch"), c11 = C("but fresh potatoes"), c12 = C("so you leave"), c13 = C("and stomp"), c14 = C("you layer");
  const c15 = C("and pour"), c16 = C("dried potatoes"), c17 = C("near cochabamba"), c18 = C("and when the"), c19 = C("congratulations");
  const field = { tx: -5, ty: 0.3, tz: 8 };
  const pair = { tx: 2.25, ty: 7.2, tz: -26 };
  const R = { tx: 0, ty: 7.1, tz: -26.2, lens: 1.3 };
  const S = { tx: 4.5, ty: 7.0, tz: -26.2, lens: 1.3 };
  const built = { walls: 1, rows: 1, frame: 1 };
  const inside = { ...built, cut: 1, heap: 0, crop: 1 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      <Scene t0={0} t1={c1} set={{ ...built, thatch: 1, big: 1, tx: 0, ty: 5, tz: -24 }} anims={{ ang: [[0, 0.45], [c1, 0.2]], dist: [[0, 46], [c1, 38]], h: [[0, 16], [c1, 13]] }}>
        <Card s={0} t0={0.3} t1={c1} title="INCA EMPIRE" sub="THE ANDES" />
      </Scene>
      <Scene t0={c1} t1={c2} set={{ ...field }} anims={{ crop: [[c1, 0.2], [c2 - 0.3, 1]], ang: [[c1, -0.5], [c2, -0.2]], dist: [[c1, 13], [c2, 11]], h: [[c1, 4], [c2, 3.5]] }} />
      <Scene t0={c2} t1={c3} set={{ ...field }} anims={{ die: [[c2 + 0.6, 0], [c3 - 0.5, 1]], ang: [[c2, 0.4], [c3, 0.7]], dist: [[c2, 10], [c3, 9]], h: [[c2, 3], [c3, 2.5]] }} />
      <Scene t0={c3} t1={c4} set={{ tx: 5.5, ty: 0.5, tz: 5 }} anims={{ heap: [[c3 + 0.2, 0], [c4 - 0.3, 1]], ang: [[c3, 0.9], [c4, 0.6]], dist: [[c3, 9], [c4, 7.5]], h: [[c3, 3], [c4, 2.5]] }} />
      <Scene t0={c4} t1={c5} set={{ heap: 1, tx: 6.5, ty: 0.3, tz: 5, lens: 1.3 }} anims={{ rot: [[K("it rots") - 1.2, 0], [K("it rots") + 0.2, 1]], ang: [[c4, 1.4], [c5, 1.1]], dist: [[c4, 6], [c5, 4.5]], h: [[c4, 2], [c5, 1.6]] }} />
      <Scene t0={c5} t1={c6} set={{ tx: 1.5, ty: 3, tz: -10 }} anims={{ carry: [[c5, 0], [c6, 1]], ang: [[c5, 1.1], [c6, 0.6]], dist: [[c5, 16], [c6, 15]], h: [[c5, 3], [c6, 6]], ty: [[c5, 1.5], [c6, 5.5]], tz: [[c5, -3], [c6, -17]] }} />
      <Scene t0={c6} t1={c7} set={{ ...pair, ty: 6.5 , site: 2 }} anims={{ walls: [[c6 + 0.1, 0], [c6 + 1.6, 1]], rows: [[K("round") - 0.2, 0], [c7 - 0.4, 1]], frame: [[K("long rows"), 0], [c7 - 0.2, 1]], ang: [[c6, 0.55], [c7, 0.25]], dist: [[c6, 18], [c7, 22]], h: [[c6, 7], [c7, 10]] }} />
      <Scene t0={c7} t1={c8} set={{ ...built, ...R , site: 2 }} anims={{ ang: [[c7, -0.5], [c8, -0.1]], dist: [[c7, 7], [c8, 6]], h: [[c7, 1.5], [c8, 1.0]] }}>
        <Card s={c7} t0={K("three metres") - 0.2} t1={c8} title="3 M" sub="ACROSS" />
      </Scene>
      <Scene t0={c8} t1={c9} set={{ ...inside, ...R , site: 2 }} anims={{ stale: [[K("goes stale") - 0.6, 0], [K("goes stale"), 1]], ang: [[c8, 0.35], [c9, 0.1]], dist: [[c8, 6], [c9, 5]], h: [[c8, 0.6], [c9, 0.4]] }} />
      <Scene t0={c9} t1={c9b} set={{ ...inside, stale: 1, ...R, ty: 6.6 , site: 2 }} anims={{ chan: [[c9 + 0.3, 0], [c9b - 0.1, 1]], ang: [[c9, -0.35], [c9b, -0.15]], dist: [[c9, 4.5], [c9b, 4]], h: [[c9, 0.5], [c9b, 0.4]] }} />
      <Scene t0={c9b} t1={c10} set={{ ...inside, stale: 1, chan: 1, air: 1, ...R , site: 2 }} anims={{ ang: [[c9b, 0.1], [c10, 0.3]], dist: [[c9b, 6.5], [c10, 6]], h: [[c9b, 0.3], [c10, 0.6]] }} />
      <Scene t0={c10} t1={c11} set={{ ...built, chan: 1, ...pair , site: 2 }} anims={{ thatch: [[c10 + 0.2, 0], [c10 + 2.0, 1]], ang: [[c10, 0.7], [c11, 0.35]], dist: [[c10, 14], [c11, 11]], h: [[c10, 5], [c11, 3]] }}>
        <Label s={c10} t0={K("this is ichu")} t1={c11} text="ICHU" />
      </Scene>
      <Scene t0={c11} t1={c12} set={{ site: 1, ground: 1, tx: 0, ty: 0.2, tz: 0 }} anims={{ spread: [[c11 + 0.1, 0], [c12, 1]], ang: [[c11, 0.6], [c12, 0.3]], dist: [[c11, 9], [c12, 7.5]], h: [[c11, 4], [c12, 3.5]] }} />
      <Scene t0={c12} t1={c13} set={{ site: 1, ground: 1, spread: 1, tx: 0, ty: 0.2, tz: 0 }} anims={{ night: [[c12, 0], [K("freeze") + 0.2, 0.85], [K("dry them") - 0.1, 0.85], [K("dry them") + 0.4, 0]], frost: [[K("freeze"), 0], [K("freeze") + 0.4, 1]], ang: [[c12, -0.3], [c13, -0.7]], dist: [[c12, 6], [c13, 5]], h: [[c12, 3], [c13, 2.4]] }} />
      <Scene t0={c13} t1={c14} set={{ site: 1, ground: 1, spread: 1, frost: 1, stomp: 1, tx: 0, ty: 0.6, tz: 0 }} anims={{ wet: [[c13 + 0.2, 0], [c13 + 0.8, 1], [c14 - 0.5, 0]], flat: [[c13 + 0.4, 0], [K("this is chuo") - 0.1, 1]], ang: [[c13, 0.2], [c14, 0.5]], dist: [[c13, 7], [c14, 6]], h: [[c13, 2], [c14, 1.8]] }}>
        <Label s={c13} t0={K("this is chuo")} t1={c14} text="CHUÑO" />
      </Scene>
      <Scene t0={c14} t1={c15} set={{ ...inside, ...S, jars: 1 , site: 2 }} anims={{ layers: [[c14 + 0.1, 0], [c15 - 0.1, 1]], ang: [[c14, 0.5], [c15, 0.25]], dist: [[c14, 5.5], [c15, 5]], h: [[c14, 0.6], [c15, 0.4]] }} />
      <Scene t0={c15} t1={c16} set={{ ...inside, ...R, layers: 1 , site: 2 }} anims={{ jars: [[c15 + 0.2, 0.01], [c16 - 0.2, 1]], ang: [[c15, -0.4], [c16, -0.1]], dist: [[c15, 4.8], [c16, 4.2]], h: [[c15, 0.5], [c16, 0.3]] }} />
      <Scene t0={c16} t1={c17} set={{ ...inside, layers: 1, jars: 1, ...pair, lens: 1.2 , site: 2 }} anims={{ ang: [[c16, 0.15], [c17, 0.4]], dist: [[c16, 9], [c17, 8]], h: [[c16, 0.5], [c17, 1]] }}>
        <Card s={c16} t0={K("two to four") - 0.2} t1={c17} title="2–4 YEARS" sub="DRIED POTATOES" />
      </Scene>
      <Scene t0={c17} t1={c18} set={{ ...built, thatch: 1, tx: 0, ty: 6, tz: -38 , site: 2 }} anims={{ big: [[c17 + 0.2, 0.02], [K("storehouses"), 1]], ang: [[c17, 0.35], [c18, 0.05]], dist: [[c17, 30], [c18, 48]], h: [[c17, 12], [c18, 24]] }}>
        <Card s={c17} t0={K("2400") - 0.1} t1={c18} title="2,400" sub="STOREHOUSES NEAR COCHABAMBA" />
      </Scene>
      <Scene t0={c18} t1={c19} set={{ ...built, thatch: 1, big: 1, heap: 1, tx: 0, ty: 3, tz: -10 }} anims={{ ang: [[c18, -0.35], [c19, -0.1]], dist: [[c18, 40], [c19, 34]], h: [[c18, 6], [c19, 9]] }} />
      <Scene t0={c19} t1={DUR} set={{ ...built, thatch: 1, big: 1, ...pair, lens: 1.1 , site: 2 }} anims={{ ang: [[c19, 0.9], [DUR, 0.2]], dist: [[c19, 15], [DUR, 12]], h: [[c19, 3], [DUR, 4]] }}>
        <Label s={c19} t0={K("you have built") + 0.5} t1={DUR} text="QOLLQA" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
