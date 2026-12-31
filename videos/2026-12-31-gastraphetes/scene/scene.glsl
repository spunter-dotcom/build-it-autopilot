// scene.glsl: gastraphetes (Greek belly bow).
// gast(m): the weapon in its own frame, metres before scaling: stock (case) along +x from the butt (x 0) to x 1.0,
// top of the stock at y -0.01, z sideways. Bow across the nose at x 1.0, limbs to z +-0.5, bending back with u_draw.
// Slider (u_slide) runs in the groove (u_groove); its rear (claw, u_claw) sits at sx0 = mix(0.93, 0.25, u_draw),
// its front at sx0 + 0.9. Trigger lever on the slider (u_trig). Belly rest (u_rest) at the butt. Toothed bars and pawls (u_rat).
// String centre follows the claw unless fired (u_fire). Bolt (u_bolt) lies in the channel and flies along +x (u_fly).
// u_thick thickens the bow ("make it stronger"); u_wob makes the string twitch (too stiff to pull).
// Site 0: workbench, weapon lying on it (S = 0.6), worker behind (u_man, u_pose).
// Site 1: field. u_hold 0: front planted on the ground, archer leaning on the rest; 1: held level at the belly, aiming.
//   Row of round shields at x 10 (arrow u_arrow bounces off), Greek temple far behind (z -30), trees.
// Site 2: field, the weapon grows (u_big) onto a tall stand: the road to the ballista.

float sdBox(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }
float dropY(float k, float h){ float e=1.0-clamp(k,0.0,1.0); return h*e*e; }

vec2 gast(vec3 q){
  float draw=clamp(u_draw,0.0,1.0);
  float sx0=mix(0.93,0.25,draw);
  // two tight bounds: the long core (stock, slider, rest) and the bow
  float bc=sdBox(q-vec3(0.85,-0.02,0.0),vec3(1.05,0.1+0.9*(1.0-min(min(u_stock,u_slide),1.0)),0.2));
  float bw=sdBox(q-vec3(0.88,0.0+0.45*(1.0-min(u_bow,1.0)),0.0),vec3(0.25,0.06+0.45*(1.0-min(u_bow,1.0)),0.54));
  float bb=min(bc,bw);
  if(u_fly<0.01 && bb>0.05) return vec2(bb,0.0);
  bool core=bc<0.05; bool bowb=bw<0.05;
  vec2 res=vec2(1e3,0.0);
  if(!core) res.x=bc;
  if(!bowb) res.x=min(res.x,bw);
  {
    if(core && u_stock>0.01){
      vec3 s=q-vec3(0.0,dropY(u_stock,0.9),0.0);
      float st=sdBox(s-vec3(0.5,-0.05,0.0),vec3(0.5,0.04,0.055))-0.004;
      if(u_groove>0.01) st=max(st,-sdBox(s-vec3(0.55,-0.012+0.05*(1.0-clamp(u_groove,0.0,1.0)),0.0),vec3(0.47,0.014,0.03)));
      res=opU(res,vec2(st,3.0));
      if(u_rest>0.01){
        vec3 r=s-vec3(0.0,-0.03+dropY(u_rest,0.6),0.0);
        float rd=max(abs(length(vec2(r.x+0.25,r.z))-0.25)-0.025,abs(r.y)-0.06);
        rd=max(rd,abs(r.z)-0.19);
        res=opU(res,vec2(rd,3.0));
      }
      if(u_rat>0.01){
        vec3 t=s-vec3(0.0,dropY(u_rat,0.5),0.0);
        t.z=abs(t.z);
        float tb=sdBox(t-vec3(0.55,0.0,0.047),vec3(0.4,0.02,0.008));
        float teeth=t.y-(0.002+0.014*fract(t.x/0.04));
        tb=max(tb,teeth*0.7);
        res=opU(res,vec2(tb,7.0));
      }
    }
    if(core && u_slide>0.01){
      vec3 s=q-vec3(0.0,dropY(u_slide,0.6),0.0);
      float sl=sdBox(s-vec3(sx0+0.45,-0.012,0.0),vec3(0.45,0.017,0.027))-0.002;
      sl=max(sl,-(length(s.yz-vec2(0.008,0.0))-0.011));
      res=opU(res,vec2(sl,3.0));
      if(u_claw>0.01){
        vec3 c=s-vec3(sx0,dropY(u_claw,0.4),0.0);
        c.z=abs(c.z);
        float cd=sdBox(c-vec3(0.0,0.02,0.014),vec3(0.016,0.028,0.006));
        cd=min(cd,sdBox(c-vec3(0.022,0.044,0.014),vec3(0.012,0.006,0.006)));
        res=opU(res,vec2(cd,7.0));
      }
      if(u_trig>0.01 || u_claw>0.5){
        float tr=clamp(u_trig,0.0,1.0);
        float td=sdCapsule(s,vec3(sx0+0.03,0.0,0.066),vec3(sx0+0.10-0.07*tr,-0.075,0.066),0.008);
        res=opU(res,vec2(td,7.0));
      }
      if(u_rat>0.01){
        vec3 w=s-vec3(sx0+0.05,0.022+dropY(u_rat,0.5),0.0);
        w.z=abs(w.z);
        res=opU(res,vec2(sdBox(w-vec3(0.0,0.0,0.047),vec3(0.022,0.008,0.009)),7.0));
      }
    }
    if(bowb && u_bow>0.01){
      vec3 b=q-vec3(0.0,dropY(u_bow,0.9),0.0);
      float bd=draw*(1.0-clamp(u_fire,0.0,1.0));
      float bend=0.06+0.16*bd;
      float zz=clamp(b.z/0.5,-1.0,1.0);
      float xc=1.0-bend*zz*zz+0.03*zz*zz*zz*zz;
      float th=(0.02+0.014*u_thick)*(1.0-0.4*abs(zz));
      float ld=max(length(vec2(b.x-xc,b.y-0.008))-th,abs(b.z)-0.5)*0.7;
      res=opU(res,vec2(ld,3.0));
      float xt=1.0-bend+0.03;
      float cx=mix(mix(xt-0.02,0.25,draw),xt-0.02,clamp(u_fire,0.0,1.0))-0.03*u_wob*sin(u_time*40.0);
      vec3 a=vec3(xt,0.008,0.5);
      float sd=min(sdCapsule(b,a,vec3(cx,0.008,0.0),0.005),sdCapsule(b,a*vec3(1.0,1.0,-1.0),vec3(cx,0.008,0.0),0.005));
      res=opU(res,vec2(sd,13.0));
    }
  }
  if(u_bolt>0.01){
    vec3 t=q-vec3(sx0+0.02+30.0*u_fly*u_fly+12.0*u_fly,0.012+dropY(u_bolt,0.35),0.0);
    float tb=sdBox(t-vec3(0.28,0.0,0.0),vec3(0.3,0.03,0.03));
    if(tb<0.2){
      res=opU(res,vec2(sdCapsule(t,vec3(0.0,0.0,0.0),vec3(0.52,0.0,0.0),0.008),3.0));
      res=opU(res,vec2(sdCapsule(t,vec3(0.52,0.0,0.0),vec3(0.57,0.0,0.0),0.012),7.0));
      res=opU(res,vec2(sdBox(t-vec3(0.05,0.012,0.0),vec3(0.04,0.012,0.002)),9.0));
    } else res=opU(res,vec2(tb,0.0));
  }
  return res;
}

