// edit.jsx: windlass crossbow timeline.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 63.8; // voice ends 62.28 s + 1.5

const def = { site: 0, stock: 0, bow: 0, steel: 0, draw: 0, notch: 0, nut: 0, trig: 0, stir: 0, wind: 0, blk: 0, bolt: 0, fly: 0, man: 0, pose: 0, pav: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// camera helper: [a, b] = move from a to b over the shot, a number = hold
const cam = (t0, t1, c) => {
  const o = {};
  for (const k in c) o[k] = Array.isArray(c[k]) ? [[t0, c[k][0]], [t1, c[k][1]]] : [[t0, c[k]], [t1, c[k]]];
  return o;
};
const BENCH = { site: 0, ground: 1, man: 1 };
const BASIC = { stock: 1, bow: 1, nut: 1 };
const FULL = { stock: 1, bow: 1, steel: 1, nut: 1, wind: 1, blk: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you have a wooden"), c2 = C("so you cut"), c3 = C("but the string snags"), c4 = C("so you set"),
    c5 = C("this is a nut"), c6 = C("it holds"), c7 = C("then rolls"), c8 = C("so you grab"), c9 = C("but a stronger"),
    c10 = C("so you fix"), c11 = C("step in"), c12 = C("but steel bows"), c13 = C("so you slip"), c14 = C("a hook grabs"),
    c15 = C("this is a windlass"), c16 = C("rope and pulleys"), c17 = C("then you lift"), c18 = C("it's slow"),
    c19 = C("so you crouch"), c20 = C("some steel"), c21 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished crossbow being cranked */}
      <Scene t0={0} t1={c1} set={{ ...BENCH, ...FULL, pose: 1 }} anims={{ draw: [[0, 0.1], [c1, 0.9]], ...cam(0, c1, { ang: [0.9, 0.5], dist: [2.4, 1.9], h: [0.9, 0.7], tx: 0.0, ty: 0.85, tz: 0, lens: 1.2 }) }} />
      {/* a wooden stock, a short thick bow */}
      <Scene t0={c1} t1={c2} set={{ ...BENCH }} anims={{ stock: [[K("wooden") - 0.2, 0], [K("wooden") + 0.5, 1]], bow: [[K("short") - 0.1, 0], [K("short") + 0.6, 1]], ...cam(c1, c2, { ang: [-0.5, -0.2], dist: [2.6, 2.1], h: [1.2, 1.0], tx: 0.0, ty: 0.8, tz: 0, lens: 1.15 }) }} />
      {/* cut a notch to hold the string back */}
      <Scene t0={c2} t1={c3} set={{ ...BENCH, stock: 1, bow: 1 }} anims={{ notch: [[K("notch") - 0.05, 0], [K("notch"), 1]], draw: [[K("hold") - 0.1, 0], [K("back") + 0.2, 1]], ...cam(c2, c3, { ang: [0.35, 0.15], dist: [1.2, 1.0], h: [0.9, 0.8], tx: [-0.1, -0.12], ty: 0.85, tz: 0, lens: 1.3 }) }} />
      {/* the string snags, the shot jerks */}
      <Scene t0={c3} t1={c4} set={{ ...BENCH, stock: 1, bow: 1, notch: 1 }} anims={{ draw: [[K("snags") - 0.1, 1], [K("snags") + 0.15, 0.85], [K("jerks") - 0.1, 0.85], [K("jerks") + 0.1, 0]], ...cam(c3, c4, { ang: [-0.9, -1.1], dist: [1.6, 1.4], h: [0.4, 0.5], tx: 0.1, ty: 0.85, tz: 0, lens: 1.25 }) }} />
      {/* a spinning wheel set into the stock */}
      <Scene t0={c4} t1={c5} set={{ ...BENCH, stock: 1, bow: 1 }} anims={{ nut: [[K("spinning") - 0.1, 0], [K("spinning") + 0.6, 1]], ...cam(c4, c5, { ang: [0.6, 0.3], dist: [1.1, 0.8], h: [0.6, 0.5], tx: -0.12, ty: 0.84, tz: 0, lens: 1.3 }) }} />
      {/* this is a nut */}
      <Scene t0={c5} t1={c6} set={{ ...BENCH, ...BASIC }} anims={{ draw: [[c5, 0], [c5 + 0.7, 1]], ...cam(c5, c6, { ang: [-0.3, 0.1], dist: [0.7, 0.6], h: [0.45, 0.4], tx: -0.12, ty: 0.84, tz: 0, lens: 1.3 }) }}>
        <Label s={c5} t0={K("nut")} t1={c6} text="NUT" />
      </Scene>
      {/* squeeze the trigger */}
      <Scene t0={c6} t1={c7} set={{ ...BENCH, ...BASIC, draw: 1 }} anims={{ trig: [[K("squeeze") - 0.1, 0], [K("trigger") + 0.2, 1]], ...cam(c6, c7, { ang: [1.25, 1.35], dist: [1.0, 0.85], h: [-0.05, -0.02], tx: -0.25, ty: 0.75, tz: 0, lens: 1.3 }) }} />
      {/* the nut rolls forward and lets go */}
      <Scene t0={c7} t1={c8} set={{ ...BENCH, ...BASIC, trig: 1 }} anims={{ draw: [[K("rolls") + 0.1, 1], [K("rolls") + 0.35, 0]], ...cam(c7, c8, { ang: [0.2, 0.5], dist: [1.6, 1.9], h: [1.1, 1.2], tx: 0.05, ty: 0.85, tz: 0, lens: 1.2 }) }} />
      {/* grab the string with both hands and pull */}
      <Scene t0={c8} t1={c9} set={{ site: 1, ...BASIC }} anims={{ pose: [[K("grab") - 0.1, 0], [K("pull") + 0.2, 1]], draw: [[K("hands") - 0.1, 0], [K("pull") + 0.3, 1]], ...cam(c8, c9, { ang: [0.3, 0.05], dist: [2.8, 2.4], h: [0.4, 0.3], tx: 0.15, ty: 0.7, tz: 0, lens: 1.25 }) }} />
      {/* a stronger bow won't budge */}
      <Scene t0={c9} t1={c10} set={{ site: 1, ...BASIC, pose: 1 }} anims={{ draw: [[c9, 0], [K("won't"), 0.08], [K("budge"), 0.02], [K("budge") + 0.3, 0.07], [c10, 0]], ...cam(c9, c10, { ang: [-0.4, -0.15], dist: [2.2, 1.9], h: [0.2, 0.25], tx: 0.15, ty: 0.75, tz: 0, lens: 1.3 }) }} />
      {/* an iron stirrup at the front */}
      <Scene t0={c10} t1={c11} set={{ site: 1, ...BASIC }} anims={{ stir: [[K("stirrup") - 0.1, 0], [K("stirrup") + 0.5, 1]], ...cam(c10, c11, { ang: [0.15, 0.35], dist: [1.6, 1.3], h: [0.35, 0.3], tx: 0.05, ty: 0.25, tz: 0, lens: 1.3 }) }} />
      {/* step in and heave */}
      <Scene t0={c11} t1={c12} set={{ site: 1, ...BASIC, stir: 1 }} anims={{ pose: [[K("heave") - 0.3, 0], [K("heave") + 0.2, 1]], draw: [[K("heave") - 0.2, 0], [c12 - 0.2, 1]], ...cam(c11, c12, { ang: [0.25, -0.1], dist: [3.2, 2.8], h: [0.8, 0.6], tx: 0.2, ty: 0.7, tz: 0, lens: 1.2 }) }} />
      {/* steel bows: over a thousand pounds */}
      <Scene t0={c12} t1={c13} set={{ ...BENCH, stock: 1, nut: 1 }} anims={{ bow: [[K("steel") - 0.1, 0], [K("steel") + 0.5, 1]], steel: [[c12, 1], [c13, 1]], ...cam(c12, c13, { ang: [-0.2, 0.25], dist: [2.3, 1.9], h: [1.4, 1.1], tx: 0.05, ty: 0.85, tz: 0, lens: 1.2 }) }}>
        <Card s={c12} t0={K("thousand") - 0.2} t1={c13} title="OVER 1,000 LB" sub="STEEL BOWS, 1300s" />
      </Scene>
      {/* cord loop over the butt, two cranks, a block of pulleys */}
      <Scene t0={c13} t1={c14} set={{ ...BENCH, stock: 1, bow: 1, steel: 1, nut: 1 }} anims={{ wind: [[K("cord") - 0.1, 0], [K("cord") + 0.6, 1]], blk: [[K("block") - 0.1, 0], [K("block") + 0.5, 1]], ...cam(c13, c14, { ang: [-1.0, -0.6], dist: [1.3, 1.1], h: [0.6, 0.5], tx: [-0.45, -0.3], ty: 0.85, tz: 0, lens: 1.3 }) }} />
      {/* the hook grabs the string, every crank turn drags it back */}
      <Scene t0={c14} t1={c15} set={{ ...BENCH, ...FULL, pose: 1 }} anims={{ draw: [[K("every") - 0.2, 0], [c15 - 0.1, 1]], ...cam(c14, c15, { ang: [0.25, 0.55], dist: [1.5, 1.7], h: [0.8, 0.9], tx: [0.15, -0.15], ty: 0.85, tz: 0, lens: 1.25 }) }} />
      {/* this is a windlass */}
      <Scene t0={c15} t1={c16} set={{ ...BENCH, ...FULL, draw: 1, pose: 1 }} anims={{ ...cam(c15, c16, { ang: [-0.7, -0.45], dist: [0.95, 0.8], h: [0.35, 0.3], tx: -0.38, ty: 0.85, tz: 0, lens: 1.3 }) }}>
        <Label s={c15} t0={K("windlass")} t1={c16} text="WINDLASS" />
      </Scene>
      {/* rope and pulleys multiply your strength */}
      <Scene t0={c16} t1={c17} set={{ ...BENCH, ...FULL, pose: 1 }} anims={{ draw: [[c16, 0.6], [c17, 1]], ...cam(c16, c17, { ang: [0.9, 1.3], dist: [2.6, 2.3], h: [1.3, 1.0], tx: 0.0, ty: 0.9, tz: 0, lens: 1.15 }) }} />
      {/* lift it off, drop a bolt in the groove, shoot */}
      <Scene t0={c17} t1={c18} set={{ ...BENCH, stock: 1, bow: 1, steel: 1, nut: 1 }} anims={{ wind: [[K("lift") - 0.1, 1], [K("lift") + 0.5, 0]], blk: [[c17, 1], [c18, 1]], draw: [[c17, 1], [K("shoot"), 1], [K("shoot") + 0.15, 0]], trig: [[K("shoot") - 0.15, 0], [K("shoot"), 1]], bolt: [[K("bolt") - 0.1, 0], [K("bolt") + 0.4, 1]], fly: [[K("shoot") + 0.05, 0], [K("shoot") + 0.7, 1]], ...cam(c17, c18, { ang: [-0.35, -0.15], dist: [2.0, 2.2], h: [0.9, 0.8], tx: 0.1, ty: 0.85, tz: 0, lens: 1.2 }) }} />
      {/* slow: two shots a minute */}
      <Scene t0={c18} t1={c19} set={{ site: 2, ...FULL, pav: 1, bolt: 1 }} anims={{ draw: [[c18, 0.2], [c19, 0.6]], ...cam(c18, c19, { ang: [2.5, 2.8], dist: [2.0, 1.7], h: [0.5, 0.45], tx: 0.0, ty: 1.4, tz: -0.2, lens: 1.25 }) }}>
        <Card s={c18} t0={K("two shots") - 0.1} t1={c19} title="2 SHOTS A MINUTE" sub="AN ARCHER: 12 OR MORE" />
      </Scene>
      {/* crouch behind a tall shield */}
      <Scene t0={c19} t1={c20} set={{ site: 2, ...FULL, draw: 1, bolt: 1 }} anims={{ pav: [[K("tall") - 0.6, 0], [K("shield") + 0.1, 1]], ...cam(c19, c20, { ang: [0.5, 0.25], dist: [6.0, 5.2], h: [1.2, 1.0], tx: 0.0, ty: 0.9, tz: 0, lens: 1.1 }) }} />
      {/* up to fourteen hundred pounds: shoot at the castle */}
      <Scene t0={c20} t1={c21} set={{ site: 2, ...FULL, pav: 1, bolt: 1 }} anims={{ draw: [[c20, 1], [K("pounds", 1) + 0.3, 1], [K("pounds", 1) + 0.45, 0]], fly: [[K("pounds", 1) + 0.35, 0], [c21, 1]], ...cam(c20, c21, { ang: [3.0, 3.1], dist: [2.4, 2.0], h: [0.6, 0.55], tx: 0.0, ty: 1.4, tz: [0.2, 0.6], lens: 1.15 }) }}>
        <Card s={c20} t0={K("drew") - 0.2} t1={c21} title="1,400 LB" sub="16TH-CENTURY STEEL BOW" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c21} t1={DUR} set={{ ...BENCH, ...FULL, draw: 1, bolt: 1, pose: 0 }} anims={{ ...cam(c21, DUR, { ang: [-0.6, 0.6], dist: [2.0, 2.4], h: [0.9, 1.2], tx: 0.0, ty: 0.85, tz: 0, lens: 1.2 }) }}>
        <Label s={c21} t0={K("windlass crossbow")} t1={DUR} text="WINDLASS CROSSBOW" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
