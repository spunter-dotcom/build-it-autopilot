// edit.jsx: motte-and-bailey castle.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 67.3;

const def = { site: 0, work: 0, ditch: 0, mound: 0, band: 0, turf: 0, house: 0, pal: 0, tower: 0, look: 0, bditch: 0, bpal: 0, bld: 0, bridge: 0, fire: 0, hide: 0, dig: 0, wa: 0, carry: 0, crowd: 0, army: 0, cross: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

const MOTTE = { ditch: 1, mound: 1, turf: 1, house: 1 };
const FULL = { ...MOTTE, pal: 1, tower: 1, bditch: 1, bpal: 1, bld: 1, bridge: 1 };
const WA0 = Math.PI + 2.0; // digger angle at the start of the ditch sweep

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("there's no time"), c2 = C("so you grab"), c3 = C("but a ditch alone"), c4 = C("so you pile"),
    c5 = C("layer by layer"), c6 = C("the mound climbs"), c7 = C("this is a motte"), c8 = C("but the top"),
    c9 = C("so you hammer"), c10 = C("now you can watch"), c11 = C("but your horses"), c12 = C("so you dig a second"),
    c13 = C("this is a bailey"), c14 = C("but how do"), c15 = C("you build a long"), c16 = C("and the enemy's"),
    c17 = C("you cover the tower"), c18 = C("the biggest"), c19 = C("around 700"), c20 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      <Scene t0={0} t1={c1} set={{ site: 0, army: 1 }} anims={{ work: [[0, 0], [2.6, 0], [3.2, 1]], ang: [[0, 0.5], [c1, 0.15]], dist: [[0, 16], [c1, 9]], h: [[0, 3.5], [c1, 1.6]], tx: [[0, 0], [c1, 0]], ty: [[0, 1.2], [c1, 1.2]], tz: [[0, 1.5], [c1, 1.5]], lens: [[0, 1.1], [c1, 1.2]] }}>
        <Card s={0} t0={0.3} t1={c1} title="1066" sub="NORMAN ENGLAND" />
      </Scene>
      <Scene t0={c1} t1={c2} set={{ site: 0, army: 1 }} anims={{ tx: [[c1, -15.5], [c2, -15]], ty: [[c1, 1.0], [c2, 1.0]], tz: [[c1, 9.5], [c2, 9.5]], ang: [[c1, -0.2], [c2, 0.4]], dist: [[c1, 7], [c2, 6]], h: [[c1, 1.5], [c2, 2.0]], lens: [[c1, 1.2], [c2, 1.2]] }} />
      <Scene t0={c2} t1={c3} set={{ site: 0, dig: 1 }} anims={{ ditch: [[c2 + 0.3, 0], [c3 - 0.2, 1]], wa: [[c2 + 0.3, WA0], [c3 - 0.2, WA0 - 2 * Math.PI]], ang: [[c2, 0.2], [c3, 0.6]], dist: [[c2, 24], [c3, 22]], h: [[c2, 20], [c3, 18]], ty: [[c2, 0], [c3, 0]], lens: [[c2, 1.0], [c3, 1.0]] }} />
      <Scene t0={c3} t1={c4} set={{ site: 0, ditch: 1 }} anims={{ cross: [[c3, 0], [c4, 1]], tx: [[c3, -12.5], [c4, -11]], ty: [[c3, 0], [c4, 0]], tz: [[c3, 1], [c4, 1]], ang: [[c3, 0.9], [c4, 0.6]], dist: [[c3, 9], [c4, 8]], h: [[c3, 2.5], [c4, 2.5]], lens: [[c3, 1.1], [c4, 1.1]] }} />
      <Scene t0={c4} t1={c5} set={{ site: 0, ditch: 1, dig: 1, carry: 1, wa: 2.0 }} anims={{ mound: [[c4 + 0.2, 0], [c5, 0.5]], ang: [[c4, 0.3], [c5, 0.5]], dist: [[c4, 30], [c5, 27]], h: [[c4, 10], [c5, 9]], ty: [[c4, 1], [c5, 2]], lens: [[c4, 1.0], [c5, 1.0]] }} />
      <Scene t0={c5} t1={c6} set={{ site: 0, ditch: 1, band: 1, carry: 1 }} anims={{ mound: [[c5, 0.5], [c6, 0.85]], ang: [[c5, -0.3], [c6, 0.0]], dist: [[c5, 17], [c6, 15]], h: [[c5, 3], [c6, 4]], ty: [[c5, 3], [c6, 3.5]], lens: [[c5, 1.1], [c6, 1.1]] }} />
      <Scene t0={c6} t1={c7} set={{ site: 0, ditch: 1, turf: 1, house: 1 }} anims={{ mound: [[c6, 0.85], [c6 + 1.0, 1]], tx: [[c6, -5], [c7, -5]], ty: [[c6, 3], [c7, 3.5]], tz: [[c6, 8], [c7, 8]], ang: [[c6, -0.75], [c7, -0.45]], dist: [[c6, 20], [c7, 19]], h: [[c6, 0.5], [c7, 1.0]], lens: [[c6, 1.0], [c7, 1.0]] }}>
        <Card s={c6} t0={c6 + 0.4} t1={c7} title="3–30 M" sub="TALL" />
      </Scene>
      <Scene t0={c7} t1={c8} set={{ site: 0, ...MOTTE }} anims={{ ang: [[c7, 0.6], [c8, 0.25]], dist: [[c7, 28], [c8, 25]], h: [[c7, 6], [c8, 7]], ty: [[c7, 3], [c8, 3]], lens: [[c7, 1.0], [c8, 1.0]] }}>
        <Label s={c7} t0={K("motte")} t1={c8} text="MOTTE" />
      </Scene>
      <Scene t0={c8} t1={c9} set={{ site: 0, ...MOTTE }} anims={{ ty: [[c8, 7], [c9, 7]], ang: [[c8, 0.0], [c9, 0.4]], dist: [[c8, 5], [c9, 4]], h: [[c8, 12], [c9, 10]], lens: [[c8, 1.0], [c9, 1.0]] }} />
      <Scene t0={c9} t1={c10} set={{ site: 0, ...MOTTE }} anims={{ pal: [[K("hammer"), 0], [K("rim") + 0.2, 1]], tower: [[K("raise"), 0], [c10 - 0.2, 1]], ty: [[c9, 8], [c10, 9.5]], ang: [[c9, 0.4], [c10, 0.9]], dist: [[c9, 14], [c10, 15]], h: [[c9, 5], [c10, 3]], lens: [[c9, 1.1], [c10, 1.1]] }} />
      <Scene t0={c10} t1={c11} set={{ site: 0, ...MOTTE, pal: 1, tower: 1, look: 1 }} anims={{ ty: [[c10, 12.5], [c11, 12.5]], ang: [[c10, -0.4], [c11, 0.5]], dist: [[c10, 9], [c11, 10]], h: [[c10, 1.5], [c11, 1.0]], lens: [[c10, 1.1], [c11, 1.1]] }} />
      <Scene t0={c11} t1={c12} set={{ site: 0, ...MOTTE, pal: 1, tower: 1 }} anims={{ crowd: [[c11, 0], [K("soldiers") + 0.3, 1]], tx: [[c11, 20], [c12, 21]], ty: [[c11, 1], [c12, 1]], ang: [[c11, 0.5], [c12, 0.25]], dist: [[c11, 14], [c12, 13]], h: [[c11, 4], [c12, 4]], lens: [[c11, 1.1], [c12, 1.1]] }} />
      <Scene t0={c12} t1={c13} set={{ site: 0, ...MOTTE, pal: 1, tower: 1, crowd: 1 }} anims={{ bditch: [[K("second"), 0], [K("wrap"), 1]], bpal: [[K("wrap"), 0], [K("and fill"), 1]], bld: [[K("hall") - 0.1, 0], [K("kitchen") + 0.4, 1]], tx: [[c12, 17], [c13, 18]], ty: [[c12, 1], [c13, 1]], ang: [[c12, 0.15], [c13, 0.45]], dist: [[c12, 30], [c13, 27]], h: [[c12, 14], [c13, 12]], lens: [[c12, 1.0], [c13, 1.0]] }} />
      <Scene t0={c13} t1={c14} set={{ site: 0, ...MOTTE, pal: 1, tower: 1, bditch: 1, bpal: 1, bld: 1, crowd: 1 }} anims={{ tx: [[c13, 22], [c14, 22]], ty: [[c13, 1], [c14, 1]], ang: [[c13, 0.9], [c14, 1.2]], dist: [[c13, 20], [c14, 18]], h: [[c13, 7], [c14, 6]], lens: [[c13, 1.0], [c14, 1.0]] }}>
        <Label s={c13} t0={K("bailey")} t1={c14} text="BAILEY" />
      </Scene>
      <Scene t0={c14} t1={c15} set={{ site: 0, ...MOTTE, pal: 1, tower: 1, bditch: 1, bpal: 1, bld: 1 }} anims={{ tx: [[c14, 6], [c15, 5]], ty: [[c14, 5], [c15, 6]], ang: [[c14, 1.75], [c15, 1.55]], dist: [[c14, 14], [c15, 13]], h: [[c14, -2], [c15, -1.5]], lens: [[c14, 1.0], [c15, 1.0]] }} />
      <Scene t0={c15} t1={c16} set={{ site: 0, ...MOTTE, pal: 1, tower: 1, bditch: 1, bpal: 1, bld: 1 }} anims={{ bridge: [[K("long"), 0], [K("tower gate"), 1]], tx: [[c15, 8], [c16, 7]], ty: [[c15, 3.5], [c16, 4]], ang: [[c15, 0.55], [c16, 0.3]], dist: [[c15, 19], [c16, 17]], h: [[c15, 3], [c16, 3.5]], lens: [[c15, 1.0], [c16, 1.0]] }} />
      <Scene t0={c16} t1={c17} set={{ site: 0, ...FULL }} anims={{ fire: [[c16 + 0.2, 0], [c17, 1]], ty: [[c16, 10], [c17, 10]], ang: [[c16, -0.5], [c17, -0.25]], dist: [[c16, 13], [c17, 12]], h: [[c16, 1.0], [c17, 1.5]], lens: [[c16, 1.1], [c17, 1.1]] }} />
      <Scene t0={c17} t1={c18} set={{ site: 0, ...FULL, fire: 1 }} anims={{ hide: [[K("hides") - 0.6, 0], [c18 - 0.1, 1]], ty: [[c17, 10], [c18, 10]], ang: [[c17, -0.1], [c18, 0.25]], dist: [[c17, 12], [c18, 12]], h: [[c17, 1.5], [c18, 2.0]], lens: [[c17, 1.1], [c18, 1.1]] }} />
      <Scene t0={c18} t1={c19} set={{ site: 0, ditch: 1, dig: 1, carry: 1, wa: 1.0 }} anims={{ mound: [[c18, 0.45], [c19, 0.75]], ang: [[c18, -0.4], [c19, -0.1]], dist: [[c18, 26], [c19, 23]], h: [[c18, 9], [c19, 8]], ty: [[c18, 2], [c19, 2]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("24000")} t1={c19} title="24,000" sub="DAYS OF WORK" />
      </Scene>
      <Scene t0={c19} t1={c20} set={{ site: 1, ditch: 1, mound: 1, bditch: 1 }} anims={{ tx: [[c19, 9], [c20, 9]], ty: [[c19, 2], [c20, 2]], ang: [[c19, 0.6], [c20, 0.35]], dist: [[c19, 34], [c20, 31]], h: [[c19, 12], [c20, 11]], lens: [[c19, 1.0], [c20, 1.0]] }}>
        <Card s={c19} t0={c19 + 0.2} t1={c20} title="~700" sub="STILL SURVIVE IN ENGLAND" />
      </Scene>
      <Scene t0={c20} t1={DUR} set={{ site: 0, ...FULL, hide: 1, look: 1, crowd: 1 }} anims={{ tx: [[c20, 9], [DUR, 10]], ty: [[c20, 4], [DUR, 4]], ang: [[c20, 0.15], [DUR, 0.5]], dist: [[c20, 31], [DUR, 28]], h: [[c20, 11], [DUR, 10]], lens: [[c20, 1.0], [DUR, 1.0]] }}>
        <Label s={c20} t0={K("motte and")} t1={DUR} text="MOTTE-AND-BAILEY CASTLE" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