// person turned to face +x, leaning forward by a (radians) about the feet
vec2 man(vec3 d, float a, float pose, float seed){
  vec3 l=vec3(-d.z,d.y,d.x);
  l.yz=rot(a)*l.yz;
  return pPerson(l,pose,seed);
}

vec2 temple(vec3 p){
  float bb=sdBox(p-vec3(0.0,3.0,0.0),vec3(8.0,4.0,4.5));
  if(bb>0.5) return vec2(bb,0.0);
  vec2 res=pBlock(p-vec3(0.0,0.4,0.0),vec3(7.0,0.4,3.8),4.0);
  vec3 c=p-vec3(0.0,0.8,0.0); c.x=abs(c.x);
  res=opU(res,pColumn(c-vec3(1.0,0.0,3.2),0.4,4.2,4.0));
  res=opU(res,pColumn(c-vec3(3.3,0.0,3.2),0.4,4.2,4.0));
  res=opU(res,pColumn(c-vec3(5.8,0.0,3.2),0.4,4.2,4.0));
  res=opU(res,pWall(c-vec3(0.0,0.0,-0.6),vec3(5.2,2.1,2.4),12.0));
  res=opU(res,pBlock(p-vec3(0.0,5.3,0.0),vec3(6.8,0.35,3.7),4.0));
  res=opU(res,pRoof(vec3(p.x,p.y-5.65,p.z),13.4,3.8,1.4,6.0));
  return res;
}

vec2 shields(vec3 p){
  float bb=sdBox(p-vec3(0.0,0.8,0.0),vec3(0.6,1.4,3.2));
  if(bb>0.3) return vec2(bb,0.0);
  vec3 s=p; float k=clamp(floor((s.z+3.0)/1.2+0.5),0.0,5.0); s.z-=k*1.2-3.0;
  float r=length(s.yz-vec2(0.85,0.0));
  float d=max(r-0.5,abs(s.x+0.04*(1.0-r*r))-0.03);
  vec2 res=vec2(d*0.8,14.0);
  res=opU(res,pPerson(vec3(s.z,s.y,-(s.x-0.3)),0.0,k*0.17));
  return res;
}

