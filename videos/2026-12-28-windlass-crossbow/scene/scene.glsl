// scene.glsl: windlass crossbow.
// One crossbow model xbow(q) in its own frame: stock along +x from butt (x 0) to nose (x 0.88), top of stock at y 0, z sideways.
// Prod (bow) at x 0.82, limbs to z +-0.38, bending back with u_draw. String from tip to tip, centre at x mix(tip-0.02, 0.30, u_draw).
// Notch (u_notch) or rolling nut (u_nut, rolls with u_trig) at x 0.30. Trigger lever under the stock (u_trig).
// Stirrup ring at the nose (u_stir). Windlass at the butt (u_wind: drum, cord loop, two cranks turning with u_draw),
// pulley block and hook behind the string (u_blk). Bolt in the groove (u_bolt), flies off along +x with u_fly.
// Site 0: workbench (crossbow lying on two rests on a table, worker behind, workshop wall).
// Site 1: field, crossbow standing nose-down, worker beside it pulling (u_pose).
// Site 2: field, tall shield (pavise, u_pav) with the crossbow resting on top aimed at a castle wall far away; two more shields.

float sdBox(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }
float dropY(float k, float h){ float e=1.0-clamp(k,0.0,1.0); return h*e*e; }

vec2 xbow(vec3 q){
  float bb=sdBox(q-vec3(0.45,-0.05,0.0),vec3(0.62,0.22,0.45));
  if(u_fly<0.01 && bb>0.25) return vec2(bb,0.0);
  vec2 res=vec2(1e3,0.0);
  float draw=clamp(u_draw,0.0,1.0);
  if(bb<0.25 && u_stock>0.01){
    vec3 s=q-vec3(0.0,dropY(u_stock,0.9),0.0);
    float st=sdRoundBox(s-vec3(0.47,-0.045,0.0),vec3(0.41,0.035,0.03),0.01);
    st=min(st,sdRoundBox(s-vec3(0.12,-0.07,0.0),vec3(0.12,0.055,0.04),0.015));
    res=opU(res,vec2(st,3.0));
    // notch: a dark slot in the top
    if(u_notch>0.5 && u_nut<0.5) res=opU(res,vec2(sdBox(s-vec3(0.30,-0.004,0.0),vec3(0.012,0.008,0.033)),15.0));
    // trigger lever under the stock
    res=opU(res,vec2(sdCapsule(s,vec3(0.30,-0.08,0.0),vec3(0.06,-0.15+0.04*u_trig,0.0),0.011),7.0));
  }
  if(bb<0.25 && u_nut>0.01){
    vec3 n=q-vec3(0.30,-0.012+dropY(u_nut,0.5),0.0);
    n.xy=rot(-1.3*u_trig)*n.xy;
    float nd=max(length(n.xy)-0.032,abs(n.z)-0.026);
    nd=max(nd,-sdBox(n-vec3(0.0,0.03,0.0),vec3(0.008,0.02,0.03)));
    res=opU(res,vec2(nd,4.0));
  }
  float bend=0.05+0.11*draw;
  float xt=0.82-bend;
  if(bb<0.25 && u_bow>0.01){
    vec3 b=q-vec3(0.0,dropY(u_bow,0.9),0.0);
    float zz=clamp(b.z/0.38,-1.0,1.0);
    float xc=0.82-bend*zz*zz;
    float th=mix(0.022,0.017,u_steel)*(1.0-0.35*abs(zz));
    float ld=max(length(vec2(b.x-xc,b.y-0.005))-th,abs(b.z)-0.38)*0.7;
    res=opU(res,vec2(ld,u_steel>0.5?7.0:3.0));
    // string: tip to centre, both sides
    float sx=mix(xt-0.02,0.30,draw);
    vec3 a=vec3(xt,0.005,0.38);
    float sd=min(sdCapsule(b,a,vec3(sx,0.005,0.0),0.006),sdCapsule(b,a*vec3(1.0,1.0,-1.0),vec3(sx,0.005,0.0),0.006));
    res=opU(res,vec2(sd,13.0));
  }
  if(bb<0.25 && u_stir>0.01){
    vec3 r=q-vec3(0.95,-0.03,0.0); r/=clamp(u_stir,0.05,1.0);
    res=opU(res,vec2(sdTorus(r,vec2(0.085,0.012))*clamp(u_stir,0.05,1.0),7.0));
  }
  if(bb<0.25 && u_wind>0.01){
    vec3 w=q-vec3(0.0,dropY(u_wind,0.7),0.0);
    // drum across the butt
    res=opU(res,vec2(max(length(w.xy-vec2(-0.035,0.0))-0.024,abs(w.z)-0.09),3.0));
    // cord loop round the butt
    float cl=min(sdCapsule(w,vec3(-0.035,0.0,0.06),vec3(0.04,-0.128,0.06),0.007),sdCapsule(w,vec3(-0.035,0.0,-0.06),vec3(0.04,-0.128,-0.06),0.007));
    cl=min(cl,sdCapsule(w,vec3(0.04,-0.128,0.06),vec3(0.04,-0.128,-0.06),0.007));
    res=opU(res,vec2(cl,13.0));
    // two cranks, half a turn apart
    float ca=u_draw*30.0;
    vec3 h1=vec3(-0.035,0.0,0.11)+vec3(0.11*cos(ca),0.11*sin(ca),0.0);
    vec3 h2=vec3(-0.035,0.0,-0.11)-vec3(0.11*cos(ca),0.11*sin(ca),0.0);
    float cr=min(sdCapsule(w,vec3(-0.035,0.0,0.11),h1,0.009),sdCapsule(w,vec3(-0.035,0.0,-0.11),h2,0.009));
    cr=min(cr,max(length(w.xy-vec2(-0.035,0.0))-0.012,abs(w.z)-0.115));
    res=opU(res,vec2(cr,7.0));
    float hd=min(sdCapsule(w,h1,h1+vec3(0.0,0.0,0.06),0.013),sdCapsule(w,h2,h2-vec3(0.0,0.0,0.06),0.013));
    res=opU(res,vec2(hd,3.0));
    if(u_blk>0.01){
      float sx=mix(xt-0.02,0.30,draw);
      float bx=sx-0.08+dropY(u_blk,0.0);
      vec3 k=w-vec3(bx,0.035+dropY(u_blk,0.4),0.0);
      float blk=sdRoundBox(k,vec3(0.035,0.022,0.028),0.006);
      res=opU(res,vec2(blk,3.0));
      float pw=max(length(k.xy)-0.028,abs(abs(k.z)-0.04)-0.008);
      res=opU(res,vec2(pw,7.0));
      // hook reaching over the string
      float hk=min(sdCapsule(k,vec3(0.03,0.0,0.0),vec3(0.085,0.0,0.0),0.008),sdCapsule(k,vec3(0.085,0.0,0.0),vec3(0.09,-0.03,0.0),0.008));
      res=opU(res,vec2(hk,7.0));
      // ropes from the drum to the block
      vec3 d0=vec3(-0.035,0.02,0.0)-vec3(bx,0.035,0.0);
      float rp=min(sdCapsule(k,d0+vec3(0.0,0.0,0.03),vec3(0.0,0.012,0.03),0.005),sdCapsule(k,d0-vec3(0.0,0.0,0.03),vec3(0.0,0.012,-0.03),0.005));
      rp=min(rp,min(sdCapsule(k,d0+vec3(0.0,-0.02,0.015),vec3(0.0,-0.012,0.015),0.005),sdCapsule(k,d0+vec3(0.0,-0.02,-0.015),vec3(0.0,-0.012,-0.015),0.005)));
      res=opU(res,vec2(rp,13.0));
    }
  }
  if(u_bolt>0.01){
    vec3 t=q-vec3(30.0*u_fly*u_fly+12.0*u_fly,0.015+dropY(u_bolt,0.35),0.0);
    float tb=sdBox(t-vec3(0.48,0.0,0.0),vec3(0.2,0.03,0.03));
    if(tb<0.2){
      res=opU(res,vec2(sdCapsule(t,vec3(0.31,0.0,0.0),vec3(0.64,0.0,0.0),0.009),3.0));
      res=opU(res,vec2(sdCapsule(t,vec3(0.64,0.0,0.0),vec3(0.68,0.0,0.0),0.013),7.0));
      res=opU(res,vec2(sdBox(t-vec3(0.35,0.012,0.0),vec3(0.035,0.012,0.002)),9.0));
    } else res=opU(res,vec2(tb,0.0));
  }
  return res;
}

