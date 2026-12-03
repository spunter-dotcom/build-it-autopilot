// edit.jsx: Roman merchant ship timeline.
import { readFileSync } from "node:fs";
import { makeKit } from "./kit.jsx";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const GLSL = read("./lib.glsl") + read("./parts.glsl") + read("./scene.glsl") + read("./render.glsl");
const WORDS = JSON.parse(read("./words.json"));
const DUR = 67.8;

const def = { site: 0, work: 0, jars: 0, keel: 0, stem: 0, planks: 0, ribs: 0, skin2: 0, lead: 0, mast: 0, sail: 0, rud: 0, load: 0,
  slots: 0, ten: 0, pb: 0, pegs: 0, cut: 0, go: 0 };
const { Scene, Label, Card, Captions, K, C } = makeKit({ glsl: GLSL, words: WORDS, dur: DUR, def });

export default async ({ project }) => {
  const p = await project({ dir: ".", size: "1080x1920", fps: 30, background: "#7FB2E5" });
  await p.add("/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf");
  const voice = await p.add("../voice.mp3");
  const cKeel = C("so you lay"), cSkin = C("but you don't"), cSlots = C("so you cut"), cTen = C("you hammer"),
    cNext = C("then press"), cDrill = C("then you drill"), cMort = C("this is a mortise"), cPlank = C("plank by plank"),
    cShell = C("this is shell"), cRibs = C("only now"), cThin = C("but one skin"), cLead = C("and you wrap"),
    cMast = C("so you raise"), cRud = C("and hang two"), cLoad = C("now you load"), cBig = C("your ship is"),
    cSail = C("ships like this"), cEnd = C("congratulations");
  const Y = { site: 0, ground: 3, jars: 1 };
  const HULL = { ...Y, keel: 1, stem: 1, planks: 1 };
  const J = { site: 1, ground: 3, lens: 1.3, ty: 1.2, slots: 1, ten: 1, pb: 1, pegs: 1 };
  const SHIP = { keel: 1, stem: 1, planks: 1, ribs: 1, skin2: 1, lead: 1, mast: 1, sail: 1, rud: 1, load: 1 };
  p.compose(
    <frame width={1080} height={1920} layout="none">
      {/* hook: a beach full of wine jars */}
      <Scene t0={0} t1={cKeel} set={{ ...Y }} anims={{ jars: [[0, 0.1], [3.4, 1]], ang: [[0, 0.55], [cKeel, 0.2]], dist: [[0, 10], [cKeel, 8]], h: [[0, 3.5], [cKeel, 2.5]], tx: [[0, -22], [cKeel, -22]], ty: [[0, 0.5], [cKeel, 0.5]] }}>
        <Card s={0} t0={K("six")} t1={cKeel} title="6,000 JARS" sub="OF WINE" />
      </Scene>
      {/* keel on the beach */}
      <Scene t0={cKeel} t1={cSkin} set={{ ...Y, work: 1 }} anims={{ keel: [[cKeel + 0.4, 0], [cKeel + 2.2, 1]], stem: [[cKeel + 2.0, 0], [cSkin, 1]], ang: [[cKeel, 0.75], [cSkin, 0.45]], dist: [[cKeel, 22], [cSkin, 18]], h: [[cKeel, 6], [cSkin, 4]], ty: [[cKeel, 1], [cSkin, 1]] }} />
      {/* no skeleton: the skin starts */}
      <Scene t0={cSkin} t1={cSlots} set={{ ...Y, keel: 1, stem: 1, work: 1 }} anims={{ planks: [[cSkin + 1.6, 0], [cSlots - 0.3, 0.15]], ang: [[cSkin, 0.3], [cSlots, -0.1]], dist: [[cSkin, 14], [cSlots, 11]], h: [[cSkin, 2], [cSlots, 3]], ty: [[cSkin, 1], [cSlots, 1]] }} />
      {/* slots cut into the plank edge */}
      <Scene t0={cSlots} t1={cTen} set={{ ...J, ten: 0, pb: 0, pegs: 0, work: 1 }} anims={{ slots: [[K("cut"), 0], [cTen - 0.5, 1]], ang: [[cSlots, 0.45], [cTen, 0.2]], dist: [[cSlots, 3.2], [cTen, 2.6]], h: [[cSlots, 1.4], [cTen, 1.0]] }} />
      {/* tenons hammered in */}
      <Scene t0={cTen} t1={cNext} set={{ ...J, pb: 0, pegs: 0, work: 1 }} anims={{ ten: [[cTen + 0.2, 0], [cNext - 0.3, 1]], ang: [[cTen, 0.2], [cNext, -0.2]], dist: [[cTen, 3.4], [cNext, 3.0]], h: [[cTen, 1.0], [cNext, 0.9]] }} />
      {/* next plank pressed down */}
      <Scene t0={cNext} t1={cDrill} set={{ ...J, pegs: 0 }} anims={{ pb: [[cNext + 0.3, 0], [cDrill - 0.6, 1]], ang: [[cNext, -0.3], [cDrill, 0.0]], dist: [[cNext, 3.0], [cDrill, 3.4]], h: [[cNext, 0.6], [cDrill, 0.7]] }} />
      {/* pegs through every tenon */}
      <Scene t0={cDrill} t1={cMort} set={{ ...J, pegs: 0, work: 1 }} anims={{ pegs: [[K("drive"), 0], [cMort - 1.4, 1]], ang: [[cDrill, 0.15], [cMort, 0.35]], dist: [[cDrill, 2.2], [cMort, 1.8]], h: [[cDrill, 0.3], [cMort, 0.5]] }} />
      {/* cutaway hero: the joint */}
      <Scene t0={cMort} t1={cPlank} set={{ ...J }} anims={{ cut: [[cMort, 0], [cMort + 1.0, 1]], ang: [[cMort, 0.35], [cPlank, 0.6]], dist: [[cMort, 2.5], [cPlank, 2.2]], h: [[cMort, 0.4], [cPlank, 0.5]] }}>
        <Label s={cMort} t0={K("mortise")} t1={cPlank} text="MORTISE AND TENON" />
      </Scene>
      {/* plank by plank, the shell rises */}
      <Scene t0={cPlank} t1={cShell} set={{ ...Y, keel: 1, stem: 1, work: 1 }} anims={{ planks: [[cPlank + 0.2, 0.15], [cShell - 0.3, 1]], ang: [[cPlank, 0.5], [cShell, 0.2]], dist: [[cPlank, 24], [cShell, 20]], h: [[cPlank, 5], [cShell, 7]], ty: [[cPlank, 1.5], [cShell, 1.5]] }} />
      {/* hero: an empty shell, no frames inside */}
      <Scene t0={cShell} t1={cRibs} set={{ ...HULL }} anims={{ ang: [[cShell, -0.45], [cRibs, -0.75]], dist: [[cShell, 12], [cRibs, 13]], h: [[cShell, 7], [cRibs, 6.5]], ty: [[cShell, 1.5], [cRibs, 1.5]] }}>
        <Label s={cShell} t0={K("shell first")} t1={cRibs} text="SHELL-FIRST HULL" />
      </Scene>
      {/* ribs slipped inside */}
      <Scene t0={cRibs} t1={cThin} set={{ ...HULL, work: 1 }} anims={{ ribs: [[K("slip"), 0], [cThin - 0.6, 1]], ang: [[cRibs, 0.2], [cThin, 0.5]], dist: [[cRibs, 9], [cThin, 7]], h: [[cRibs, 9], [cThin, 8]], tx: [[cRibs, -2], [cThin, 2]], ty: [[cRibs, 1.5], [cThin, 1.5]] }} />
      {/* second layer of planks */}
      <Scene t0={cThin} t1={cLead} set={{ ...HULL, ribs: 1, work: 1 }} anims={{ skin2: [[K("second") - 0.3, 0], [cLead - 0.4, 1]], ang: [[cThin, -0.2], [cLead, 0.2]], dist: [[cThin, 18], [cLead, 16]], h: [[cThin, 1.5], [cLead, 2.5]], ty: [[cThin, 2], [cLead, 2]] }} />
      {/* lead sheathing on the bottom */}
      <Scene t0={cLead} t1={cMast} set={{ ...HULL, ribs: 1, skin2: 1 }} anims={{ lead: [[cLead + 0.4, 0], [cMast - 0.4, 1]], ang: [[cLead, 0.9], [cMast, 0.6]], dist: [[cLead, 15], [cMast, 13]], h: [[cLead, 0.8], [cMast, 1.2]], tx: [[cLead, 4], [cMast, 4]], ty: [[cLead, 1.2], [cMast, 1.2]] }} />
      {/* two masts, square sails */}
      <Scene t0={cMast} t1={cRud} set={{ ...HULL, ribs: 1, skin2: 1, lead: 1 }} anims={{ mast: [[K("raise"), 0], [K("masts") + 0.5, 1]], sail: [[K("big") - 0.1, 0], [cRud - 0.1, 1]], ang: [[cMast, 0.6], [cRud, 0.4]], dist: [[cMast, 30], [cRud, 34]], h: [[cMast, 2], [cRud, 3]], ty: [[cMast, 6], [cRud, 6]] }} />
      {/* two steering oars at the stern */}
      <Scene t0={cRud} t1={cLoad} set={{ ...HULL, ribs: 1, skin2: 1, lead: 1, mast: 1, sail: 1 }} anims={{ rud: [[K("steering") - 0.6, 0], [cLoad - 0.5, 1]], ang: [[cRud, -1.0], [cLoad, -0.75]], dist: [[cRud, 12], [cLoad, 10.5]], h: [[cRud, 2.5], [cLoad, 3]], tx: [[cRud, -11], [cLoad, -11]], ty: [[cRud, 2.5], [cLoad, 2.5]] }} />
      {/* amphorae loaded, three layers */}
      <Scene t0={cLoad} t1={cBig} set={{ ...HULL, ribs: 1, skin2: 1, lead: 1, mast: 1, sail: 0, rud: 1, work: 1 }} anims={{ load: [[K("load"), 0], [cBig - 0.6, 1]], ang: [[cLoad, 0.25], [cBig, -0.15]], dist: [[cLoad, 9], [cBig, 8]], h: [[cLoad, 11], [cBig, 9]], tx: [[cLoad, -3], [cBig, 3]], ty: [[cLoad, 1], [cBig, 1]] }}>
        <Card s={cLoad} t0={K("each about")} t1={cBig} title="50 KG" sub="EACH AMPHORA" />
      </Scene>
      {/* the whole ship on the beach */}
      <Scene t0={cBig} t1={cSail} set={{ ...Y, ...SHIP }} anims={{ ang: [[cBig, 0.35], [cSail, 0.05]], dist: [[cBig, 36], [cSail, 32]], h: [[cBig, 4], [cSail, 5]], ty: [[cBig, 4], [cSail, 4]] }}>
        <Card s={cBig} t0={K("40") } t1={cSail} title="40 METRES" sub="400 TONS OF CARGO" />
      </Scene>
      {/* at sea */}
      <Scene t0={cSail} t1={cEnd} set={{ site: 2, ...SHIP }} anims={{ go: [[cSail, 0], [cEnd, 6]], ang: [[cSail, 1.0], [cEnd, 0.7]], dist: [[cSail, 34], [cEnd, 30]], h: [[cSail, 4], [cEnd, 6]], tx: [[cSail, 0], [cEnd, 6]], ty: [[cSail, 4], [cEnd, 4]] }} />
      <Scene t0={cEnd} t1={DUR} set={{ site: 2, ...SHIP }} anims={{ go: [[cEnd, 6], [DUR, 14]], ang: [[cEnd, 0.35], [DUR, -0.35]], dist: [[cEnd, 28], [DUR, 36]], h: [[cEnd, 4], [DUR, 9]], tx: [[cEnd, 6], [DUR, 14]], ty: [[cEnd, 4], [DUR, 4]] }} />
      <Captions />
    </frame>,
    { at: 0, dur: DUR }
  );
  p.cut(voice, { at: 0 });
};
