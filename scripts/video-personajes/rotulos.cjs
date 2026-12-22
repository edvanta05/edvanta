const {chromium}=require('playwright');const fs=require('fs');const S=process.env.VIDEO_DIR+'/ui/';
const logo=fs.readFileSync('public/img/logo-edvanta.svg','utf8');
const css=`*{box-sizing:border-box;margin:0}body{background:transparent;font-family:Inter;color:#152d60}
#x{display:inline-block;padding:40px}.card{background:#fff;border-radius:30px;box-shadow:0 18px 44px rgba(5,15,50,.35);display:flex;align-items:center;gap:26px;padding:26px 40px 26px 28px}
.n{width:76px;height:76px;border-radius:24px;background:#459ea4;color:#fff;font-weight:800;font-size:42px;display:grid;place-items:center;flex:none}.t{font-weight:700;font-size:42px;letter-spacing:-.02em;line-height:1.15}
.sub{background:rgba(9,20,56,.86);color:#fff;border-radius:22px;padding:18px 36px;font-weight:600;font-size:38px}
.tit{color:#fff;font-weight:800;font-size:112px;letter-spacing:-.035em;line-height:1.02;text-shadow:0 8px 34px rgba(5,12,45,.7)}.tit em{font-style:normal;color:#7fe3dc}
.tag{background:#fff;border-radius:999px;padding:12px 26px;font-weight:700;font-size:26px;color:#152d60;box-shadow:0 8px 20px rgba(0,0,0,.25);display:flex;gap:12px;align-items:center}.d{width:16px;height:16px;border-radius:50%}`;
const card=(n,t)=>`<div class=card><div class=n>${n}</div><div class=t>${t}</div></div>`;const sub=t=>`<div class=sub>${t}</div>`;
const tag=(c,t)=>`<div class=tag><i class=d style="background:${c}"></i>${t}</div>`;
const U={titulo:`<div class=tit>Tus gotas,<br><em>paso a paso</em></div>`,c1:card(1,'El frasco de tu fórmula'),c2:card(2,'La fecha límite de uso'),c3:card(3,'Bien guardado'),
 reto:`<div class=card style="padding:36px 48px;max-width:860px"><div class=t style="font-size:54px">¿La punta del frasco<br>puede tocar el ojo?</div></div>`,
 no:`<div class=card style="background:#c8374a;padding:26px 48px"><div class=t style="color:#fff;font-size:56px;font-weight:800">No. Nunca lo toca.</div></div>`,
 s1:sub('Hoy vas a aprender a revisar tus gotas.'),s2:sub('Antes de aplicarlas, revisa tres cosas.'),s3:sub('Hora del reto: piénsalo un momento.'),s4:sub('Así la gota se mantiene limpia.'),
 s5:sub('Consulta siempre con tu médico o químico farmacéutico.'),g0:tag('#1f9d6b','Animado sin gastar créditos'),g1:tag('#d98b12','Clip que ya habías pagado, reutilizado'),
 fin:`<div class=card style="padding:34px 70px"><div style="width:400px;height:216px">${logo.replace('<svg','<svg width=400')}</div></div>`,
 capsula:`<div style="width:3000px;height:1500px;border-radius:750px;overflow:hidden;display:flex;box-shadow:0 0 90px rgba(0,0,40,.45);position:relative"><div style="flex:1;background:linear-gradient(#3a86f0,#0b5bd8 30%,#0747b0 75%,#06388c)"></div><div style="flex:1;background:linear-gradient(#6df0ea,#1fcfd0 30%,#12adb0 75%,#0b8c90);border-left:10px solid #06388c"></div><div style="position:absolute;left:420px;right:420px;top:130px;height:120px;border-radius:60px;background:linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,.08))"></div></div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:3400,height:1900}});for(const[k,h]of Object.entries(U)){await p.setContent(`<style>${css}</style><div id=x>${h}</div>`);await (await p.$('#x')).screenshot({path:S+k+'.png',omitBackground:true})}await b.close()})()
