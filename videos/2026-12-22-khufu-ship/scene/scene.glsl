// scene.glsl: the Khufu ship (Egyptian cedar ship, sewn with rope, buried in a pit by the Great Pyramid).
// Ship along x (bow at +x), half-length 19, half-width 2.9, deck at local y = 1.9 (keel at 0).
// One ship call for every site; sites only move it and change the surroundings.
// Site 0: sandy shipyard by the river (river for z < -18), plank bench at (-4,0,9).
// Site 1: on the river (water everywhere, far bank z < -80). Site 2: cedar forest.
// Site 3: desert beside the Great Pyramid (scaled down: base 60, height 38) with the boat pit at the origin.

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }
const vec3 HR = vec3(19.0,1.9,2.9);
float g_hs = 1e3;   // solid hull distance, used to cut the river out of the hull

vec2 ship(vec3 q){
  g_hs=1e3;
  float hb=sdBox(q-vec3(0.0,1.6,0.0),vec3(22.0,3.8,6.2));
  if(hb>0.5){ g_hs=hb; return vec2(hb,3.0); }
  vec2 res=vec2(1e3,3.0);
  vec3 h=q-vec3(0.0,1.9,0.0);
  h.y-=1.3*(h.x/19.0)*(h.x/19.0);          // sheer: bow and stern sweep upward
  float outer=max(sdEllipsoid(h,HR),h.y);
  g_hs=outer;
  if(u_shell>0.01){
    float inner=sdEllipsoid(h,HR-vec3(0.6,0.16,0.16));
    float d=max(outer,-inner);
    // plank seams along the hull (open wide when u_gap is up)
    float sy=abs(fract(h.y/0.42)-0.5)*0.42;
    float gw=0.015+0.05*u_gap;
    d+= (0.012+0.07*u_gap)*(1.0-smoothstep(0.0,gw,sy));
    // tall end posts at bow and stern
    vec3 e=vec3(abs(h.x),h.y,h.z);
    d=min(d,sdCapsule(e,vec3(17.2,-0.6,0.0),vec3(20.6,2.6,0.0),0.34));
    d=min(d,sdCapsule(e,vec3(20.6,2.6,0.0),vec3(20.2,3.2,0.0),0.22));
    d=max(d,h.y+1.95-4.0*u_shell);          // the shell rises plank by plank
    res=vec2(d*0.8,3.0);
    // rope lashings laced across the inside of the planks
    if(u_lash>0.01){
      float i=clamp(floor(h.x/1.6+0.5),-11.0,11.0);
      float sx=abs(h.x-i*1.6+0.1*sin(h.z*7.0+h.y*5.0))-0.09;
      float r=max(abs(inner+0.03)-0.035,max(sx,h.y+0.04));
      if(i+12.0<=count(u_lash,23.0)+0.5) res=opU(res,vec2(r*0.8,13.0));
    }
    // river water leaking in through open seams
    if(u_leak>0.01) res=opU(res,vec2(max(inner,h.y-(-1.85+1.1*u_leak)),8.0));
  }
  // cross beams, then the deck over them
  if(u_beams>0.01){
    float i=clamp(floor(h.x/2.4+0.5),-6.0,6.0);
    float b=max(sdBox(h-vec3(i*2.4,-0.14,0.0),vec3(0.13,0.12,3.0)),sdEllipsoid(h,HR));
    if(i+7.0<=count(u_beams,13.0)+0.5) res=opU(res,vec2(b,3.0));
  }
  if(u_deck>0.01){
    float d=max(sdEllipsoid(h,HR),abs(h.y-0.03)-0.05)*0.8;
    d=max(d,h.x-mix(-19.0,19.0,u_deck));
    res=opU(res,vec2(d,3.0));
  }
  // long cabin on deck, with a dark doorway at its front
  if(u_cabin>0.01){
    vec3 c=drop(h,u_cabin)-vec3(-1.5,0.0,0.0);
    float d=sdBox(c-vec3(0.0,1.15,0.0),vec3(5.5,1.1,1.5));
    d=min(d,sdBox(c-vec3(0.0,2.32,0.0),vec3(5.9,0.08,1.8)));
    res=opU(res,vec2(d,3.0));
    res=opU(res,vec2(sdBox(c-vec3(5.5,0.85,0.0),vec3(0.04,0.8,0.42)),15.0));
  }
  // ten oars amidships, five a side (only the side nearer the point is evaluated)
  vec3 a=vec3(h.x,h.y,abs(h.z));
  if(u_oars>0.01){
    float i=clamp(floor((a.x-5.0)/2.0+0.5),0.0,4.0);
    float x=5.0+i*2.0;
    float o=sdCapsule(a,vec3(x,0.9,2.2),vec3(x+1.0,-2.0,5.2),0.07);
    o=min(o,sdEllipsoid(a-vec3(x+1.1,-2.3,5.45),vec3(0.18,0.55,0.05)));
    if(i+1.0<=count(u_oars,5.0)+0.5) res=opU(res,vec2(o,3.0));
  }
  // two big steering oars at the stern, on posts
  if(u_steer>0.01){
    vec3 s=drop(a,u_steer);
    float o=sdCapsule(s,vec3(-14.5,2.9,2.2),vec3(-18.6,-2.0,3.6),0.11);
    o=min(o,sdEllipsoid(s-vec3(-18.9,-2.35,3.7),vec3(0.3,0.95,0.07)));
    o=min(o,sdCapsule(s,vec3(-14.4,0.0,2.3),vec3(-14.4,2.9,2.3),0.09));
    res=opU(res,vec2(o,3.0));
  }
  return res;
}

