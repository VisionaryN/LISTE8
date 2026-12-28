"""Le Pêcheur (bronze, place ronde des 4 marches) : volume modelé par formes fondues, d'après sa pose. Écrit donnees/pecheur.npz.
x : droite du spectateur, y : vers le fond, z : haut, mètres, taille humaine. uv run --with numpy --with scikit-image --with scipy python pecheur_forme.py"""
import numpy as np; from skimage import measure; from scipy import ndimage as ND; import os
h=.0085; X0,X1=np.array([-.55,-.95,-.14]),np.array([1.35,.55,1.78]); N=np.ceil((X1-X0)/h).astype(int); G=np.stack(np.meshgrid(*[X0[i]+h*np.arange(N[i]) for i in range(3)],indexing='ij'),-1).astype(np.float32); D=np.full(N,9.,np.float32)
def coupe(lo,hi,m): a=np.clip(((np.array(lo)-m-X0)/h).astype(int),0,N); b=np.clip(((np.array(hi)+m-X0)/h).astype(int)+1,0,N); return tuple(slice(i,j) for i,j in zip(a,b))
def smin(a,b,k): q=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-q)+a*q-k*q*(1-q)
def cone(a,b,ra,rb,k=.03,cible=None):
    a,b=np.array(a,float),np.array(b,float); r=max(ra,rb); c=coupe(np.minimum(a,b),np.maximum(a,b),r+.12); P=G[c]; d=b-a; t=np.clip(((P-a)@d)/(d@d+1e-9),0,1); D[c]=smin(D[c],np.linalg.norm(P-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t),k)
def oeuf(p,r,ax=None,k=.03,creux=False):
    p,r=np.array(p,float),np.array(r,float); m=r.max()+.1; c=coupe(p-m,p+m,0); P=G[c]-p
    if ax is not None:
        z=np.array(ax,float); z/=np.linalg.norm(z); x=np.cross([0,1,0] if abs(z[1])<.9 else [1,0,0],z); x/=np.linalg.norm(x); P=P@np.stack([x,np.cross(z,x),z],1)
    q=np.linalg.norm(P/r,axis=-1); e=(q-1)*r.min(); D[c]=-smin(-D[c],e,k) if creux else smin(D[c],e,k)
def chaine(L,k=.02):
    for (a,ra),(b,rb) in zip(L,L[1:]): cone(a,b,ra,rb,k)
v=lambda *a: np.array(a,float)
# tronc du corps, penché vers le spectateur et vers la gauche
bas,tai,tor,cou,tet=v(.25,.09,.90),v(.23,.02,1.04),v(.17,-.10,1.22),v(.05,-.24,1.36),v(-.055,-.35,1.395); axe=tor-bas
eg,ed=v(.345,-.055,1.385),v(-.015,-.235,1.18)
cone(bas,tai,.146,.140,.05); cone(tai,tor,.142,.176,.05); cone(tor,(eg+ed)/2+v(0,.02,-.02),.176,.136,.05)
cone(eg*.72+tor*.28,ed*.72+tor*.28,.108,.108,.05); oeuf(tor*.62+eg*.38+v(-.01,-.100,-.01),(.092,.066,.082),axe,.03); oeuf(tor*.60+ed*.40+v(0,-.092,.012),(.092,.066,.082),axe,.03)         # pectoraux
oeuf(tor+v(.10,.02,-.05),(.07,.09,.14),axe,.04); oeuf(tor+v(-.10,-.02,-.10),(.06,.08,.13),axe,.04); oeuf((eg+cou)/2+v(.01,.05,.01),(.050,.055,.10),eg-cou,.05); oeuf((ed+cou)/2+v(0,.05,.03),(.050,.055,.09),ed-cou,.05)
for i in range(4):
    for s in(-1,1): p=tai+(tor-tai)*(-.25+.33*i); oeuf(p+v(.034*s,-.128+.008*i,0),(.030,.018,.026),axe,.012)
for s in(-1,1):
    for i in range(4): oeuf(tor+v(.098*s,-.055,-.035-.032*i)+v(.012,.01,0)*i,(.030,.030,.010),None,.012)
