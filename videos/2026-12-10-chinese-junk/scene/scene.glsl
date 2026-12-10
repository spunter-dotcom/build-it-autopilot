// scene.glsl: Chinese junk with watertight bulkheads.
// Ship lies along x (bow at +x), hull x in [-11, 11] with flat transom ends. Local y = 0 is the keel top.
// Site 0: sandy shipyard in Fujian, sea behind. Site 1: the Quanzhou wreck rising out of mud. Site 2: at sea.

float sdBox(vec3 p, vec3 b){ return sdRoundBox(p,b,0.0); }
const float HS = 22.0/13.0;            // bulkhead spacing: 12 bulkheads make 13 compartments

// Solid hull (negative inside): elliptical yz section, broad and flat, bottom rising toward the ends.
float hullD(vec3 q){
  float t=clamp(q.x/11.0,-1.0,1.0);
  float w=3.3*(1.0-0.3*t*t);
  vec2 e=vec2(q.z,q.y-3.0-0.7*t*t);
  vec2 r=vec2(w,3.2);
  float k0=length(e/r), k1=length(e/(r*r));
  return max(0.8*k0*(k0-1.0)/k1, abs(q.x)-11.0);
}
float sheerY(float x){ float t=clamp(x/11.0,-1.0,1.0); float s=max(-t,0.0); return 2.5+0.9*t*t+1.3*s*s; }

vec2 sail(vec3 q, float mx, float boom, float ph, float hw, float n){
  float top=boom+n*ph;
  vec3 s=q-vec3(mx-0.6*hw,0.5*(boom+top),0.0);
  float c=sdBox(s,vec3(hw,0.5*(top-boom),0.03));
  float bt=max(sdBox(s,vec3(hw+0.08,0.5*(top-boom)+0.05,0.07)), abs(fract((q.y-boom)/ph+0.5)-0.5)*ph-0.05);
  return opU(vec2(c*0.9,9.0),vec2(bt*0.9,3.0));
}

