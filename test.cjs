// node test.cjs • yalnızca bu projeye ait güvenilir iş akışıyla çalıştırın.
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
// Windows ve diğer sistemlerde aynı metni karşılaştırmak için satır sonlarını eşitle.
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n?/g, '\n');
const flow=JSON.parse(read('Koc.json')),html=read('Demo.html');
const js=n=>flow.nodes.find(x=>x.name===n).parameters.jsCode;
const source=js('Öğrenme ve plan').split('\nconst a=motor()')[0].trim();
const a=Function(source+';return motor()')();
const t=Date.parse('2026-12-14T15:00:00Z'),{H,D}=a;
const init=()=>a.initial(t),log=(p,d=12,k=0,back=0,time=t)=>a.run(p,time,{op:'log',k,back,n:20,d,y:20-d,z:0});
const sample=()=>{let p=init();log(p);return p};
let results=[],group='',counts={};
function test(title,actual,expected){assert.deepEqual(actual,expected,title);counts[group]=(counts[group]||0)+1;results.push(group+' | '+title+' | '+JSON.stringify(actual)+' | GEÇTİ')}
function probe(p,value,second,at=t){const q=a.run(p,at,{op:'ask'}).task;let x=a.run(p,at,{op:'answer',id:q.id,value});if(second!==undefined)x=a.run(p,at,{op:'answer',id:q.id,value:second});return x}
group='Haftalık veri';
let p=init();test('Yeni kod',a.decide(p,t).mode,'S0');log(p,16,0,1);log(p);log(p,18,1);
test('İki konu iki hafta',p.rows.length,3);
test('Düşüş',a.stats(p,t)[0].drop,true);
test('Öncelik',a.stats(p,t)[0].k,0);
test('Yarın',a.snapshot(p,t).plan[0].date,'2026-12-15');
test('İkinci gün',a.snapshot(p,t).plan[1].date,'2026-12-16');
log(p,19);test('Haftayı güncelle',p.rows.length,3);test('Yeni öncelik',a.stats(p,t)[0].k,1);
for(const [name,change] of Object.entries({fazla:{d:15},eksik:{z:0},negatif:{d:-1,y:19},kesir:{d:12.5,y:5.5},hafta:{back:12},konu:{k:6},sıfır:{n:0,d:0,y:0,z:0}})){
 const json=JSON.stringify(p);const r=a.run(p,t,{op:'log',n:20,d:12,y:6,z:2,k:0,back:0,...change});test(name,!!r.error&&JSON.stringify(p)===json,true)}
