const f=require('./Koc.json'),assert=require('node:assert/strict'),fs=require('fs');
const run=(name,x={},d={})=>new Function('$input','$',f.nodes.find(n=>n.name===name).parameters.jsCode)({first:()=>({json:x})},k=>({first:()=>({json:d[k]})}))[0].json;
const pick=(Düzey='Otomatik',p={},Kod='D01')=>run('Soruyu seç',p,{'Koç':{Düzey,Kod}});
function test(level,one,two,method='Fark',response={error:'503'},p={}){
 const s=pick(level,p),a=run('İlk kontrol',{Sonuç:one,Yöntem:method},{'Soruyu seç':s});
 const t=run('İpucunu seç',response,{'İlk kontrol':a});
 const v=run('Süreç izleme',{Sonuç:two},{'İpucunu seç':t});
 return {...run('Proaktif hedef',v),hint:t.hint,ai:t.ai}
}
let logs=[];function check(title,value,want){assert.deepEqual(value,want);logs.push(title+' | '+JSON.stringify(value)+' | GEÇTİ')}
const k=(a,b)=>test('Kolay',a,b);
check('İlk oturum',pick().level,1);
check('İki doğru sonrası düzey',k('14','14').duzey,2);
check('İpucundan sonra',k('36','14').durum,'Düzeldi');
check('Doğrudan yanlışa',k('14','36').durum,'Yeniden kontrol');
check('İki yanlış',k('9','8').durum,'Destek gerekli');
check('Hatalı biçim kayıt izni',k('','14').save,false);
check('Orta düzey',test('Orta','8,A,9','8,a,9').duzey,3);
check('Zor düzey üst sınır',test('Zor','12,96,120,12','12,96,120,12').duzey,3);
check('Zor düzey destek',test('Zor','1,2,3,4','1,2,3,4').duzey,2);
check('503 yerel ipucu',k('36','14').hint.includes('farkını'),true);
check('Model seçimi',test('Kolay','35','14','Fark',{message:{content:{adim:'kur'}}}).hint.includes('toplamını'),true);
check('Bozuk model çıktısı',test('Kolay','36','14','Fark',{message:{content:{adim:'x'}}}).ai,false);
check('Profil okuma hatası',pick('Otomatik',{error:'401'}).save,false);
check('Geçersiz profil',pick('Otomatik',{anahtar:'D01',duzey:8}).save,false);
const p={anahtar:'D01',duzey:2,tarih:new Date(Date.now()-4*86400000).toISOString()};
check('Kayıtlı düzey',pick('Otomatik',p).level,2);
check('Üç günlük eşik',pick('Otomatik',p).signal.includes('üç gün'),true);
assert.throws(()=>pick('Kolay',{},'ad@örnek'));check('Geçersiz kod reddi',true,true);
check('Metin enjeksiyonunda kayıt',k('<b>14</b>','14').save,false);
check('Bağlantı hedefleri',Object.values(f.connections).every(x=>x.main.flat().every(y=>f.nodes.some(n=>n.name===y.node))),true);
check('Kimlik bilgisi alanı yok',f.nodes.every(n=>!n.credentials),true);

// Beklenen değerler soru bankasından bağımsız tutulur.
const cases = {
 Kolay: [['K2','14'],['K3','39'],['K4','97']],
 Orta: [['O2','8,A,9'],['O3','30,B,18'],['O4','5,A,18']],
 Zor: [['Z2','12,96,120,12'],['Z3','12,1,31'],['Z4','12,128,140,5']]
};
const demo=fs.readFileSync(__dirname+'/Demo.html','utf8').split('<script>')[1].split('</script>')[0];
const local=new Function(demo+'\nreturn {select,score,teach,finish}')();
for(const [level,group] of Object.entries(cases)){
 let prev={};
 for(const [id,ans] of group){
  const s=pick(level,prev);
  check(id+' seçim ve cevap anahtarı',[s.q.id,s.q.key.join(',')],[id,ans]);
  const r=test(level,ans,ans,'Emin değilim',{},prev);
  check(id+' iki doğru',[r.durum,r.save],['İki doğru',true]);
  const sel=local.select({Kod:'D01',Düzey:level},prev,Date.now());
  const a=local.score(sel,{Sonuç:ans});
  const out=local.finish(local.teach(sel,a,{}),a);
  check(id+' çevrimdışı uyum',[sel.q,out.summary],[s.q,r.summary]);
  prev=r;
 }
 check(level+' başa dönüş',pick(level,prev).q.id,group[0][0]);
}
check('Gelecek tarih engeli',pick('Otomatik',{...p,tarih:'2099-01-01T00:00:00.000Z'}).save,false);
check('Profil ve hata birlikte',pick('Otomatik',{...p,error:'401'}).save,false);
check('Başka kodun profili',pick('Otomatik',{...p,anahtar:'D02'}).save,false);
check('Takvim dışı tarih',pick('Otomatik',{...p,tarih:'2025-02-30T00:00:00.000Z'}).save,false);
for(const hours of [71,72]){
 const profile={...p,tarih:new Date(Date.now()-hours*3600000).toISOString()};
 check(hours+' saat',pick('Otomatik',profile).signal.includes('üç gün'),hours>=72);
}
check('36 ara toplam önceliği',test('Kolay','36','14','Toplama',{message:{content:{adim:'kur'}}}).hint.includes('doğru buldun'),true);
check('Boş alan reddi',test('Orta','8,,A,9','8,A,9').save,false);
check('Tablo kimliği yok',f.nodes.filter(n=>n.parameters.documentId).map(n=>n.parameters.documentId.value),['TABLO_ID','TABLO_ID']);
check('Yeniden deneme',f.nodes.filter(n=>n.retryOnFail && n.maxTries===2 && n.waitBetweenTries===1200 && n.onError==='continueRegularOutput').length,3);
console.log(logs.length);
fs.writeFileSync(__dirname+'/Testler.txt',logs.join('\n')+'\n');


