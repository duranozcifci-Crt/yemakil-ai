const {grad,benek}=require('./lib');
// ortak organ boyaları (seroza, kas, kesik duvar)
module.exports=P=>grad(P+'s','r',[[0,'#f8e6dd'],[.55,'#e2b8ac'],[1,'#a9726a']],{cx:.36,cy:.28,r:.85})+benek(P+'b',.35,2,.09,5)
 +grad(P+'h','r',[[0,'#fff',.5],[1,'#fff',0]],{cx:.5,cy:.5,r:.5});
