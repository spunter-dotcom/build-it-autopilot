// edit.jsx: gastraphetes timeline.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 62.7; // voice 61.23 s + 1.5

const def = { site: 0, stock: 0, groove: 0, rest: 0, rat: 0, slide: 0, claw: 0, trig: 0, bow: 0, thick: 0, wob: 0, draw: 0, fire: 0, bolt: 0, fly: 0, man: 0, pose: 0, hold: 0, arrow: 0, big: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// camera helper: [a, b] = move from a to b over the shot, a number = hold
const cam = (t0, t1, c) => {
  const o = {};
  for (const k in c) o[k] = Array.isArray(c[k]) ? [[t0, c[k][0]], [t1, c[k][1]]] : [[t0, c[k]], [t1, c[k]]];
  return o;
};
const BENCH = { site: 0, ground: 4, man: 1 };
const FULL = { stock: 1, groove: 1, rest: 1, rat: 1, slide: 1, claw: 1, bow: 1, thick: 1 };
const NORAT = { stock: 1, groove: 1, rest: 1, slide: 1, claw: 1, bow: 1, thick: 1 };
const FIELD = { site: 1, ground: 0 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("greece"), c2 = C("your arrows"), c3 = C("so you make"), c4 = C("but now"), c5 = C("so you mount"),
    c6 = C("you cut"), c7 = C("at the back"), c8 = C("it grabs"), c9 = C("but how"), c10 = C("you plant"),
    c11 = C("the stock slides"), c12 = C("but when"), c13 = C("so you add toothed"), c14 = C("this is a ratchet"),
    c15 = C("now drop"), c16 = C("this is a belly"), c17 = C("builders"), c18 = C("congratulations");
  const kNo = K("no arm"), kBelly = K("with your belly"), kLean = K("lean into"), kPush = K("push down"),
    kSnap = K("snaps back"), kPawl = K("a pawl"), kAim = K("aim"), kTrig = K("pull the trigger"), kBolt = K("drop in a bolt");
  // ratchet clicks: the draw climbs in steps while the pawl clicks
  const steps = [];
  for (let i = 0; i <= 6; i++) { const t = kPawl + 0.1 + i * 0.28; steps.push([t, i / 6], [t + 0.12, Math.min(1, (i + 1) / 6)]); }
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the archer leans on the belly bow and draws it */}
      <Scene t0={0} t1={c1} set={{ ...FIELD, ...FULL, hold: 0, pose: 1 }} anims={{ draw: [[0.2, 0], [c1 - 0.2, 1]], ...cam(0, c1, { ang: [0.5, 0.25], dist: [3.6, 3.0], h: [0.8, 0.6], tx: 0.0, ty: 0.6, tz: 0, lens: 1.2 }) }} />
      {/* Greece, around 400 BC */}
      <Scene t0={c1} t1={c2} set={{ ...FIELD, ...FULL, hold: 1 }} anims={{ ...cam(c1, c2, { ang: [0.25, 0.05], dist: [18, 15], h: [3.0, 2.4], tx: -1.0, ty: 3.0, tz: -22, lens: 1.05 }) }}>
        <Card s={c1} t0={c1 + 0.3} t1={c2} title="~400 BC" sub="ANCIENT GREECE" />
      </Scene>
      {/* arrows bounce off shields */}
      <Scene t0={c2} t1={c3} set={{ ...FIELD, ...FULL, hold: 1 }} anims={{ arrow: [[K("bounce") - 0.4, 0], [K("shields") + 0.4, 0.98]], ...cam(c2, c3, { ang: [-1.0, -1.25], dist: [4.2, 3.6], h: [0.6, 0.5], tx: 9.4, ty: 0.9, tz: 0.6, lens: 1.15 }) }} />
      {/* make the bow stronger */}
      <Scene t0={c3} t1={c4} set={{ ...BENCH, bow: 1 }} anims={{ thick: [[K("stronger") - 0.4, 0], [K("stronger") + 0.4, 1]], ...cam(c3, c4, { ang: [0.4, 0.15], dist: [1.5, 1.2], h: [0.8, 0.6], tx: 0.05, ty: 0.7, tz: 0, lens: 1.25 }) }} />
      {/* too stiff: the string barely twitches */}
      <Scene t0={c4} t1={c5} set={{ ...BENCH, bow: 1, thick: 1, pose: 1 }} anims={{ wob: [[kNo - 0.2, 0], [kNo, 1], [c5 - 0.3, 1], [c5, 0]], ...cam(c4, c5, { ang: [-0.5, -0.3], dist: [1.1, 0.9], h: [0.5, 0.45], tx: 0.0, ty: 0.7, tz: 0, lens: 1.3 }) }} />
      {/* mount the bow across a wooden stock */}
      <Scene t0={c5} t1={c6} set={{ ...BENCH, bow: 1, thick: 1 }} anims={{ stock: [[K("wooden") - 0.3, 0], [K("stock") + 0.3, 1]], ...cam(c5, c6, { ang: [0.7, 0.4], dist: [2.0, 1.7], h: [1.0, 0.9], tx: -0.2, ty: 0.7, tz: 0, lens: 1.2 }) }} />
      {/* groove, slider, channel for the bolt */}
      <Scene t0={c6} t1={c7} set={{ ...BENCH, stock: 1, bow: 1, thick: 1 }} anims={{ groove: [[K("groove") - 0.1, 0], [K("groove") + 0.4, 1]], slide: [[K("slider") - 0.2, 0], [K("slider") + 0.4, 1]], bolt: [[K("bolt", 0) - 0.4, 0], [K("bolt", 0) + 0.1, 1], [c7 - 0.1, 1], [c7, 0]], ...cam(c6, c7, { ang: [-0.3, 0.1], dist: [1.8, 1.5], h: [1.1, 0.95], tx: [-0.2, -0.05], ty: 0.7, tz: 0, lens: 1.3 }) }} />
      {/* an iron claw at the back of the slider */}
      <Scene t0={c7} t1={c8} set={{ ...BENCH, stock: 1, groove: 1, slide: 1, bow: 1, thick: 1 }} anims={{ claw: [[K("iron claw") - 0.1, 0], [K("iron claw") + 0.4, 1]], ...cam(c7, c8, { ang: [0.9, 0.6], dist: [0.7, 0.55], h: [0.3, 0.25], tx: 0.0, ty: 0.71, tz: 0, lens: 1.3 }) }} />
      {/* it grabs the string, a trigger locks it */}
      <Scene t0={c8} t1={c9} set={{ ...BENCH, stock: 1, groove: 1, slide: 1, claw: 1, bow: 1, thick: 1 }} anims={{ trig: [[K("trigger") - 0.1, 0], [K("locks") + 0.2, 1]], ...cam(c8, c9, { ang: [-0.6, -0.9], dist: [0.8, 0.7], h: [0.35, 0.3], tx: 0.0, ty: 0.7, tz: 0, lens: 1.3 }) }} />
      {/* how do you pull it back? the belly rest arrives */}
      <Scene t0={c9} t1={c10} set={{ ...BENCH, ...NORAT, rest: 0, trig: 1, pose: 1 }} anims={{ rest: [[kBelly - 0.1, 0], [kBelly + 0.5, 1]], ...cam(c9, c10, { ang: [-0.8, -1.1], dist: [1.6, 1.2], h: [0.6, 0.5], tx: -0.45, ty: 0.7, tz: 0, lens: 1.25 }) }} />
      {/* plant the front on the ground, lean in, push down */}
      <Scene t0={c10} t1={c11} set={{ ...FIELD, ...NORAT, hold: 0, trig: 1 }} anims={{ pose: [[kLean - 0.2, 0], [kLean + 0.3, 1]], draw: [[kPush - 0.1, 0], [c11 + 0.2, 0.45]], ...cam(c10, c11, { ang: [-0.2, 0.15], dist: [3.4, 2.9], h: [0.7, 0.6], tx: 0.0, ty: 0.5, tz: 0, lens: 1.2 }) }} />
      {/* the stock slides forward, the string bends the bow */}
      <Scene t0={c11} t1={c12} set={{ ...FIELD, ...NORAT, hold: 0, trig: 1, pose: 1 }} anims={{ draw: [[c11, 0.45], [c12 - 0.2, 1]], ...cam(c11, c12, { ang: [0.25, 0.45], dist: [1.6, 1.4], h: [0.5, 0.45], tx: 0.25, ty: 0.35, tz: 0, lens: 1.25 }) }} />
      {/* stop pushing: the slider snaps back */}
      <Scene t0={c12} t1={c13} set={{ ...FIELD, ...NORAT, hold: 0, trig: 1 }} anims={{ pose: [[K("stop") - 0.1, 1], [K("stop") + 0.2, 0]], draw: [[kSnap - 0.1, 1], [kSnap + 0.15, 0]], ...cam(c12, c13, { ang: [-0.3, -0.1], dist: [2.6, 2.8], h: [0.6, 0.7], tx: 0.0, ty: 0.5, tz: 0, lens: 1.2 }) }} />
      {/* toothed bars and a pawl that clicks into every tooth */}
      <Scene t0={c13} t1={c14} set={{ ...BENCH, ...NORAT, trig: 1 }} anims={{ rat: [[K("toothed") - 0.1, 0], [K("bars") + 0.4, 1]], draw: [[c13, 0], ...steps], ...cam(c13, c14, { ang: [0.5, 0.75], dist: [1.0, 0.8], h: [0.55, 0.45], tx: [-0.15, -0.3], ty: 0.7, tz: 0, lens: 1.3 }) }} />
      {/* this is a ratchet */}
      <Scene t0={c14} t1={c15} set={{ ...BENCH, ...FULL, trig: 1, draw: 1 }} anims={{ ...cam(c14, c15, { ang: [-0.5, -0.3], dist: [0.55, 0.45], h: [0.22, 0.2], tx: -0.35, ty: 0.71, tz: 0, lens: 1.3 }) }}>
        <Label s={c14} t0={K("ratchet")} t1={c15} text="RATCHET" />
      </Scene>
      {/* drop in a bolt, aim, pull the trigger */}
      <Scene t0={c15} t1={c16} set={{ ...FIELD, ...FULL, hold: 1, draw: 1 }} anims={{ bolt: [[kBolt + 0.1, 0], [kBolt + 0.5, 1]], trig: [[kTrig + 0.2, 1], [kTrig + 0.4, 0]], fire: [[kTrig + 0.3, 0], [kTrig + 0.4, 1]], fly: [[kTrig + 0.35, 0], [c16, 1]], ...cam(c15, c16, { ang: [-0.6, -0.9], dist: [1.8, 2.2], h: [0.5, 0.45], tx: [0.2, 0.6], ty: 0.85, tz: 0, lens: 1.2 }) }} />
      {/* this is a belly bow */}
      <Scene t0={c16} t1={c17} set={{ ...FIELD, ...FULL, hold: 1, draw: 1, bolt: 1 }} anims={{ ...cam(c16, c17, { ang: [0.9, 0.6], dist: [2.4, 2.1], h: [0.5, 0.4], tx: 0.1, ty: 0.8, tz: 0, lens: 1.2 }) }}>
        <Label s={c16} t0={K("belly bow")} t1={c17} text="BELLY BOW" />
      </Scene>
      {/* builders kept making it bigger: the road to the ballista */}
      <Scene t0={c17} t1={c18} set={{ site: 2, ground: 0, ...FULL, draw: 1, bolt: 1 }} anims={{ big: [[K("bigger") - 0.4, 0], [K("ballista") + 0.2, 1]], ...cam(c17, c18, { ang: [0.9, 0.6], dist: [3.2, 6.5], h: [0.6, 1.2], tx: [0.3, 0.9], ty: [0.8, 1.6], tz: 0, lens: 1.15 }) }} />
      {/* congratulations */}
      <Scene t0={c18} t1={DUR} set={{ ...FIELD, ...FULL, hold: 1, draw: 1, bolt: 1 }} anims={{ ...cam(c18, DUR, { ang: [-0.7, 0.7], dist: [2.6, 3.0], h: [0.7, 0.9], tx: 0.1, ty: 0.75, tz: 0, lens: 1.2 }) }}>
        <Label s={c18} t0={K("gastraphetes")} t1={DUR} text="GASTRAPHETES" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
