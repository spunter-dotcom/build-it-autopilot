// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 66.8; // voice ends 65.26 s + 1.5

const def = { site: 0, walls: 1, deep: 0, holes: 0, cut: 0, doors: 1, open: 0, fire: 0, pcb: 0, pc1: 0, pcdrop: 1, pc2: 0, room: 0, crank: 0, work: 0, def: 0, rocks: 0, water: 0, lime: 0, douse: 0, lift: 0, army: 0, march: 0, ram: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// finished gatehouse
const F = { walls: 1, doors: 1, pcb: 1, deep: 1, holes: 1, pc2: 1 };
// march value that puts the front attacker's group start at z0
const M = (z0) => (20 - z0) / 26.2;

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("your castle"), c2 = C("but the gate"), c3 = C("wood burns"), c4 = C("so you build"),
    c5 = C("a heavy grid"), c6 = C("it slides"), c7 = C("so no battering"), c8 = C("but it is far"),
    c9 = C("so you hang"), c10 = C("ready to drop"), c11 = C("this is a portcullis"), c12 = C("but attackers"),
    c13 = C("so you build", 1), c14 = C("let them in"), c15 = C("now they are"), c16 = C("so you cut"),
    c17 = C("your defenders"), c18 = C("and if the"), c19 = C("this is a murder"), c20 = C("at bodiam"),
    c21 = C("gate had"), c22 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: an army marches on the castle gate */}
      <Scene t0={0} t1={c1} set={{ army: 1 }} anims={{ march: [[0, M(18)], [c1, M(13)]], ang: [[0, 0.5], [c1, 0.3]], dist: [[0, 30], [c1, 25]], h: [[0, 5], [c1, 4]], ty: [[0, 4], [c1, 4]], tz: [[0, 4], [c1, 4]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* stone walls rise */}
      <Scene t0={c1} t1={c2} set={{}} anims={{ walls: [[c1, 0], [c2 - 0.2, 1]], ang: [[c1, -0.5], [c2, -0.2]], dist: [[c1, 36], [c2, 31]], h: [[c1, 11], [c2, 9]], ty: [[c1, 4], [c2, 4]], lens: [[c1, 1.0], [c2, 1.0]] }} />
      {/* but the gate is just wood */}
      <Scene t0={c2} t1={c3} set={{}} anims={{ doors: [[c2, 0], [c2 + 0.8, 1]], ang: [[c2, 0.2], [c3, 0.02]], dist: [[c2, 9.5], [c3, 7.5]], h: [[c2, 0.6], [c3, 0.4]], ty: [[c2, 1.8], [c3, 1.8]], tz: [[c2, 1.0], [c3, 1.0]], lens: [[c2, 1.1], [c3, 1.1]] }} />
      {/* wood burns and axes chop */}
      <Scene t0={c3} t1={c4} set={{ army: 1, march: M(1.4) }} anims={{ fire: [[c3, 0], [c3 + 0.6, 1]], work: [[c3, 0], [c3 + 0.4, 1], [c3 + 0.8, 0], [c3 + 1.2, 1], [c3 + 1.6, 0], [c4, 1]], ang: [[c3, 0.7], [c4, 0.45]], dist: [[c3, 9], [c4, 7.5]], h: [[c3, 1.8], [c4, 1.4]], ty: [[c3, 1.4], [c4, 1.4]], tz: [[c3, 2.5], [c4, 2.5]], lens: [[c3, 1.1], [c4, 1.1]] }} />
      {/* a second gate drops in front */}
      <Scene t0={c4} t1={c5} set={{ pc1: 1 }} anims={{ pcb: [[c4, 0.01], [c4 + 1.2, 0.34]], pcdrop: [[c4, 0], [c4 + 1.2, 1]], ang: [[c4, 0.35], [c5, 0.12]], dist: [[c4, 13], [c5, 10.5]], h: [[c4, 2.5], [c5, 2]], ty: [[c4, 2.6], [c5, 2.6]], tz: [[c4, 2.4], [c5, 2.4]], lens: [[c4, 1.05], [c5, 1.05]] }} />
      {/* oak grid, iron plates, spikes */}
      <Scene t0={c5} t1={c6} set={{ pc1: 0.6 }} anims={{ pcb: [[c5, 0.34], [c6 - 0.4, 1]], ang: [[c5, 0.4], [c6, 0.15]], dist: [[c5, 5.2], [c6, 4.4]], h: [[c5, 0.2], [c6, -0.1]], ty: [[c5, 1.9], [c6, 1.7]], tz: [[c5, 2.4], [c6, 2.4]], lens: [[c5, 1.2], [c6, 1.2]] }} />
      {/* it slides in grooves */}
      <Scene t0={c6} t1={c7} set={{ pcb: 1 }} anims={{ pc1: [[c6, 0.2], [c7 - 0.2, 1]], ang: [[c6, 0.75], [c7, 0.55]], dist: [[c6, 4.0], [c7, 3.5]], h: [[c6, 0.6], [c7, 0.3]], tx: [[c6, 1.3], [c7, 1.3]], ty: [[c6, 1.8], [c7, 1.5]], tz: [[c6, 2.4], [c7, 2.4]], lens: [[c6, 1.3], [c7, 1.3]] }} />
      {/* no battering ram can push it aside */}
      <Scene t0={c7} t1={c8} set={{ pcb: 1, pc1: 1, army: 1, ram: 1, march: M(2.9), work: 0 }} anims={{ ang: [[c7, 1.0], [c8, 0.7]], dist: [[c7, 12], [c8, 10]], h: [[c7, 2.5], [c8, 2]], ty: [[c7, 1.5], [c8, 1.5]], tz: [[c7, 4], [c8, 4]], lens: [[c7, 1.05], [c8, 1.05]] }} />
      {/* too heavy to lift by hand: section */}
      <Scene t0={c8} t1={c9} set={{ pcb: 1, pc1: 1, cut: 1, lift: 1, doors: 0 }} anims={{ ang: [[c8, 2.3], [c9, 2.1]], dist: [[c8, 7.5], [c9, 6.3]], h: [[c8, 0.8], [c9, 0.5]], ty: [[c8, 1.6], [c9, 1.6]], tz: [[c8, 2.4], [c9, 2.4]], lens: [[c8, 1.15], [c9, 1.15]] }} />
      {/* chains and a winch in the room above */}
      <Scene t0={c9} t1={c10} set={{ pcb: 1, cut: 1 }} anims={{ room: [[c9, 0], [c9 + 1.0, 1]], pc1: [[c9 + 1.2, 1], [c10, 0]], crank: [[c9 + 1.2, 0], [c10, -8]], work: [[c9, 0], [c9 + 1.2, 1]], ang: [[c9, 2.05], [c10, 2.25]], dist: [[c9, 13], [c10, 11.5]], h: [[c9, 1.0], [c10, 2.0]], ty: [[c9, 4.5], [c10, 5.2]], tz: [[c9, 2.0], [c10, 2.0]], lens: [[c9, 1.0], [c10, 1.0]] }} />
      {/* ready to drop */}
      <Scene t0={c10} t1={c11} set={{ pcb: 1, cut: 1, room: 1, work: 1 }} anims={{ pc1: [[c10 + 0.3, 0], [c10 + 0.6, 1]], crank: [[c10 + 0.3, -8], [c10 + 0.6, 0]], ang: [[c10, 2.2], [c11, 2.1]], dist: [[c10, 14], [c11, 13]], h: [[c10, 2.0], [c11, 1.5]], ty: [[c10, 3.8], [c11, 3.8]], tz: [[c10, 2.0], [c11, 2.0]], lens: [[c10, 1.0], [c11, 1.0]] }} />
      {/* this is a portcullis */}
      <Scene t0={c11} t1={c12} set={{ pcb: 1, pc1: 0.75 }} anims={{ ang: [[c11, -0.3], [c12, -0.08]], dist: [[c11, 7.0], [c12, 5.8]], h: [[c11, 0.3], [c12, 0.1]], ty: [[c11, 2.3], [c12, 2.3]], tz: [[c11, 2.4], [c12, 2.4]], lens: [[c11, 1.15], [c12, 1.15]] }}>
        <Label s={c11} t0={K("portcullis", 0)} t1={c12} text="PORTCULLIS" />
      </Scene>
      {/* attackers still smash through */}
      <Scene t0={c12} t1={c13} set={{ pcb: 1, pc1: 0, army: 1, ram: 1 }} anims={{ march: [[c12, M(4.5)], [c12 + 1.0, M(1.4)], [c13, M(0.2)]], open: [[c12 + 0.9, 0], [c12 + 1.3, 1]], ang: [[c12, 0.45], [c13, 0.25]], dist: [[c12, 13], [c13, 11]], h: [[c12, 2.5], [c13, 2]], ty: [[c12, 1.8], [c13, 1.8]], tz: [[c12, 3], [c13, 2]], lens: [[c12, 1.05], [c13, 1.05]] }} />
      {/* a long tunnel and a second portcullis */}
      <Scene t0={c13} t1={c14} set={{ pcb: 1, cut: 1, open: 1, pc2: 0 }} anims={{ deep: [[c13, 0], [c13 + 2.6, 1]], pc2: [[c13 + 3.0, 0], [c13 + 3.5, 1]], ang: [[c13, 1.15], [c14, 1.4]], dist: [[c13, 24], [c14, 21]], h: [[c13, 10], [c14, 8]], ty: [[c13, 3], [c14, 3]], tz: [[c13, -2.5], [c14, -2.5]], lens: [[c13, 1.0], [c14, 1.0]] }} />
      {/* let them in, then drop both gates */}
      <Scene t0={c14} t1={c15} set={{ ...F, cut: 1, open: 1, army: 1 }} anims={{ march: [[c14, M(3.5)], [c15 - 0.6, M(-6.2)]], pc1: [[c15 - 0.5, 0], [c15 - 0.2, 1]], pc2: [[c14, 0], [c15 - 0.5, 0], [c15 - 0.2, 1]], ang: [[c14, 1.45], [c15, 1.55]], dist: [[c14, 19], [c15, 17]], h: [[c14, 4], [c15, 3.5]], ty: [[c14, 2], [c15, 2]], tz: [[c14, -2.5], [c15, -2.5]], lens: [[c14, 1.0], [c15, 1.0]] }} />
      {/* trapped in a stone box */}
      <Scene t0={c15} t1={c16} set={{ ...F, cut: 1, open: 1, army: 1, march: 1, pc1: 1 }} anims={{ work: [[c15, 0], [c15 + 0.7, 1], [c15 + 1.4, 0], [c16, 1]], ang: [[c15, 1.8], [c16, 1.55]], dist: [[c15, 11], [c16, 9]], h: [[c15, 1.5], [c16, 1.2]], ty: [[c15, 1.6], [c16, 1.6]], tz: [[c15, -3], [c16, -3]], lens: [[c15, 1.05], [c16, 1.05]] }} />
      {/* holes in the ceiling */}
      <Scene t0={c16} t1={c17} set={{ ...F, cut: 1, open: 1, army: 1, march: 1, pc1: 1, holes: 0 }} anims={{ holes: [[c16 + 0.3, 0], [c17 - 0.3, 1]], ang: [[c16, 1.45], [c17, 1.65]], dist: [[c16, 8], [c17, 7]], h: [[c16, -1.6], [c17, -2.0]], ty: [[c16, 3.6], [c17, 3.6]], tz: [[c16, -2.0], [c17, -2.0]], lens: [[c16, 1.0], [c17, 1.0]] }} />
      {/* rocks, scalding water, quicklime */}
      <Scene t0={c17} t1={c18} set={{ ...F, cut: 1, open: 1, army: 1, march: 1, pc1: 1, def: 1, rocks: 1 }} anims={{ work: [[c17, 0], [c17 + 0.5, 1], [c17 + 1.0, 0], [c17 + 1.5, 1], [c17 + 2.0, 0], [c18, 1]], water: [[K("scalding"), 0], [K("scalding") + 0.4, 1]], lime: [[K("quicklime"), 0], [K("quicklime") + 0.4, 1]], ang: [[c17, 1.4], [c18, 1.6]], dist: [[c17, 15], [c18, 13]], h: [[c17, 1.5], [c18, 1.5]], ty: [[c17, 3.8], [c18, 3.8]], tz: [[c17, -3.0], [c18, -3.0]], lens: [[c17, 1.0], [c18, 1.0]] }} />
      {/* fire at the gate, doused */}
      <Scene t0={c18} t1={c19} set={{ ...F, cut: 1, pc1: 1, def: 1, work: 1 }} anims={{ fire: [[c18, 1], [K("douse"), 1], [c19, 0]], douse: [[K("pour"), 0], [K("pour") + 0.4, 1]], ang: [[c18, 1.25], [c19, 1.45]], dist: [[c18, 9], [c19, 7.5]], h: [[c18, 1.6], [c19, 1.2]], ty: [[c18, 2.6], [c19, 2.6]], tz: [[c18, 1.4], [c19, 1.4]], lens: [[c18, 1.0], [c19, 1.0]] }} />
      {/* this is a murder hole: looking up at one */}
      <Scene t0={c19} t1={c20} set={{ ...F, cut: 1, pc1: 1, def: 1, rocks: 1 }} anims={{ ang: [[c19, 1.4], [c20, 1.7]], dist: [[c19, 3.8], [c20, 3.3]], h: [[c19, -2.0], [c20, -2.2]], ty: [[c19, 3.9], [c20, 3.9]], tz: [[c19, -3.6], [c20, -3.6]], lens: [[c19, 1.0], [c20, 1.0]] }}>
        <Label s={c19} t0={K("murder")} t1={c20} text="MURDER HOLE" />
      </Scene>
      {/* Bodiam, 1385 */}
      <Scene t0={c20} t1={c21} set={{ ...F, pc1: 0.7, night: 0.2 }} anims={{ ang: [[c20, -0.75], [c21, -0.45]], dist: [[c20, 32], [c21, 27]], h: [[c20, 7], [c21, 6]], ty: [[c20, 4], [c21, 4]], tz: [[c20, 0], [c21, 0]], lens: [[c20, 1.0], [c21, 1.0]] }}>
        <Card s={c20} t0={K("1385")} t1={c21} title="1385" sub="BODIAM CASTLE, ENGLAND" />
      </Scene>
      {/* three portcullises, the outer one survives */}
      <Scene t0={c21} t1={c22} set={{ ...F, pc1: 0.7, night: 0.2 }} anims={{ ang: [[c21, 0.25], [c22, 0.05]], dist: [[c21, 10], [c22, 8]], h: [[c21, 0.8], [c22, 0.5]], ty: [[c21, 2.6], [c22, 2.6]], tz: [[c21, 3], [c22, 3]], lens: [[c21, 1.05], [c22, 1.05]] }}>
        <Card s={c21} t0={K("three")} t1={c22} title="3 PORTCULLISES" sub="THE OUTER ONE SURVIVES" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c22} t1={DUR} set={{ ...F, pc1: 0.7 }} anims={{ ang: [[c22, -0.6], [DUR, 0.5]], dist: [[c22, 26], [DUR, 28]], h: [[c22, 4], [DUR, 6]], ty: [[c22, 4.5], [DUR, 4.5]], tz: [[c22, 0], [DUR, 0]], lens: [[c22, 1.0], [DUR, 1.0]] }}>
        <Label s={c22} t0={K("gatehouse")} t1={DUR} text="GATEHOUSE" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
