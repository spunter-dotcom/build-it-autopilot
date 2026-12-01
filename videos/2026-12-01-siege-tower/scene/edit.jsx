// edit.jsx: siege tower timeline.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 69.4;

const def = { site: 0, fell: 0, work: 0, frame: 0, build: 0, hide: 0, plank: 0, roll: 0, arch: 0, charge: 0, push: 0, def: 0, lad: 0, shoot: 0, enter: 0, shed: 0, fill: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("the wall is"), c2 = C("so you cut"), c2b = C("because a machine"), c3 = C("you build a"), c4 = C("then you stack"),
    c5 = C("but the defenders"), c6 = C("so you nail"), c7 = C("this is a siege"), c8 = C("but a deep"), c9 = C("so your workers"),
    c10 = C("now the ground"), c10b = C("so you put"), c11 = C("then the crews"), c11b = C("slowly the"), c12 = C("at the top"),
    c13 = C("and your soldiers", 1), c14 = C("the biggest"), c15 = C("congratulations");
  const BUILT = { frame: 1, build: 1, work: 0, fell: 1 };
  const HID = { ...BUILT, hide: 1 };
  const FLAT = { ...HID, shed: 0, fill: 1, fell: 0 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the castle wall, ditch, defenders, a ladder that falls short */}
      <Scene t0={0} t1={c1} set={{ lad: 1 }} anims={{ ang: [[0, 0.55], [c1, 0.35]], dist: [[0, 32], [c1, 27]], h: [[0, 5], [c1, 3]], ty: [[0, 5], [c1, 5]], tz: [[0, 2], [c1, 2]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* ladder too short, archers on top */}
      <Scene t0={c1} t1={c2} set={{ lad: 1 }} anims={{ def: [[c1 + 1.5, 0], [c1 + 2.0, 1]], ang: [[c1, 0.6], [c2, 0.3]], dist: [[c1, 10], [c2, 12]], h: [[c1, 0], [c2, 1.5]], tx: [[c1, -7], [c2, -6]], ty: [[c1, 4.5], [c2, 5.5]], tz: [[c1, 0.5], [c2, 0.5]], lens: [[c1, 1.1], [c2, 1.1]] }} />
      {/* timbers cut at the siege camp */}
      <Scene t0={c2} t1={c2b} set={{ work: 1 }} anims={{ fell: [[c2 + 0.3, 0], [c2 + 1.6, 1]], ang: [[c2, 0.9], [c2b, 0.6]], dist: [[c2, 11], [c2b, 9]], h: [[c2, 3], [c2b, 2.5]], tx: [[c2, -6], [c2b, -6]], ty: [[c2, 1], [c2b, 1]], tz: [[c2, 13], [c2b, 13]] }} />
      <Scene t0={c2b} t1={c3} set={{ work: 1, fell: 1 }} anims={{ ang: [[c2b, 0.8], [c3, 0.6]], dist: [[c2b, 22], [c3, 26]], h: [[c2b, 4], [c3, 6]], tx: [[c2b, -3], [c3, -3]], ty: [[c2b, 2], [c3, 3]], tz: [[c2b, 10], [c3, 10]] }} />
      {/* square frame on four wheels */}
      <Scene t0={c3} t1={c4} set={{ work: 1, fell: 1 }} anims={{ frame: [[c3 + 0.4, 0], [c3 + 1.4, 1]], ang: [[c3, 0.7], [c4, 0.35]], dist: [[c3, 10], [c4, 9]], h: [[c3, 2.5], [c4, 2]], ty: [[c3, 1], [c4, 1]], tz: [[c3, 14], [c4, 14]], lens: [[c3, 1.1], [c4, 1.1]] }} />
      {/* floor on floor, as tall as the wall */}
      <Scene t0={c4} t1={c5} set={{ work: 1, fell: 1, frame: 1 }} anims={{ build: [[c4 + 0.3, 0], [c5 - 0.6, 1]], ang: [[c4, -0.6], [c5, -0.25]], dist: [[c4, 22], [c5, 30]], h: [[c4, 1], [c5, 3]], ty: [[c4, 4], [c5, 6]], tz: [[c4, 8], [c5, 7]] }} />
      {/* fire arrows from the wall */}
      <Scene t0={c5} t1={c6} set={{ ...BUILT, def: 1 }} anims={{ shoot: [[c5 + 0.3, 0], [c6, 1.6]], ang: [[c5, 3.0], [c6, 2.9]], dist: [[c5, 11], [c6, 12]], h: [[c5, 5], [c6, 5]], tx: [[c5, 0], [c6, 0]], ty: [[c5, 7], [c6, 7]], tz: [[c5, 5], [c6, 5]] }} />
      {/* rawhides over every side */}
      <Scene t0={c6} t1={c7} set={{ ...BUILT, def: 1 }} anims={{ hide: [[c6 + 0.5, 0], [c7 - 0.6, 1]], shoot: [[c6, 0], [c7, 3]], ang: [[c6, 0.8], [c7, 0.45]], dist: [[c6, 18], [c7, 20]], h: [[c6, 1], [c7, 2]], ty: [[c6, 5], [c7, 5.5]], tz: [[c6, 12], [c7, 12]] }} />
      {/* hero: the siege tower */}
      <Scene t0={c7} t1={c8} set={{ ...HID }} anims={{ ang: [[c7, -0.35], [c8, -0.6]], dist: [[c7, 21], [c8, 18]], h: [[c7, -2], [c8, -1.5]], ty: [[c7, 6], [c8, 6]], tz: [[c7, 14], [c8, 14]] }}>
        <Label s={c7} t0={K("this is a siege") + 0.1} t1={c8} text="SIEGE TOWER" />
      </Scene>
      {/* a deep ditch in the way */}
      <Scene t0={c8} t1={c9} set={{ ...HID }} anims={{ ang: [[c8, 1.25], [c8 + 2.4, 1.1]], dist: [[c8, 13], [c9, 11]], h: [[c8, 5], [c9, 4]], tx: [[c8, 0], [c9, 0]], ty: [[c8, -0.5], [c9, -0.5]], tz: [[c8, 3], [c9, 3]] }} />
      {/* covered shed, fill the ditch */}
      <Scene t0={c9} t1={c10} set={{ ...HID }} anims={{ shed: [[c9 + 0.3, 0], [c9 + 1.2, 1]], fill: [[c9 + 2.6, 0], [c10 - 0.3, 1]], ang: [[c9, 0.95], [c10, 0.6]], dist: [[c9, 12], [c10, 13]], h: [[c9, 3], [c10, 3.5]], tx: [[c9, 3], [c10, 3]], ty: [[c9, -0.3], [c10, -0.3]], tz: [[c9, 3.5], [c10, 3.5]] }} />
      {/* flat ground */}
      <Scene t0={c10} t1={c10b} set={{ ...FLAT }} anims={{ ang: [[c10, -0.7], [c10b, -0.5]], dist: [[c10, 12], [c10b, 11]], h: [[c10, 2], [c10b, 1.5]], tx: [[c10, 0], [c10b, 0]], ty: [[c10, 0.5], [c10b, 0.5]], tz: [[c10, 4], [c10b, 4]] }} />
      {/* archers up top, soldiers climb inside */}
      <Scene t0={c10b} t1={c11} set={{ ...FLAT }} anims={{ arch: [[c10b + 0.4, 0], [c10b + 1.2, 1]], enter: [[c10b + 1.6, 0], [c11 - 0.2, 1]], ang: [[c10b, 0.55], [c11, 0.3]], dist: [[c10b, 15], [c11, 17]], h: [[c10b, 3], [c11, 2]], ty: [[c10b, 7], [c11, 5]], tz: [[c10b, 15], [c11, 15]] }} />
      {/* the crews push */}
      <Scene t0={c11} t1={c11b} set={{ ...FLAT, arch: 1, push: 1, enter: 1 }} anims={{ roll: [[c11 + 0.3, 0], [c11b, 0.08]], ang: [[c11, 0.45], [c11b, 0.6]], dist: [[c11, 8], [c11b, 7]], h: [[c11, 0.5], [c11b, 0.5]], ty: [[c11, 1.5], [c11b, 1.5]], tz: [[c11, 16], [c11b, 15]], lens: [[c11, 1.1], [c11b, 1.1]] }} />
      {/* rolls to the wall under arrows */}
      <Scene t0={c11b} t1={c12} set={{ ...FLAT, arch: 1, push: 1, enter: 1, def: 1 }} anims={{ roll: [[c11b, 0.08], [c12 - 0.4, 1]], shoot: [[c11b, 0], [c12, 5]], ang: [[c11b, 1.35], [c12, 1.15]], dist: [[c11b, 28], [c12, 25]], h: [[c11b, 3], [c12, 4]], ty: [[c11b, 5], [c12, 5]], tz: [[c11b, 8], [c12, 5]] }} />
      {/* gangplank drops onto the battlements */}
      <Scene t0={c12} t1={c13} set={{ ...FLAT, arch: 1, roll: 1, def: 1 }} anims={{ plank: [[K("drop"), 0], [K("drop") + 1.0, 1]], ang: [[c12, 1.25], [c13, 1.0]], dist: [[c12, 13], [c13, 12]], h: [[c12, 2], [c13, 2.5]], ty: [[c12, 10], [c13, 10]], tz: [[c12, 0], [c13, 0]] }}>
        <Label s={c12} t0={K("this is a gang") + 0.1} t1={c13} text="GANGPLANK" />
      </Scene>
      {/* soldiers charge across */}
      <Scene t0={c13} t1={c14} set={{ ...FLAT, arch: 1, roll: 1, plank: 1, def: 1 }} anims={{ charge: [[c13 + 0.2, 0], [c14 - 0.2, 1]], ang: [[c13, 0.75], [c14, 0.55]], dist: [[c13, 10], [c14, 9]], h: [[c13, 3], [c14, 2.5]], ty: [[c13, 10], [c14, 10]], tz: [[c13, -0.5], [c14, -1]] }} />
      {/* the biggest: Rhodes */}
      <Scene t0={c14} t1={c15} set={{ ...FLAT, arch: 1, roll: 1, plank: 1, charge: 1, def: 1 }} anims={{ ang: [[c14, -0.55], [c15, -0.3]], dist: [[c14, 24], [c15, 21]], h: [[c14, -3], [c15, -2]], ty: [[c14, 6], [c15, 6]], tz: [[c14, 2], [c15, 2]] }}>
        <Card s={c14} t0={K("rhodes")} t1={c15} title="40 M" sub="RHODES, 305 BC" />
      </Scene>
      {/* final wide */}
      <Scene t0={c15} t1={DUR} set={{ ...FLAT, arch: 1, roll: 1, plank: 1, charge: 1, def: 1 }} anims={{ ang: [[c15, 0.65], [DUR, 0.35]], dist: [[c15, 34], [DUR, 30]], h: [[c15, 7], [DUR, 5]], ty: [[c15, 5], [DUR, 5]], tz: [[c15, 3], [DUR, 3]] }} />
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
