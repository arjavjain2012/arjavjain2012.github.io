"""Gear-train section navigator: geometry generator.

Every gear has the same module (tooth size), centre distance = sum of pitch radii,
and a phase chosen so its teeth sit in the neighbour's gaps. Gear size scales with
how much content each section holds (sqrt of item count). Outputs JSON the site
uses to draw and rotate the gears.
"""
import math
SECS=[("#experience","Work Experience",3),("#fsae","FSAE",3),("#thesis","Thesis",2),("#projects","Featured Projects",17),
      ("#leadership","Leadership",2),("#education","Education &amp; Awards",14),("#toolkit","Software &amp; Manufacturing",12),("#learnings","Paddock Library",5)]
def gear_path(n,r,m):
    ro=r+m; rr=r-1.25*m; a=2*math.pi/n; pts=[]
    for k in range(n):
        c=k*a
        for rad,off in ((rr,-0.25),(ro,-0.12),(ro,0.12),(rr,0.25)):
            t=c+off*a; pts.append((rad*math.cos(t),rad*math.sin(t)))
    return "M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+" Z"
def ring_path(n,r,m,outer):
    # internal gear: ring material teeth point inward, tooth centred at k*a
    ri=r-m; rr=r+1.25*m; a=2*math.pi/n; pts=[]
    for k in range(n):
        c=k*a
        for rad,off in ((rr,-0.25),(ri,-0.12),(ri,0.12),(rr,0.25)):
            t=c+0.5*a+off*a; pts.append((rad*math.cos(t),rad*math.sin(t)))
    inner="M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+" Z"
    o=f"M{outer} 0 A{outer} {outer} 0 1 0 {-outer} 0 A{outer} {outer} 0 1 0 {outer} 0 Z"
    return o+" "+inner
def ext_phase(phi_i,Ni,Ri,Nj,Rj,m,a):
    """phase of gear j meshing externally with gear i; a = angle from i to j"""
    p=2*math.pi/Ni; k=round((a-phi_i)/p); s=Ri*(phi_i+k*p-a)
    return a+math.pi-(s+m*math.pi/2)/Rj

BL="#8fc7e8"; AC="#ef7a6e"; DIM="#6d90ab"
def layout(m,k,ang_deg,vertical=False):
    R=[];N=[]
    for *_,c in SECS:
        n=max(12,round(2*k*(30+19*math.sqrt(c))/m)); N.append(n); R.append(n*m/2)
    a=math.radians(ang_deg); X=[0.0];Y=[0.0]
    for i in range(1,8):
        d=R[i-1]+R[i]; s=-1 if i%2 else 1
        if vertical: X.append(X[-1]+s*d*math.sin(a)); Y.append(Y[-1]+d*math.cos(a))
        else: X.append(X[-1]+d*math.cos(a)); Y.append(Y[-1]+s*d*math.sin(a))
    bad=[(i,j) for i in range(8) for j in range(i+2,8) if math.hypot(X[i]-X[j],Y[i]-Y[j])<R[i]+R[j]+2.5*m]
    return R,N,X,Y,bad
def place(R,X,Y,m,W,H,pad=(0,0,0,0)):
    minx=min(X[i]-R[i]-m for i in range(8)); maxx=max(X[i]+R[i]+m for i in range(8))
    miny=min(Y[i]-R[i]-m for i in range(8)); maxy=max(Y[i]+R[i]+m for i in range(8))
    l,t,r,b=pad
    ox=l+(W-l-r-(maxx-minx))/2-minx; oy=t+(H-t-b-(maxy-miny))/2-miny
    return [x+ox for x in X],[y+oy for y in Y],(maxx-minx,maxy-miny)
def phases(R,N,X,Y,m):
    phi=[0.0]*8
    for j in range(1,8):
        a=math.atan2(Y[j]-Y[j-1],X[j]-X[j-1]); phi[j]=ext_phase(phi[j-1],N[j-1],R[j-1],N[j],R[j],m,a)
    return phi
