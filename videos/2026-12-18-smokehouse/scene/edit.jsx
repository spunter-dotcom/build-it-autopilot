// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 70.9; // voice 69.34 s (last word end) + 1.5

const def = { site: 0, walls: 0, roof: 0, cut: 0, hang: 0, dark: 0, studs: 0, lock: 0, fire: 0, smoke: 0, meat: 0, rot: 0, tub: 0, salt: 0, brine: 0, stone: 0, rats: 0, flee: 0, thief: 0, work: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// finished smokehouse (outside view); YARD = cured hams in the tub
const F = { walls: 1, roof: 1, stone: 1, hang: 1, dark: 1, studs: 1, lock: 1, fire: 1, smoke: 1, tub: 1, salt: 1 };
const IN = { cut: 1, ground: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you butcher"), c2 = C("but fresh"), c3 = C("so you pack"), c4 = C("the salt takes"), c5 = C("for about six"),
    c6 = C("this is a salt"), c7 = C("but salt alone"), c8 = C("so you build"), c9 = C("no windows"), c10 = C("then you hang"),
    c11 = C("but rats"), c12 = C("so you sink"), c13 = C("then you light"), c14 = C("the smoke escapes"), c15 = C("for one to"),
    c16 = C("this is cold"), c17 = C("but thieves"), c18 = C("so you double"), c18b = C("padlock"), c19 = C("then the hams"),
    c20 = C("colonial"), c21 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished smokehouse, smoke seeping out */}
      <Scene t0={0} t1={c1} set={{ ...F, night: 0.15 }} anims={{ ang: [[0, 0.55], [c1, 0.2]], dist: [[0, 13], [c1, 11]], h: [[0, 2], [c1, 1.4]], ty: [[0, 2.0], [c1, 2.0]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* butcher the hogs: hams appear on the table */}
      <Scene t0={c1} t1={c2} set={{}} anims={{ meat: [[c1 + 0.3, 0], [c2 - 0.8, 1]], work: [[c1, 0], [c1 + 0.6, 1], [c1 + 1.2, 0], [c1 + 1.8, 1], [c1 + 2.4, 0], [c2, 1]], ang: [[c1, 0.6], [c2, 0.9]], dist: [[c1, 4.6], [c2, 3.9]], h: [[c1, 1.3], [c2, 1.1]], tx: [[c1, 5], [c2, 5]], ty: [[c1, 0.9], [c2, 0.9]], tz: [[c1, 3], [c2, 3]], lens: [[c1, 1.2], [c2, 1.2]] }} />
      {/* fresh meat spoils fast */}
      <Scene t0={c2} t1={c3} set={{ meat: 1 }} anims={{ rot: [[c2, 0], [c3, 1]], ang: [[c2, 0.25], [c3, -0.05]], dist: [[c2, 2.4], [c3, 2.0]], h: [[c2, 0.9], [c3, 0.8]], tx: [[c2, 5], [c3, 5]], ty: [[c2, 1.0], [c3, 1.0]], tz: [[c2, 3], [c3, 3]], lens: [[c2, 1.3], [c3, 1.3]] }} />
      {/* pack every ham in a tub of coarse salt */}
      <Scene t0={c3} t1={c4} set={{ work: 1 }} anims={{ meat: [[c3, 1], [c4 - 0.4, 0]], tub: [[c3, 0], [c3 + 0.8, 1]], salt: [[c3 + 0.9, 0], [c4 - 0.3, 1]], ang: [[c3, 0.5], [c4, 0.25]], dist: [[c3, 3.6], [c4, 3.0]], h: [[c3, 2.0], [c4, 1.9]], tx: [[c3, 5.5], [c4, 5.5]], ty: [[c3, 0.8], [c4, 0.8]], tz: [[c3, 0.8], [c4, 0.6]], lens: [[c3, 1.2], [c4, 1.2]] }} />
      {/* the salt takes away the water: brine starts to drip */}
      <Scene t0={c4} t1={c5} set={{ tub: 1, salt: 1 }} anims={{ brine: [[c4 + 0.3, 0.05], [c5, 0.4]], ang: [[c4, 0.35], [c5, 0.05]], dist: [[c4, 2.6], [c5, 2.2]], h: [[c4, 0.25], [c5, 0.15]], tx: [[c4, 5.5], [c5, 5.5]], ty: [[c4, 0.5], [c5, 0.5]], tz: [[c4, 0.5], [c5, 0.5]], lens: [[c4, 1.3], [c5, 1.3]] }} />
      {/* six weeks: the brine drains away, days pass */}
      <Scene t0={c5} t1={c6} set={{ tub: 1, salt: 1 }} anims={{ brine: [[c5, 0.4], [c6, 1]], night: [[c5, 0], [c5 + 1, 0.7], [c5 + 2, 0], [c6 - 0.5, 0]], ang: [[c5, -0.4], [c6, -0.1]], dist: [[c5, 3.6], [c6, 3.1]], h: [[c5, 1.0], [c6, 1.0]], tx: [[c5, 5.5], [c6, 5.5]], ty: [[c5, 0.7], [c6, 0.7]], tz: [[c5, 0.5], [c6, 0.5]], lens: [[c5, 1.2], [c6, 1.2]] }}>
        <Card s={c5} t0={K("six")} t1={c6} title="6 WEEKS" sub="PACKED IN SALT" />
      </Scene>
      {/* this is a salt cure */}
      <Scene t0={c6} t1={c7} set={{ tub: 1, salt: 1, brine: 1 }} anims={{ ang: [[c6, 0.8], [c7, 0.5]], dist: [[c6, 2.7], [c7, 2.3]], h: [[c6, 1.4], [c7, 1.3]], tx: [[c6, 5.5], [c7, 5.5]], ty: [[c6, 0.9], [c7, 0.9]], tz: [[c6, 0.5], [c7, 0.5]], lens: [[c6, 1.3], [c7, 1.3]] }}>
        <Label s={c6} t0={K("cure")} t1={c7} text="SALT CURE" />
      </Scene>
      {/* salt alone is not enough: the yard, nothing built yet */}
      <Scene t0={c7} t1={c8} set={{ tub: 1, salt: 1, brine: 1 }} anims={{ ang: [[c7, 0.9], [c8, 1.2]], dist: [[c7, 9], [c8, 8]], h: [[c7, 2.5], [c8, 2.2]], tx: [[c7, 2.5], [c8, 2.5]], ty: [[c7, 0.8], [c8, 0.8]], tz: [[c7, 1.5], [c8, 1.5]], lens: [[c7, 1.05], [c8, 1.05]] }} />
      {/* build a small plank house with a steep pyramid roof */}
      <Scene t0={c8} t1={c9} set={{ tub: 1, salt: 1, brine: 1 }} anims={{ walls: [[c8, 0], [c8 + 2.4, 1]], roof: [[c8 + 2.9, 0], [c9 - 0.6, 1]], ang: [[c8, 0.6], [c9, 0.3]], dist: [[c8, 12.5], [c9, 11]], h: [[c8, 2.5], [c9, 2.2]], ty: [[c8, 1.8], [c9, 2.0]], lens: [[c8, 1.0], [c9, 1.0]] }}>
        <Card s={c8} t0={K("12")} t1={c9} title="~12 FT" sub="SQUARE" />
      </Scene>
      {/* no windows, no chimney: orbit round the back */}
      <Scene t0={c9} t1={c10} set={{ walls: 1, roof: 1, tub: 1, salt: 1 }} anims={{ ang: [[c9, 2.4], [c10, 3.4]], dist: [[c9, 10], [c10, 9.5]], h: [[c9, 4.5], [c10, 3.5]], ty: [[c9, 2.2], [c10, 2.2]], lens: [[c9, 1.0], [c10, 1.0]] }} />
      {/* hang the hams in the rafters (front wall cut away) */}
      <Scene t0={c10} t1={c11} set={{ walls: 1, roof: 1, ...IN }} anims={{ hang: [[c10 + 0.3, 0], [c11 - 0.3, 1]], ang: [[c10, 0.2], [c11, 0.0]], dist: [[c10, 5.6], [c11, 4.8]], h: [[c10, 0.5], [c11, 0.4]], ty: [[c10, 1.6], [c11, 1.7]], lens: [[c10, 1.1], [c11, 1.1]] }} />
      {/* rats tunnel in under the walls */}
      <Scene t0={c11} t1={c12} set={{ walls: 1, roof: 1 }} anims={{ rats: [[c11, 0], [c12, 1]], ang: [[c11, 0.5], [c12, 0.3]], dist: [[c11, 4.2], [c12, 3.5]], h: [[c11, 1.2], [c12, 1.0]], ty: [[c11, 0.3], [c12, 0.3]], tz: [[c11, 2.3], [c12, 2.3]], lens: [[c11, 1.2], [c12, 1.2]] }} />
      {/* sink a stone barrier: the rats run */}
      <Scene t0={c12} t1={c13} set={{ walls: 1, roof: 1, rats: 1 }} anims={{ stone: [[c12 + 0.3, 0], [c12 + 1.6, 1]], flee: [[c12 + 1.2, 0], [c13, 1]], ang: [[c12, 0.2], [c13, -0.25]], dist: [[c12, 4.6], [c13, 5.4]], h: [[c12, 1.5], [c13, 1.7]], ty: [[c12, 0.3], [c13, 0.4]], tz: [[c12, 2.0], [c13, 2.0]], lens: [[c12, 1.2], [c13, 1.2]] }} />
      {/* light a slow fire of green wood on the dirt floor */}
      <Scene t0={c13} t1={c14} set={{ walls: 1, roof: 1, stone: 1, hang: 1, ...IN }} anims={{ fire: [[c13 + 0.4, 0], [c13 + 1.4, 1]], smoke: [[c13 + 1.2, 0], [c14, 0.7]], ang: [[c13, -0.2], [c14, 0.1]], dist: [[c13, 4.4], [c14, 3.8]], h: [[c13, 0.5], [c14, 0.7]], ty: [[c13, 0.9], [c14, 1.0]], lens: [[c13, 1.15], [c14, 1.15]] }} />
      {/* the smoke escapes only through cracks between the boards */}
      <Scene t0={c14} t1={c15} set={{ walls: 1, roof: 1, stone: 1, hang: 1, fire: 1, smoke: 1 }} anims={{ ang: [[c14, 0.9], [c15, 0.6]], dist: [[c14, 10], [c15, 8.8]], h: [[c14, 1.4], [c15, 1.6]], ty: [[c14, 2.6], [c15, 2.6]], lens: [[c14, 1.0], [c15, 1.0]] }} />
      {/* one to two weeks: the hams darken as days and nights pass */}
      <Scene t0={c15} t1={c16} set={{ walls: 1, roof: 1, stone: 1, hang: 1, fire: 1, smoke: 1, ...IN }} anims={{ dark: [[c15, 0], [c16 - 0.3, 1]], night: [[c15, 0], [c15 + 0.8, 0.8], [c15 + 1.6, 0], [c15 + 2.4, 0.8], [c16, 0]], ang: [[c15, 0.3], [c16, -0.1]], dist: [[c15, 4.6], [c16, 4.2]], h: [[c15, 0.4], [c16, 0.3]], ty: [[c15, 1.6], [c16, 1.6]], lens: [[c15, 1.1], [c16, 1.1]] }}>
        <Card s={c15} t0={K("one")} t1={c16} title="1-2 WEEKS" sub="OF SMOKE" />
      </Scene>
      {/* this is cold smoking */}
      <Scene t0={c16} t1={c17} set={{ walls: 1, roof: 1, stone: 1, hang: 1, dark: 1, fire: 1, smoke: 1, ...IN }} anims={{ ang: [[c16, 0.15], [c17, 0.45]], dist: [[c16, 2.7], [c17, 2.3]], h: [[c16, 0.0], [c17, 0.1]], tx: [[c16, 0.9], [c17, 0.9]], ty: [[c16, 1.8], [c17, 1.8]], tz: [[c16, 0.0], [c17, 0.0]], lens: [[c16, 1.3], [c17, 1.3]] }}>
        <Label s={c16} t0={K("cold")} t1={c17} text="COLD SMOKING" />
      </Scene>
      {/* thieves want your hams: a figure creeps to the door */}
      <Scene t0={c17} t1={c18} set={{ walls: 1, roof: 1, stone: 1, hang: 1, smoke: 1, tub: 1, salt: 1, night: 0.35 }} anims={{ thief: [[c17, 0], [c18, 0.85]], ang: [[c17, 1.35], [c18, 1.15]], dist: [[c17, 8.5], [c18, 7.2]], h: [[c17, 1.5], [c18, 1.3]], tx: [[c17, 2.5], [c18, 2.5]], ty: [[c17, 1.0], [c18, 1.0]], tz: [[c17, 0.5], [c18, 0.5]], lens: [[c17, 1.05], [c18, 1.05]] }} />
      {/* double the wall studs */}
      <Scene t0={c18} t1={c18b} set={{ walls: 1, roof: 1, stone: 1, hang: 1, dark: 1, ...IN }} anims={{ studs: [[c18 + 0.1, 0], [c18b - 0.2, 1]], ang: [[c18, 0.0], [c18b, 0.25]], dist: [[c18, 4.6], [c18b, 4.1]], h: [[c18, 0.8], [c18b, 0.7]], ty: [[c18, 1.3], [c18b, 1.3]], tz: [[c18, -0.8], [c18b, -0.8]], lens: [[c18, 1.1], [c18b, 1.1]] }} />
      {/* and padlock the door */}
      <Scene t0={c18b} t1={c19} set={{ walls: 1, roof: 1, stone: 1, smoke: 1 }} anims={{ lock: [[c18b + 0.1, 0], [c18b + 0.7, 1]], ang: [[c18b, 1.35], [c19, 1.65]], dist: [[c18b, 2.0], [c19, 1.6]], h: [[c18b, 0.25], [c19, 0.15]], tx: [[c18b, 1.9], [c19, 1.9]], ty: [[c18b, 1.05], [c19, 1.05]], tz: [[c18b, 0.3], [c19, 0.3]], lens: [[c18b, 1.3], [c19, 1.3]] }} />
      {/* the hams hang and age for at least two years */}
      <Scene t0={c19} t1={c20} set={{ walls: 1, roof: 1, stone: 1, hang: 1, dark: 1, studs: 1, ...IN }} anims={{ night: [[c19, 0], [c19 + 0.6, 0.8], [c19 + 1.2, 0], [c19 + 1.8, 0.8], [c19 + 2.4, 0], [c19 + 3.0, 0.8], [c20, 0]], ang: [[c19, -0.3], [c20, 0.2]], dist: [[c19, 5.0], [c20, 4.4]], h: [[c19, 0.3], [c20, 0.4]], ty: [[c19, 1.7], [c20, 1.7]], lens: [[c19, 1.1], [c20, 1.1]] }}>
        <Card s={c19} t0={K("least")} t1={c20} title="2+ YEARS" sub="HANGING TO AGE" />
      </Scene>
      {/* Colonial Williamsburg: the farm wide */}
      <Scene t0={c20} t1={c21} set={{ ...F }} anims={{ ang: [[c20, 0.75], [c21, 0.4]], dist: [[c20, 19], [c21, 16.5]], h: [[c20, 4.5], [c21, 3.5]], tx: [[c20, -2], [c21, -1.5]], ty: [[c20, 2.0], [c21, 2.0]], tz: [[c20, -2], [c21, -1.5]], lens: [[c20, 1.0], [c21, 1.0]] }}>
        <Card s={c20} t0={K("12", 1)} t1={c21} title="12 ORIGINALS" sub="COLONIAL WILLIAMSBURG" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c21} t1={DUR} set={{ ...F, night: 0.1 }} anims={{ ang: [[c21, -0.35], [DUR, 0.6]], dist: [[c21, 12], [DUR, 10.5]], h: [[c21, 1.8], [DUR, 2.6]], ty: [[c21, 2.1], [DUR, 2.1]], lens: [[c21, 1.0], [DUR, 1.0]] }}>
        <Label s={c21} t0={K("smokehouse")} t1={DUR} text="SMOKEHOUSE" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