float pyramid(vec3 p, float B, float H){
  float d=(max(abs(p.x),abs(p.z))*H+p.y*B-H*B)/sqrt(H*H+B*B);
  return max(d,-p.y);
}

vec2 map(vec3 p){
  bool s0=u_site<0.5, s1=u_site>0.5&&u_site<1.5, s2=u_site>1.5&&u_site<2.5, s3=u_site>2.5;
  vec2 res=vec2(s1 ? p.y+5.0 : p.y,0.0);
  // the boat pit (site 3): carved trench with stone walls, ship pieces inside, limestone blocks on top
  if(s3 && u_pit>0.01){
    float tr=min(sdBox(p-vec3(0.0,-1.3,0.0),vec3(17.0,1.3,1.4)),sdBox(p-vec3(0.0,-0.3,0.0),vec3(17.2,0.32,2.05)));
    if(-tr>p.y) res=vec2(-tr,2.0);
    if(u_pieces>0.01){
      float hf=2.0*u_pieces;
      float d=sdBox(p-vec3(0.0,-2.6+0.5*hf,0.0),vec3(16.6,0.5*hf,1.25));
      d+=0.02*(1.0-smoothstep(0.0,0.03,abs(fract(p.z/0.32)-0.5)*0.32));
      d+=0.02*(1.0-smoothstep(0.0,0.03,abs(fract(p.x/3.1)-0.5)*3.1));
      res=opU(res,vec2(d*0.8,3.0));
    }
    if(u_blocks>0.01){
      float i=clamp(floor(p.x/0.85),-20.0,19.0);
      float b=sdRoundBox(p-vec3((i+0.5)*0.85,-0.36,0.0),vec3(0.39,0.35,2.0),0.03);
      bool lifted=(i==3.0 && u_lift>0.01);
      if(i+20.0<count(u_blocks,40.0) && !lifted) res=opU(res,vec2(b,12.0));
      // the block lifted in 1954, evaluated on its own so no cell clips it
      if(u_lift>0.01) res=opU(res,vec2(sdRoundBox(p-vec3(3.5*0.85,-0.36+3.2*u_lift,0.0),vec3(0.39,0.35,2.0),0.03),12.0));
    }
  }
  // the ship: on the sand at site 0, on the river at site 1, hidden elsewhere
  vec3 off=s0 ? vec3(0.0,0.35,0.0) : vec3(u_go,-0.55,0.0);
  vec2 boat=(u_ship>0.5 && (s0||s1)) ? ship(p-off) : vec2(1e3,3.0);
  float cut=s1 ? g_hs : 1e3;
  // river
  if(s0) res=opU(res,vec2(max(p.y-0.05,p.z+18.0),8.0));
  if(s1) res=opU(res,vec2(max(max(p.y-0.02,p.z+80.0),-cut),8.0));
  res=opU(res,boat);
  // wooden props under the hull in the yard
  if(s0){
    float i=clamp(floor(p.x/6.0+0.5),-2.0,2.0);
    res=opU(res,vec2(sdBox(p-vec3(i*6.0,0.2,0.0),vec3(0.3,0.2,1.3)),3.0));
  }
  // Great Pyramid: close at site 3, far across the river at sites 0 and 1
  vec3 pc=s3 ? vec3(-12.0,0.0,-55.0) : (s1 ? vec3(-70.0,0.0,-115.0) : vec3(0.0,-900.0,0.0));
  res=opU(res,vec2(pyramid(p-pc,30.0,38.0),2.0));   // scaled down to fit the draw distance
  // plank bench in the yard: a stack of sawn planks, two planks with locking edges, tenons
  if(s0){
    vec3 r=p-vec3(-4.0,0.0,9.0);
    float bb=sdBox(r-vec3(0.0,1.0,-1.0),vec3(3.2,1.6,2.4));
    if(bb<0.5){
      if(u_saw>0.01){
        float hs=0.26*count(u_saw,6.0);
        float d=sdBox(r-vec3(0.0,0.5*hs,-2.4),vec3(2.8,0.5*hs,0.45));
        d+=0.02*(1.0-smoothstep(0.0,0.03,abs(fract(r.y/0.26)-0.5)*0.26));
        if(hs>0.01) res=opU(res,vec2(d*0.8,3.0));
      }
      float e=0.13*clamp(sin(r.x*2.4)*4.0,-1.0,1.0);
      float gap=0.9*(1.0-clamp(u_lock,0.0,1.0));
      float pa=max(sdBox(r-vec3(0.0,0.13,-0.35),vec3(2.5,0.12,0.6)),(r.z-e)*0.5);
      float pb=max(sdBox(r-vec3(0.0,0.13,0.35+gap),vec3(2.5,0.12,0.6)),-(r.z-gap-e)*0.5);
      res=opU(res,vec2(min(pa,pb),3.0));
      if(u_tenon>0.01){
        vec3 t=drop(r,u_tenon);
        float i=clamp(floor(t.x/1.2+0.5),-1.0,1.0);
        float d=sdBox(t-vec3(i*1.2,0.3,0.0),vec3(0.16,0.07,0.32));
        res=opU(res,vec2(d,4.0));
      }
    } else res=opU(res,vec2(bb,0.0));
  }
  // cedar forest and felled logs (site 2); the forest sinks out of sight elsewhere
  vec3 fp=s2 ? p : p-vec3(0.0,-80.0,0.0);
  res=opU(res,pForest(fp,4.0,24.0,-26.0,-5.0));
  if(s2 && u_logs>0.01){
    float i=clamp(floor(p.z/1.1+0.5),0.0,2.0);
    vec3 l=drop(p-vec3(0.0,0.0,i*1.1),u_logs);
    if(i+1.0<=count(u_logs,3.0)+0.5) res=opU(res,pLog(l,vec3(-4.5,0.42,0.0),vec3(4.5,0.42,0.0),0.42));
  }
  // people: two workers in the yard, a forester, the pharaoh in the desert
  vec3 o=vec3(0.0,-60.0,0.0); float ps=0.0, sd=0.5;
  if(s0){ o=vec3(-1.0,0.0,10.6); ps=u_work; sd=0.3; if(p.x<-4.0){ o=vec3(-7.6,0.0,9.4); ps=1.0-u_work; sd=0.6; } }
  else if(s2){ o=vec3(5.6,0.0,1.4); ps=u_work; sd=0.4; }
  else if(s3 && u_king>0.5){ o=vec3(1.5,0.0,-4.0); ps=0.0; sd=0.95; }
  res=opU(res,pPerson(p-o,ps,sd));
  return res;
}
