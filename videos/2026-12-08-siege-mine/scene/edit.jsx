// edit.jsx: the video's timeline. Copy from kit/template, then change only the marked parts.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 69.2; // voice 67.71 s + 1.5 s

const def = {
  site: 0, ground: 1, cut: 0, army: 0, ram: 0, ramz: -11, rock: 0, rain: 0, dig0: 0, shed: 0, sz: -8, crew: 0,
  shaft: 0, dig: 0, mnr: 0, dirt: 0, props: 0, bowl: 0, rip: 0, cm: 0, room: 0, cprops: 0, fuel: 0, fat: 0,
  flame: 0, burn: 0, fall: 0, run: -8,
};
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

const PI2 = 1.5708; // camera on +x, looking at the section face
const CUT = { cut: 1, shed: 1, sz: -8, shaft: 1, tx: -1 };

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const c2 = C("rams bounce"), c3 = C("so you go"), c4 = C("but archers"), c5 = C("so you roll"),
    c6 = C("you dig down"), c7 = C("this is a sap"), c8 = C("but loose"), c9 = C("so you hold"),
    c10 = C("inside the castle"), c11 = C("when it ripples"), c12 = C("so they dig"), c13 = C("this is a counter"),
    c14 = C("if the two"), c15 = C("so you dig faster"), c16 = C("now the wall"), c17 = C("you pack"),
    c18 = C("in 1215"), c19 = C("you light"), c20 = C("the fire eats"), c21 = C("the room caves"),
    c22 = C("at rochester"), c23 = C("congratulations");
  const kB = K("bounce"), kR = K("rocks");
  const ROOM = { ...CUT, dig: 1, props: 1, room: 1, cm: 0.95 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* Hook: the wall and great tower, the army before it */}
      <Scene t0={0} t1={c2} set={{ army: 1, tx: -2, ty: 5, tz: -19 }} anims={{ ang: [[0, 0.4], [c2, 0.15]], dist: [[0, 30], [c2, 23]], h: [[0, 1], [c2, -1]] }} />
      {/* Rams and rocks bounce off */}
      <Scene t0={c2} t1={c3} set={{ ram: 1, tx: 5, ty: 2.5, tz: -17 }} anims={{ ramz: [[c2, -12], [kB + 0.25, -19.5], [kB + 0.8, -16.5]], rock: [[kR - 0.3, 0], [c3, 0.995]], ang: [[c2, 0.75], [c3, 0.55]], dist: [[c2, 15], [c3, 13]], h: [[c2, 1.5], [c3, 1]] }} />
      {/* So you go under it: section through the earth */}
      <Scene t0={c3} t1={c4} set={{ cut: 1, dig0: 0.02, tx: -1, tz: -14 }} anims={{ ty: [[c3, 2], [c4, -2]], ang: [[c3, 1.2], [c4, PI2]], dist: [[c3, 16], [c4, 13]], h: [[c3, 3], [c4, 0]] }} />
      {/* Archers shoot the digger */}
      <Scene t0={c4} t1={c5} set={{ rain: 1, dig0: 1, tx: -1, ty: 3, tz: -14 }} anims={{ ang: [[c4, 0.45], [c5, 0.7]], dist: [[c4, 15], [c5, 12.5]], h: [[c4, 2.5], [c5, 1.5]] }} />
      {/* Roll a wheeled shed up close, dig inside */}
      <Scene t0={c5} t1={c6} set={{ shed: 1, crew: 1, rain: 1, ty: 1.2, tx: -1 }} anims={{ sz: [[c5, -1], [K("close") + 0.3, -8]], tz: [[c5, -2], [c6, -8]], ang: [[c5, 0.95], [c6, 1.2]], dist: [[c5, 10], [c6, 8.5]], h: [[c5, 2.5], [c6, 1.8]] }} />
      {/* Dig down, then sideways */}
      <Scene t0={c6} t1={c7} set={{ cut: 1, shed: 1, sz: -8, tx: -1, mnr: 1 }} anims={{ shaft: [[c6 + 0.1, 0.02], [K("then") , 1]], dig: [[K("sideways"), 0.01], [c7, 0.45]], tz: [[c6, -8.5], [c7, -11]], ty: [[c6, -1.5], [c7, -2.8]], ang: [[c6, PI2], [c7, 1.4]], dist: [[c6, 10], [c7, 9]], h: [[c6, 1], [c7, 0.3]] }} />
      {/* Naming beat: the sap */}
      <Scene t0={c7} t1={c8} set={{ ...CUT, mnr: 1, ty: -3.3, tz: -12 }} anims={{ dig: [[c7, 0.45], [c8, 0.55]], ang: [[c7, 1.25], [c8, 1.4]], dist: [[c7, 7.5], [c8, 6.5]], h: [[c7, 0.6], [c8, 0.3]] }}>
        <Label s={c7} t0={K("sap") + 0.1} t1={c8} text="SAP" />
      </Scene>
      {/* Loose earth falls on the miners */}
      <Scene t0={c8} t1={c9} set={{ ...CUT, mnr: 1, dirt: 1, ty: -3.4, lens: 1.3 }} anims={{ dig: [[c8, 0.55], [c9, 0.6]], tz: [[c8, -13.6], [c9, -13.9]], ang: [[c8, 1.75], [c9, 1.5]], dist: [[c8, 5], [c9, 4.2]], h: [[c8, 0.4], [c9, 0.2]] }} />
      {/* Timber props, a frame every few steps */}
      <Scene t0={c9} t1={c10} set={{ ...CUT, mnr: 1, ty: -3.3 }} anims={{ dig: [[c9, 0.6], [c10, 0.75]], props: [[K("timber") - 0.1, 0], [c10 - 0.4, 1]], tz: [[c9, -11.5], [c10, -12.5]], ang: [[c9, 1.3], [c10, 1.55]], dist: [[c9, 9], [c10, 8]], h: [[c9, 0.8], [c10, 0.4]] }} />
      {/* Inside the castle: a bowl of water */}
      <Scene t0={c10} t1={c11} set={{ bowl: 1, tx: 4, ty: 0.6, tz: -30 }} anims={{ ang: [[c10, 2.5], [c11, 2.8]], dist: [[c10, 7], [c11, 4]], h: [[c10, 2.5], [c11, 1.5]] }} />
      {/* It ripples */}
      <Scene t0={c11} t1={c12} set={{ bowl: 1, tx: 4, ty: 0.2, tz: -30, lens: 1.3 }} anims={{ rip: [[c11, 0], [K("ripples") + 0.2, 1]], ang: [[c11, 2.9], [c12, 2.6]], dist: [[c11, 1.9], [c12, 1.7]], h: [[c11, 1.1], [c12, 1.0]] }} />
      {/* They dig toward you */}
      <Scene t0={c12} t1={c13} set={{ ...CUT, dig: 0.75, props: 1, ty: -2.5, tz: -28 }} anims={{ cm: [[c12, 0.05], [c13, 0.6]], ang: [[c12, 1.35], [c13, 1.5]], dist: [[c12, 11], [c13, 10]], h: [[c12, 1.5], [c13, 0.8]] }} />
      {/* Naming beat: the countermine, both tunnels in view */}
      <Scene t0={c13} t1={c14} set={{ ...CUT, dig: 0.75, props: 1, mnr: 1, ty: -3, tz: -21, lens: 0.8 }} anims={{ cm: [[c13, 0.6], [c14, 0.8]], ang: [[c13, 1.5], [c14, PI2]], dist: [[c13, 25], [c14, 23]], h: [[c13, 1.5], [c14, 1]] }}>
        <Label s={c13} t0={K("counter") + 0.1} t1={c14} text="COUNTERMINE" />
      </Scene>
      {/* If the tunnels meet: fighting in the dark */}
      <Scene t0={c14} t1={c15} set={{ ...CUT, props: 1, mnr: 1, ty: -3.3, tz: -20.5 }} anims={{ dig: [[c14, 0.75], [c15, 0.85]], cm: [[c14, 0.8], [c15, 0.95]], night: [[c14, 0], [K("dark"), 0.7]], ang: [[c14, 1.4], [c15, 1.6]], dist: [[c14, 10], [c15, 8.5]], h: [[c14, 0.6], [c15, 0.3]] }} />
      {/* Dig faster, carve out a big room */}
      <Scene t0={c15} t1={c16} set={{ ...CUT, props: 1, mnr: 1, cm: 0.95, ty: -3, tz: -18.5 }} anims={{ dig: [[c15, 0.85], [K("wall", 2), 1]], room: [[K("carve"), 0.02], [c16, 1]], ang: [[c15, 1.45], [c16, 1.6]], dist: [[c15, 10], [c16, 9]], h: [[c15, 0.6], [c16, 0.3]] }} />
      {/* The wall stands on wooden props */}
      <Scene t0={c16} t1={c17} set={{ ...ROOM, mnr: 1, tz: -19.5, lens: 1.0 }} anims={{ cprops: [[c16, 0.02], [K("stands") + 0.4, 1]], ty: [[c16, -2], [c17, 2]], ang: [[c16, 1.5], [c17, 1.35]], dist: [[c16, 15], [c17, 19]], h: [[c16, 0], [c17, 1.5]] }} />
      {/* Pack it with anything that burns */}
      <Scene t0={c17} t1={c18} set={{ ...ROOM, cprops: 1, ty: -3.4, tz: -20.2 }} anims={{ fuel: [[K("pack"), 0.02], [K("burns") , 1]], ang: [[c17, 1.75], [c18, 1.55]], dist: [[c17, 7.5], [c18, 6.5]], h: [[c17, 0.8], [c18, 0.5]] }} />
      {/* 1215: the fat of forty pigs */}
      <Scene t0={c18} t1={c19} set={{ ...ROOM, cprops: 1, fuel: 1, ty: -3.6, tz: -20.2 }} anims={{ fat: [[K("fat") - 0.4, 0.02], [K("pigs") + 0.3, 1]], ang: [[c18, 1.3], [c19, 1.5]], dist: [[c18, 8], [c19, 7]], h: [[c18, 1.2], [c19, 0.6]] }}>
        <Card s={c18} t0={c18 + 0.2} t1={c19} title="1215" sub="FAT OF 40 PIGS" />
      </Scene>
      {/* Light it and run */}
      <Scene t0={c19} t1={c20} set={{ ...ROOM, cprops: 1, fuel: 1, fat: 1, ty: -3.2, tz: -14 }} anims={{ flame: [[K("light"), 0.02], [c20, 0.3]], run: [[c19, -17.5], [c20, -10]], ang: [[c19, 1.45], [c20, 1.6]], dist: [[c19, 12], [c20, 11]], h: [[c19, 0.6], [c20, 0.4]] }} />
      {/* The fire eats the props */}
      <Scene t0={c20} t1={c21} set={{ ...ROOM, cprops: 1, fuel: 1, fat: 1, ty: -3.3, tz: -20.25, night: 0.6 }} anims={{ flame: [[c20, 0.3], [K("props", 2), 1]], burn: [[c20, 0], [c21, 1]], ang: [[c20, 1.35], [c21, 1.65]], dist: [[c20, 7], [c21, 6]], h: [[c20, 0.5], [c21, 0.3]] }} />
      {/* The room caves in and the wall drops (section) */}
      <Scene t0={c21} t1={c22} set={{ ...ROOM, cprops: 1, fuel: 1, fat: 1, flame: 1, burn: 1, tz: -19.5, lens: 1.0 }} anims={{ fall: [[K("caves") - 0.1, 0], [K("drops") + 0.3, 1]], ty: [[c21, 1.5], [c22, 2.5]], ang: [[c21, 1.5], [c22, 1.3]], dist: [[c21, 22], [c22, 23]], h: [[c21, 0], [c22, 1]] }} />
      {/* Rochester: the corner of the great tower crashes down */}
      <Scene t0={c22} t1={c23} set={{ shed: 1, sz: -8, tx: -2, ty: 6, tz: -19 }} anims={{ fall: [[c22, 0], [K("crashing"), 0.15], [K("down", 1) + 0.4, 1]], ang: [[c22, 0.55], [c23, 0.35]], dist: [[c22, 27], [c23, 24]], h: [[c22, 1], [c23, -0.5]] }}>
        <Card s={c22} t0={c22 + 0.2} t1={c23} title="ROCHESTER" sub="OCTOBER–DECEMBER 1215" />
      </Scene>
      {/* Hero: the breach */}
      <Scene t0={c23} t1={DUR} set={{ shed: 1, sz: -8, fall: 1, army: 1, tx: -1.5, ty: 4, tz: -17 }} anims={{ ang: [[c23, 0.25], [DUR, -0.35]], dist: [[c23, 22], [DUR, 19]], h: [[c23, 3], [DUR, 2]] }}>
        <Label s={c23} t0={K("siege")} t1={DUR} text="SIEGE MINE" />
      </Scene>
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
