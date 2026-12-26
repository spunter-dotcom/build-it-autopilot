// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 69.4; // voice 67.87 s + 1.5

const def = { site: 0, walls: 1, holes: 0, beams: 0, floor: 0, gaps: 0, gal: 0, open: 0, stone: 0, tower: 0, def: 0, lean: 0, in: 0, work: 0, rocks: 0, arch: 0, arrow: 0, att: 0, pile: 0, fire: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// finished wooden hoarding
const F = { holes: 1, beams: 1, floor: 1, gaps: 1, gal: 1 };
// camera helper: a = orbit angle, d = distance, h = height above target, t = [tx, ty, tz], lens
const cam = (t0, t1, a, d, h, t, lens = 1.05) => ({
  ang: [[t0, a[0]], [t1, a[1]]], dist: [[t0, d[0]], [t1, d[1]]], h: [[t0, h[0]], [t1, h[1]]],
  tx: [[t0, t[0]], [t1, t[0]]], ty: [[t0, t[1]], [t1, t[1]]], tz: [[t0, t[2]], [t1, t[2]]], lens: [[t0, lens], [t1, lens]],
});
const wk = (t0, t1, step = 0.5) => { const k = []; let v = 0; for (let t = t0; t < t1; t += step) { k.push([t, v]); v = 1 - v; } return k; };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("your wall"), c2 = C("so you build"), c3 = C("but to shoot"), c4 = C("and archers"),
    c5 = C("so when you"), c6 = C("this is a putlog"), c7 = C("when war comes"), c8 = C("then you lay"),
    c9 = C("this is a hoarding"), c10 = C("now you stand"), c11 = C("but you still"), c12 = C("so you leave"),
    c13 = C("rocks dropped"), c14 = C("when peace"), c15 = C("but wood"), c16 = C("so later"),
    c17 = C("the castle at"), c18 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: attackers at the foot of the wall, a defender above */}
      <Scene t0={0} t1={c1} set={{ att: 1, def: 1 }} anims={{ work: wk(0, c1), ...cam(0, c1, [0.6, 0.4], [24, 21], [-3, -2.5], [0.5, 6, 2], 1.0) }} />
      {/* the wall rises, tall and thick */}
      <Scene t0={c1} t1={c2} set={{}} anims={{ walls: [[c1, 0], [c2 - 0.2, 1]], ...cam(c1, c2, [-0.6, -0.4], [34, 30], [8, 6], [0, 5, 0], 1.0) }} />
      {/* walkway behind the parapet */}
      <Scene t0={c2} t1={c3} set={{ def: 1 }} anims={{ ...cam(c2, c3, [-2.3, -2.6], [9, 7.5], [3, 2.5], [0, 8.5, 0.3]) }} />
      {/* lean out over the edge */}
      <Scene t0={c3} t1={c4} set={{ def: 1 }} anims={{ lean: [[K("lean"), 0], [K("edge"), 1]], ...cam(c3, c4, [0.75, 0.55], [9, 8], [1.2, 0.8], [0, 8.6, 1.0]) }} />
      {/* an archer below picks him off */}
      <Scene t0={c4} t1={c5} set={{ def: 1, lean: 1, arch: 1 }} anims={{ arrow: [[c4 + 0.4, 0], [c4 + 1.5, 1]], ...cam(c4, c5, [0.35, 0.2], [13, 11], [0.5, 1], [1, 4.5, 4.5]) }} />
      {/* square holes left in the stone */}
      <Scene t0={c5} t1={c6} set={{}} anims={{ holes: [[K("square"), 0], [c6 - 0.3, 1]], ...cam(c5, c6, [-0.35, -0.1], [12, 10], [0, 0], [0, 7.6, 1.2]) }} />
      {/* this is a putlog hole: close-up */}
      <Scene t0={c6} t1={c7} set={{ holes: 1 }} anims={{ ...cam(c6, c7, [0.45, 0.3], [5.5, 4.6], [0.6, 0.4], [0.8, 7.9, 1.2], 1.2) }}>
        <Label s={c6} t0={K("putlog")} t1={c7} text="PUTLOG HOLE" />
      </Scene>
      {/* beams slide through */}
      <Scene t0={c7} t1={c8} set={{ holes: 1 }} anims={{ beams: [[K("slide"), 0], [K("sticks") + 0.6, 1]], ...cam(c7, c8, [0.95, 0.75], [10, 9], [1.5, 1], [-1, 7.6, 1.8]) }} />
      {/* planks, then the gallery */}
      <Scene t0={c8} t1={c9} set={{ holes: 1, beams: 1, gaps: 0 }} anims={{ floor: [[K("planks"), 0], [K("beams") + 0.3, 1]], gal: [[K("build", 2) - 0.1, 0], [c9 - 0.3, 1]], ...cam(c8, c9, [-0.7, -0.45], [16, 14], [3, 2], [0, 8.4, 2]) }} />
      {/* this is a hoarding: hero */}
      <Scene t0={c9} t1={c10} set={{ ...F, gaps: 0, def: 0 }} anims={{ ...cam(c9, c10, [0.5, 0.35], [17, 15], [-2.5, -2], [0, 8.5, 2]) }}>
        <Label s={c9} t0={K("hoarding")} t1={c10} text="HOARDING" />
      </Scene>
      {/* standing out beyond the wall: look along the gallery */}
      <Scene t0={c10} t1={c11} set={{ ...F, gaps: 0, open: 1, in: 1 }} anims={{ work: wk(c10, c11, 0.7), ...cam(c10, c11, [1.5708, 1.5708], [3.6, 3.0], [0.35, 0.25], [4, 8.7, 2.1], 1.0) }} />
      {/* still need to see straight down */}
      <Scene t0={c11} t1={c12} set={{ ...F, gaps: 0, att: 1 }} anims={{ work: wk(c11, c12), ...cam(c11, c12, [0.35, 0.2], [8, 7], [-5.5, -5.5], [0.5, 7.2, 3]) }} />
      {/* gaps in the floor: from below */}
      <Scene t0={c12} t1={c13} set={{ ...F }} anims={{ gaps: [[K("gaps"), 0], [K("floor") + 0.2, 1]], ...cam(c12, c13, [-0.2, 0.05], [6.5, 5.5], [-5.8, -5.5], [0, 7.4, 2.8]) }} />
      {/* rocks land on climbers and diggers */}
      <Scene t0={c13} t1={c14} set={{ ...F, att: 1, in: 1, rocks: 1 }} anims={{ work: wk(c13, c14), ...cam(c13, c14, [0.95, 0.75], [15, 13], [-1, -0.5], [0.5, 4.5, 2.5]) }} />
      {/* peace: take it apart and stack the pieces */}
      <Scene t0={c14} t1={c15} set={{ holes: 1, gaps: 1 }} anims={{ gal: [[K("take"), 1], [K("apart") + 0.2, 0]], floor: [[K("apart"), 1], [K("store"), 0]], beams: [[K("store") - 0.2, 1], [K("pieces"), 0]], pile: [[K("store"), 0], [K("next"), 1]], ...cam(c14, c15, [-0.35, -0.2], [20, 18], [3, 2.5], [2, 5, 3]) }} />
      {/* wood can burn */}
      <Scene t0={c15} t1={c16} set={{ ...F, night: 0.3 }} anims={{ fire: [[c15, 0], [K("burn"), 1]], ...cam(c15, c16, [0.3, 0.15], [12, 10.5], [0, -0.5], [0, 8.8, 2.5]) }} />
      {/* the same idea in stone */}
      <Scene t0={c16} t1={c17} set={{ holes: 0 }} anims={{ stone: [[K("copied"), 0], [K("always"), 1]], ...cam(c16, c17, [0.7, 0.45], [12, 10], [-1.5, -1], [-1, 7.6, 1.5]) }} />
      {/* Carcassonne */}
      <Scene t0={c17} t1={c18} set={{ ...F, gaps: 0, tower: 1 }} anims={{ ...cam(c17, c18, [-0.5, -0.38], [30, 27], [4, 3], [-5, 9, 1], 1.0) }}>
        <Card s={c17} t0={K("carcassonne")} t1={c18} title="CARCASSONNE" sub="FRANCE · 52 TOWERS" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c18} t1={DUR} set={{ ...F, gaps: 0, tower: 1 }} anims={{ ...cam(c18, DUR, [0.35, 0.8], [21, 19], [-1, 1], [5, 9.5, 1.5], 1.0) }}>
        <Label s={c18} t0={K("hoarding", 1)} t1={DUR} text="HOARDING" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