test('Düşük örnek',a.run(init(),t,{op:'log',n:3,d:1,y:1,z:1,k:0,back:0}).decision.mode,'S0');
test('Pazar 23.59',a.monday(t-18*H-1),'2026-12-07');test('Pazartesi 00.00',a.monday(t-18*H),'2026-12-14');
group='Soru bankası';
const keys=[[32,27,4],[5,7,6],[8,7,7],[9,5,25],[3,25,5],[20,170,200]];
for(let k=0;k<6;k++)for(let l=0;l<3;l++){
 const make=()=>{const p=init();log(p,[10,15,18][l],k);return p};
 const key=keys[k][l],name=a.topics[k]+' / '+l;
 let r=probe(make(),key);test(name+' doğru',[r.probes[0].result,r.probes[0].k,r.probes[0].l,r.plan[0].level],['dogru',k,l,Math.min(l+1,2)]);
 r=probe(make(),-1,key);test(name+' düzeltme',[r.probes[0].result,r.plan[0].level,r.rows[0].n],['duzeldi',l,20]);
 r=probe(make(),-1,-1);test(name+' destek',[r.probes[0].result,r.plan[0].level],['destek',Math.max(0,l-1)])
}
group='Temas kararı';
p=sample();test('23 saat',a.decide(p,t+23*H).mode,'Bekle');
test('24 saat',a.tick(p,t+D).mode,'S2');
test('Davet kutusu',a.snapshot(p,t+D).inbox.mode,'S2');
test('Aynı anda ikinci tarama',a.tick(p,t+D).mode,'Bekle');
p.from=0;p.to=24;
test('43 saat',a.tick(p,t+D+43*H).mode,'Bekle');test('44 saat',a.tick(p,t+D+44*H).mode,'S2');
test('Geri çekilme',a.tick(p,t+D+44*H+95*H).why.includes('dört'),true);
test('Dört gün sonrası',a.tick(p,t+D+44*H+96*H).mode,'S0');
test('Üçüncü mesaj yok',p.mail.length,2);
p=sample();p.mail=[1,3,5].map(i=>({t:t+i*D}));p.reply=t+5*D+1;
test('Yedi günde üç',a.decide(p,t+7*D).why.includes('üç'),true);
test('En eski mesaj sınırda çıkar',a.decide(p,t+8*D).mode,'S2');
p=sample();test('16.00 sessiz',a.decide(p,t+46*H).mode,'Bekle');test('17.00 uygun',a.decide(p,t+47*H).mode,'S2');test('20.00 sessiz',a.decide(p,t+50*H).mode,'Bekle');
test('Saat reddi',!!a.run(p,t,{op:'prefs',from:19,to:12}).error,true);
log(p,18);test('Yeni veri daveti iptal eder',a.tick(p,t+D).mode,'S0');
test('Haftalık yoklama',a.tick(p,t+7*D).mode,'S1');
p=sample();log(p,15);test('71 saat',a.decide(p,t+71*H).mode,'S0');test('72 saat',a.decide(p,t+72*H).mode,'S1');
p=sample();probe(p,0,0);probe(p,0,0,t+H);test('Birlikte plan',a.decide(p,t+2*D).mode,'S3');
test('Hedef küçültme',a.run(p,t+2*D,{op:'choose',index:2}).plan[0].job.includes('tek soru'),true);
p=sample();a.run(p,t,{op:'pause'});test('Ara',a.tick(p,t+6*D).mode,'Bekle');test('Ara bitişi',a.tick(p,t+7*D).mode,'S1');
a.run(p,t+7*D,{op:'off'});test('Kapalı',a.tick(p,t+10*D).mode,'Bekle');
a.run(p,t+11*D,{op:'resume'});test('Devam',p.off,false);a.run(p,t+11*D,{op:'help'});test('İnsan desteği',a.tick(p,t+12*D).mode,'S4');test('Görev durdu',!!a.run(p,t+12*D,{op:'ask'}).error,true);
group='Hata ve bütünlük';
p=sample();let k=a.run(p,t,{op:'ask'}).task.id;
const answer={op:'answer',id:k,value:'32'};
test('Anahtar uyuşmazlığı',!!a.run(p,t,answer,31).error,true);
test('Boş değer',!!a.run(p,t,{...answer,value:''}).error,true);
test('Süresi geçmiş',!!a.run(p,t+D,answer).error,true);
test('Hatalı kimlik',!!a.run(p,t,{...answer,id:'x'}).error,true);
test('API başarı yolu',a.run(p,t,answer,32).feedback.includes('Math.js'),true);
test('Aynı yanıtı yineleme',!!a.run(p,t,answer).error,true);
test('Yerel yedek',probe(sample(),32).feedback.includes('Yerel'),true);
test('Deneme paneli aynı kurallar',html.includes(source),true);
test('Saatlik motor aynı',js('Teması yeniden değerlendir').includes(source),true);
test('Prova',Function(js('Zamanı hızlandır'))().map(x=>x.json.mode),['Bekle','S2','Bekle','S2','Bekle','S0']);
test('Bağlantılar',Object.values(flow.connections).every(x=>Object.values(x).flat(2).every(y=>flow.nodes.some(z=>z.name===y.node))),true);
test('Hesap bilgisi yok',flow.nodes.some(x=>x.credentials),false);
test('Yeniden deneme',flow.nodes.filter(x=>x.retryOnFail).length,2);
test('Zamanlayıcı',flow.nodes.find(n=>n.type.endsWith('scheduleTrigger')).parameters.rule.interval[0].expression,'0 0 * * * *');
group='E-posta kanalı';
const mailCode=js('Gelen kutusu kaydı');
const runMail=Function('$getWorkflowStaticData','$input','$execution','Date',mailCode.replace('const enabled=false;','const enabled=true;'));
function sendTrial(id='D01',mode='S2',exec='production',overrides={},age=0){
 const m={t:t-age,msg:'Deneme',mode};
 const profile={...sample(),reply:t-D,mail:[m],...overrides};
 const g={[id]:profile};
 const run=()=>runMail(()=>g,{all:()=>[{json:{id,mode,msg:'Deneme'}}]},{mode:exec},class extends Date{static now(){return t}})[0].json.email;
 return [run(),run()];
}
test('S1 tek deneme',sendTrial('D01','S1'),[true,false]);
test('S2 tek deneme',sendTrial(),[true,false]);
test('S3 tek deneme',sendTrial('D01','S3'),[true,false]);
for(const mode of ['Bekle','S0','S4'])test(mode+' gönderim yok',sendTrial('D01',mode)[0],false);
for(const id of ['D02','D03','D04','D05'])test(id+' gönderim yok',sendTrial(id)[0],false);
for(const x of ['test','manual','cli'])test(x+' gönderim yok',sendTrial('D01','S2',x)[0],false);
for(const [name,o] of Object.entries({ara:{paused:t+D},destek:{help:true},kapalı:{off:true},saat:{from:19},yanıt:{reply:t}}))test(name+' engeli',sendTrial('D01','S2','trigger',o)[0],false);
test('Eski daveti tekrarlama',sendTrial('D01','S2','trigger',{},121000)[0],false);
test('Dağıtımda kapalı',mailCode.includes('const enabled=false;'),true);
test('Gmail alıcısı boş',flow.nodes.find(x=>x.type.endsWith('gmail')).parameters.sendTo,'');
test('Otomatik yeniden gönderme kapalı',flow.nodes.find(x=>x.type.endsWith('gmail')).retryOnFail,false);
const outcome=Function('$getWorkflowStaticData','$input','$',js('Teslim durumunu kaydet'));
for(const [input,want] of [[{id:'demo'},true],[{error:'bağlantı'},false]]){
 let g={D01:{mail:[{t}],logs:[]}};
 const r=outcome(()=>g,{first:()=>({json:input})},()=>({all:()=>[{json:{email:true,t,mode:'S2'}}]}));
 test('Kabul durumu '+want,r[0].json.accepted,want);
}