def gear_svg(i,r,n,m,cx,cy,ph,on,lw=1.3,anim=True):
    st=AC if on else BL
    dur=n*1.6; an=f' style="transform-origin: 0 0; animation: gspin {dur:.1f}s linear infinite{"" if i%2==0 else " reverse"}"' if anim else ''
    holes=''.join(f'<circle cx="{0.6*r*math.cos(2*math.pi*h/5):.1f}" cy="{0.6*r*math.sin(2*math.pi*h/5):.1f}" r="{0.14*r:.1f}" fill="none" stroke="{st}" stroke-width="{lw*0.75:.2f}"/>' for h in range(5))
    return f'''<g transform="translate({cx:.1f} {cy:.1f})"><circle r="{r}" fill="none" stroke="{DIM}" stroke-width="{lw*0.6:.2f}" stroke-dasharray="10 3 2 3"/><g transform="rotate({math.degrees(ph):.2f})"><g class="gear"{an}><path d="{gear_path(n,r,m)}" fill="{"rgba(239,122,110,0.08)" if on else "none"}" stroke="{st}" stroke-width="{lw}" stroke-linejoin="round"/>{holes}<circle r="{0.2*r:.1f}" fill="none" stroke="{st}" stroke-width="{lw}"/></g></g><line x1="-{0.3*r:.1f}" y1="0" x2="{0.3*r:.1f}" y2="0" stroke="{st}" stroke-width="{lw*0.6:.2f}"/><line x1="0" y1="-{0.3*r:.1f}" x2="0" y2="{0.3*r:.1f}" stroke="{st}" stroke-width="{lw*0.6:.2f}"/></g>'''
def balloon(x,y,n,on,r=12,fs=11):
    st=AC if on else BL
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#18191b" stroke="{st}" stroke-width="1.2"/><text x="{x:.1f}" y="{y+fs*0.36:.1f}" text-anchor="middle" font-family="Martian Mono, monospace" font-size="{fs}" font-weight="600" fill="{st}">{n}</text>'


# ---------------------------------------------------------------------------
# Layouts used in the approved previews. Edit SECS counts above, then re-run:
#   python3 gear_nav_generate.py
# Writes layouts.json (geometry for the site's JS) and preview_*.svg.
# ---------------------------------------------------------------------------
LAYOUTS = {
    # inline strip under the hero stats (desktop)
    "strip":  dict(m=7,   k=0.85, ang=24, vertical=False, W=1232, H=380, pad=(40,58,40,58)),
    # full-screen menu overlay (desktop)
    "menu":   dict(m=8,   k=1.0,  ang=30, vertical=False, W=1300, H=560, pad=(60,70,60,70)),
    # phone menu (vertical train in a 176px-wide gear column)
    "mobile": dict(m=4.4, k=0.5,  ang=30, vertical=True,  W=176,  H=600, pad=(0,6,0,6)),
}

def build(name, m, k, ang, vertical, W, H, pad):
    R, N, X, Y, bad = layout(m, k, ang, vertical)
    if bad:
        raise SystemExit(f"{name}: non-adjacent gears collide {bad}; lower k or change ang")
    X, Y, span = place(R, X, Y, m, W, H, pad)
    phi = phases(R, N, X, Y, m)
    gears = []
    for i, (href, label, items) in enumerate(SECS):
        gears.append(dict(index=i+1, href=href, label=label.replace("&amp;", "&"), items=items,
                          cx=round(X[i], 2), cy=round(Y[i], 2), pitch_radius=R[i], teeth=N[i],
                          module=m, phase_deg=round(math.degrees(phi[i]), 3),
                          spin=1 if i % 2 == 0 else -1))
    return dict(width=W, height=H, module=m, gears=gears)

def preview_svg(name, L, active=0):
    parts = []
    xs = [g["cx"] for g in L["gears"]]; ys = [g["cy"] for g in L["gears"]]
    parts.append('<path d="M' + " L".join(f"{x:.1f} {y:.1f}" for x, y in zip(xs, ys)) +
                 f'" fill="none" stroke="{DIM}" stroke-width="0.8" stroke-dasharray="14 4 2 4"/>')
    for i, g in enumerate(L["gears"]):
        parts.append(gear_svg(i, g["pitch_radius"], g["teeth"], L["module"], g["cx"], g["cy"],
                              math.radians(g["phase_deg"]), i == active, 1.2, anim=False))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{L["width"]}" height="{L["height"]}" '
            f'viewBox="0 0 {L["width"]} {L["height"]}" style="background:#18191b">' + "".join(parts) + "</svg>")

if __name__ == "__main__":
    import json
    out = {n: build(n, **p) for n, p in LAYOUTS.items()}
    json.dump(out, open("layouts.json", "w"), indent=2)
    for n, L in out.items():
        open(f"preview_{n}.svg", "w").write(preview_svg(n, L, active=0 if n == "strip" else 3))
    print("wrote layouts.json and", ", ".join(f"preview_{n}.svg" for n in out))
