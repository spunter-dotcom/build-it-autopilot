// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 64.6; // voice ends 63.10 s + 1.5

const def = { site: 0, cut: 0, dig: 0, earth: 0, slump: 0, stone: 0, beams: 0, pipe: 0, air: 0, door: 0, dopen: 0, crop: 0, pileat: 0, rot: 0, bins: 0, sand: 0, apples: 0, man: 0, mx: 0, mz: 0, work: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// finished cellar shell
const F = { dig: 1, stone: 1, beams: 1, earth: 1, pipe: 1 };
// inside view through the section cut, camera on +x
const IN = { cut: 1, ty: 1.1, tz: -2.0 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("your harvest"), c2 = C("but leave"), c3 = C("so you dig"), c3b = C("deep enough"), c4 = C("but dirt"),
    c5 = C("so you line"), c6 = C("then you lay"), c7 = C("this is an earth"), c8 = C("it blocks"), c9 = C("but a sealed"),
    c10 = C("so you push"), c11 = C("stale air"), c12 = C("this is an air"), c13 = C("inside you build"),
    c14 = C("carrots go"), c15 = C("but your apples"), c16 = C("then you hang"), c17 = C("now it stays"),
    c18 = C("one town"), c19 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished cellar in a snowy hillside at dusk */}
      <Scene t0={0} t1={c1} set={{ ...F, door: 1, air: 1, ground: 5, night: 0.35 }} anims={{ ang: [[0, 0.6], [c1, 0.3]], dist: [[0, 17], [c1, 13]], h: [[0, 4], [c1, 3]], ty: [[0, 1.8], [c1, 1.8]], tz: [[0, -0.5], [c1, -0.5]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* the harvest piles up by the barn */}
      <Scene t0={c1} t1={c2} set={{ pileat: 0 }} anims={{ crop: [[K("potatoes"), 0], [K("potatoes") + 0.8, 1]], ang: [[c1, 0.9], [c2, 0.5]], dist: [[c1, 9], [c2, 7]], h: [[c1, 2.5], [c2, 2]], tx: [[c1, -9.0], [c2, -9.0]], ty: [[c1, 0.8], [c2, 0.8]], tz: [[c1, 6.2], [c2, 6.2]], lens: [[c1, 1.05], [c2, 1.05]] }} />
      {/* frost turns them to mush */}
      <Scene t0={c2} t1={c3} set={{ crop: 1, pileat: 0, ground: 5, night: 0.25 }} anims={{ rot: [[K("frost"), 0], [c3 - 0.3, 1]], ang: [[c2, 0.2], [c3, 0.45]], dist: [[c2, 5], [c3, 4]], h: [[c2, 1.8], [c3, 1.5]], tx: [[c2, -8.5], [c3, -8.5]], ty: [[c2, 0.3], [c3, 0.3]], tz: [[c2, 7.5], [c3, 7.5]], lens: [[c2, 1.2], [c3, 1.2]] }} />
      {/* dig into the hillside */}
      <Scene t0={c3} t1={c3b} set={{ man: 1, mx: 0.6 }} anims={{ dig: [[c3, 0], [c3b, 0.45]], mz: [[c3, 3.0], [c3b, 1.0]], work: [[c3, 0], [c3 + 0.4, 1], [c3 + 0.8, 0], [c3 + 1.2, 1], [c3 + 1.6, 0], [c3b, 1]], ang: [[c3, 0.7], [c3b, 0.5]], dist: [[c3, 16], [c3b, 13]], h: [[c3, 4], [c3b, 3.5]], ty: [[c3, 1.5], [c3b, 1.5]], tz: [[c3, 0], [c3b, 0]], lens: [[c3, 1.0], [c3b, 1.0]] }} />
      <Scene t0={c3b} t1={c4} set={{ man: 1, mx: 0.6 }} anims={{ dig: [[c3b, 0.45], [c4 - 0.3, 1]], mz: [[c3b, 1.0], [c4, -3.0]], work: [[c3b, 1], [c3b + 0.4, 0], [c3b + 0.8, 1], [c3b + 1.2, 0], [c3b + 1.6, 1], [c4, 0]], ang: [[c3b, -0.3], [c4, -0.1]], dist: [[c3b, 9], [c4, 7.5]], h: [[c3b, 4.5], [c4, 4.0]], ty: [[c3b, 0.8], [c4, 0.8]], tz: [[c3b, -1.0], [c4, -1.5]], lens: [[c3b, 1.0], [c4, 1.0]] }} />
      {/* dirt walls slump */}
      <Scene t0={c4} t1={c5} set={{ dig: 1 }} anims={{ slump: [[K("slump"), 0], [c5 - 0.2, 1]], ang: [[c4, 0.25], [c5, 0.1]], dist: [[c4, 7], [c5, 6]], h: [[c4, 2.6], [c5, 2.4]], ty: [[c4, 0.8], [c5, 0.8]], tz: [[c4, -2.0], [c5, -2.0]], lens: [[c4, 1.05], [c5, 1.05]] }} />
      {/* line them with stone */}
      <Scene t0={c5} t1={c6} set={{ dig: 1 }} anims={{ slump: [[c5, 1], [c5 + 0.4, 0]], stone: [[c5 + 0.3, 0], [c6 - 0.3, 1]], ang: [[c5, -0.35], [c6, -0.15]], dist: [[c5, 9], [c6, 8]], h: [[c5, 4.5], [c6, 4.0]], ty: [[c5, 1.0], [c6, 1.0]], tz: [[c5, -2.0], [c6, -2.0]], lens: [[c5, 1.0], [c6, 1.0]] }} />
      {/* beams across the top, earth piled back over */}
      <Scene t0={c6} t1={c7} set={{ dig: 1, stone: 1 }} anims={{ beams: [[K("timber"), 0], [K("pile") - 0.1, 1]], earth: [[K("pile"), 0], [c7, 1]], ang: [[c6, 0.6], [c7, 0.8]], dist: [[c6, 11], [c7, 10]], h: [[c6, 5.5], [c7, 5.0]], ty: [[c6, 1.8], [c7, 1.8]], tz: [[c6, -2.0], [c7, -2.0]], lens: [[c6, 1.0], [c7, 1.0]] }} />
      {/* this is an earth roof: section */}
      <Scene t0={c7} t1={c8} set={{ ...F, ...IN }} anims={{ ang: [[c7, 1.35], [c8, 1.5]], dist: [[c7, 8.5], [c8, 7.5]], h: [[c7, 2.0], [c8, 1.8]], ty: [[c7, 2.0], [c8, 2.0]], lens: [[c7, 1.0], [c8, 1.0]] }}>
        <Label s={c7} t0={K("earth roof")} t1={c8} text="EARTH ROOF" />
      </Scene>
      {/* winter cold and summer heat */}
      <Scene t0={c8} t1={c9} set={{ ...F }} anims={{ ground: [[c8, 5], [K("summer") - 0.05, 5], [K("summer"), 0]], night: [[c8, 0.3], [K("summer") - 0.05, 0.3], [K("summer"), 0]], ang: [[c8, -0.5], [c9, -0.2]], dist: [[c8, 15], [c9, 13]], h: [[c8, 3.5], [c9, 3]], ty: [[c8, 1.8], [c9, 1.8]], tz: [[c8, -1], [c9, -1]], lens: [[c8, 1.0], [c9, 1.0]] }} />
      {/* a sealed room sweats, crops rot */}
      <Scene t0={c9} t1={c10} set={{ ...F, ...IN, crop: 1, pileat: 1 }} anims={{ rot: [[K("sweats"), 0], [c10 - 0.2, 1]], ang: [[c9, 1.75], [c10, 1.6]], dist: [[c9, 6.5], [c10, 5.5]], h: [[c9, 1.2], [c10, 1.0]], ty: [[c9, 0.8], [c10, 0.8]], tz: [[c9, -2.3], [c10, -2.3]], lens: [[c9, 1.05], [c10, 1.05]] }} />
      {/* push a pipe up through the roof */}
      <Scene t0={c10} t1={c11} set={{ dig: 1, stone: 1, beams: 1, earth: 1, ...IN }} anims={{ pipe: [[K("pipe"), 0], [c11 - 0.2, 1]], ang: [[c10, 1.3], [c11, 1.45]], dist: [[c10, 8], [c11, 7.5]], h: [[c10, 1.0], [c11, 1.4]], ty: [[c10, 2.6], [c11, 2.8]], tz: [[c10, -3.5], [c11, -3.5]], lens: [[c10, 1.0], [c11, 1.0]] }} />
      {/* stale air out the top, cool night air in by the door */}
      <Scene t0={c11} t1={c12} set={{ ...F, ...IN, air: 1, night: 0.5 }} anims={{ ang: [[c11, 1.15], [c12, 1.35]], dist: [[c11, 11], [c12, 10]], h: [[c11, 2.0], [c12, 1.6]], ty: [[c11, 2.0], [c12, 2.0]], tz: [[c11, -1.0], [c12, -1.0]], lens: [[c11, 1.0], [c12, 1.0]] }} />
      {/* this is an air vent */}
      <Scene t0={c12} t1={c13} set={{ ...F, air: 1, night: 0.5 }} anims={{ ang: [[c12, 0.6], [c13, 0.8]], dist: [[c12, 4.5], [c13, 4.0]], h: [[c12, 0.6], [c13, 0.5]], tx: [[c12, 0.9], [c13, 0.9]], ty: [[c12, 4.4], [c13, 4.4]], tz: [[c12, -4.0], [c13, -4.0]], lens: [[c12, 1.1], [c13, 1.1]] }}>
        <Label s={c12} t0={K("air vent")} t1={c13} text="AIR VENT" />
      </Scene>
      {/* wooden bins */}
      <Scene t0={c13} t1={c14} set={{ ...F, ...IN }} anims={{ bins: [[K("bins") - 0.6, 0], [K("bins") + 0.3, 1]], ang: [[c13, 1.6], [c14, 1.45]], dist: [[c13, 6.5], [c14, 6]], h: [[c13, 1.6], [c14, 1.4]], ty: [[c13, 0.6], [c14, 0.6]], tz: [[c13, -2.0], [c14, -2.0]], lens: [[c13, 1.05], [c14, 1.05]] }} />
      {/* carrots in damp sand */}
      <Scene t0={c14} t1={c15} set={{ ...F, ...IN, bins: 1 }} anims={{ sand: [[c14 + 0.2, 0], [K("sand"), 1]], ang: [[c14, 1.25], [c15, 1.1]], dist: [[c14, 3.2], [c15, 2.8]], h: [[c14, 1.2], [c15, 1.0]], tx: [[c14, -1.1], [c15, -1.1]], ty: [[c14, 0.4], [c15, 0.4]], tz: [[c14, -4.0], [c15, -4.0]], lens: [[c14, 1.2], [c15, 1.2]] }} />
      {/* apples on their own shelf */}
      <Scene t0={c15} t1={c16} set={{ ...F, ...IN, bins: 1, sand: 1 }} anims={{ apples: [[K("own shelf") - 0.8, 0], [K("own shelf"), 1]], ang: [[c15, 1.9], [c16, 2.1]], dist: [[c15, 5.5], [c16, 5.0]], h: [[c15, 1.2], [c16, 1.0]], tx: [[c15, 0.4], [c16, 0.4]], ty: [[c15, 1.1], [c16, 1.1]], tz: [[c15, -0.8], [c16, -0.8]], lens: [[c15, 1.05], [c16, 1.05]] }} />
      {/* hang a heavy door */}
      <Scene t0={c16} t1={c17} set={{ ...F }} anims={{ door: [[K("heavy door") - 0.5, 0], [K("heavy door") + 0.3, 1]], ang: [[c16, 0.3], [c17, 0.15]], dist: [[c16, 6.5], [c17, 5.5]], h: [[c16, 0.8], [c17, 0.6]], ty: [[c16, 1.3], [c17, 1.3]], tz: [[c16, 0.6], [c17, 0.6]], lens: [[c16, 1.1], [c17, 1.1]] }} />
      {/* just above freezing, and damp */}
      <Scene t0={c17} t1={c18} set={{ ...F, ...IN, bins: 1, sand: 1, apples: 1, door: 1, ground: 5, night: 0.2 }} anims={{ ang: [[c17, 1.2], [c18, 1.5]], dist: [[c17, 9], [c18, 8]], h: [[c17, 1.6], [c18, 1.3]], ty: [[c17, 1.4], [c18, 1.4]], lens: [[c17, 1.0], [c18, 1.0]] }}>
        <Card s={c17} t0={K("just above") } t1={c18} title="32–40°F" sub="85–95% HUMIDITY" />
      </Scene>
      {/* Elliston, Newfoundland */}
      <Scene t0={c18} t1={c19} set={{ ...F, door: 1, night: 0.15 }} anims={{ ang: [[c18, -0.7], [c19, -0.4]], dist: [[c18, 22], [c19, 18]], h: [[c18, 6], [c19, 5]], ty: [[c18, 1.5], [c19, 1.5]], tz: [[c18, -1], [c19, -1]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("newfoundland")} t1={c19} title="~130 ROOT CELLARS" sub="ELLISTON, NEWFOUNDLAND" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c19} t1={DUR} set={{ ...F, door: 1, air: 1 }} anims={{ ang: [[c19, 0.5], [DUR, -0.3]], dist: [[c19, 12], [DUR, 14]], h: [[c19, 2.5], [DUR, 3.5]], ty: [[c19, 1.6], [DUR, 1.6]], tz: [[c19, -0.5], [DUR, -0.5]], lens: [[c19, 1.0], [DUR, 1.0]] }}>
        <Label s={c19} t0={K("root cellar")} t1={DUR} text="ROOT CELLAR" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