vec2 map(vec3 p){
  vec2 res=vec2(p.y,0.0);
  const float S=0.6;
  if(u_site<0.5){
    // workbench
    res=opU(res,pBeam(p-vec3(0.0,0.6,0.0),vec3(0.8,0.03,0.42)));
    vec3 l=p; l.x=abs(l.x); l.z=abs(l.z);
    res=opU(res,pBeam(l-vec3(0.7,0.29,0.34),vec3(0.035,0.29,0.035)));
    res=opU(res,pWall(p-vec3(0.0,0.0,-1.6),vec3(3.5,1.6,0.12),12.0));
    res=opU(res,pBeam(p-vec3(0.0,1.6,-1.45),vec3(3.5,0.08,0.06)));
    res=opU(res,pBarrel(p-vec3(1.4,0.0,-1.0),0.32,0.9));
    if(u_man>0.01) res=opU(res,pPerson(p-vec3(0.35,0.0,-0.75),u_pose,0.3));
    vec3 m=(p-vec3(-0.55,0.69,0.0))/S;
    vec2 g=gast(m); g.x*=S; res=opU(res,g);
  } else if(u_site<1.5){
    res=opU(res,pTree(p-vec3(-5.0,0.0,-8.0),4.0));
    res=opU(res,pTree(p-vec3(6.0,0.0,-10.0),4.5));
    res=opU(res,pTree(p-vec3(-9.0,0.0,5.0),4.2));
    res=opU(res,temple(p-vec3(-2.0,0.0,-32.0)));
    res=opU(res,shields(p-vec3(10.0,0.0,0.0)));
    if(u_arrow>0.01 && u_arrow<0.99){
      float k=u_arrow;
      vec3 ap, ad;
      if(k<0.6){ float f=k/0.6; ap=vec3(mix(3.0,9.4,f),1.0+0.25*sin(3.14*f),0.6); ad=vec3(1.0,0.0,0.0); }
      else { float f=(k-0.6)/0.4; ap=vec3(9.4-2.0*f,0.9+1.2*f-1.6*f*f,0.6+0.8*f); ad=normalize(vec3(-0.6,0.5-f,0.4)); ad.xy=rot(f*6.0)*ad.xy; }
      res=opU(res,vec2(sdCapsule(p,ap-0.4*ad,ap+0.3*ad,0.012),3.0));
    }
    if(u_hold<0.5){
      // planted: slider front on the ground at F, the weapon leaning back toward the archer
      float e=0.85; vec2 ax=vec2(cos(e),-sin(e)); vec2 ay=vec2(sin(e),cos(e));
      vec3 F=vec3(0.6,0.0,0.0);
      float mf=0.93+0.9-0.68*clamp(u_draw,0.0,1.0);
      vec3 d=p-F;
      vec3 m=vec3(mf+dot(d.xy,ax)/S,-0.03+dot(d.xy,ay)/S,d.z/S);
      vec2 g=gast(m); g.x*=S; res=opU(res,g);
      vec2 B=F.xy-mf*S*ax;
      float lean=acos(clamp((B.y+0.02)/0.82,0.0,1.0));
      vec3 feet=vec3(B.x-0.82*sin(lean)-0.17*cos(lean),0.0,0.0);
      res=opU(res,man(p-feet,lean,0.3+0.2*u_pose,0.6));
    } else {
      // held level at the belly, aiming at the shields (+x)
      res=opU(res,man(p-vec3(-0.18,0.0,0.0),0.05,0.25,0.6));
      vec3 m=(p-vec3(0.0,0.8,0.0))/S;
      vec2 g=gast(m); g.x*=S; res=opU(res,g);
    }
  } else {
    // the weapon grows onto a stand
    float b=clamp(u_big,0.0,1.0);
    float sc=mix(S,1.7,b);
    float hy=mix(0.8,1.9,b);
    res=opU(res,pTree(p-vec3(-6.0,0.0,-9.0),4.5));
    res=opU(res,pTree(p-vec3(7.0,0.0,-12.0),4.0));
    res=opU(res,temple(p-vec3(4.0,0.0,-40.0)));
    if(b>0.01){
      res=opU(res,pLog(p,vec3(0.5*sc,0.0,0.0),vec3(0.5*sc,(hy-0.1)*b,0.0),0.09*b));
      vec3 l=p-vec3(0.5*sc,0.0,0.0); l.z=abs(l.z);
      res=opU(res,pLog(l,vec3(-0.9*b,0.0,0.0),vec3(0.0,0.7*b,0.0),0.06*b));
      res=opU(res,pLog(l,vec3(0.5*b,0.0,0.8*b),vec3(0.0,0.7*b,0.0),0.06*b));
    }
    res=opU(res,man(p-vec3(-0.6-1.6*b,0.0,0.9*b),0.0,b,0.4));
    vec3 m=(p-vec3(0.0,hy,0.0))/sc;
    vec2 g=gast(m); g.x*=sc; res=opU(res,g);
  }
  return res;
}