vec2 pavise(vec3 p, float k){
  vec3 s=p-vec3(0.0,0.0,0.0);
  float d=sdRoundBox(s-vec3(0.0,0.65,0.0),vec3(0.34,0.65,0.035),0.02);
  d=rise(d,s,k,1.32);
  vec2 res=vec2(d,12.0);
  // wooden rim and a prop stick behind
  float rim=rise(sdBox(s-vec3(0.0,0.65,0.04),vec3(0.06,0.62,0.01)),s,k,1.32);
  res=opU(res,vec2(rim,3.0));
  if(k>0.5) res=opU(res,pLog(s,vec3(0.0,0.9,-0.05),vec3(0.0,0.0,-0.55),0.025));
  return res;
}

vec2 castle(vec3 p){
  vec2 res=pWall(p-vec3(0.0,0.0,0.0),vec3(14.0,3.0,1.2),2.0);
  vec3 c=p; c.x=abs(c.x);
  res=opU(res,vec2(sdCylinder(c-vec3(7.0,4.5,0.0),4.5,2.2),2.0));
  res=opU(res,vec2(sdCylinder(c-vec3(0.0,0.0,0.0)-vec3(0.0,5.0,0.0),5.0,2.6),2.0));
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  if(u_site<0.5){
    // workbench
    res=opU(res,pBeam(p-vec3(0.0,0.6,0.0),vec3(0.75,0.03,0.42)));
    vec3 l=p; l.x=abs(l.x); l.z=abs(l.z);
    res=opU(res,pBeam(l-vec3(0.66,0.29,0.34),vec3(0.035,0.29,0.035)));
    res=opU(res,pBlock(p-vec3(-0.40,0.675,0.0),vec3(0.06,0.045,0.06),3.0));
    res=opU(res,pBlock(p-vec3(0.20,0.70,0.0),vec3(0.04,0.065,0.05),3.0));
    res=opU(res,pWall(p-vec3(0.0,0.0,-1.6),vec3(3.5,1.6,0.12),12.0));
    res=opU(res,pBeam(p-vec3(0.0,1.6,-1.45),vec3(3.5,0.08,0.06)));
    res=opU(res,pBarrel(p-vec3(1.4,0.0,-1.0),0.32,0.9));
    if(u_man>0.01) res=opU(res,pPerson(p-vec3(0.35,0.0,-0.75),u_pose,0.3));
    res=opU(res,xbow(p-vec3(-0.42,0.85,0.0)));
  } else if(u_site<1.5){
    // field: crossbow standing nose-down, worker beside it
    vec3 w=p-vec3(0.0,1.0,0.0);
    vec3 q=vec3(-w.y,w.x,w.z);
    res=opU(res,xbow(q));
    res=opU(res,pPerson(p-vec3(0.42,0.0,0.05),u_pose,0.6));
    res=opU(res,pTree(p-vec3(-4.0,0.0,-7.0),4.0));
    res=opU(res,pTree(p-vec3(3.5,0.0,-9.0),4.5));
    res=opU(res,castle(p-vec3(2.0,0.0,-40.0)));
  } else {
    // field: pavise line facing a castle at +z
    res=opU(res,pavise(p,u_pav));
    res=opU(res,pPerson(p-vec3(0.0,0.0,-0.8),0.0,0.6));
    res=opU(res,pavise(p-vec3(2.4,0.0,-0.3),1.0));
    res=opU(res,pPerson(p-vec3(2.4,0.0,-0.75),0.0,0.2));
    res=opU(res,pavise(p-vec3(-2.4,0.0,-0.2),1.0));
    res=opU(res,pPerson(p-vec3(-2.4,0.0,-0.65),0.0,0.8));
    res=opU(res,castle(p-vec3(0.0,0.0,45.0)));
    res=opU(res,pTree(p-vec3(-6.0,0.0,6.0),4.0));
    res=opU(res,pTree(p-vec3(7.0,0.0,10.0),4.5));
    if(u_pav>0.9){
      vec3 w=p-vec3(0.0,1.40,-0.55);
      vec3 q=vec3(w.z+0.0,w.y,-w.x);
      res=opU(res,xbow(q));
    }
  }
  return res;
}
