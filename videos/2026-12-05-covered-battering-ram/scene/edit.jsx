// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 71.9; // voice 70.43 s + 1.47 s

const def = {
  site: 0, ground: 1, break: 0, def: 0, rain: 0, fire: 0, sz: -16, wheels: 0, posts: 0, roof: 0, hides: 0, flame: 0,
  hang: 0, sw: 0, auto: 0, tlog: 0, iron: 0, chips: 0, crew: 0, pull: 0, tree: 0, fell: 0, strip: 0, axe: 0,
  carry: 0, cz: -11, shield: 0,
};
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

// shed fully built with the ram hanging and the crew inside
const SHED = { posts: 1, roof: 1, tlog: 1, hang: 1, crew: 1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c2 = C("but the wall"), c3 = C("so you cut"), c4 = C("you and your"), c5 = C("but the defenders"),
    c6 = C("so you build"), c7 = C("but you can't"), c8 = C("so you hang"), c9 = C("now you just"),
    c10 = C("this is the battering"), c11 = C("but a wooden"), c12 = C("so you cap"), c13 = C("but the shed"),
    c14 = C("so you put"), c15 = C("this is the tortoise"), c16 = C("but then come"), c17 = C("so you cover"),
    c18 = C("defenders drop"), c19 = C("rams like"), c20 = C("congratulations");
  const b0 = K("bang", 0), b1 = K("bang", 1), b2 = K("bang", 2), tB = K("built", 1);
  const sz0 = -6, sz1 = -16;
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* Hook: the city wall and its gate */}
      <Scene t0={0} t1={c2} set={{ ty: 4, tz: -20 }} anims={{ ang: [[0, 0.35], [c2, 0.15]], dist: [[0, 26], [c2, 19]], h: [[0, 0.5], [c2, -1.5]] }} />
      {/* Solid stone, no gunpowder */}
      <Scene t0={c2} t1={c3} set={{ tx: 1, ty: 2.5, tz: -20 }} anims={{ ang: [[c2, -0.55], [c3, -0.3]], dist: [[c2, 9], [c3, 7]], h: [[c2, 1.5], [c3, 0]] }} />
      {/* Fell a tree and strip it */}
      <Scene t0={c3} t1={c4} set={{ tree: 1, tz: -6 }} anims={{ axe: [[c3, 0], [c3 + 0.25, 1], [c3 + 0.5, 0], [c3 + 0.75, 1], [K("tree"), 0]], fell: [[K("tree") - 0.3, 0], [K("strip") , 1]], strip: [[K("strip"), 0], [K("trunk") + 0.3, 1]], tx: [[c3, 10], [c4, 11]], ty: [[c3, 3.5], [c4, 1]], ang: [[c3, 0.9], [c4, 0.55]], dist: [[c3, 14], [c4, 11]], h: [[c3, 1.5], [c4, 3]] }} />
      {/* Carry it and slam the gate */}
      <Scene t0={c4} t1={c5} set={{ carry: 1, tx: 0, ty: 1.3 }} anims={{ cz: [[c4, -10.5], [K("run"), -11.5], [K("gate") , -20.0], [K("thud") + 0.2, -19.2]], tz: [[c4, -13], [c5, -18]], ang: [[c4, 1.45], [c5, 1.3]], dist: [[c4, 11], [c5, 9]], h: [[c4, 1.5], [c5, 1]] }} />
      {/* Arrows and rocks rain down */}
      <Scene t0={c5} t1={c6} set={{ carry: 1, cz: -19.2, rain: 1, tx: 0, ty: 1, tz: -17.5 }} anims={{ shield: [[c5, 0], [K("arrows"), 1]], ang: [[c5, 0.3], [c6, 0.5]], dist: [[c5, 13], [c6, 11]], h: [[c5, 9], [c6, 6]] }} />
      {/* Build the shed: posts, then a sloping plank roof */}
      <Scene t0={c6} t1={c7} set={{ tlog: 1, crew: 1, tx: 0, ty: 1.4, tz: -16 }} anims={{ rain: [[c6, 1], [K("sloping") - 0.1, 1], [K("sloping"), 0]], posts: [[K("four") - 0.2, 0], [K("posts") + 0.4, 1]], roof: [[K("sloping"), 0], [K("planks") + 0.2, 1]], ang: [[c6, 0.75], [c7, 0.5]], dist: [[c6, 12], [c7, 9.5]], h: [[c6, 3.5], [c7, 2]] }} />
      {/* The trunk just lies there */}
      <Scene t0={c7} t1={c8} set={{ posts: 1, roof: 1, tlog: 1, crew: 1, tx: 0, ty: 0.8, tz: -16.5, lens: 1.2 }} anims={{ ang: [[c7, 1.65], [c8, 1.45]], dist: [[c7, 6.5], [c8, 5.5]], h: [[c7, 0.4], [c8, 0.6]] }} />
      {/* Hang it on chains */}
      <Scene t0={c8} t1={c9} set={{ posts: 1, roof: 1, tlog: 1, crew: 1, tx: 0, ty: 1.3, tz: -16.5 }} anims={{ hang: [[K("hang"), 0], [K("chains") + 0.3, 1]], ang: [[c8, 1.25], [c9, 0.95]], dist: [[c8, 8], [c9, 7]], h: [[c8, 1.5], [c9, 1]] }} />
      {/* Pull back, swing: bang bang bang */}
      <Scene t0={c9} t1={c10} set={{ ...SHED, tx: 0, ty: 1.4, tz: -18 }} anims={{ pull: [[K("pull") - 0.2, 0], [K("pull"), 1]], sw: [[K("pull"), 0], [b0 - 0.6, 0.8], [b0, -0.9], [b0 + 0.3, 0.6], [b1, -0.9], [b1 + 0.3, 0.6], [b2, -0.9], [c10, 0]], ang: [[c9, 1.6], [c10, 1.4]], dist: [[c9, 8.5], [c10, 7.5]], h: [[c9, 0.8], [c10, 0.5]] }} />
      {/* Naming beat */}
      <Scene t0={c10} t1={c11} set={{ ...SHED, tx: 0, ty: 1.4, tz: -17.5 }} anims={{ sw: [[c10, 0], [c10 + 0.7, 0.6], [c10 + 1.3, -0.9], [c11, 0]], ang: [[c10, 0.55], [c11, 0.85]], dist: [[c10, 7.5], [c11, 6.5]], h: [[c10, 1.6], [c11, 1.2]] }}>
        <Label s={c10} t0={K("battering") + 0.2} t1={c11} text="BATTERING RAM" />
      </Scene>
      {/* Wooden tip splinters */}
      <Scene t0={c11} t1={c12} set={{ ...SHED, tx: 0, ty: 1.4, tz: -19.3, lens: 1.3 }} anims={{ sw: [[c11, 0], [K("splinters") - 0.6, 0.6], [K("splinters"), -0.9], [c12, -0.2]], chips: [[K("splinters"), 0.02], [c12, 0.98]], ang: [[c11, 1.2], [c12, 1.0]], dist: [[c11, 3.8], [c12, 3.4]], h: [[c11, 0.5], [c12, 0.3]] }} />
      {/* Iron cap like a ram's head */}
      <Scene t0={c12} t1={c13} set={{ ...SHED, tx: 0, ty: 1.4, tz: -19.2, lens: 1.3 }} anims={{ iron: [[K("iron") - 0.2, 0], [K("iron") + 0.6, 1]], sw: [[c12, -0.2], [K("ram's") - 0.6, 0.5], [K("ram's") + 0.3, -0.45], [c13, 0]], ang: [[c12, 0.85], [c13, 1.3]], dist: [[c12, 3.6], [c13, 3.8]], h: [[c12, 0.5], [c13, 0.6]] }} />
      {/* Stuck where you built it */}
      <Scene t0={c13} t1={c14} set={{ ...SHED, iron: 1, sz: sz0, pull: 1, tx: 0, ty: 1.4, tz: sz0 }} anims={{ ang: [[c13, 0.45], [c14, 0.7]], dist: [[c13, 9.5], [c14, 8.5]], h: [[c13, 2.5], [c14, 1.8]] }} />
      {/* Wheels, then push it to the gate */}
      <Scene t0={c14} t1={c15} set={{ ...SHED, iron: 1, pull: 1, tx: 0, ty: 1.5 }} anims={{ wheels: [[K("wheels") - 0.3, 0], [K("wheels") + 0.4, 1]], sz: [[K("push"), sz0], [c15 - 0.4, sz1]], tz: [[c14, sz0], [K("push"), sz0], [c15, sz1 - 0.5]], ang: [[c14, 1.15], [c15, 0.75]], dist: [[c14, 11], [c15, 13]], h: [[c14, 2], [c15, 3]] }} />
      {/* Naming beat: the tortoise */}
      <Scene t0={c15} t1={c16} set={{ ...SHED, iron: 1, wheels: 1, tx: 0, ty: 1.6, tz: -16 }} anims={{ ang: [[c15, -0.55], [c16, -0.85]], dist: [[c15, 10], [c16, 9]], h: [[c15, 1.5], [c16, 1.8]] }}>
        <Label s={c15} t0={K("tortoise", 1) + 0.1} t1={c16} text="TORTOISE" />
      </Scene>
      {/* Fire arrows */}
      <Scene t0={c16} t1={c17} set={{ ...SHED, iron: 1, wheels: 1, rain: 1, fire: 1, tx: 0, ty: 2, tz: -17 }} anims={{ flame: [[K("fire") + 0.2, 0], [c17, 1]], ang: [[c16, 0.25], [c17, 0.4]], dist: [[c16, 13], [c17, 11.5]], h: [[c16, 6], [c17, 5]] }} />
      {/* Damp hides on the roof, flames out */}
      <Scene t0={c17} t1={c18} set={{ ...SHED, iron: 1, wheels: 1, rain: 1, fire: 1, tx: 0, ty: 2.4, tz: -16 }} anims={{ hides: [[K("damp") - 0.2, 0], [K("skins") + 0.3, 1]], flame: [[c17, 1], [K("flames"), 1], [K("catch") + 0.4, 0]], ang: [[c17, 0.95], [c18, 1.25]], dist: [[c17, 9.5], [c18, 8.5]], h: [[c17, 4], [c18, 3.2]] }} />
      {/* Defenders drop a mattress and a hook; you keep swinging */}
      <Scene t0={c18} t1={c19} set={{ ...SHED, iron: 1, wheels: 1, hides: 1, auto: 1, pull: 1, tx: 0, ty: 3.5, tz: -19 }} anims={{ def: [[c18 + 0.3, 0], [K("hooks") + 0.2, 1]], ang: [[c18, 0.4], [c19, 0.6]], dist: [[c18, 13], [c19, 12]], h: [[c18, -1.5], [c19, -0.8]] }} />
      {/* Over 1,500 years */}
      <Scene t0={c19} t1={c20} set={{ ...SHED, iron: 1, wheels: 1, hides: 1, auto: 1, pull: 1, def: 1, tx: 0, ty: 4, tz: -16 }} anims={{ ang: [[c19, -0.35], [c20, -0.15]], dist: [[c19, 28], [c20, 24]], h: [[c19, 6], [c20, 5]] }}>
        <Card s={c19} t0={c19 + 0.3} t1={c20} title="1,500+ YEARS" sub="OF RAMS AGAINST WALLS" />
      </Scene>
      {/* Hero: final blow, the gate gives way */}
      <Scene t0={c20} t1={DUR} set={{ ...SHED, iron: 1, wheels: 1, hides: 1, pull: 1, tx: 0, ty: 2.2, tz: -18 }} anims={{ auto: [[c20, 1], [tB - 0.9, 0]], sw: [[tB - 0.7, 0], [tB - 0.25, 0.8], [tB + 0.1, -0.9], [tB + 0.8, 0]], break: [[tB + 0.05, 0], [tB + 0.9, 1]], ang: [[c20, 0.6], [DUR, 0.4]], dist: [[c20, 15], [DUR, 19]], h: [[c20, 5], [DUR, 6.5]] }}>
        <Label s={c20} t0={tB} t1={DUR} text="COVERED BATTERING RAM" size={50} />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
