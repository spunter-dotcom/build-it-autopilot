// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 72.4; // voice ends 71.1 s + 1.3

const def = { site: 0, ship: 0, shell: 0, gap: 0, lash: 0, leak: 0, beams: 0, deck: 0, cabin: 0, oars: 0, steer: 0, go: 0,
  saw: 0, lock: 0, tenon: 0, work: 0, logs: 0, pit: 0, pieces: 0, blocks: 0, lift: 0, king: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// finished ship
const F = { ship: 1, shell: 1, lash: 1, beams: 1, deck: 1, cabin: 1, oars: 1, steer: 1 };
const H = { ship: 1, shell: 1, lash: 1 }; // sewn hull, nothing inside yet
const Y = { site: 0, ground: 3 };          // shipyard on the sand
const P = { site: 3, ground: 3, pit: 1 };  // boat pit by the pyramid

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("pharaoh khufu"), c2 = C("so you bring"), c3 = C("you saw it"), c4 = C("then you slide"),
    c5 = C("but tenons alone"), c6 = C("so you sew"), c6a = C("on the inside"), c6b = C("and lace grass"),
    c7 = C("this is a lashing"), c8 = C("but won't water"), c9 = C("put her in"), c10 = C("so now you"),
    c11 = C("the two at"), c12 = C("this is a steering"), c13 = C("but then the"), c14 = C("so you take"),
    c14a = C("and lay them"), c15 = C("you cover it"), c16 = C("about four and"), c17 = C("in 1954"),
    c18 = C("it takes more"), c19 = C("congratulations");
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: the finished ship rowing on the river */}
      <Scene t0={0} t1={c1} set={{ site: 1, ground: 3, ...F }} anims={{ go: [[0, -2], [c1, 2]], tx: [[0, -2], [c1, 2]], ang: [[0, 0.9], [c1, 0.5]], dist: [[0, 36], [c1, 30]], h: [[0, 5], [c1, 4]], ty: [[0, 2.5], [c1, 2.5]], lens: [[0, 1.0], [c1, 1.0]] }} />
      {/* Pharaoh Khufu by the Great Pyramid */}
      <Scene t0={c1} t1={c2} set={{ site: 3, ground: 3, king: 1 }} anims={{ ang: [[c1, 0.2], [c2, 0.05]], dist: [[c1, 16], [c2, 21]], h: [[c1, -2.6], [c2, -1.8]], tx: [[c1, -1], [c2, -3]], ty: [[c1, 4.2], [c2, 4.0]], tz: [[c1, -10], [c2, -10]], lens: [[c1, 0.8], [c2, 0.8]] }}>
        <Card s={c1} t0={K("pharaoh khufu")} t1={K("more than") - 0.1} title="C. 2500 BC" sub="PHARAOH KHUFU" />
        <Card s={c1} t0={K("more than")} t1={c2} title="40+ METRES" sub="LONG" />
      </Scene>
      {/* cedar of Lebanon: felled logs */}
      <Scene t0={c2} t1={c3} set={{ site: 2, ground: 0 }} anims={{ logs: [[c2 + 0.2, 0], [c3 - 0.3, 1]], work: [[c2, 0], [c2 + 0.8, 1], [c2 + 1.6, 0], [c3, 1]], ang: [[c2, 0.6], [c3, 0.3]], dist: [[c2, 14], [c3, 11]], h: [[c2, 2], [c3, 3]], ty: [[c2, 3], [c3, 1.5]], tz: [[c2, 1], [c3, 1]], lens: [[c2, 1.0], [c3, 1.0]] }}>
        <Card s={c2} t0={K("cedar")} t1={c3} title="CEDAR" sub="FROM LEBANON" />
      </Scene>
      {/* sawn planks stack up, two planks with locking edges slide together */}
      <Scene t0={c3} t1={c4} set={{ ...Y, work: 1 }} anims={{ saw: [[c3 + 0.1, 0], [c3 + 1.6, 1]], lock: [[K("lock") - 0.3, 0], [K("puzzle"), 1]], ang: [[c3, 0.5], [c4, 0.2]], dist: [[c3, 7.5], [c4, 5.5]], h: [[c3, 3.5], [c4, 3.2]], tx: [[c3, -4], [c4, -4]], ty: [[c3, 0.3], [c4, 0.2]], tz: [[c3, 8.4], [c4, 9]], lens: [[c3, 1.2], [c4, 1.25]] }} />
      {/* tenons drop into the seam */}
      <Scene t0={c4} t1={c5} set={{ ...Y, saw: 1, lock: 1 }} anims={{ tenon: [[c4 + 0.4, 0], [K("slots") + 0.3, 1]], ang: [[c4, -0.5], [c5, -0.2]], dist: [[c4, 4.5], [c5, 3.6]], h: [[c4, 2.6], [c5, 2.2]], tx: [[c4, -4], [c5, -4]], ty: [[c4, 0.2], [c5, 0.2]], tz: [[c4, 9], [c5, 9]], lens: [[c4, 1.3], [c5, 1.3]] }} />
      {/* the hull shell rises in the yard, seams gaping */}
      <Scene t0={c5} t1={c6} set={{ ...Y, ship: 1, saw: 1, lock: 1, tenon: 1, gap: 1 }} anims={{ shell: [[c5, 0.2], [c6 - 0.2, 1]], ang: [[c5, 0.8], [c6, 0.6]], dist: [[c5, 30], [c6, 26]], h: [[c5, 7], [c6, 8]], ty: [[c5, 1.5], [c6, 1.5]], lens: [[c5, 1.0], [c6, 1.0]] }} />
      {/* so you sew it */}
      <Scene t0={c6} t1={c6a} set={{ ...Y, ship: 1, shell: 1, saw: 1, lock: 1, tenon: 1, work: 1 }} anims={{ ang: [[c6, 0.3], [c6a, 0.1]], dist: [[c6, 16], [c6a, 13]], h: [[c6, 9], [c6a, 9]], ty: [[c6, 1.5], [c6a, 1.5]], lens: [[c6, 1.0], [c6a, 1.0]] }} />
      {/* looking down inside the hull: bare planks */}
      <Scene t0={c6a} t1={c6b} set={{ ...Y, ...H, lash: 0 }} anims={{ lash: [[c6a + 1.4, 0], [c6b, 0.25]], ang: [[c6a, 0.9], [c6b, 1.1]], dist: [[c6a, 7], [c6a + 3, 6]], h: [[c6a, 6], [c6b, 5.5]], tx: [[c6a, 2], [c6b, 2]], ty: [[c6a, 1.0], [c6b, 1.0]], lens: [[c6a, 1.1], [c6b, 1.1]] }} />
      {/* rope laced across, band after band */}
      <Scene t0={c6b} t1={c7} set={{ ...Y, ...H }} anims={{ lash: [[c6b, 0.25], [c7 - 0.2, 1]], ang: [[c6b, -0.5], [c7, -0.3]], dist: [[c6b, 11], [c7, 9]], h: [[c6b, 8], [c7, 7]], tx: [[c6b, -6], [c7, 4]], ty: [[c6b, 1.0], [c7, 1.0]], lens: [[c6b, 1.0], [c7, 1.0]] }} />
      {/* this is a lashing */}
      <Scene t0={c7} t1={c8} set={{ ...Y, ...H }} anims={{ ang: [[c7, 1.2], [c8, 1.0]], dist: [[c7, 4.5], [c8, 3.8]], h: [[c7, 3.5], [c8, 3.2]], tx: [[c7, 0.8], [c8, 0.8]], ty: [[c7, 1.2], [c8, 1.2]], tz: [[c7, -1.4], [c8, -1.4]], lens: [[c7, 1.3], [c8, 1.3]] }}>
        <Label s={c7} t0={K("lashing")} t1={c8} text="LASHING" />
      </Scene>
      {/* afloat: water seeps in through the seams */}
      <Scene t0={c8} t1={c9} set={{ site: 1, ground: 3, ...H, gap: 1 }} anims={{ leak: [[c8 + 0.3, 0], [c9, 0.6]], ang: [[c8, 0.7], [c9, 0.5]], dist: [[c8, 10], [c9, 8]], h: [[c8, 7], [c9, 6]], tx: [[c8, 2], [c9, 2]], ty: [[c8, -0.2], [c9, -0.2]], lens: [[c8, 1.1], [c9, 1.1]] }} />
      {/* wood swells, seams squeeze shut, water drains */}
      <Scene t0={c9} t1={c10} set={{ site: 1, ground: 3, ...H }} anims={{ gap: [[K("swells"), 1], [K("shut"), 0]], leak: [[c9, 0.6], [c10 - 0.3, 0]], ang: [[c9, 0.4], [c10, 0.9]], dist: [[c9, 22], [c10, 18]], h: [[c9, 5], [c10, 4]], ty: [[c9, 0.5], [c10, 0.5]], lens: [[c9, 1.0], [c10, 1.0]] }} />
      {/* beams, deck, cabin, oars */}
      <Scene t0={c10} t1={c11} set={{ ...Y, ...H, work: 1 }} anims={{ beams: [[c10 + 0.2, 0], [K("crossbeams") + 0.6, 1]], deck: [[K("crossbeams") + 0.6, 0], [K("a long cabin"), 1]], cabin: [[K("cabin") - 0.1, 0], [K("cabin") + 0.6, 1]], oars: [[K("12"), 0], [c11 - 0.2, 1]], ang: [[c10, 0.7], [c11, 0.4]], dist: [[c10, 24], [c11, 28]], h: [[c10, 12], [c11, 9]], ty: [[c10, 1.8], [c11, 1.8]], lens: [[c10, 1.0], [c11, 1.0]] }} />
      {/* the two at the back steer */}
      <Scene t0={c11} t1={c12} set={{ site: 1, ground: 3, ...F, steer: 0 }} anims={{ steer: [[c11 + 0.1, 0], [c11 + 1.0, 1]], ang: [[c11, -2.0], [c12, -2.2]], dist: [[c11, 18], [c12, 15]], h: [[c11, 4], [c12, 3.5]], tx: [[c11, -12], [c12, -13]], ty: [[c11, 1.5], [c12, 1.5]], lens: [[c11, 1.0], [c12, 1.0]] }} />
      {/* this is a steering oar */}
      <Scene t0={c12} t1={c13} set={{ site: 1, ground: 3, ...F }} anims={{ ang: [[c12, -1.2], [c13, -1.0]], dist: [[c12, 9], [c13, 8]], h: [[c12, 1.2], [c13, 1.0]], tx: [[c12, -17], [c13, -17]], ty: [[c12, 0.8], [c13, 0.8]], tz: [[c12, 3], [c13, 3]], lens: [[c12, 1.15], [c13, 1.15]] }}>
        <Label s={c12} t0={K("steering")} t1={c13} text="STEERING OAR" />
      </Scene>
      {/* the king dies: dusk at the pyramid */}
      <Scene t0={c13} t1={c14} set={{ ...P, night: 0.55 }} anims={{ ang: [[c13, 0.2], [c14, 0.05]], dist: [[c13, 150], [c14, 170]], h: [[c13, -10], [c14, 0]], ty: [[c13, 30], [c14, 30]], tx: [[c13, -40], [c14, -40]], tz: [[c13, -100], [c14, -100]], lens: [[c13, 1.0], [c14, 1.0]] }} />
      {/* taken apart: pieces fill the pit */}
      <Scene t0={c14} t1={c14a} set={P} anims={{ pieces: [[c14 + 0.3, 0], [c14a, 0.55]], ang: [[c14, 0.6], [c14a, 0.4]], dist: [[c14, 14], [c14a, 12]], h: [[c14, 8], [c14a, 7]], tx: [[c14, 6], [c14a, 6]], ty: [[c14, -1], [c14a, -1]], lens: [[c14, 1.0], [c14a, 1.0]] }}>
        <Card s={c14} t0={K("1224")} t1={c14a} title="1,224 PIECES" sub="TAKEN APART" />
      </Scene>
      <Scene t0={c14a} t1={c15} set={P} anims={{ pieces: [[c14a, 0.55], [c15 - 0.3, 1]], ang: [[c14a, -0.2], [c15, 0.1]], dist: [[c14a, 34], [c15, 40]], h: [[c14a, 9], [c15, 12]], ty: [[c14a, 4], [c15, 8]], tz: [[c14a, -6], [c15, -10]], lens: [[c14a, 1.0], [c15, 1.0]] }} />
      {/* forty limestone blocks */}
      <Scene t0={c15} t1={c16} set={{ ...P, pieces: 1 }} anims={{ blocks: [[c15 + 0.2, 0], [c16 - 0.2, 1]], ang: [[c15, 0.9], [c16, 0.7]], dist: [[c15, 26], [c16, 22]], h: [[c15, 10], [c16, 9]], ty: [[c15, 0], [c16, 0]], lens: [[c15, 1.0], [c16, 1.0]] }}>
        <Card s={c15} t0={K("40 limestone")} t1={c16} title="40 BLOCKS" sub="OF LIMESTONE" />
      </Scene>
      {/* thousands of years pass */}
      <Scene t0={c16} t1={c17} set={{ ...P, pieces: 1, blocks: 1 }} anims={{ night: [[c16, 0.6], [c16 + 0.7, 0], [c16 + 1.4, 0.6], [c17, 0]], ang: [[c16, -0.3], [c17, 0.3]], dist: [[c16, 40], [c17, 46]], h: [[c16, 14], [c17, 18]], ty: [[c16, 6], [c17, 8]], lens: [[c16, 1.0], [c17, 1.0]] }} />
      {/* 1954: a block is lifted */}
      <Scene t0={c17} t1={c18} set={{ ...P, pieces: 1, blocks: 1 }} anims={{ lift: [[K("blocks are") - 0.2, 0], [c18 - 0.2, 1]], ang: [[c17, 0.5], [c18, 0.7]], dist: [[c17, 12], [c18, 10]], h: [[c17, 5], [c18, 6]], tx: [[c17, 3], [c18, 3]], ty: [[c17, 1], [c18, 1]], lens: [[c17, 1.05], [c18, 1.05]] }}>
        <Card s={c17} t0={K("1954")} t1={c18} title="1954" sub="GIZA, EGYPT" />
      </Scene>
      {/* rebuilt in the yard */}
      <Scene t0={c18} t1={c19} set={{ ...Y, ...F, work: 1 }} anims={{ ang: [[c18, -0.7], [c19, -0.4]], dist: [[c18, 30], [c19, 27]], h: [[c18, 6], [c19, 5]], ty: [[c18, 3], [c19, 3]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("10 years")} t1={c19} title="10+ YEARS" sub="TO REBUILD" />
      </Scene>
      {/* congratulations */}
      <Scene t0={c19} t1={DUR} set={{ site: 1, ground: 3, ...F }} anims={{ go: [[c19, 0], [DUR, 3]], tx: [[c19, 0], [DUR, 3]], ang: [[c19, -0.5], [DUR, 0.6]], dist: [[c19, 30], [DUR, 34]], h: [[c19, 3], [DUR, 6]], ty: [[c19, 3], [DUR, 3]], lens: [[c19, 1.0], [DUR, 1.0]] }}>
        <Label s={c19} t0={K("pharaoh's")} t1={DUR} text="KHUFU SHIP" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
