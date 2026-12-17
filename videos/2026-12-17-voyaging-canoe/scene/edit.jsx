// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 68.7; // voice 67.24 s + 1.5

const def = { site: 0, ship: 0, log: 0, hollow: 0, hull2: 0, roll: 0, beams: 0, lash: 0, flex: 0, deck: 0, mast: 0, sail: 0, paddle: 0, crew: 0, wave: 0, work: 0, go: 0, yaw: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// finished canoe
const F = { ship: 1, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1, deck: 1, mast: 1, sail: 1, paddle: 1, crew: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you need a"), c2 = C("so you hollow"), c3 = C("but one narrow"), c4 = C("so you carve"),
    c5 = C("then you lay"), c6 = C("but you have no"), c7 = C("so you twist"), c8 = C("this is a lashing"),
    c9 = C("now the boat"), c10 = C("then you tie"), c11 = C("but you can't"), c12 = C("so you raise"),
    c13 = C("but the wind"), c14 = C("so you hold"), c15 = C("this is a steering"), c16 = C("but there are"),
    c17 = C("so you watch"), c18 = C("in 1976"), c19 = C("34 days"), c20 = C("more than"), c21 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished canoe under sail */}
      <Scene t0={0} t1={c1} set={{ site: 1, ...F, wave: 1 }} anims={{ go: [[0, 0], [c1, 3]], tx: [[0, 0], [c1, 3]], ang: [[0, 0.9], [c1, 0.5]], dist: [[0, 22], [c1, 19]], h: [[0, 3], [c1, 2]], ty: [[0, 3.2], [c1, 3.2]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* need: empty open ocean */}
      <Scene t0={c1} t1={c2} set={{ site: 1, ship: 0 }} anims={{ ang: [[c1, -0.6], [c2, 0.2]], dist: [[c1, 30], [c2, 26]], h: [[c1, 9], [c2, 5]], ty: [[c1, 2], [c2, 3]], lens: [[c1, 0.9], [c2, 0.9]] }} />
      {/* hollow a log */}
      <Scene t0={c2} t1={c3} set={{ site: 0, ground: 3 }} anims={{ log: [[c2, 0], [c2 + 0.9, 1]], hollow: [[c2 + 1.2, 0], [c3 - 0.3, 1]], work: [[c2, 0], [c2 + 1, 1], [c2 + 2, 0], [c3, 1]], ang: [[c2, 1.0], [c3, 0.75]], dist: [[c2, 12], [c3, 10]], h: [[c2, 7], [c3, 7.5]], ty: [[c2, 0.6], [c3, 0.6]], tz: [[c2, -1.8], [c3, -1.8]], lens: [[c2, 1.05], [c3, 1.05]] }} />
      {/* one hull rolls over */}
      <Scene t0={c3} t1={c4} set={{ site: 1, ship: 1, log: 1, hollow: 1 }} anims={{ roll: [[c3, 0], [c3 + 0.8, 0.25], [c3 + 1.5, -0.2], [c4, 1.5]], ang: [[c3, 1.3], [c4, 1.0]], dist: [[c3, 11], [c4, 9]], h: [[c3, 2], [c4, 2.5]], ty: [[c3, 0.5], [c4, 0.5]], tz: [[c3, -1.8], [c4, -1.8]], lens: [[c3, 1.05], [c4, 1.05]] }} />
      {/* second hull, side by side */}
      <Scene t0={c4} t1={c5} set={{ site: 0, ground: 3, log: 1, hollow: 1, work: 1 }} anims={{ hull2: [[c4 + 0.3, 0], [c4 + 1.5, 1]], ang: [[c4, 0.9], [c5, 0.6]], dist: [[c4, 17], [c5, 15]], h: [[c4, 7], [c5, 8]], ty: [[c4, 0.8], [c5, 0.8]], lens: [[c4, 1.0], [c5, 1.0]] }} />
      {/* straight poles across both hulls */}
      <Scene t0={c5} t1={c6} set={{ site: 0, ground: 3, log: 1, hollow: 1, hull2: 1 }} anims={{ beams: [[c5 + 0.2, 0], [c6 - 0.3, 1]], ang: [[c5, 0.4], [c6, 0.1]], dist: [[c5, 15], [c6, 14]], h: [[c5, 9], [c6, 10]], ty: [[c5, 1], [c6, 1]], lens: [[c5, 1.0], [c6, 1.0]] }} />
      {/* no nails: close on a bare joint */}
      <Scene t0={c6} t1={c7} set={{ site: 0, ground: 3, log: 1, hollow: 1, hull2: 1, beams: 1 }} anims={{ ang: [[c6, 0.6], [c7, 0.3]], dist: [[c6, 4.5], [c7, 3.6]], h: [[c6, 1.6], [c7, 1.4]], tx: [[c6, 0], [c7, 0]], ty: [[c6, 1.3], [c7, 1.3]], tz: [[c6, 1.8], [c7, 1.8]], lens: [[c6, 1.3], [c7, 1.3]] }} />
      {/* twist coconut fibre and tie every beam */}
      <Scene t0={c7} t1={c8} set={{ site: 0, ground: 3, log: 1, hollow: 1, hull2: 1, beams: 1, work: 1 }} anims={{ lash: [[c7 + 0.4, 0], [c8 - 0.4, 1]], ang: [[c7, -0.3], [c8, 0.35]], dist: [[c7, 11], [c8, 9]], h: [[c7, 4], [c8, 3.5]], ty: [[c7, 1.2], [c8, 1.2]], tz: [[c7, 1.2], [c8, 1.2]], lens: [[c7, 1.1], [c8, 1.1]] }} />
      {/* this is a lashing */}
      <Scene t0={c8} t1={c9} set={{ site: 0, ground: 3, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1 }} anims={{ ang: [[c8, 0.7], [c9, 0.45]], dist: [[c8, 3.4], [c9, 2.8]], h: [[c8, 1.2], [c9, 1.0]], tx: [[c8, 2.25], [c9, 2.25]], ty: [[c8, 1.3], [c9, 1.3]], tz: [[c8, 1.8], [c9, 1.8]], lens: [[c8, 1.3], [c9, 1.3]] }}>
        <Label s={c8} t0={K("lashing")} t1={c9} text="LASHING" />
      </Scene>
      {/* the boat flexes with the waves */}
      <Scene t0={c9} t1={c10} set={{ site: 1, ship: 1, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1, flex: 1 }} anims={{ ang: [[c9, 0.15], [c10, -0.1]], dist: [[c9, 14], [c10, 12]], h: [[c9, 0.8], [c10, 1.2]], ty: [[c9, 0.6], [c10, 0.6]], lens: [[c9, 1.05], [c10, 1.05]] }} />
      {/* planks for a deck */}
      <Scene t0={c10} t1={c11} set={{ site: 0, ground: 3, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1, work: 1 }} anims={{ deck: [[c10 + 0.3, 0], [c11 - 0.3, 1]], ang: [[c10, -0.5], [c11, -0.2]], dist: [[c10, 14], [c11, 12]], h: [[c10, 9], [c11, 8]], ty: [[c10, 1.3], [c11, 1.3]], lens: [[c10, 1.0], [c11, 1.0]] }} />
      {/* you can't paddle across an ocean */}
      <Scene t0={c11} t1={c12} set={{ site: 1, ship: 1, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1, deck: 1, crew: 1 }} anims={{ wave: [[c11, 0], [c11 + 0.6, 1], [c11 + 1.2, 0], [c12, 1]], ang: [[c11, 0.8], [c12, 1.1]], dist: [[c11, 26], [c12, 34]], h: [[c11, 8], [c12, 14]], ty: [[c11, 0.8], [c12, 0.8]], lens: [[c11, 1.0], [c12, 1.0]] }} />
      {/* two masts and pandanus sails */}
      <Scene t0={c12} t1={c13} set={{ site: 1, ship: 1, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1, deck: 1, crew: 1 }} anims={{ mast: [[c12 + 0.2, 0], [c12 + 1.2, 1]], sail: [[c12 + 1.6, 0], [c13 - 0.3, 1]], ang: [[c12, 0.5], [c13, 0.8]], dist: [[c12, 17], [c13, 20]], h: [[c12, 1.5], [c13, 2.5]], ty: [[c12, 3], [c13, 3.4]], lens: [[c12, 1.0], [c13, 1.0]] }} />
      {/* the wind shoves the bow off course */}
      <Scene t0={c13} t1={c14} set={{ site: 1, ship: 1, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1, deck: 1, crew: 1, mast: 1, sail: 1 }} anims={{ yaw: [[c13, 0], [c14, 0.6]], ang: [[c13, 0.3], [c14, 0.6]], dist: [[c13, 20], [c14, 18]], h: [[c13, 14], [c14, 13]], ty: [[c13, 1], [c14, 1]], lens: [[c13, 1.0], [c14, 1.0]] }} />
      {/* a long paddle against the side, near the back */}
      <Scene t0={c14} t1={c15} set={{ site: 1, ship: 1, log: 1, hollow: 1, hull2: 1, beams: 1, lash: 1, deck: 1, crew: 1, mast: 1, sail: 1 }} anims={{ paddle: [[c14 + 0.3, 0], [c14 + 1.3, 1]], yaw: [[c14, 0.6], [c15, 0]], ang: [[c14, -2.2], [c15, -2.5]], dist: [[c14, 13], [c15, 10]], h: [[c14, 3], [c15, 2.5]], tx: [[c14, -4], [c15, -5]], ty: [[c14, 1.5], [c15, 1.5]], tz: [[c14, -1.5], [c15, -1.5]], lens: [[c14, 1.05], [c15, 1.05]] }} />
      {/* this is a steering paddle */}
      <Scene t0={c15} t1={c16} set={{ site: 1, ship: 1, ...F }} anims={{ ang: [[c15, -2.0], [c16, -1.7]], dist: [[c15, 6.5], [c16, 5.5]], h: [[c15, 0.6], [c16, 0.8]], tx: [[c15, -7.2], [c16, -7.2]], ty: [[c15, 1.0], [c16, 1.0]], tz: [[c15, -2.4], [c16, -2.4]], lens: [[c15, 1.2], [c16, 1.2]] }}>
        <Label s={c15} t0={K("steering")} t1={c16} text="STEERING PADDLE" />
      </Scene>
      {/* no maps, no compass: tiny canoe on a huge sea at dusk */}
      <Scene t0={c16} t1={c17} set={{ site: 1, ...F }} anims={{ night: [[c16, 0.3], [c17, 0.7]], go: [[c16, 0], [c17, 2]], tx: [[c16, 0], [c17, 2]], ang: [[c16, 0.6], [c17, 0.9]], dist: [[c16, 60], [c17, 70]], h: [[c16, 30], [c17, 34]], ty: [[c16, 1], [c17, 1]], lens: [[c16, 1.0], [c17, 1.0]] }} />
      {/* watch where the stars rise */}
      <Scene t0={c17} t1={c18} set={{ site: 1, ...F, night: 1 }} anims={{ ang: [[c17, 2.6], [c18, 2.9]], dist: [[c17, 9], [c18, 8]], h: [[c17, -1.0], [c18, -1.5]], tx: [[c17, 3], [c18, 3]], ty: [[c17, 3.5], [c18, 4.0]], lens: [[c17, 0.95], [c18, 0.95]] }} />
      {/* 1976: Hawaii to Tahiti */}
      <Scene t0={c18} t1={c19} set={{ site: 1, ...F }} anims={{ go: [[c18, 0], [c19, 5]], tx: [[c18, 0], [c19, 5]], ang: [[c18, 1.4], [c19, 0.9]], dist: [[c18, 21], [c19, 19]], h: [[c18, 2.5], [c19, 3]], ty: [[c18, 3.2], [c19, 3.2]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("1976")} t1={c19} title="1976" sub="HAWAII TO TAHITI" />
      </Scene>
      <Scene t0={c19} t1={c20} set={{ site: 1, ...F, wave: 1 }} anims={{ go: [[c19, 5], [c20, 9]], tx: [[c19, 5], [c20, 9]], ang: [[c19, -0.6], [c20, -1.0]], dist: [[c19, 18], [c20, 16]], h: [[c19, 4], [c20, 3]], ty: [[c19, 3], [c20, 3]], lens: [[c19, 1.0], [c20, 1.0]] }}>
        <Card s={c19} t0={K("34 days")} t1={c20} title="34 DAYS" sub="NO INSTRUMENTS" />
      </Scene>
      {/* the crowd at Tahiti */}
      <Scene t0={c20} t1={c21} set={{ site: 2, ground: 3, ...F, wave: 1 }} anims={{ go: [[c20, -8], [c21, -2]], ang: [[c20, 0.5], [c21, 0.2]], dist: [[c20, 26], [c21, 22]], h: [[c20, 7], [c21, 6]], tx: [[c20, -2], [c21, 0]], ty: [[c20, 1.5], [c21, 1.5]], tz: [[c20, -2], [c21, -2]], lens: [[c20, 1.0], [c21, 1.0]] }}>
        <Card s={c20} t0={K("17000")} t1={c21} title="17,000+" sub="CAME TO GREET IT" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c21} t1={DUR} set={{ site: 1, ...F, wave: 1 }} anims={{ go: [[c21, 0], [DUR, 4]], tx: [[c21, 0], [DUR, 4]], ang: [[c21, -0.4], [DUR, 0.7]], dist: [[c21, 20], [DUR, 22]], h: [[c21, 2], [DUR, 4]], ty: [[c21, 3.3], [DUR, 3.3]], lens: [[c21, 1.0], [DUR, 1.0]] }}>
        <Label s={c21} t0={K("double")} t1={DUR} text="VOYAGING CANOE" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
