// edit.jsx: stockfish drying racks timeline.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 62.0; // take ends 60.26 s

const def = { site: 0, poles: 1, beams: 1, fish: 1, dry: 0, frost: 0, wind: 0, gut: 0, head: 0, tie: 0, heap: 0, rot: 0, take: 0, px: 40, pz: 0, pose: 0, sail: 0, catch: 0, cargo: 0, mast: 0, leap: 0, ground: 5 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c1 = C("you live"), c2 = C("every winter"), c3 = C("you catch"), c4 = C("but fresh"), c5 = C("so you bleed"),
    c6 = C("then you tie"), c7 = C("so you set"), c8 = C("you hang"), c9 = C("this is a drying"), c10 = C("from january"),
    c11 = C("and the sea"), c12 = C("but too cold"), c13 = C("so you wait"), c14 = C("while three"), c15 = C("then you take"),
    c16 = C("this is stockfish"), c17 = C("it keeps"), c18 = C("vikings took"), c19 = C("congratulations");
  const empty = { poles: 0, beams: 0, fish: 0 };
  const rackT = { ty: 1.8, tz: -1.5 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: racks full of cod drying by the sea */}
      <Scene t0={0} t1={c1} set={{ dry: 0.3, wind: 0.5 }} anims={{ ang: [[0, 0.7], [c1, 0.35]], dist: [[0, 12], [c1, 10]], h: [[0, 1.2], [c1, 0.8]], ty: [[0, 2.0], [c1, 2.0]], tz: [[0, -1.5], [c1, -1.5]], lens: [[0, 1.05], [c1, 1.05]] }} />
      {/* Lofoten: shore, huts, sea, mountains */}
      <Scene t0={c1} t1={c2} set={{ ...empty }} anims={{ ang: [[c1, -0.35], [c2, -0.1]], dist: [[c1, 34], [c2, 28]], h: [[c1, 9], [c2, 7]], ty: [[c1, 2], [c2, 2]], tz: [[c1, -14], [c2, -14]], lens: [[c1, 1.0], [c2, 1.0]] }}>
        <Card s={c1} t0={K("lofoten") - 0.2} t1={c2} title="LOFOTEN" sub="NORTHERN NORWAY" />
      </Scene>
      {/* cod come in from the sea */}
      <Scene t0={c2} t1={c3} set={{ site: 1, leap: 1, sail: 0 }} anims={{ ang: [[c2, 0.9], [c3, 0.5]], dist: [[c2, 16], [c3, 13]], h: [[c2, 3], [c3, 2.2]], ty: [[c2, 0.8], [c3, 0.8]], lens: [[c2, 1.0], [c3, 1.0]] }}>
        <Card s={c2} t0={K("every winter") + 0.2} t1={c3} title="JANUARY-APRIL" sub="THE COD SEASON" />
      </Scene>
      {/* the boat fills with fish */}
      <Scene t0={c3} t1={c4} set={{ site: 1, leap: 1 }} anims={{ catch: [[c3, 0.1], [c4 - 0.2, 1]], ang: [[c3, 0.35], [c4, 0.6]], dist: [[c3, 7.5], [c4, 6.5]], h: [[c3, 3.2], [c4, 3.0]], ty: [[c3, 0.5], [c4, 0.5]], lens: [[c3, 1.1], [c4, 1.1]] }} />
      {/* a heap of fresh fish rots */}
      <Scene t0={c4} t1={c5} set={{ ...empty, heap: 1 }} anims={{ rot: [[K("rots"), 0], [K("rots") + 0.2, 1]], ang: [[c4, 0.5], [c5, 0.25]], dist: [[c4, 5.5], [c5, 4.5]], h: [[c4, 1.6], [c5, 1.4]], tx: [[c4, 8], [c5, 8]], ty: [[c4, 0.3], [c5, 0.3]], tz: [[c4, -1], [c5, -1]], lens: [[c4, 1.2], [c5, 1.2]] }} />
      {/* bleed, gut, cut off the head */}
      <Scene t0={c5} t1={c6} set={{ ...empty, px: 8.2, pz: 5.0, pose: 1 }} anims={{ gut: [[K("gut"), 0], [K("gut") + 0.4, 1]], head: [[K("cut off"), 0], [K("cut off") + 0.6, 1]], ang: [[c5, 0.9], [c6, 0.6]], dist: [[c5, 3.2], [c6, 2.8]], h: [[c5, 1.6], [c6, 1.5]], tx: [[c5, 8.0], [c6, 8.0]], ty: [[c5, 0.95], [c6, 0.95]], tz: [[c5, 4.1], [c6, 4.1]], lens: [[c5, 1.3], [c6, 1.3]] }} />
      {/* tie two fish together by the tails */}
      <Scene t0={c6} t1={c7} set={{ ...empty, gut: 1, head: 1, px: 8.2, pz: 5.0, pose: 1 }} anims={{ tie: [[K("tie"), 0.02], [K("tails"), 1]], ang: [[c6, 1.0], [c7, 0.8]], dist: [[c6, 2.6], [c7, 2.3]], h: [[c6, 2.0], [c7, 1.9]], tx: [[c6, 8.3], [c7, 8.4]], ty: [[c6, 0.95], [c7, 0.95]], tz: [[c6, 4.2], [c7, 4.2]], lens: [[c6, 1.3], [c7, 1.3]] }} />
      {/* poles go up, beams go across */}
      <Scene t0={c7} t1={c8} set={{ fish: 0, px: 4.5, pz: 1.4, pose: 1 }} anims={{ poles: [[K("set"), 0], [K("ground"), 1]], beams: [[K("lash"), 0.02], [K("top"), 1]], ang: [[c7, 0.5], [c8, 0.3]], dist: [[c7, 13], [c8, 11.5]], h: [[c7, 2.5], [c8, 2.0]], ...{ ty: [[c7, 1.6], [c8, 1.6]], tz: [[c7, -1.5], [c8, -1.5]] }, lens: [[c7, 1.05], [c8, 1.05]] }} />
      {/* pairs hung one by one */}
      <Scene t0={c8} t1={c9} set={{ px: -6.8, pz: 1.2, pose: 1 }} anims={{ fish: [[K("hang"), 0.02], [c9 - 0.3, 1]], ang: [[c8, -0.2], [c9, 0.15]], dist: [[c8, 9], [c9, 8]], h: [[c8, 0.6], [c9, 0.5]], tx: [[c8, -3], [c9, 1]], ty: [[c8, 2.0], [c9, 2.0]], tz: [[c8, 0], [c9, 0]], lens: [[c8, 1.1], [c9, 1.1]] }} />
      {/* hero: the drying rack */}
      <Scene t0={c9} t1={c10} set={{}} anims={{ ang: [[c9, 0.9], [c10, 0.6]], dist: [[c9, 12], [c10, 11]], h: [[c9, 1.0], [c10, 1.3]], ty: [[c9, 1.9], [c10, 1.9]], tz: [[c9, -1.5], [c10, -1.5]], lens: [[c9, 1.05], [c10, 1.05]] }}>
        <Label s={c9} t0={K("drying") - 0.1} t1={c10} text="DRYING RACK" />
      </Scene>
      {/* around freezing */}
      <Scene t0={c10} t1={c11} set={{ dry: 0.15, wind: 0.4, night: 0.25 }} anims={{ ang: [[c10, -0.6], [c11, -0.9]], dist: [[c10, 10], [c11, 9]], h: [[c10, 2.5], [c11, 2.0]], ty: [[c10, 1.9], [c11, 1.9]], tz: [[c10, -1.5], [c11, -1.5]], lens: [[c10, 1.05], [c11, 1.05]] }}>
        <Card s={c10} t0={c10 + 0.2} t1={c11} title="-0.8 TO +2.2 °C" sub="JANUARY TO APRIL" />
      </Scene>
      {/* sea wind through the rack */}
      <Scene t0={c11} t1={c12} set={{ dry: 0.25, wind: 1 }} anims={{ ang: [[c11, 1.2], [c12, 1.05]], dist: [[c11, 9], [c12, 8]], h: [[c11, 0.5], [c12, 0.4]], tx: [[c11, -2], [c12, -2.5]], ty: [[c11, 2.1], [c12, 2.1]], tz: [[c11, -0.5], [c12, -0.5]], lens: [[c11, 1.15], [c12, 1.15]] }} />
      {/* too cold: the fish freezes */}
      <Scene t0={c12} t1={c13} set={{ dry: 0.3, wind: 0.3, night: 0.6 }} anims={{ frost: [[K("freezes"), 0], [K("freezes") + 0.1, 1]], ang: [[c12, 0.3], [c13, 0.15]], dist: [[c12, 3.2], [c13, 2.6]], h: [[c12, -0.2], [c13, -0.2]], tx: [[c12, 0.5], [c13, 0.3]], ty: [[c12, 2.1], [c13, 2.1]], tz: [[c12, 0], [c13, 0]], lens: [[c12, 1.3], [c13, 1.3]] }} />
      {/* wait two to four months: the fish dries and shrinks */}
      <Scene t0={c13} t1={c14} set={{ wind: 0.4 }} anims={{ dry: [[c13, 0.3], [c14, 0.7]], ang: [[c13, -0.3], [c14, -0.05]], dist: [[c13, 7], [c14, 6]], h: [[c13, 0.4], [c14, 0.4]], tx: [[c13, -2], [c14, -2]], ty: [[c13, 2.0], [c14, 2.0]], tz: [[c13, 0], [c14, 0]], lens: [[c13, 1.15], [c14, 1.15]] }}>
        <Card s={c13} t0={K("two to four") - 0.1} t1={c14} title="2-4 MONTHS" sub="TO DRY" />
      </Scene>
      <Scene t0={c14} t1={c15} set={{ wind: 0.4 }} anims={{ dry: [[c14, 0.7], [c15, 1]], ang: [[c14, 0.4], [c15, 0.6]], dist: [[c14, 3.0], [c15, 2.6]], h: [[c14, 0.0], [c15, 0.0]], tx: [[c14, 1.3], [c15, 1.3]], ty: [[c14, 2.1], [c15, 2.1]], tz: [[c14, 0], [c15, 0]], lens: [[c14, 1.3], [c15, 1.3]] }}>
        <Card s={c14} t0={K("three") - 0.1} t1={c15} title="~75%" sub="OF THE WATER GONE" />
      </Scene>
      {/* take it down, bundle it */}
      <Scene t0={c15} t1={c16} set={{ dry: 1, px: -7.6, pz: 1.5, pose: 1 }} anims={{ fish: [[c15, 1], [c16, 0.35]], take: [[c15 + 0.3, 0.02], [c16 - 0.2, 1]], ang: [[c15, 0.7], [c16, 0.45]], dist: [[c15, 9], [c16, 8]], h: [[c15, 2.2], [c16, 2.0]], tx: [[c15, -6], [c16, -6.5]], ty: [[c15, 1.2], [c16, 1.2]], tz: [[c15, 1.5], [c16, 1.5]], lens: [[c15, 1.1], [c16, 1.1]] }} />
      {/* hero: stockfish */}
      <Scene t0={c16} t1={c17} set={{ dry: 1, take: 1 }} anims={{ ang: [[c16, -0.35], [c17, -0.15]], dist: [[c16, 3.0], [c17, 2.5]], h: [[c16, -0.1], [c17, 0.0]], tx: [[c16, -1.0], [c17, -0.8]], ty: [[c16, 2.15], [c17, 2.15]], tz: [[c16, 0], [c17, 0]], lens: [[c16, 1.3], [c17, 1.3]] }}>
        <Label s={c16} t0={K("stockfish") - 0.1} t1={c17} text="STOCKFISH" />
      </Scene>
      {/* boats carry it south */}
      <Scene t0={c17} t1={c18} set={{ site: 1, cargo: 1 }} anims={{ sail: [[c17, -3], [c18, 3]], tx: [[c17, -3], [c18, 3]], ang: [[c17, 0.6], [c18, 0.9]], dist: [[c17, 11], [c18, 10]], h: [[c17, 3.5], [c18, 3.0]], ty: [[c17, 0.8], [c18, 0.8]], lens: [[c17, 1.0], [c18, 1.0]] }}>
        <Card s={c17} t0={K("bergen") - 0.2} t1={c18} title="BERGEN · ENGLAND · ITALY" sub="FIRST TO ENGLAND IN THE 1100s" />
      </Scene>
      {/* Vikings on voyages */}
      <Scene t0={c18} t1={c19} set={{ site: 1, cargo: 1, mast: 1, night: 0.3 }} anims={{ sail: [[c18, 2], [c19, 6]], tx: [[c18, 2], [c19, 6]], ang: [[c18, -0.5], [c19, -0.8]], dist: [[c18, 14], [c19, 12]], h: [[c18, 2.0], [c19, 2.0]], ty: [[c18, 2.2], [c19, 2.2]], lens: [[c18, 1.0], [c19, 1.0]] }}>
        <Card s={c18} t0={K("a thousand") - 0.1} t1={c19} title="1,000+ YEARS" sub="OF STOCKFISH TRADE" />
      </Scene>
      {/* final orbit over the finished racks */}
      <Scene t0={c19} t1={DUR} set={{ dry: 0.8, wind: 0.5, take: 1 }} anims={{ ang: [[c19, -0.7], [DUR, 0.5]], dist: [[c19, 13], [DUR, 15]], h: [[c19, 3], [DUR, 4]], ty: [[c19, 1.8], [DUR, 1.8]], tz: [[c19, -1.5], [DUR, -1.5]], lens: [[c19, 1.0], [DUR, 1.0]] }} />
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
