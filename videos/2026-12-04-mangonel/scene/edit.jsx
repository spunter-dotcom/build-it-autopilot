// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 67.9; // voice 66.35 s + 1.55 s

const def = { site: 0, frame: 0, beam: 0, off: 0, bob: 0, swing: 0, tumble: 0, sling: 0, fly: 0, solo: 0, ropes: 0, crew: 0, pull: 0, toss: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// machine fully built, offset pivot, sling on, ropes and full crew
const FULL = { frame: 1, beam: 1, off: 1, sling: 1, ropes: 1, crew: 102 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("your army"), c2 = C("so you cut"), c3 = C("but a seesaw"), c4 = C("three quarters"), c5 = C("now a short"),
    c6 = C("but one person"), c7 = C("six pullers"), c8 = C("but the stone"), c9 = C("so you hang"), c10 = C("as the arm"),
    c11 = C("this is the sling"), c12 = C("now everyone"), c13 = C("the arm snaps"), c14 = C("chinese writers"),
    c15 = C("later it"), c16 = C("congratulations");
  const tSnap = K("snaps");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* Hook: the fortress wall seen from the camp */}
      <Scene t0={0} t1={c1} set={{ ty: 5, tz: -28 }} anims={{ ang: [[0, 0.3], [c1, 0.12]], dist: [[0, 26], [c1, 18]], h: [[0, 1.5], [c1, 0.5]] }} />
      {/* Army camp; one soldier throws a rock a few metres */}
      <Scene t0={c1} t1={c2} set={{ tx: 3, ty: 1.2, tz: -6 }} anims={{ toss: [[K("throw a rock") - 0.2, 0], [K("few") + 0.3, 1]], ang: [[c1, 0.6], [c2, 0.3]], dist: [[c1, 14], [c2, 10]], h: [[c1, 3], [c2, 1.5]] }} />
      {/* Frame rises, beam drops on as a balanced seesaw */}
      <Scene t0={c2} t1={c3} set={{ ty: 3, tz: 0 }} anims={{ frame: [[K("long wooden"), 0], [K("balance"), 1]], beam: [[K("balance"), 0], [K("like a"), 1]], ang: [[c2, 0.9], [c3, 1.3]], dist: [[c2, 15], [c3, 12]], h: [[c2, 3], [c3, 1.5]] }} />
      {/* Seesaw bobs, then the pivot moves */}
      <Scene t0={c3} t1={c4} set={{ frame: 1, beam: 1, ty: 3.5 }} anims={{ bob: [[c3, 1], [K("move the") , 1], [K("pivot") + 0.3, 0]], off: [[K("move the"), 0], [c4, 0.6]], ang: [[c3, 1.62], [c4, 1.45]], dist: [[c3, 13], [c4, 11.5]], h: [[c3, 0.5], [c4, 1.0]] }} />
      <Scene t0={c4} t1={c5} set={{ frame: 1, beam: 1, ty: 3, tz: 1 }} anims={{ off: [[c4, 0.6], [c4 + 1.0, 1]], ang: [[c4, 1.25], [c5, 1.5]], dist: [[c4, 11], [c5, 12]], h: [[c4, 2.5], [c5, 1.5]] }}>
        <Card s={c4} t0={c4 + 0.3} t1={c5} title="3 : 1" sub="LONG SIDE : SHORT SIDE" />
      </Scene>
      {/* Short tug whips the long end up */}
      <Scene t0={c5} t1={c6} set={{ frame: 1, beam: 1, off: 1, ty: 4.5 }} anims={{ swing: [[K("whips") - 0.4, 0], [K("high") + 0.3, 1], [K("this is the throwing") - 0.3, 1], [c6 - 0.2, 0.0]], ang: [[c5, 1.15], [c6, 1.45]], dist: [[c5, 17], [c6, 15]], h: [[c5, 1], [c6, 2.5]] }}>
        <Label s={c5} t0={K("this is the throwing") + 0.3} t1={c6} text="THROWING ARM" />
      </Scene>
      {/* One person tugs, barely moves it; then ropes for the crew */}
      <Scene t0={c6} t1={c7} set={{ frame: 1, beam: 1, off: 1, tx: 0, ty: 2.8, tz: -2.5 }} anims={{ solo: [[c6, 1], [K("so you tie") - 0.05, 1], [K("so you tie"), 0]], crew: [[c6, 0], [K("so you tie") - 0.05, 0], [K("so you tie"), 1], [K("friends"), 6]], pull: [[c6, 0], [K("tug hard"), 1]], swing: [[K("tug hard"), 0], [K("enough"), 0.06], [K("so you tie"), 0]], ropes: [[K("ropes") - 0.2, 0], [K("friends") , 1]], ang: [[c6, 0.75], [c7, 0.45]], dist: [[c6, 9], [c7, 11]], h: [[c6, 0.5], [c7, 2.5]] }} />
      {/* Crew grows: 6, 40, 100 */}
      <Scene t0={c7} t1={c8} set={{ frame: 1, beam: 1, off: 1, ropes: 1, tx: 0, ty: 1, tz: -9 }} anims={{ crew: [[c7, 6], [K("then forty") , 6], [K("forty") + 0.3, 40], [K("hundred") - 0.3, 40], [K("hundred") + 0.4, 102]], ang: [[c7, 0.55], [c8, 0.35]], dist: [[c7, 18], [c8, 22]], h: [[c7, 9], [c8, 12]] }}>
        <Card s={c7} t0={c7 + 0.2} t1={c8} title="6 / 40 / 100" sub="PULLERS" />
      </Scene>
      {/* Bare tip: the stone tumbles off */}
      <Scene t0={c8} t1={c9} set={{ frame: 1, beam: 1, off: 1, ropes: 1, crew: 102, ty: 3, tz: 1.5 }} anims={{ tumble: [[c8, 0.001], [K("tumbles") - 0.1, 0.02], [K("tip") + 0.3, 1]], swing: [[K("tumbles") - 0.2, 0], [K("tip"), 0.35]], pull: [[K("tumbles") - 0.2, 0], [K("tumbles"), 1]], ang: [[c8, 1.4], [c9, 1.25]], dist: [[c8, 13], [c9, 12]], h: [[c8, 0.5], [c9, 1.5]] }} />
      {/* Sling arrives at the tip */}
      <Scene t0={c9} t1={c10} set={{ frame: 1, beam: 1, off: 1, ropes: 1, crew: 102, tx: 0, ty: 0.8, tz: 5 }} anims={{ sling: [[K("leather") - 0.2, 0], [K("from the end"), 1]], ang: [[c9, 0.6], [c10, 1.1]], dist: [[c9, 6], [c10, 5]], h: [[c9, 1.8], [c10, 1.2]], lens: [[c9, 1.3], [c10, 1.3]] }} />
      {/* Swing: the loop slips free and the stone flies */}
      <Scene t0={c10} t1={c11} set={{ ...FULL, ty: 6, tz: -1 }} anims={{ swing: [[K("swings") - 0.3, 0], [K("flings") + 0.2, 1]], pull: [[c10, 1], [c11, 1]], fly: [[K("flings") - 0.1, 0], [c11, 0.12]], ang: [[c10, 1.5], [c11, 1.35]], dist: [[c10, 20], [c11, 22]], h: [[c10, 0], [c11, 1]] }} />
      {/* Sling hero */}
      <Scene t0={c11} t1={c12} set={{ ...FULL, tx: 0, ty: 0.7, tz: 5.6, lens: 1.3 }} anims={{ ang: [[c11, 0.4], [c12, 1.0]], dist: [[c11, 4.5], [c12, 4]], h: [[c11, 1.6], [c12, 1.2]] }}>
        <Label s={c11} t0={K("this is the sling") + 0.3} t1={c12} text="SLING" />
      </Scene>
      {/* Everyone takes the strain */}
      <Scene t0={c12} t1={c13} set={{ ...FULL, tx: 0, ty: 2, tz: -8 }} anims={{ pull: [[c12, 0], [K("pulls"), 1]], ang: [[c12, 2.5], [c13, 2.3]], dist: [[c12, 22], [c13, 19]], h: [[c12, 7], [c13, 5]] }} />
      {/* Launch and flight over the wall */}
      <Scene t0={c13} t1={c14} set={{ ...FULL, pull: 1 }} anims={{ swing: [[tSnap - 0.2, 0], [tSnap + 0.5, 1]], fly: [[tSnap + 0.45, 0], [K("the wall") + 0.6, 1]], tz: [[c13, -3], [tSnap + 0.6, -5], [K("the wall") + 0.6, -32]], ty: [[c13, 5], [tSnap + 0.6, 9], [K("about"), 18], [K("the wall") + 0.6, 6]], ang: [[c13, -1.15], [c14, -1.35]], dist: [[c13, 24], [tSnap + 0.6, 28], [c14, 30]], h: [[c13, 1], [c14, 3]] }}>
        <Card s={c13} t0={K("about") } t1={c14} title="80 M" sub="ABOUT 80 METRES" y={1450} />
      </Scene>
      {/* History: China */}
      <Scene t0={c14} t1={c15} set={{ ...FULL, ty: 3.5, tz: -1 }} anims={{ ang: [[c14, 0.55], [c15, 1.2]], dist: [[c14, 17], [c15, 15]], h: [[c14, 3], [c15, 2]] }}>
        <Card s={c14} t0={c14 + 0.3} t1={c15} title="4TH CENTURY BC" sub="DESCRIBED IN ANCIENT CHINA" />
      </Scene>
      {/* History: west */}
      <Scene t0={c15} t1={c16} set={{ ...FULL, ty: 4, tz: -15 }} anims={{ ang: [[c15, -0.25], [c16, -0.05]], dist: [[c15, 34], [c16, 30]], h: [[c15, 5], [c16, 4]] }}>
        <Card s={c15} t0={c15 + 0.3} t1={c16} title="500s AD" sub="BYZANTIUM, THEN EUROPE" />
      </Scene>
      {/* Hero */}
      <Scene t0={c16} t1={DUR} set={{ ...FULL, ty: 4, tz: -2 }} anims={{ pull: [[K("built") - 0.4, 0], [K("built"), 1]], swing: [[K("built") - 0.2, 0], [K("built") + 0.5, 1]], fly: [[K("built") + 0.45, 0], [DUR, 0.25]], ang: [[c16, 0.95], [DUR, 0.6]], dist: [[c16, 19], [DUR, 23]], h: [[c16, 1.5], [DUR, 3]] }}>
        <Label s={c16} t0={K("built")} t1={DUR} text="MANGONEL" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
