// edit.jsx: Onager.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 69.0;

const def = { site: 0, frame: 0, rope: 0, twist: 0, arm: 0, cock: 0, sling: 0, stone: 0, fly: 0, hit: 0, cush: 0, wind: 0, pin: 0, crew: 0, gun: 0, strike: 0, kick: 0, crack: 0, dkick: 0, spray: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

const F = { frame: 1 };
const R = { ...F, rope: 1, twist: 1 };
const A = { ...R, arm: 1 };
const S = { ...A, sling: 1 };
const W = { ...S, wind: 1, gun: 1 };
const DONE = { ...W, crew: 1, pin: 1, cush: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you need"), c2 = C("so you build"), c3 = C("but wood"), c4 = C("so you stretch"), c5 = C("this is a torsion"),
    c6 = C("so you push"), c7 = C("pull the arm"), c8 = C("but a bare"), c9 = C("so you hang"), c10 = C("but the arm is"),
    c11 = C("so you add"), c12 = C("four men"), c13 = C("this is a windlass"), c14 = C("then you lock"), c15 = C("load the"),
    c16 = C("strike the"), c17 = C("the arm slams"), c18 = C("but the arm would"), c19 = C("so you put"), c20 = C("and it kicks"),
    c21 = C("wild donkeys"), c22 = C("so soldiers"), c23 = C("a modern"), c24 = C("congratulations");
  const fire = (t, d) => ({ cock: [[t, 1], [t + 0.25, 0]], stone: [[t, 1], [t + 0.01, 1]], fly: [[t + 0.15, 0], [t + d, 1]], hit: [[t + d - 0.05, 0], [t + d + 0.3, 1]], kick: [[t, 0], [t + 0.2, 1], [t + 0.6, 0]] });
  const k = (t) => ({ kick: [[t, 0], [t + 0.2, 1], [t + 0.6, 0]] });
  p.compose(
    <frame width={1080} height={1920} layout="none">
      <Scene t0={0} t1={c1} set={{ ...DONE }} anims={{ ...fire(0.5, 2.3), ang: [[0, -1.3], [c1, -1.4]], dist: [[0, 9], [1.0, 9.5], [c1, 22]], h: [[0, 2.5], [c1, 4]], tx: [[0, -1], [1.0, 0], [c1, 26]], ty: [[0, 2], [c1, 4]], lens: [[0, 1.0], [c1, 1.0]] }}>
        <Card s={0} t0={0.3} t1={c1} title="4TH CENTURY AD" sub="ROMAN ARMY" />
      </Scene>
      <Scene t0={c1} t1={c2} set={{}} anims={{ ang: [[c1, -0.9], [c2, -0.6]], dist: [[c1, 24], [c2, 19]], h: [[c1, 2.5], [c2, 3]], tx: [[c1, 40], [c2, 42]], ty: [[c1, 4], [c2, 4]], lens: [[c1, 1.0], [c2, 1.0]] }} />
      <Scene t0={c2} t1={c3} set={{}} anims={{ frame: [[K("build"), 0], [K("frame") + 0.2, 1]], ang: [[c2, 0.7], [c3, 0.45]], dist: [[c2, 10], [c3, 8.5]], h: [[c2, 4], [c3, 3.5]], tx: [[c2, -1], [c3, -1]], ty: [[c2, 0.5], [c3, 0.5]], lens: [[c2, 1.1], [c3, 1.1]] }} />
      <Scene t0={c3} t1={c4} set={{ ...F }} anims={{ ang: [[c3, -0.5], [c4, -0.2]], dist: [[c3, 7], [c4, 6.5]], h: [[c3, 1.5], [c4, 1.8]], tx: [[c3, -1], [c4, -1]], ty: [[c3, 0.6], [c4, 0.6]], lens: [[c3, 1.1], [c4, 1.1]] }} />
      <Scene t0={c4} t1={c5} set={{ ...F }} anims={{ rope: [[K("stretch"), 0], [K("sides") + 0.2, 1]], twist: [[K("twist"), 0], [K("tighter", 1) + 0.3, 1]], ang: [[c4, 0.5], [c5, 0.3]], dist: [[c4, 4.2], [c5, 3.8]], h: [[c4, 3.6], [c5, 3.2]], tx: [[c4, -0.6], [c5, -0.6]], ty: [[c4, 0.5], [c5, 0.5]], lens: [[c4, 1.3], [c5, 1.3]] }} />
      <Scene t0={c5} t1={c6} set={{ ...R }} anims={{ ang: [[c5, 0.1], [c6, -0.1]], dist: [[c5, 2.6], [c6, 2.3]], h: [[c5, 2.4], [c6, 2.3]], tx: [[c5, -0.6], [c6, -0.6]], ty: [[c5, 0.45], [c6, 0.45]], lens: [[c5, 1.3], [c6, 1.3]] }}>
        <Label s={c5} t0={K("torsion")} t1={c6} text="TORSION SPRING" />
      </Scene>
      <Scene t0={c6} t1={c7} set={{ ...R }} anims={{ arm: [[K("push"), 0], [K("middle") + 0.2, 1]], ang: [[c6, 0.9], [c7, 0.6]], dist: [[c6, 9], [c7, 8]], h: [[c6, 2.5], [c7, 2.2]], tx: [[c6, -0.8], [c7, -0.8]], ty: [[c6, 1.4], [c7, 1.4]], lens: [[c6, 1.1], [c7, 1.1]] }} />
      <Scene t0={c7} t1={c8} set={{ ...A }} anims={{ cock: [[K("back") - 0.2, 0], [K("fights"), 0.55], [K("snap"), 0.55], [K("up") , 0]], ang: [[c7, 0.15], [c8, 0.0]], dist: [[c7, 8.5], [c8, 8]], h: [[c7, 1.6], [c8, 1.8]], tx: [[c7, -1.2], [c8, -1.2]], ty: [[c7, 1.3], [c8, 1.3]], lens: [[c7, 1.1], [c8, 1.1]] }} />
      <Scene t0={c8} t1={c9} set={{ ...A }} anims={{ ang: [[c8, -0.6], [c9, -0.3]], dist: [[c8, 4.5], [c9, 4]], h: [[c8, 1.0], [c9, 0.6]], tx: [[c8, 0.0], [c9, 0.0]], ty: [[c8, 2.6], [c9, 2.6]], lens: [[c8, 1.2], [c9, 1.2]] }} />
      <Scene t0={c9} t1={c10} set={{ ...A }} anims={{ sling: [[K("sling"), 0], [K("top") + 0.2, 1]], ang: [[c9, 0.4], [c10, 0.6]], dist: [[c9, 4.5], [c10, 4.2]], h: [[c9, 0.2], [c10, 0.4]], tx: [[c9, 0.1], [c10, 0.1]], ty: [[c9, 2.6], [c10, 2.6]], lens: [[c9, 1.2], [c10, 1.2]] }} />
      <Scene t0={c10} t1={c11} set={{ ...S, gun: 1 }} anims={{ cock: [[K("strong", 1), 0], [K("pull", 1), 0.08], [K("by"), 0.04], [K("hand"), 0.1], [c11, 0]], ang: [[c10, -0.35], [c10 + 0.01, -0.35], [c11, -0.6]], dist: [[c10, 7], [c11, 6.5]], h: [[c10, 1.5], [c11, 1.7]], tx: [[c10, -2], [c11, -2]], ty: [[c10, 1.2], [c11, 1.2]], lens: [[c10, 1.1], [c11, 1.1]] }} />
      <Scene t0={c11} t1={c12} set={{ ...S, gun: 1 }} anims={{ wind: [[K("roller"), 0], [K("handles") + 0.2, 1]], ang: [[c11, -1.0], [c12, -0.75]], dist: [[c11, 5.5], [c12, 5]], h: [[c11, 2], [c12, 1.8]], tx: [[c11, -2.6], [c12, -2.6]], ty: [[c11, 0.7], [c12, 0.7]], lens: [[c11, 1.2], [c12, 1.2]] }} />
      <Scene t0={c12} t1={c13} set={{ ...W }} anims={{ crew: [[K("four"), 0], [K("side") + 0.1, 1]], cock: [[K("wind"), 0], [K("flat") + 0.3, 1]], ang: [[c12, 0.55], [c13, 0.25]], dist: [[c12, 11], [c13, 10]], h: [[c12, 4], [c13, 3.5]], tx: [[c12, -1.6], [c13, -1.6]], ty: [[c12, 0.8], [c13, 0.8]], lens: [[c12, 1.1], [c13, 1.1]] }} />
      <Scene t0={c13} t1={c14} set={{ ...W, crew: 1, cock: 1 }} anims={{ ang: [[c13, -0.9], [c14, -1.2]], dist: [[c13, 4.2], [c14, 3.8]], h: [[c13, 1.0], [c14, 1.2]], tx: [[c13, -2.6], [c14, -2.6]], ty: [[c13, 0.8], [c14, 0.8]], lens: [[c13, 1.3], [c14, 1.3]] }}>
        <Label s={c13} t0={K("windlass")} t1={c14} text="WINDLASS" />
      </Scene>
      <Scene t0={c14} t1={c15} set={{ ...W, crew: 1, cock: 1 }} anims={{ pin: [[K("lock"), 0], [K("pin") + 0.1, 1]], ang: [[c14, -2.0], [c15, -2.3]], dist: [[c14, 3.5], [c15, 3.2]], h: [[c14, 1.0], [c15, 0.9]], tx: [[c14, -3.05], [c15, -3.05]], ty: [[c14, 0.7], [c15, 0.7]], lens: [[c14, 1.3], [c15, 1.3]] }} />
      <Scene t0={c15} t1={c16} set={{ ...W, crew: 1, cock: 1, pin: 1 }} anims={{ stone: [[K("stone", 2), 0], [K("stone", 2) + 0.01, 1]], ang: [[c15, 2.6], [c16, 2.9]], dist: [[c15, 3.5], [c16, 3.1]], h: [[c15, 1.2], [c16, 1.0]], tx: [[c15, -3.5], [c16, -3.5]], ty: [[c15, 0.4], [c16, 0.4]], lens: [[c15, 1.3], [c16, 1.3]] }} />
      <Scene t0={c16} t1={c17} set={{ ...W, crew: 1, cock: 1, pin: 1, stone: 1 }} anims={{ strike: [[K("strike"), 0], [K("hammer"), 1]], ang: [[c16, 1.0], [c17, 0.75]], dist: [[c16, 4], [c17, 3.6]], h: [[c16, 0.8], [c17, 0.9]], tx: [[c16, -3.3], [c17, -3.3]], ty: [[c16, 0.9], [c17, 0.9]], lens: [[c16, 1.3], [c17, 1.3]] }} />
      <Scene t0={c17} t1={c18} set={{ ...W, crew: 1, pin: 1, strike: 1 }} anims={{ ...fire(K("slams") - 0.1, 2.2), ang: [[c17, -1.25], [c18, -1.4]], dist: [[c17, 9], [K("slams") + 0.3, 9.5], [c18, 22]], h: [[c17, 2.5], [c18, 4]], tx: [[c17, -1], [K("slams") + 0.3, 0], [c18, 26]], ty: [[c17, 2], [c18, 4]], lens: [[c17, 1.0], [c18, 1.0]] }} />
      <Scene t0={c18} t1={c19} set={{ ...W, crew: 1, pin: 1 }} anims={{ cock: [[c18, 0.4], [K("smash", 1) - 0.05, 0.4], [K("smash", 1) + 0.15, 0], [K("pieces") - 0.2, 0.25], [K("pieces"), 0]], ang: [[c18, 0.35], [c19, 0.55]], dist: [[c18, 4], [c19, 3.6]], h: [[c18, 0.4], [c19, 0.2]], tx: [[c18, 0.2], [c19, 0.2]], ty: [[c18, 2.4], [c19, 2.4]], lens: [[c18, 1.2], [c19, 1.2]] }} />
      <Scene t0={c19} t1={c20} set={{ ...W, crew: 1, pin: 1 }} anims={{ cush: [[K("cushion"), 0], [K("chaff") + 0.2, 1]], ang: [[c19, 1.0], [c20, 1.25]], dist: [[c19, 4], [c20, 3.6]], h: [[c19, 0.3], [c20, 0.5]], tx: [[c19, 0.3], [c20, 0.3]], ty: [[c19, 2.4], [c20, 2.4]], lens: [[c19, 1.2], [c20, 1.2]] }} />
      <Scene t0={c20} t1={c21} set={{ ...DONE, site: 1 }} anims={{ ...k(K("kicks") - 0.1), cock: [[K("kicks") - 0.15, 1], [K("kicks") + 0.1, 0]], crack: [[K("kicks"), 0], [K("wall", 1), 1]], ang: [[c20, 0.5], [c21, 0.8]], dist: [[c20, 17], [c21, 15]], h: [[c20, 1.5], [c21, 2]], tx: [[c20, -1], [c21, -1]], ty: [[c20, 3.5], [c21, 3.5]], lens: [[c20, 1.0], [c21, 1.0]] }} />
      <Scene t0={c21} t1={c22} set={{ site: 2, ground: 3 }} anims={{ dkick: [[K("kick") - 0.1, 0], [K("kick") + 0.2, 1], [K("back", 1), 1], [K("hunters"), 0]], spray: [[K("kick") + 0.1, 0], [K("hunters") + 0.3, 1]], ang: [[c21, 0.3], [c22, 0.1]], dist: [[c21, 10], [c22, 9]], h: [[c21, 1.2], [c22, 1.4]], tx: [[c21, -1.2], [c22, -1.2]], ty: [[c21, 1.0], [c22, 1.0]], lens: [[c21, 1.1], [c22, 1.1]] }} />
      <Scene t0={c22} t1={c23} set={{ ...DONE, cock: 1 }} anims={{ ang: [[c22, 0.9], [c23, 0.5]], dist: [[c22, 10], [c23, 9]], h: [[c22, 3], [c23, 2.5]], tx: [[c22, -1.2], [c23, -1.2]], ty: [[c22, 1.0], [c23, 1.0]], lens: [[c22, 1.1], [c23, 1.1]] }}>
        <Card s={c22} t0={K("soldiers")} t1={c23} title="ONAGER" sub="= WILD ASS" />
      </Scene>
      <Scene t0={c23} t1={c24} set={{ ...DONE }} anims={{ ...fire(K("threw"), 2.6), ang: [[c23, -1.6], [c24, -1.75]], dist: [[c23, 10], [K("threw") + 0.4, 10.5], [c24, 22]], h: [[c23, 2.5], [c24, 4.5]], tx: [[c23, -1], [K("threw") + 0.4, 0], [c24, 26]], ty: [[c23, 2], [c24, 4]], lens: [[c23, 1.0], [c24, 1.0]] }}>
        <Card s={c23} t0={K("26")} t1={c24} title="26 KG STONE" sub="82 M" />
      </Scene>
      <Scene t0={c24} t1={DUR} set={{ ...DONE }} anims={{ ang: [[c24, 0.3], [DUR, 0.9]], dist: [[c24, 11], [DUR, 9.5]], h: [[c24, 1.8], [DUR, 2.6]], tx: [[c24, -1.0], [DUR, -1.0]], ty: [[c24, 1.2], [DUR, 1.2]], lens: [[c24, 1.05], [DUR, 1.05]] }}>
        <Label s={c24} t0={K("you have built")} t1={DUR} text="ONAGER" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