oeuf(bas+v(.075,.07,-.02),(.085,.085,.10),None,.04); oeuf(bas+v(-.06,.07,-.04),(.085,.085,.10),None,.04)
# tête, bonnet phrygien, barbe courte
cone((eg+ed)/2+v(-.03,-.02,.02),tet+v(.03,.03,-.03),.074,.066,.03); fa=v(-.42,-.72,-.55); fa/=np.linalg.norm(fa); hau=v(-.35,-.42,.84); hau-=fa*(hau@fa); hau/=np.linalg.norm(hau); cot=np.cross(hau,fa)
T=lambda c,u,f: tet+cot*c+hau*u+fa*f
oeuf(tet,(.076,.094,.112),hau,.02); oeuf(T(0,-.055,.045),(.050,.050,.055),hau,.02); cone(T(0,.018,.088),T(0,-.024,.116),.011,.016,.008)
for s in(-1,1): cone(T(.012*s,.030,.088),T(.055*s,.026,.066),.013,.011,.010); oeuf(T(.030*s,.008,.092),(.017,.017,.014),None,.008,True); oeuf(T(.040*s,-.022,.070),(.022,.022,.020),None,.012); oeuf(T(.081*s,-.005,-.006),(.012,.020,.032),hau,.008)
cone(T(-.022,-.052,.094),T(.022,-.052,.094),.009,.009,.006); oeuf(T(0,-.088,.076),(.030,.028,.028),None,.014)
oeuf(T(0,.045,-.012),(.090,.106,.088),hau,.012); chaine([(T(0,.10,.0),.074),(T(-.035,.115,.05),.056),(T(-.075,.075,.075),.042),(T(-.098,.015,.075),.034),(T(-.098,-.035,.068),.022)],.018)
for i in range(18): a=np.pi*(i/17)*1.0; c=np.cos(a)*.088; f=np.sin(a)*.098-.010; oeuf(T(c,.045,f),(.016,.016,.015),None,.010)
# bras tendu jusqu'au tronc
co,po=v(.60,.075,1.455),v(.815,.13,1.475); oeuf(eg+v(.02,0,.015),(.082,.082,.080),None,.03); cone(eg,co,.080,.059,.03); oeuf(eg*.5+co*.5+v(0,-.012,.018),(.045,.040,.095),co-eg,.02); oeuf(eg*.45+co*.55+v(0,.02,-.022),(.040,.040,.09),co-eg,.02); cone(co,po,.059,.038,.02); oeuf(co*.68+po*.32+v(0,0,.010),(.044,.038,.075),po-co,.02)
oeuf(po+v(.045,.01,-.015),(.040,.042,.030),None,.015)
for i in range(4): y=-.045+.028*i; chaine([(po+v(.055,y+.02,.0),.0125),(po+v(.100,y+.015,-.022),.0120),(po+v(.108,y+.010,-.070),.0105)],.006)
# bras qui descend vers le filet
c2,p2=v(-.085,-.345,.875),v(-.005,-.44,.620); oeuf(ed+v(-.012,-.01,.0),(.080,.080,.080),None,.03); cone(ed,c2,.080,.060,.03); oeuf(ed*.45+c2*.55+v(-.005,-.024,0),(.046,.046,.095),c2-ed,.02); oeuf(ed*.5+c2*.5+v(0,.026,0),(.042,.042,.10),c2-ed,.02); cone(c2,p2,.060,.040,.02); oeuf(c2*.7+p2*.3,(.050,.042,.080),p2-c2,.02); ma=v(.025,-.465,.545); oeuf(ma,(.040,.034,.048),None,.02)
for i in range(4): x=-.032+.024*i; chaine([(ma+v(x,-.024,.008),.0125),(ma+v(x+.012,-.042,-.030),.0115),(ma+v(x+.020,-.018,-.056),.0105)],.006)
# jambe d'appui (à gauche) et jambe pliée, pied sur le rocher
def jambe(H,K,A,pied,mol):
    cone(H,K,.124,.074,.05); oeuf(H*.55+K*.45+v(0,-.03,0),(.070,.055,.17),K-H,.03); oeuf(H*.55+K*.45+v(0,.035,0),(.062,.05,.16),K-H,.03); oeuf(K+v(0,-.022,.0),(.050,.048,.052),None,.02); cone(K,A,.069,.043,.03); oeuf(K*.68+A*.32+np.array(mol)*.030,(.052,.050,.105),A-K,.025)
    p=np.array(pied,float); u=p/np.linalg.norm(p[:2]); c=v(-u[1],u[0],0); ta=A-v(u[0],u[1],0)*.045-v(0,0,.055); cone(A,ta,.036,.034,.02); cone(ta,A+p*.62-v(0,0,.050),.034,.030,.025); cone(A+v(0,0,-.01),A+p*.55-v(0,0,.045),.034,.030,.025)
    for i in range(5): b=A+p*.66+c*(-.038+.019*i)-v(0,0,.060); cone(A+p*.45+c*(-.03+.015*i)-v(0,0,.045),b,.017,.013,.014); cone(b,b+p*(.24-.03*abs(i-(1 if c[0]>0 else 3)))-v(0,0,.008),.0125,.0115,.007)