group='Karar ajanı';
p=sample();log(p,16,0,1);log(p,18,1);const brief=a.summary(p,t);
const rec={oncelikli_konu:'Üslü ifadeler',performans_degerlendirmesi:'Düşüş var.',mudahale_turu:'S2',mudahale_gerekli:true,karar_gerekcesi:'Üslü ifadelerde düşüş var.',calisma_plani:'İki örnek incele.',ogrenci_mesaji:'Birlikte bir soru çözelim mi?',sonraki_kontrol_saat:48};
test('Yalnız öncelikli aday',brief.adaylar,['Üslü ifadeler']);
test('Önceki hafta',brief.konular[0].onceki.dogru,16);
test('Özette yalnız izinli alanlar',Object.keys(brief).sort(),['adaylar','konular','son_yedi_gunde_davet','yanitsiz']);
test('Geçerli plan',a.checkAdvice(JSON.stringify(rec),brief),rec);
test('Bozuk JSON',a.checkAdvice('{',brief),null);
for(const [key,val] of Object.entries({oncelikli_konu:'Denklemler',mudahale_turu:'S3',mudahale_gerekli:false,sonraki_kontrol_saat:0,ogrenci_mesaji:'Bir bağlantı https://example.org',calisma_plani:'',fazla:1}))test('Ret '+key,a.checkAdvice({...rec,[key]:val},brief),null);
for(const msg of ['Seni 22 kez uyardım.','a@b.com','<html>','Şifreni paylaş','x'.repeat(181)])test('İleti süzgeci '+msg.slice(0,5),a.checkAdvice({...rec,ogrenci_mesaji:msg},brief),null);
p.advice={...rec,k:0,t};test('Plan değişti',a.snapshot(p,t).plan[0].job,rec.calisma_plani);
test('24 saat erken',a.decide(p,t+D).mode,'Bekle');
test('48 saatte davet',a.decide(p,t+2*D).msg,rec.ogrenci_mesaji);
test('Sessiz saat üstün',a.decide(p,t+2*D+3*H).mode,'Bekle');
p.advice.mudahale_turu='S0';p.advice.mudahale_gerekli=false;
test('Yapay zekâ sessiz kalır',a.tick(p,t+2*D).mode,'S0');
test('Bir hafta sonra yeni kayıt istenir',a.tick(p,t+7*D).mode,'S1');
a.run(p,t+7*D,{op:'off'});test('Takip kapalıyken öneri yok',a.snapshot(p,t+8*D).advice,null);
test('Ana talimat birebir',read('ANA_PROMPT.md').includes(flow.nodes.find(n=>n.type.endsWith('.agent')).parameters.options.systemMessage),true);
test('Gmail paylaşımda devre dışı',flow.nodes.find(n=>n.type.endsWith('.gmail')).disabled,true);

const summary=results.length+' / '+results.length+' geçti';
fs.writeFileSync(path.join(__dirname,'Testler.txt'),[summary,JSON.stringify(counts),'',...results].join('\n')+'\n');console.log(summary,counts);
