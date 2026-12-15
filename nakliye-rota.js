/* YemAkıl Nakliye — yol mesafesi motoru (V274). Tarayıcıda ve Node'da çalışır.
   Yol ağı: nakliye-yol.bin (tools/nakliye_yol.py; © OpenStreetMap katkıcıları, ODbL).
   Yüklü kamyon için ana yolları (otoyol, devlet yolu) öne alan güzergâh bulunur, onun km'si verilir. Yerleşim ile en yakın yol arası kuş uçuşu × 1,3 sayılır. */
(function(G){
/* V275 (kullanıcı kararı 15.12.2026: "dağ yolları tercihimiz değil, araçlar yüklü; ana güzergâhlar seçilsin"):
   güzergâh seçiminde il/ilçe/köy yolları ağır cezalıdır, otoyol ve devlet yolu öne alınır (HIZ = seçim ağırlığı, gerçek hız değil).
   Süre tahmini ayrı, gerçekçi kamyon hızlarıyla (SURE_HIZ) yapılır. Sıra: otoyol, devlet yolu, il yolu (birincil), ilçe yolu (ikincil), köy yolu (üçüncül), sınıfsız. */
var HIZ=[85,80,55,28,16,12],SURE_HIZ=[80,72,60,48,36,30];
/* V278 (kullanıcı bildirimi: "km'lerde hata var"): yola bağlanma parçası seçimde en düşük yol sınıfı kadar ağır sayılır (ERISIM_AG);
   eskiden 30 sayıldığı için ilçe/köy yolundan giden güzergâh yerine düz çizgi × 1,3 seçilebiliyordu (ör. Çamlıyayla). Düz çizgi artık yalnız 3 km'den yakın yerlerde ve yol km'sinden kısaysa kullanılır. */
var ERISIM_AG=12,DOGRUDAN_KM=3;
var ERISIM_K=1.3,ERISIM_HIZ=30,R=6371.008,RAD=Math.PI/180;
var A=null;
function kus(a,b,c,d){var x=(d-b)*RAD*Math.cos((a+c)/2*RAD),y=(c-a)*RAD;return R*Math.sqrt(x*x+y*y)}
function yukle(buf){
 var dv=new DataView(buf);if(dv.getUint32(0,true)!==0x31594b4e)throw new Error("yol dosyası bozuk");
 var N=dv.getInt32(4,true),E=dv.getInt32(8,true),la0=dv.getInt32(12,true)/1e5,lo0=dv.getInt32(16,true)/1e5,las=dv.getInt32(20,true)/1e5,los=dv.getInt32(24,true)/1e5;
 var o=28,lat=new Float32Array(N),lon=new Float32Array(N),i,j;
 for(i=0;i<N;i++)lat[i]=la0+dv.getUint16(o+2*i,true)*las/65535;o+=2*N;
 for(i=0;i<N;i++)lon[i]=lo0+dv.getUint16(o+2*i,true)*los/65535;o+=2*N;
 var u8=new Uint8Array(buf),dgO=o,eO=o+N,deg=new Int32Array(N+1),p=eO,k,v;
 for(i=0;i<N;i++){k=u8[dgO+i];deg[i]+=k;for(j=0;j<k;j++,p+=5){v=u8[p]|u8[p+1]<<8|u8[p+2]<<16;deg[v]++}}
 var bas=new Int32Array(N+1),t=0;for(i=0;i<N;i++){bas[i]=t;t+=deg[i]}bas[N]=t;
 var hed=new Int32Array(2*E),uz=new Uint16Array(2*E),sn=new Uint8Array(2*E),yer=bas.slice(0,N),enDus=new Uint8Array(N).fill(9),w,s;
 p=eO;for(i=0;i<N;i++){k=u8[dgO+i];for(j=0;j<k;j++,p+=5){v=u8[p]|u8[p+1]<<8|u8[p+2]<<16;w=u8[p+3]|u8[p+4]<<8;s=w>>13;w&=8191;
  hed[yer[i]]=v;uz[yer[i]]=w;sn[yer[i]++]=s;hed[yer[v]]=i;uz[yer[v]]=w;sn[yer[v]++]=s;
  if(s>0){enDus[i]=1;enDus[v]=1}}}
 /* ızgara dizini (0,05°): yerleşimi en yakın yola bağlamak için; yalnız otoyola bağlı düğümler atlanır */
 var C=0.05,gx=Math.ceil(los/C)+1,gy=Math.ceil(las/C)+1,hb=new Int32Array(gx*gy+1),hc=new Int32Array(N),c;
 for(i=0;i<N;i++){c=hc[i]=Math.floor((lat[i]-la0)/C)*gx+Math.floor((lon[i]-lo0)/C);hb[c+1]++}
 for(i=0;i<gx*gy;i++)hb[i+1]+=hb[i];
 var hl=new Int32Array(N),hy=hb.slice(0,gx*gy);for(i=0;i<N;i++)hl[hy[hc[i]]++]=i;
 A={N:N,E:E,lat:lat,lon:lon,bas:bas,hed:hed,uz:uz,sn:sn,enDus:enDus,C:C,gx:gx,gy:gy,la0:la0,lo0:lo0,hb:hb,hl:hl,
  dist:new Float64Array(N),once:new Int32Array(N),kenar:new Int32Array(N),muhur:new Int32Array(N),tur:0,yig:new Int32Array(N+8),konum:new Int32Array(N)};
 return A}
function yakin(la,lo,adet){ /* en yakın 'adet' düğüm: [[düğüm, kuş uçuşu km], …] */
 var cy=Math.floor((la-A.la0)/A.C),cx=Math.floor((lo-A.lo0)/A.C),bul=[],r,x,y,c,i,n,d;
 for(r=0;r<40;r++){
  for(y=cy-r;y<=cy+r;y++){if(y<0||y>=A.gy)continue;for(x=cx-r;x<=cx+r;x++){if(x<0||x>=A.gx)continue;if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r)continue;
   c=y*A.gx+x;for(i=A.hb[c];i<A.hb[c+1];i++){n=A.hl[i];if(A.enDus[n]===9)continue;d=kus(la,lo,A.lat[n],A.lon[n]);bul.push([n,d])}}}
  if(bul.length>=adet){bul.sort(function(a,b){return a[1]-b[1]});if(bul[adet-1][1]<=r*A.C*111*0.75)break}}
 bul.sort(function(a,b){return a[1]-b[1]});return bul.slice(0,adet)}
function rota(la1,lo1,la2,lo2){
 if(!A)throw new Error("yol ağı yüklenmedi");
 var duz=kus(la1,lo1,la2,lo2);
 if(duz<0.05)return {km:0,saat:0,erisim:0,sinif:[0,0,0,0,0,0],kus:duz,yol:true};
 var S=yakin(la1,lo1,3),T=yakin(la2,lo2,3);
 if(!S.length||!T.length)return {km:duz*ERISIM_K,saat:duz*ERISIM_K/ERISIM_HIZ,erisim:duz*ERISIM_K,sinif:[0,0,0,0,0,0],kus:duz,yol:false};
 var N=A.N,dist=A.dist,once=A.once,ken=A.kenar,muh=A.muhur,tur=++A.tur,H=A.yig,pos=A.konum,hn=0,i,n,d,e,v,nd;
 function yukari(k){var x=H[k],dx=dist[x],p;while(k>0){p=(k-1)>>1;if(dist[H[p]]<=dx)break;H[k]=H[p];pos[H[k]]=k;k=p}H[k]=x;pos[x]=k}
 function asagi(k){var x=H[k],dx=dist[x],c;for(;;){c=2*k+1;if(c>=hn)break;if(c+1<hn&&dist[H[c+1]]<dist[H[c]])c++;if(dist[H[c]]>=dx)break;H[k]=H[c];pos[H[k]]=k;k=c}H[k]=x;pos[x]=k}
 function koy(n,d,o,e){if(muh[n]===tur){if(d>=dist[n])return;dist[n]=d;once[n]=o;ken[n]=e;yukari(pos[n])}else{muh[n]=tur;dist[n]=d;once[n]=o;ken[n]=e;H[hn]=n;pos[n]=hn;yukari(hn++)}}
 var hedef={},enIyi=Infinity,son=-1,tEr=0;
 T.forEach(function(t){hedef[t[0]]=t[1]*ERISIM_K});
 S.forEach(function(s){koy(s[0],s[1]*ERISIM_K/ERISIM_AG,-1-Math.round(s[1]*ERISIM_K*1000),-1)});
 /* doğrudan (yola girmeden) gitme seçeneği: çok yakın yerler */
 var dogrudan=duz*ERISIM_K/ERISIM_HIZ;
 while(hn){n=H[0];d=dist[n];if(d>=enIyi)break;H[0]=H[--hn];if(hn){pos[H[0]]=0;asagi(0)}pos[n]=-1;
  if(hedef[n]!==undefined){nd=d+hedef[n]/ERISIM_AG;if(nd<enIyi){enIyi=nd;son=n;tEr=hedef[n]}}
  for(e=A.bas[n];e<A.bas[n+1];e++){v=A.hed[e];nd=d+A.uz[e]/1000/HIZ[A.sn[e]];if(muh[v]!==tur||(pos[v]>=0&&nd<dist[v]))koy(v,nd,n,e)}}
 if(son<0)return {km:duz*ERISIM_K,saat:dogrudan,erisim:duz*ERISIM_K,sinif:[0,0,0,0,0,0],kus:duz,yol:false};
 var sinif=[0,0,0,0,0,0],km=0,sEr=0;n=son;
 while(once[n]>=0){e=ken[n];sinif[A.sn[e]]+=A.uz[e]/1000;km+=A.uz[e]/1000;n=once[n]}
 sEr=(-1-once[n])/1000;
 if(duz<=DOGRUDAN_KM&&duz*ERISIM_K<km+sEr+tEr)return {km:duz*ERISIM_K,saat:dogrudan,erisim:duz*ERISIM_K,sinif:[0,0,0,0,0,0],kus:duz,yol:true};
 var saat=(sEr+tEr)/ERISIM_HIZ;for(i=0;i<6;i++)saat+=sinif[i]/SURE_HIZ[i];
 return {km:km+sEr+tEr,saat:saat,erisim:sEr+tEr,sinif:sinif,kus:duz,yol:true}}
var NKR={yukle:yukle,rota:rota,kus:kus,hazir:function(){return !!A},HIZ:HIZ};
if(typeof module!=="undefined"&&module.exports)module.exports=NKR;else G.NKR=NKR;
})(typeof window!=="undefined"?window:globalThis);
