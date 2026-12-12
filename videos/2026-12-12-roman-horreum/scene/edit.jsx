// edit.jsx: Roman horreum (raised-floor granary).
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 69.1;

const def = { site: 0, work: 0, heap: 0, rot: 0, pil: 0, floor: 0, grain: 0, air: 0, vent: 0, bulge: 0, butt: 0, stone: 0, win: 0, door: 0, plaster: 0, porch: 0, cut: 0, carry: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

const RAISED = { pil: 1, floor: 1, grain: 1 };
const VENTED = { ...RAISED, vent: 1 };
const PROPPED = { ...VENTED, butt: 1 };
const DONE = { ...PROPPED, stone: 1, win: 1, door: 1, plaster: 1, porch: 1, carry: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("your city"), c2 = C("so you pile"), c3 = C("but the ground"), c4 = C("so you lift"),
    c5 = C("now air"), c6 = C("so you cut"), c7 = C("but a room"), c8 = C("so you prop"),
    c9 = C("this is a buttress"), c10 = C("but grain burns"), c11 = C("and thieves"), c12 = C("inside"),
    c13 = C("last a covered"), c14 = C("this is a horreum"), c15 = C("rome had"), c16 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      <Scene t0={0} t1={c1} set={{ heap: 1, cut: 1, work: 1 }} anims={{ rot: [[0.3, 0], [c1, 0.8]], ang: [[0, 0.5], [c1, 0.2]], dist: [[0, 20], [c1, 17]], h: [[0, 5], [c1, 4]], ty: [[0, 1.5], [c1, 1.5]], lens: [[0, 1.0], [c1, 1.0]] }} />
      <Scene t0={c1} t1={c2} set={{ work: 1 }} anims={{ ang: [[c1, 0.9], [c2, 0.5]], dist: [[c1, 30], [c2, 26]], h: [[c1, 6], [c2, 5]], ty: [[c1, 3], [c2, 3]], lens: [[c1, 1.0], [c2, 1.0]] }}>
        <Card s={c1} t0={c1 + 0.3} t1={c2} title="ANCIENT ROME" sub="A CITY OF BREAD" />
      </Scene>
      <Scene t0={c2} t1={c3} set={{ cut: 1, work: 1 }} anims={{ heap: [[c2 + 0.3, 0], [c3 - 0.2, 1]], ang: [[c2, -0.3], [c3, 0.1]], dist: [[c2, 17], [c3, 15]], h: [[c2, 7], [c3, 5]], ty: [[c2, 1.5], [c3, 1.5]], lens: [[c2, 1.0], [c3, 1.0]] }} />
      <Scene t0={c3} t1={c4} set={{ cut: 1, heap: 1 }} anims={{ rot: [[K("damp"), 0], [K("black") + 0.3, 1]], ang: [[c3, 0.35], [c4, 0.15]], dist: [[c3, 13], [c4, 11]], h: [[c3, 2.0], [c4, 1.4]], ty: [[c3, 1.0], [c4, 0.9]], tx: [[c3, -2], [c4, -1]], lens: [[c3, 1.0], [c4, 1.0]] }} />
      <Scene t0={c4} t1={c5} set={{ cut: 1 }} anims={{ heap: [[c4, 1], [c4 + 0.5, 0]], rot: [[c4, 1], [c4 + 0.5, 1]], pil: [[K("stand"), 0], [K("and lay"), 1]], floor: [[K("and lay"), 0], [K("them"), 1]], grain: [[K("them") + 0.1, 0], [c5, 1]], ang: [[c4, 0.5], [c5, 0.2]], dist: [[c4, 13], [c5, 11]], h: [[c4, 3], [c5, 2]], ty: [[c4, 1], [c5, 1]], lens: [[c4, 1.0], [c5, 1.0]] }} />
      <Scene t0={c5} t1={c6} set={{ cut: 1, ...RAISED, air: 1 }} anims={{ ang: [[c5, 0.25], [c6, 0.45]], dist: [[c5, 6], [c6, 5]], h: [[c5, 0.1], [c6, 0.2]], ty: [[c5, 0.6], [c6, 0.6]], tx: [[c5, 1], [c6, -1]], lens: [[c5, 1.2], [c6, 1.2]] }} />
      <Scene t0={c6} t1={c7} set={{ ...RAISED, air: 1 }} anims={{ vent: [[K("vents"), 0], [K("walls"), 1]], ang: [[c6, 0.5], [c7, 0.25]], dist: [[c6, 15], [c7, 13]], h: [[c6, 1.0], [c7, 1.2]], ty: [[c6, 1.2], [c7, 1.2]], tx: [[c6, 2], [c7, -1]], lens: [[c6, 1.0], [c7, 1.0]] }} />
      <Scene t0={c7} t1={c8} set={{ ...VENTED }} anims={{ bulge: [[K("walls start"), 0], [K("bulge") + 0.4, 1]], ang: [[c7, 1.2], [c8, 1.35]], dist: [[c7, 24], [c8, 22]], h: [[c7, 3], [c8, 3]], ty: [[c7, 3], [c8, 3]], lens: [[c7, 1.0], [c8, 1.0]] }} />
      <Scene t0={c8} t1={c9} set={{ ...VENTED }} anims={{ butt: [[K("prop"), 0], [K("piers"), 1]], bulge: [[K("prop"), 1], [K("piers") + 0.3, 0]], ang: [[c8, 0.6], [c9, 0.4]], dist: [[c8, 24], [c9, 22]], h: [[c8, 5], [c9, 4]], ty: [[c8, 3], [c9, 3]], lens: [[c8, 1.0], [c9, 1.0]] }} />
      <Scene t0={c9} t1={c10} set={{ ...PROPPED }} anims={{ ang: [[c9, 0.7], [c10, 0.45]], dist: [[c9, 7], [c10, 6]], h: [[c9, 1], [c10, 1.5]], ty: [[c9, 2.5], [c10, 2.5]], tx: [[c9, 2.5], [c10, 2.5]], tz: [[c9, 4.4], [c10, 4.4]], lens: [[c9, 1.2], [c10, 1.2]] }}>
        <Label s={c9} t0={K("buttress")} t1={c10} text="BUTTRESS" />
      </Scene>
      <Scene t0={c10} t1={c11} set={{ ...PROPPED }} anims={{ stone: [[K("build"), 0], [K("thick"), 1]], ang: [[c10, -0.5], [c11, -0.2]], dist: [[c10, 25], [c11, 22]], h: [[c10, 4], [c11, 5]], ty: [[c10, 3], [c11, 3]], lens: [[c10, 1.0], [c11, 1.0]] }}>
        <Card s={c10} t0={K("up to")} t1={c11} title="UP TO 1 M" sub="THICK STONE WALLS" />
      </Scene>
      <Scene t0={c11} t1={c12} set={{ ...PROPPED, stone: 1 }} anims={{ win: [[K("windows"), 0], [K("high"), 1]], door: [[K("few small"), 0], [K("doors"), 1]], ang: [[c11, 0.4], [c12, 0.75]], dist: [[c11, 19], [c12, 17]], h: [[c11, 4], [c12, 3]], ty: [[c11, 3], [c12, 2.5]], lens: [[c11, 1.0], [c12, 1.0]] }} />
      <Scene t0={c12} t1={c13} set={{ ...PROPPED, stone: 1, win: 1, door: 1, cut: 1 }} anims={{ plaster: [[K("coat"), 0], [K("dregs"), 1]], ang: [[c12, 0.1], [c13, 0.3]], dist: [[c12, 12], [c13, 10]], h: [[c12, 2.5], [c13, 2]], ty: [[c12, 3], [c13, 3]], tx: [[c12, -3], [c13, -1]], lens: [[c12, 1.0], [c13, 1.0]] }} />
      <Scene t0={c13} t1={c14} set={{ ...PROPPED, stone: 1, win: 1, door: 1, plaster: 1 }} anims={{ porch: [[K("covered"), 0], [K("porch") + 0.4, 1]], carry: [[K("sacks"), 0], [c14, 1]], ang: [[c13, 1.1], [c14, 1.35]], dist: [[c13, 15], [c14, 13]], h: [[c13, 3], [c14, 2.5]], ty: [[c13, 2], [c14, 2]], tx: [[c13, 10], [c14, 11]], lens: [[c13, 1.0], [c14, 1.0]] }} />
      <Scene t0={c14} t1={c15} set={{ ...DONE }} anims={{ ang: [[c14, 0.9], [c15, 0.6]], dist: [[c14, 30], [c15, 27]], h: [[c14, 5], [c15, 4]], ty: [[c14, 3], [c15, 3]], tx: [[c14, 1.5], [c15, 1.5]], lens: [[c14, 1.0], [c15, 1.0]] }}>
        <Label s={c14} t0={K("horreum")} t1={c15} text="HORREUM" />
      </Scene>
      <Scene t0={c15} t1={c16} set={{ ...DONE }} anims={{ ang: [[c15, -0.4], [c16, 0.1]], dist: [[c15, 34], [c16, 30]], h: [[c15, 14], [c16, 11]], ty: [[c15, 2], [c16, 2]], tx: [[c15, 1.5], [c16, 1.5]], lens: [[c15, 1.0], [c16, 1.0]] }}>
        <Card s={c15} t0={K("300")} t1={K("and one")} title="~300 HORREA" sub="IN THE CITY OF ROME" />
        <Card s={c15} t0={K("and one")} t1={c16} title="140 ROOMS" sub="ON ONE GROUND FLOOR" />
      </Scene>
      <Scene t0={c16} t1={DUR} set={{ ...DONE }} anims={{ ang: [[c16, 0.3], [DUR, 0.8]], dist: [[c16, 28], [DUR, 25]], h: [[c16, 3], [DUR, 4]], ty: [[c16, 3.5], [DUR, 3.5]], tx: [[c16, 1.5], [DUR, 1.5]], lens: [[c16, 1.0], [DUR, 1.0]] }}>
        <Label s={c16} t0={K("built a horreum")} t1={DUR} text="ROMAN HORREUM" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