vec2 ship(vec3 q, float clipTop){
  vec2 res=vec2(1e3,3.0);
  float hb=sdBox(q-vec3(0.0,2.0,0.0),vec3(12.6,2.9,3.8));
  if(hb<0.5){
    float D=hullD(q);
    float sh=min(sheerY(q.x),clipTop);
    float yy=q.y+0.3;
    if(u_keel>0.01){
      float k=sdBox(q-vec3(0.0,-0.15,0.0),vec3(10.9,0.2,0.18));
      res=opU(res,vec2(max(k,q.x-mix(-11.0,11.0,u_keel)),3.0));
    }
    if(u_planks>0.01){
      float top=-0.4+(sh+0.4)*count(u_planks,10.0)/10.0;
      float s=abs(D)-0.08;
      if(u_hole>0.01) s=max(s,-sdEllipsoid(q-vec3(-11.0+5.5*HS,0.9,3.1),vec3(0.6,0.45,0.8)*u_hole));
      res=opU(res,vec2(max(s,q.y-min(top,sh))*0.8,3.0));
      if(u_seam>0.01){
        // seam strips every 0.35 m: dark gaps, then white caulking (lime, ramie, tung oil) from stern to bow
        float sd=max(abs(D)-0.095, abs(fract(yy/0.35+0.5)-0.5)*0.35-0.022);
        sd=max(sd,q.y-sh+0.05);
        res=opU(res,vec2(sd*0.8, q.x<mix(-1.0,7.0,u_caulk)?12.0:15.0));
      }
    }
    if(u_bulk>0.01){
      float i=clamp(floor((q.x+11.0)/HS+0.5),1.0,12.0);
      float d=max(abs(q.x-(-11.0+i*HS))-0.07, D);
      d=max(d,q.y-sh+0.08);
      if(i>count(u_bulk,12.0)) d=1e3;
      res=opU(res,vec2(d,3.0));
    }
    if(u_deck>0.01){
      float d=max(abs(q.y-sh+0.35)-0.07, D);
      res=opU(res,vec2(max(d,q.x-mix(-11.0,11.0,u_deck)),3.0));
    }
    if(u_flood>0.01){      // water filling the open hull from end to end
      float d=max(D+0.09, q.y-mix(-0.2,2.6,u_flood));
      res=opU(res,vec2(d,8.0));
    }
    if(u_flood1>0.01){     // water filling one compartment only
      float d=max(D+0.09, q.y-mix(-0.2,2.2,u_flood1));
      d=max(d, abs(q.x-(-11.0+5.5*HS))-0.5*HS+0.08);
      res=opU(res,vec2(d,8.0));
    }
  }
  if(u_mast>0.01){
    float m=sdCapsule(q,vec3(0.5,0.0,0.0),vec3(0.5,13.5*u_mast,0.0),0.17);
    m=min(m,sdCapsule(q,vec3(6.8,0.3,0.0),vec3(6.8+1.2*u_mast,10.5*u_mast,0.0),0.13));
    m=min(m,sdCapsule(q,vec3(-7.0,1.5,0.0),vec3(-7.0,10.0*u_mast,0.0),0.12));
    res=opU(res,vec2(m,3.0));
  }
  float np=count(u_sail,7.0)-count(u_reef,7.0)*4.0/7.0;
  if(np>0.5){
    res=opU(res,sail(q,0.4,3.6,1.25,3.1,np));
    res=opU(res,sail(q,7.2,3.4,0.95,2.2,np));
    res=opU(res,sail(q,-7.1,5.0,0.7,1.6,np));
  }
  if(u_rud>0.01){
    vec3 r=drop(q,u_rud);
    float b=sdBox(r-vec3(-11.9,1.2,0.0),vec3(0.75,1.5,0.08));
    b=min(b,sdCapsule(r,vec3(-11.2,-0.3,0.0),vec3(-11.2,5.6,0.0),0.14));
    res=opU(res,vec2(b,3.0));
  }
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  vec3 qa;
  float clipTop=99.0;
  if(u_site<0.5){
    // Site 0: sandy shipyard, sea behind (z < -14), keel blocks, shipwrights.
    res=opU(res,vec2(max(p.y-0.05,p.z+14.0),8.0));
    vec3 b=vec3(p.x-3.5*clamp(floor(p.x/3.5+0.5),-3.0,3.0),p.y,p.z);
    res=opU(res,pBlock(b-vec3(0.0,0.35,0.0),vec3(0.3,0.35,0.8),3.0));
    res=opU(res,pPerson(p-vec3(-3.0,0.0,4.8),u_work,0.3));
    res=opU(res,pPerson(p-vec3(4.0,0.0,4.5),1.0,0.6));
    res=opU(res,pPerson(p-vec3(-15.0,0.0,3.0),0.0,0.8));
    res=opU(res,pPlank(p-vec3(1.5,0.12,6.8),vec3(2.8,0.1,0.4)));
    res=opU(res,pTree(p-vec3(-17.0,0.0,24.0),5.0));
    res=opU(res,pTree(p-vec3(19.0,0.0,26.0),5.5));
    qa=p-vec3(0.0,0.9,0.0);
  } else if(u_site<1.5){
    // Site 1: the wreck dug out of the mud, top broken off; diggers around it.
    res=opU(res,pPerson(p-vec3(-4.0,0.0,5.5),1.0,0.3));
    res=opU(res,pPerson(p-vec3(3.0,0.0,5.2),1.0,0.5));
    res=opU(res,pPerson(p-vec3(9.0,0.0,4.6),0.0,0.7));
    qa=p-vec3(0.0,-2.6+2.1*u_dig,0.0);
    clipTop=1.9;
  } else {
    // Site 2: open sea. The ship moves along +x with u_go and sinks a little as it floods.
    qa=p-vec3(u_go,-0.8-0.6*u_flood,0.0);
    float D=hullD(qa);
    res=vec2(max(p.y-0.02,-D),8.0);                       // sea, cut away inside the hull
    if(u_rock>0.01) res=opU(res,vec2(pRock(p-vec3(-1.7,mix(-2.5,-0.3,u_rock),6.4),1.2).x,1.0));
    res=opU(res,vec2(sdEllipsoid(p-vec3(80.0,-4.0,-60.0),vec3(40.0,8.0,40.0)),0.0));
  }
  return opU(res,ship(qa,clipTop));
}