jambe(v(.150,.055,.84),v(-.005,-.12,.50),v(-.075,-.10,.105),(-.06,-.20,0),(0,1,0)); jambe(v(.345,.06,.86),v(.385,-.27,.72),v(.265,.10,.545),(-.03,-.20,-.01),(.2,1,0))
oeuf(v(.235,-.01,.835),(.062,.055,.060),None,.05)                                 # bassin lisse, drapé par le filet
# filet : deux cordées torsadées qui passent de la main au pied puis au rocher
r=np.random.default_rng(3)
def cordee(L,n,ray,ep):
    L=np.array(L,float); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))]; t=np.linspace(0,s[-1],int(s[-1]/.022)); P=np.stack([np.interp(t,s,L[:,i]) for i in range(3)],1); P=ND.gaussian_filter1d(P,3,0,mode='nearest')
    for j in range(n): a=2*np.pi*j/n+t*9+ND.gaussian_filter1d(r.normal(0,2.2,len(t)),4); q=P+np.stack([np.cos(a),np.sin(a)*.8,np.sin(a*.7)*.25],1)*ray*(.65+.35*np.sin(np.pi*np.linspace(.12,1,len(t))))[:,None]; [cone(q[i],q[i+1],ep,ep,.006) for i in range(len(q)-1)]
cordee([(.03,-.47,.56),(.045,-.49,.42),(.04,-.50,.25),(.02,-.47,.08),(.03,-.43,-.03),(.02,-.34,-.08)],9,.034,.0105); cordee([(.05,-.45,.55),(.12,-.38,.41),(.16,-.26,.43),(.20,-.12,.50),(.21,-.03,.505)],6,.024,.0095); cordee([(.045,-.48,.52),(.11,-.46,.32),(.13,-.40,.12),(.10,-.36,-.05)],6,.026,.0095)
F=D.copy(); D[:]=9.
# tronc d'arbre ébranché
chaine([(v(.83,.20,.36),.165),(v(.85,.19,.56),.135),(v(.86,.17,.85),.112),(v(.865,.16,1.10),.105)],.05); chaine([(v(.86,.16,1.08),.090),(v(.835,.145,1.26),.066),(v(.825,.135,1.44),.052)],.04); chaine([(v(.88,.16,1.06),.080),(v(.975,.17,1.20),.062),(v(1.02,.175,1.29),.056)],.04); oeuf((.87,.075,.80),(.04,.03,.05),None,.03); oeuf((.92,.08,.62),(.05,.04,.06),None,.04)
for a in np.linspace(0,6.28,7)[:-1]: cone((.85+.13*np.cos(a),.19+.12*np.sin(a),.62),(.84+.22*np.cos(a+.2),.20+.20*np.sin(a+.2),.36),.045,.030,.06)
b=ND.gaussian_filter(r.normal(size=N),(2.2,2.2,9))*1.0; b/=b.std(); b2=ND.gaussian_filter(r.normal(size=N),(1.2,1.2,4)); b2/=b2.std(); D+=(b*.0050+b2*.0022)
g=ND.gaussian_filter(r.normal(size=N),1.6); g/=g.std(); F+=g*.00055                     # touche du modeleur, à peine
D=smin(F,D,.012); D[...,0]=1
V,Q,_,_=measure.marching_cubes(D,0,spacing=(h,)*3); V=V+X0
for _ in range(3):
    A=np.zeros_like(V); n_=np.zeros(len(V))
    for i,j in((0,1),(1,2),(2,0)): np.add.at(A,Q[:,i],V[Q[:,j]]); np.add.at(A,Q[:,j],V[Q[:,i]]); np.add.at(n_,Q[:,i],1); np.add.at(n_,Q[:,j],1)
    V=V*.55+A/n_[:,None]*.45

L,nl=ND.label(D<0); print('morceaux',nl,'sommets',len(V),'faces',len(Q),V.min(0).round(2),V.max(0).round(2)); np.savez_compressed(os.path.dirname(os.path.abspath(__file__))+'/donnees/pecheur.npz',V=np.round(V*15000).astype(np.int16),F=Q.astype(np.uint32))
