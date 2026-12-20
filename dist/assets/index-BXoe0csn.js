(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const el={heroScene:"./assets/hero-scene.webp",heroNear:"./assets/hero-near.webp",stonePedestal:"./assets/stone-pedestal.webp",cornerSprig:"./assets/corner-sprig.webp",atelierNear:"./assets/atelier-near.webp",linenWarm:"./assets/linen-warm.webp",linenDark:"./assets/linen-dark.webp",stitchGridsJson:"./assets/objects/stitch-grids.json"},qr={unravelStart:.08,unravelEnd:.18,collectionStart:.175,collectionAssembleEnd:.315,atelierRevealStart:.355,atelierRevealEnd:.382,atelierStart:.36,atelierProgressEnd:.555,peelStart:.56,peelEnd:.65,botanicalsStart:.65,botanicalsEnd:.85,zipStart:.85,zipEnd:.91},an=[{id:"red-lacquer",aliases:["red-silence","bodiless-lacquer"],index:0,number:"01",code:"NO. 01",stampCode:"N°01",sealCn:"壹",categoryEn:"NO. 01 / BODILESS LACQUER",titleEn:"RED LACQUER",titleLines:["RED LACQUER"],titleCn:"坊巷朱漆",districtCn:"三坊七巷",districtEn:"Sanfang Qixiang",vesselShape:"gourd",vesselNameCn:"脱胎葫芦漆瓶",summaryNotesEn:"Double-Gourd Vase · Sanfang Qixiang · Hibiscus",summaryNotesCn:"脱胎葫芦漆瓶 · 三坊七巷 · 佛桑",descriptionEn:"A whitewashed courtyard in Sanfang Qixiang at late noon. Thirty-six coats of ramie-bodied lacquer pinched at the waist with braided antique gold, crowned with hand-counted crimson hibiscus.",descriptionCn:"三十六道夏布生漆成葫芦素形，正红佛桑绣绕瓶身。",specsEn:"36-LAYER RAMIE · HAND-RUBBED URUSHI · STITCHED BY HAND",photoUrl:"./assets/objects/01-lacquerware.webp",secondaryPhotoUrl:"./assets/objects/03-hibiscus.webp",theme:{bg:"#1d0609",bgDeep:"#120305",accent:"#e6393e",ink:"#f5ede4",inkMuted:"#d6c3bb",rimLight:"#e6393e"},notes:[{tierEn:"MATERIAL",tierCn:"材",nameEn:"Ramie & lacquer",nameCn:"夏布生漆",detailEn:"featherlight bodiless shell"},{tierEn:"CRAFT",tierCn:"工",nameEn:"Matte urushi",nameCn:"黑推光艺",detailEn:"thirty-six coats, braided gold"},{tierEn:"MOTIF",tierCn:"境",nameEn:"Fuzhou hibiscus",nameCn:"坊巷佛桑",detailEn:"crimson petals, gnarled banyan"}],memoryCard:{edition:"NO. 01 / 300",origin:"福州三坊七巷 · 衣锦坊脱胎漆艺案",craft:"沈绍安一脉夏布裱褙脱胎，双葫芦素坯水磨哑黑推光，正红丝线计格绣佛桑。",provenance:"中国首批国家级非物质文化遗产 · 福州脱胎漆器髹饰技艺。"}},{id:"after-rain",aliases:["oil-umbrella","oil-paper-umbrella"],index:1,number:"02",code:"NO. 02",stampCode:"N°02",sealCn:"贰",categoryEn:"NO. 02 / OIL-PAPER UMBRELLA",titleEn:"AFTER RAIN",titleLines:["AFTER RAIN"],titleCn:"烟山青伞",districtCn:"烟台山",districtEn:"Yantai Hill",vesselShape:"umbrella",vesselNameCn:"半展油纸伞",summaryNotesEn:"24-Rib Umbrella · Yantai Hill · Jasmine",summaryNotesCn:"半展油纸伞 · 烟台山 · 单瓣茉莉",descriptionEn:"A walled terrace on Yantai Hill ten minutes after summer rain. Twenty-four split bamboo ribs tensioned with tung-oiled paper, holding white single-petal Fuzhou jasmine against the mist.",descriptionCn:"二十四根闽竹撑开桐油素伞，烟雨单瓣茉莉落于伞面。",specsEn:"24 BAMBOO RIBS · 83 CRAFT STEPS · STITCHED BY HAND",photoUrl:"./assets/objects/02-oil-umbrella.webp",secondaryPhotoUrl:"./assets/objects/04-fuzhou-jasmine.webp",theme:{bg:"#071610",bgDeep:"#040e0a",accent:"#d6e6d0",ink:"#f1f4ee",inkMuted:"#c0cfc2",rimLight:"#9dc9a8"},notes:[{tierEn:"MATERIAL",tierCn:"材",nameEn:"Min bamboo",nameCn:"闽竹棉纸",detailEn:"five-year mountain bamboo"},{tierEn:"CRAFT",tierCn:"工",nameEn:"Oiled canopy",nameCn:"八十三道",detailEn:"24 ribs, five-thread hub"},{tierEn:"MOTIF",tierCn:"境",nameEn:"Fuzhou jasmine",nameCn:"烟山茉莉",detailEn:"wet white petals, stone moss"}],memoryCard:{edition:"NO. 02 / 300",origin:"福州仓山烟台山 · 传统油纸伞工坊",craft:"二十四骨长短竹撑穿引五色丝线，素黑桐油纸面手绣单瓣茉莉与苍苔。",provenance:"福州传统工艺三宝之一 · 八十三道古法制伞非遗技艺。"}},{id:"night-seal",aliases:["night-thread","shoushan-seal"],index:2,number:"03",code:"NO. 03",stampCode:"N°03",sealCn:"叁",categoryEn:"NO. 03 / SHOUSHAN STONE SEAL",titleEn:"NIGHT SEAL",titleLines:["NIGHT","SEAL"],titleCn:"双杭篆印",districtCn:"上下杭",districtEn:"Shangxiahang",vesselShape:"seal",vesselNameCn:"寿山石博古钮方印",summaryNotesEn:"Carved Shoushan Seal · Shangxiahang · Dusk",summaryNotesCn:"寿山石方印 · 上下杭 · 闽江夜色",descriptionEn:"Canal arches in Shangxiahang past midnight under one silver thread of moon. Hand-beveled Shoushan stone resting on carved ebony, crowned with an archaic cloud finial and braided violet silk.",descriptionCn:"四足红木几座承托北峰寿山石，博古云纹穿缀紫金印绶。",specsEn:"CARVED AGALMATOLITE · EBONY PLINTH · STITCHED BY HAND",photoUrl:"./assets/objects/05-shoushan-stone.webp",secondaryPhotoUrl:"./assets/objects/07-shangxiahang.webp",theme:{bg:"#080a1c",bgDeep:"#050612",accent:"#b6a5ff",ink:"#f0eef8",inkMuted:"#c3bfdc",rimLight:"#9b87f5"},notes:[{tierEn:"MATERIAL",tierCn:"材",nameEn:"Shoushan stone",nameCn:"北峰寿山",detailEn:"silky agalmatolite, ebony seat"},{tierEn:"CRAFT",tierCn:"工",nameEn:"Cloud finial",nameCn:"博古圆雕",detailEn:"beveled prism, cinnabar whisper"},{tierEn:"MOTIF",tierCn:"境",nameEn:"Night bloom",nameCn:"双杭夜色",detailEn:"violet dusk, braided silk tassel"}],memoryCard:{edition:"NO. 03 / 300",origin:"福州台江上下杭 · 寿山石印艺藏馆",craft:"四足红木几座承托方正寿山石印，博古云钮穿引印绶，堇紫与金丝手绣双杭夜枝。",provenance:"中国首批国家级非物质文化遗产 · 福州寿山石雕技艺。"}}],cs=[{id:"01-lacquerware",legacyKey:"hibiscus",storyIndex:0,storyCode:"01 · RED LACQUER · TREASURE",nameEn:"LACQUERWARE",nameCn:"脱胎漆器",fullNameCn:"福州脱胎漆器",latin:"Shen Shao’an Ramie Lacquer",photoUrl:"./assets/objects/01-lacquerware.webp",note:"夏布裱褙脱胎而成，轻若蝉翼而推光温润，福州工艺三宝之首。"},{id:"02-oil-umbrella",legacyKey:"tanyang-tea",storyIndex:1,storyCode:"02 · AFTER RAIN · TREASURE",nameEn:"OIL UMBRELLA",nameCn:"油纸伞",fullNameCn:"福州油纸伞",latin:"Eighty-Three Craft Steps",photoUrl:"./assets/objects/02-oil-umbrella.webp",note:"八十三道古法制伞，竹骨桐油绯红伞面，撑起三坊七巷与烟台山烟雨。"},{id:"03-hibiscus",legacyKey:"old-banyan",storyIndex:0,storyCode:"01 · RED LACQUER · MOTIF",nameEn:"HIBISCUS",nameCn:"佛桑花",fullNameCn:"三坊七巷佛桑花",latin:"Hibiscus rosa-sinensis",photoUrl:"./assets/objects/03-hibiscus.webp",note:"深红重瓣探出白墙马鞍墙，是榕城盛夏最炽烈的颜色。"},{id:"04-fuzhou-jasmine",legacyKey:"fuzhou-jasmine",storyIndex:1,storyCode:"02 · AFTER RAIN · MOTIF",nameEn:"JASMINE",nameCn:"单瓣茉莉",fullNameCn:"福州单瓣茉莉",latin:"Jasminum sambac",photoUrl:"./assets/objects/04-fuzhou-jasmine.webp",note:"福州传统市花，雨后含露素白五瓣，化作烟山青伞上的清雅十字绣。"},{id:"05-shoushan-stone",legacyKey:"slate-moss",storyIndex:2,storyCode:"03 · NIGHT SEAL · TREASURE",nameEn:"SHOUSHAN STONE",nameCn:"寿山石印",fullNameCn:"福州寿山石印",latin:"Fuzhou Agalmatolite Seal",photoUrl:"./assets/objects/05-shoushan-stone.webp",note:"产自北峰寿山，温润如凝脂，文人篆刻与福州工艺三宝典范。"},{id:"06-old-banyan",legacyKey:"cangshan-rain",storyIndex:0,storyCode:"01 · RED LACQUER · FLORA",nameEn:"OLD BANYAN",nameCn:"百年古榕",fullNameCn:"福州百年大榕树",latin:"Ficus microcarpa",photoUrl:"./assets/objects/06-old-banyan.webp",note:"独木成林、气根垂地，赐予福州「榕城」千载浓荫。"},{id:"07-shangxiahang",legacyKey:"minjiang-olive",storyIndex:2,storyCode:"03 · NIGHT SEAL · QUARTER",nameEn:"SHANGXIAHANG",nameCn:"上下杭桥",fullNameCn:"上下杭三通古桥",latin:"Minjiang Canal Heritage",photoUrl:"./assets/objects/07-shangxiahang.webp",note:"百年前闽商云集之水岸古桥，灯影映水，印证闽都商埠繁华。"},{id:"08-luoxing-pagoda",legacyKey:"pine-smoke",storyIndex:2,storyCode:"03 · NIGHT SEAL · LANDMARK",nameEn:"LUOXING PAGODA",nameCn:"罗星塔",fullNameCn:"马尾罗星塔",latin:"China Tower · Mawei Port",photoUrl:"./assets/objects/08-luoxing-pagoda.webp",note:"扼守闽江入海口，近代世界航标「中国塔」，见证闽都工艺远航四海。"},{id:"09-minjiang-olive",legacyKey:"night-bloom",storyIndex:1,storyCode:"02 · AFTER RAIN · FLORA",nameEn:"MINJIANG OLIVE",nameCn:"闽江青榄",fullNameCn:"福州闽江青橄榄",latin:"Canarium album",photoUrl:"./assets/objects/09-minjiang-olive.webp",note:"闽江两岸檀香青榄，初入口微涩，片刻生津化作清冽回甘。"}],Ms={steps:[{index:0,num:"01",labelEn:"SKETCH",labelCn:"勾稿",targetP:.415,descCn:"素笔勾勒花瓣轮廓。"},{index:1,num:"02",labelEn:"DISTILL",labelCn:"润色",targetP:.465,descCn:"生漆与矿彩浸润夏布。"},{index:2,num:"03",labelEn:"STITCH",labelCn:"飞针",targetP:.535,descCn:"四百余针平绣入器。"}],dossierModal:{titleEn:"THE FUZHOU ATELIER",titleCn:"闽都工艺三宝志 · 脱胎漆器、油纸伞与寿山石雕",intro:"隐于福州三坊七巷衣锦坊，MINDU & BLOOM 将福州「工艺三宝」——脱胎漆器髹饰技艺、传统油纸伞制艺与寿山石雕，与计格手绣融为一体，以当代雕塑语言重现闽都造物风骨。",galleryPhotos:[{url:"./assets/objects/01-lacquerware.webp",caption:"福州脱胎漆器 · 双葫芦素形"},{url:"./assets/objects/02-oil-umbrella.webp",caption:"福州油纸伞 · 八十三道古法"},{url:"./assets/objects/05-shoushan-stone.webp",caption:"福州寿山石雕 · 红木博古印"}],pillars:[{title:"夏布裱褙 · 脱胎葫芦漆瓶",detail:"天然苎麻夏布蘸生漆反复裱胎，阴干脱模后轻若蝉翼，经数十道水磨推光成哑黑丝绒质感，金丝束腰，古雅大方。"},{title:"八十三道 · 二十四骨油纸伞",detail:"精选五年闽北青山老竹削制长短伞骨，五色丝线满穿伞巢，裱以特制棉纸与熟桐油，晴雨皆见东方骨架之美。"},{title:"因材施艺 · 寿山石博古方印",detail:"北峰寿山石温润凝脂，琢以博古云纹圆雕印钮与四足红木几座，印身绕以手工计格丝绣，背烙古金印记。"}],address:"福州市鼓楼区三坊七巷衣锦坊 24 号 · 预约制非遗工坊"}},Oo=[{id:"unpicking-a-stitch",issue:"N° 12",dateEn:"NOV 2026",titleEn:"On unpicking a lacquer stitch",titleCn:"拆去一针错线",readTime:"4 MIN READ",photoUrl:"./assets/objects/01-lacquerware.webp",paragraphs:["在福州脱胎漆器的工序里，夏布本是藏在漆灰之下的筋骨。我们将一层细密的暗色苎麻留在双葫芦漆瓶腰身外侧，使它既是漆胎的呼吸，也是刺绣的经纬。","计格刺绣容不得含糊。当一根深红丝线偏移了半毫米，佛桑花瓣便失去弧度。绣娘以细银挑针顺原孔一格格退回，不拉毛麻线，亦不伤及哑黑底漆。","脱胎漆艺三十六道水磨亦是如此：急于求亮反失温润。真正传世的福州好器，皆贵在克制、等待与反复修正。"]},{id:"rain-on-yantai-hill",issue:"N° 11",dateEn:"OCT 2026",titleEn:"The colour of rain on Yantai Hill at five",titleCn:"清晨五点的烟台山雨色",readTime:"5 MIN READ",photoUrl:"./assets/objects/02-oil-umbrella.webp",paragraphs:["清晨五点是烟台山最清透的时刻。前夜急雨刚收，青石板泛着深黛水光，撑开一把刚上完桐油的二十四骨素黑油纸伞，竹香与雨雾一同袭来。","调配「NO. 02 烟山青伞」丝线时，我们在深墨伞面上叠用素白、灰青与苍苔绿，只为还原单瓣茉莉在雨雾里刚刚舒展的真实色度。","二十四根长骨与短撑在伞巢交汇，五色缠线将力学化作纹样。转动伞柄的一刻，便重新站回雨停后的烟台山石阶。"]},{id:"four-hundred-crosses",issue:"N° 10",dateEn:"SEP 2026",titleEn:"Why one hibiscus takes four hundred crosses",titleCn:"四百个十字绣成一朵佛桑",readTime:"3 MIN READ",photoUrl:"./assets/objects/03-hibiscus.webp",paragraphs:["三坊七巷白墙边探出的佛桑花，带着亚热带正午的炽热与直率，花瓣薄得能透出阳光细脉。","为了还原花瓣折痕的明暗层次，我们为这一朵佛桑配了七支真丝线：外沿带朱红，瓣心沉入墨红暗影，再以四针古金点出花蕊。","四百个交叉针脚走完需要两个下午。指腹抚过凸起丝线与哑黑漆面，那是任何机器印制都无法替代的温度。"]}],gh={titleEn:"DISCOVER & ATELIER VISIT",titleCn:"三坊七巷非遗三宝观展预约",subtitle:"到访福州三坊七巷衣锦坊 24 号，近观脱胎葫芦漆瓶、半展油纸伞、寿山石博古方印与九件闽都风物绣稿，体验传统手绣与漆石工艺。",hours:"周二至周日 · 10:30 - 19:30（每场限席 6 位）",address:"福州市鼓楼区三坊七巷衣锦坊 24 号 · MINDU & BLOOM",heroPhotoUrl:"./assets/objects/07-shangxiahang.webp",sessions:[{id:"morning",label:"上午场 · 11:00（脱胎漆器与夏布手绣导览）"},{id:"afternoon",label:"午后场 · 15:00（福州非遗三宝全览 + 穿骨油纸伞赏析）"},{id:"evening",label:"暮色场 · 18:00（寿山石博古印艺与上下杭夜色沙龙）"}]},$r=[[293.66,329.63,349.23,440,523.25,587.33,659.25,880],[329.63,369.99,415.3,493.88,554.37,659.25,739.99,987.77],[261.63,293.66,311.13,392,466.16,523.25,587.33,783.99]],jr=[[146.83,220,293.66],[164.81,246.94,329.63],[196,293.66,392]],Zr=[[146.83,220,293.66],[164.81,246.94,329.63],[130.81,196,261.63]];class vh{constructor({onStateChange:t}={}){this.ctx=null,this.masterGain=null,this.droneGain=null,this.rainGain=null,this.droneOscs=[],this.noiseBuffer=null,this.enabled=!1,this.userMuted=!1,this.activeStory=null,this.motifStep=0,this.lastHoverAt=0,this.lastStitchAt=0,this.lastTearAt=0,this.onStateChange=t||(()=>{})}_ensureContext(){if(this.ctx)return this.ctx;const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=new t;this.ctx=e,this.masterGain=e.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(e.destination);const n=Math.floor(e.sampleRate*2.5),i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);let o=0,a=0,l=0;for(let c=0;c<n;c++){const d=Math.random()*2-1;o=.997*o+d*.029,a=.985*a+d*.032,l=.95*l+d*.048,r[c]=(o+a+l+d*.08)*.65}return this.noiseBuffer=i,this._initAmbientBed(),e}_initAmbientBed(){const t=this.ctx;if(!t)return;this.droneGain=t.createGain(),this.droneGain.gain.value=.11;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=420,e.Q.value=.65;const n=t.createOscillator(),i=t.createGain();n.frequency.value=.09,i.gain.value=95,n.connect(i),i.connect(e.frequency),n.start(),this.droneGain.connect(e),e.connect(this.masterGain),this.droneOscs=Zr[0].map((l,c)=>{const d=t.createOscillator(),h=t.createGain();return d.type=c===0?"triangle":"sine",d.frequency.value=l,d.detune.value=(c-1)*3,h.gain.value=c===0?.36:.2,d.connect(h),h.connect(this.droneGain),d.start(),d});const r=t.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=1900,o.Q.value=.52;const a=t.createBiquadFilter();a.type="highpass",a.frequency.value=680,this.rainGain=t.createGain(),this.rainGain.gain.value=1e-4,r.connect(o),o.connect(a),a.connect(this.rainGain),this.rainGain.connect(this.masterGain),r.start()}unlockOnGesture(){if(this.userMuted||this.enabled)return Promise.resolve(this.enabled);const t=this._ensureContext();if(!t)return Promise.resolve(!1);const e=()=>{if(this.userMuted||this.enabled||!this.ctx)return this.enabled;if(this.ctx.state!=="running")return!1;this.enabled=!0;const n=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(n),this.masterGain.gain.setTargetAtTime(.46,n,.34),this.setStoryMood(this.activeStory),this.onStateChange(!0),!0};return t.state==="running"?Promise.resolve(e()):t.resume().then(()=>e()).catch(()=>!1)}toggle(){return this.enabled?(this.userMuted=!0,this.disable()):(this.userMuted=!1,this.enable()),this.enabled}enable(){const t=this._ensureContext();if(!t)return;t.state==="suspended"&&t.resume().catch(()=>{}),this.enabled=!0;const e=t.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(.46,e,.32),this.setStoryMood(this.activeStory),this.onStateChange(!0)}disable(){if(this.enabled=!1,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(1e-4,t,.2)}this.onStateChange(!1)}setStoryMood(t){if(this.activeStory=t,!this.ctx||!this.droneOscs.length)return;const e=this.ctx.currentTime,n=Zr[t??0]||Zr[0];if(this.droneOscs.forEach((i,r)=>{i.frequency.cancelScheduledValues(e),i.frequency.setTargetAtTime(n[r]||n[0],e,.55)}),this.rainGain){const i=this.enabled&&t===1?.14:1e-4;this.rainGain.gain.cancelScheduledValues(e),this.rainGain.gain.setTargetAtTime(i,e,.45)}}_playFeltNote(t,{volume:e=.14,decay:n=1.45,startOffset:i=0}={}){if(!this.ctx||!this.masterGain)return;const r=this.ctx,o=r.currentTime+i,a=r.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(Math.min(2400,t*4.2),o),a.frequency.exponentialRampToValueAtTime(Math.max(340,t*1.3),o+n*.78),a.Q.value=.55;const l=r.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(e,o+.014),l.gain.exponentialRampToValueAtTime(e*.36,o+.24),l.gain.exponentialRampToValueAtTime(1e-4,o+n);const c=r.createOscillator();c.type="triangle",c.frequency.setValueAtTime(t,o);const d=r.createOscillator();d.type="sine",d.frequency.setValueAtTime(t,o),d.detune.setValueAtTime(2.5,o);const h=r.createGain();h.gain.value=.45;const u=r.createOscillator();u.type="sine",u.frequency.setValueAtTime(t*2,o);const f=r.createGain();f.gain.setValueAtTime(.24,o),f.gain.exponentialRampToValueAtTime(.04,o+n*.5),c.connect(a),d.connect(h),h.connect(a),u.connect(f),f.connect(a),a.connect(l),l.connect(this.masterGain),c.start(o),d.start(o),u.start(o),c.stop(o+n+.05),d.stop(o+n+.05),u.stop(o+n+.05)}playPlant(t=0,e,n,i="medium"){if(!this.enabled||!this.ctx||!this.noiseBuffer)return;const r=this.ctx,o=r.currentTime,a=r.createBufferSource();a.buffer=this.noiseBuffer;const l=r.createBiquadFilter();l.type="bandpass",l.frequency.value=3300+Math.random()*800,l.Q.value=3;const c=r.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(.09,o+.007),c.gain.exponentialRampToValueAtTime(1e-4,o+.055),a.connect(l),l.connect(c),c.connect(this.masterGain),a.start(o,Math.random()*1.1,.07);const d=$r[t%$r.length]||$r[0],h=this.motifStep%d.length;this.motifStep=(this.motifStep+(i==="hero"?2:1))%d.length;const u=d[h];if(this._playFeltNote(u,{volume:i==="hero"?.16:i==="small"?.095:.13,decay:i==="hero"?1.8:1.25}),i==="hero"){const f=d[(h+2)%d.length];this._playFeltNote(f,{volume:.08,decay:1.5,startOffset:.075})}}playVesselDrop(t=0){if(!this.enabled||!this.ctx)return;(jr[t%jr.length]||jr[0]).forEach((n,i)=>{this._playFeltNote(n,{volume:.11-i*.015,decay:1.9,startOffset:i*.04})})}playThreadPull(t=.65){if(!this.enabled||!this.ctx||!this.noiseBuffer)return;const e=performance.now();if(e-this.lastTearAt<220)return;this.lastTearAt=e;const n=this.ctx,i=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuffer;const o=n.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1400,i),o.frequency.exponentialRampToValueAtTime(4200,i+t*.55),o.frequency.exponentialRampToValueAtTime(1200,i+t),o.Q.value=2.4;const a=n.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.11,i+t*.18),a.gain.exponentialRampToValueAtTime(1e-4,i+t),r.connect(o),o.connect(a),a.connect(this.masterGain),r.start(i,Math.random()*.7,t+.05)}playClothRustle(t=.58){if(!this.enabled||!this.ctx||!this.noiseBuffer)return;const e=performance.now();if(e-this.lastTearAt<220)return;this.lastTearAt=e;const n=this.ctx,i=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuffer;const o=n.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(680,i),o.frequency.exponentialRampToValueAtTime(2400,i+t*.42),o.frequency.exponentialRampToValueAtTime(520,i+t),o.Q.value=1.25;const a=n.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.16,i+t*.22),a.gain.exponentialRampToValueAtTime(1e-4,i+t),r.connect(o),o.connect(a),a.connect(this.masterGain),r.start(i,Math.random()*.8,t+.05)}playDrop(){if(!this.enabled||!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(580,e),n.frequency.exponentialRampToValueAtTime(1160,e+.11);const i=t.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.1,e+.012),i.gain.exponentialRampToValueAtTime(1e-4,e+.24),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+.28)}playStitchTick(){if(!this.enabled||!this.ctx||!this.noiseBuffer)return;const t=performance.now();if(t-this.lastStitchAt<85)return;this.lastStitchAt=t;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=3900+Math.random()*1100,r.Q.value=4;const o=e.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.055,n+.006),o.gain.exponentialRampToValueAtTime(1e-4,n+.04),i.connect(r),r.connect(o),o.connect(this.masterGain),i.start(n,Math.random()*1.4,.05)}playHoverTick(){if(!this.enabled||!this.ctx)return;const t=performance.now();if(t-this.lastHoverAt<95)return;this.lastHoverAt=t;const e=this.ctx,n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(860,n),i.frequency.exponentialRampToValueAtTime(520,n+.032);const r=e.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.028,n+.005),r.gain.exponentialRampToValueAtTime(1e-4,n+.038),i.connect(r),r.connect(this.masterGain),i.start(n),i.stop(n+.045)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}}class _h{constructor({dialogEl:t,bodyEl:e,closeBtn:n,onOpen:i,onClose:r,onEnterStory:o,soundEngine:a}){this.dialog=t,this.body=e,this.closeBtn=n,this.onOpen=i||(()=>{}),this.onClose=r||(()=>{}),this.onEnterStory=o||(()=>{}),this.soundEngine=a,this.savedMemories=new Set,this._bindEvents()}_bindEvents(){this.dialog&&(this.closeBtn?.addEventListener("click",()=>this.close()),this.dialog.addEventListener("click",t=>{t.target===this.dialog&&this.close()}),this.dialog.addEventListener("close",()=>{document.documentElement.classList.remove("has-open-dialog"),this.onClose()}))}_openWithHtml(t){!this.dialog||!this.body||(this.body.innerHTML=t,document.documentElement.classList.add("has-open-dialog"),this.dialog.open||this.dialog.showModal(),this.dialog.scrollTop=0,this.soundEngine?.playClothRustle(.32),this.onOpen())}close(){this.dialog?.open&&this.dialog.close()}openMemoryCard(t){const e=this.savedMemories.has(t.id),n=t.notes.map(o=>`
        <div class="modal-note-row">
          <span class="modal-note-tier">${o.tierEn}</span>
          <strong class="modal-note-name">${o.nameEn} · ${o.nameCn}</strong>
          <span class="modal-note-detail">${o.detailEn}</span>
        </div>`).join("");this._openWithHtml(`
      <div class="modal-memory" style="--modal-accent:${t.theme.accent};">
        <div class="modal-kicker">${t.categoryEn}</div>
        <div class="modal-memory__header">
          <div>
            <h2 id="dialog-title" class="modal-title">${t.titleEn}</h2>
            <p class="modal-title-cn">${t.titleCn} · ${t.vesselNameCn}</p>
          </div>
          <div class="modal-seal" aria-label="Fuzhou lacquer seal ${t.stampCode}">
            <span class="modal-seal__code">${t.stampCode}</span>
            <span class="modal-seal__cn">${t.sealCn}</span>
          </div>
        </div>

        <div class="modal-photo-pair">
          <figure class="modal-photo-frame">
            <img src="${t.photoUrl}" alt="${t.titleCn} 实景风物" loading="eager" />
          </figure>
          <figure class="modal-photo-frame">
            <img src="${t.secondaryPhotoUrl}" alt="${t.districtCn} 文化风物" loading="eager" />
          </figure>
        </div>

        <p class="modal-lead">${t.descriptionCn}</p>

        <div class="modal-divider"></div>

        <div class="modal-grid-2">
          <div>
            <h3 class="modal-subhead">CRAFT ANATOMY · 器物三境</h3>
            <div class="modal-notes">${n}</div>
          </div>
          <div>
            <h3 class="modal-subhead">COLLECTOR DOSSIER · 藏器铭笺</h3>
            <dl class="modal-dl">
              <dt>EDITION</dt><dd>${t.memoryCard.edition}</dd>
              <dt>ORIGIN</dt><dd>${t.memoryCard.origin}</dd>
              <dt>CRAFT</dt><dd>${t.memoryCard.craft}</dd>
              <dt>HERITAGE</dt><dd>${t.memoryCard.provenance}</dd>
            </dl>
          </div>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn--crimson" id="modal-seal-save-btn">
            ${e?"TREASURE SEALED · 已落印珍藏":"SEAL THIS MEMORY · 落印收藏"}
          </button>
          <button type="button" class="btn btn--ghost-light" id="modal-book-from-memory">
            BOOK VISIT · 预约观展
          </button>
        </div>
        <p class="modal-feedback" id="modal-memory-feedback" role="status" aria-live="polite">
          ${e?`已封存「${t.vesselNameCn}」电子藏器铭笺 (${t.memoryCard.edition})。`:""}
        </p>
      </div>
    `);const i=this.body.querySelector("#modal-seal-save-btn"),r=this.body.querySelector("#modal-memory-feedback");i?.addEventListener("click",()=>{this.savedMemories.add(t.id),this.soundEngine?.playPlant(t.index,0,0,"hero"),i.textContent="TREASURE SEALED · 已落印珍藏",r&&(r.textContent=`朱印已落：已封存「${t.vesselNameCn}」藏器铭笺 (${t.memoryCard.edition})。`)}),this.body.querySelector("#modal-book-from-memory")?.addEventListener("click",()=>{this.openDiscover(t.vesselNameCn)})}openArtifactDossier(t){const e=an[t.storyIndex]||an[0],n=t.photoUrl||`./assets/objects/${t.id}.webp`,i=t.fullNameCn||t.nameCn||"",r=t.sourceTitle?`${t.sourceTitle}${t.sourceLicense?` · ${t.sourceLicense}`:""}`:"Wikimedia Commons · Open Cultural Heritage",o=t.sourceUrl?`<a href="${t.sourceUrl}" target="_blank" rel="noopener noreferrer">SOURCE &rarr;</a>`:"";this._openWithHtml(`
      <div class="modal-artifact" style="--modal-accent:${e.theme.accent};">
        <div class="modal-kicker">${t.storyCode||`FUZHOU HERITAGE · ${e.code}`}</div>
        <h2 id="dialog-title" class="modal-title">${t.nameEn}</h2>
        <p class="modal-title-cn">${i}${t.latin?` · <em>${t.latin}</em>`:""}</p>

        <div class="modal-artifact__layout">
          <figure class="modal-artifact__photo">
            <img src="${n}" alt="${i} 福州非遗风物实拍" loading="eager" />
            <figcaption class="modal-artifact__credit">
              <span>${r}</span>
              ${o}
            </figcaption>
          </figure>
          <div class="modal-artifact__copy">
            <p class="modal-lead">${t.note||""}</p>
            <div class="modal-divider"></div>
            <p class="modal-subhead">LINKED TREASURE · 所属非遗三宝</p>
            <p class="modal-lead-en">${e.code} / ${e.titleEn} · ${e.vesselNameCn}</p>
            <p class="modal-note-detail">${e.descriptionCn}</p>
            <div class="modal-actions">
              <button type="button" class="btn btn--crimson" id="modal-artifact-enter-story">
                STEP INTO ${e.titleEn}
              </button>
            </div>
          </div>
        </div>
      </div>
    `),this.body.querySelector("#modal-artifact-enter-story")?.addEventListener("click",()=>{this.close(),this.onEnterStory(e.index)})}openAtelierDossier(){const t=Ms.dossierModal,e=(t.galleryPhotos||[]).map(i=>`
        <figure class="modal-photo-frame">
          <img src="${i.url}" alt="${i.caption}" loading="eager" />
          <figcaption>${i.caption}</figcaption>
        </figure>`).join(""),n=t.pillars.map((i,r)=>`
        <article class="modal-pillar">
          <span class="modal-pillar__index">0${r+1}</span>
          <h3 class="modal-pillar__title">${i.title}</h3>
          <p class="modal-pillar__body">${i.detail}</p>
        </article>`).join("");this._openWithHtml(`
      <div class="modal-atelier">
        <div class="modal-kicker">03 / THE ATELIER · FUZHOU</div>
        <h2 id="dialog-title" class="modal-title">${t.titleEn}</h2>
        <p class="modal-title-cn">${t.titleCn}</p>
        <p class="modal-lead">${t.intro}</p>
        <div class="modal-photo-trio">${e}</div>
        <div class="modal-pillars">${n}</div>
        <div class="modal-footer-strip">
          <span>${t.address}</span>
          <button type="button" class="btn btn--crimson" id="modal-atelier-book">REQUEST VISIT · 预约到访</button>
        </div>
      </div>
    `),this.body.querySelector("#modal-atelier-book")?.addEventListener("click",()=>{this.openDiscover()})}openDiscover(t=""){const e=gh,n=e.sessions.map(o=>`<option value="${o.id}">${o.label}</option>`).join("");this._openWithHtml(`
      <div class="modal-discover">
        <div class="modal-kicker">BY APPOINTMENT · 福州三坊七巷</div>
        <h2 id="dialog-title" class="modal-title">${e.titleEn}</h2>
        <p class="modal-title-cn">${e.titleCn}</p>
        <div class="modal-discover-banner">
          <img src="${e.heroPhotoUrl}" alt="福州上下杭古桥水岸风貌" loading="eager" />
          <p class="modal-lead">${e.subtitle}</p>
        </div>

        <div class="modal-info-bar">
          <div>
            <span class="modal-info-label">HOURS</span>
            <p>${e.hours}</p>
          </div>
          <div>
            <span class="modal-info-label">ADDRESS</span>
            <p>${e.address}</p>
          </div>
        </div>

        <form id="discover-rsvp-form" class="modal-form">
          <div class="modal-form__row">
            <label class="modal-field">
              <span>YOUR NAME · 姓名</span>
              <input type="text" name="guestName" required placeholder="林先生 / 陈女士" autocomplete="name" />
            </label>
            <label class="modal-field">
              <span>CONTACT · 联系方式</span>
              <input type="text" name="contact" required placeholder="手机号或电子邮箱" />
            </label>
          </div>

          <div class="modal-form__row">
            <label class="modal-field">
              <span>SESSION · 场次</span>
              <select name="session">${n}</select>
            </label>
            <label class="modal-field">
              <span>PREFERRED TREASURE · 偏爱器物</span>
              <input type="text" name="preferred" value="${t}" placeholder="脱胎葫芦漆瓶 / 半展油纸伞 / 寿山石方印" />
            </label>
          </div>

          <div class="modal-actions">
            <button type="submit" class="btn btn--crimson">CONFIRM INVITATION · 提交预约</button>
          </div>
          <p id="discover-form-status" class="modal-feedback" role="status" aria-live="polite"></p>
        </form>
      </div>
    `);const i=this.body.querySelector("#discover-rsvp-form"),r=this.body.querySelector("#discover-form-status");i?.addEventListener("submit",o=>{o.preventDefault();const a=new FormData(i),l=String(a.get("guestName")||"").trim()||"贵客";this.soundEngine?.playDrop(),r&&(r.textContent=`已登记预约：静候 ${l} 莅临福州三坊七巷衣锦坊 24 号，非遗三宝展台与夏布绣架将为您留席。`),i.reset()})}openJournalEssay(t){const e=Oo.find(i=>i.id===t)||Oo[0],n=e.paragraphs.map(i=>`<p class="modal-essay__p">${i}</p>`).join("");this._openWithHtml(`
      <article class="modal-essay">
        <div class="modal-essay__meta">
          <span class="modal-essay__issue">${e.issue}</span>
          <span>${e.dateEn}</span>
          <span>${e.readTime}</span>
        </div>
        <h2 id="dialog-title" class="modal-title">${e.titleEn}</h2>
        <p class="modal-title-cn">${e.titleCn}</p>
        ${e.photoUrl?`<figure class="modal-essay__banner"><img src="${e.photoUrl}" alt="${e.titleCn}" loading="eager" /></figure>`:""}
        <div class="modal-divider"></div>
        <div class="modal-essay__content">${n}</div>
        <div class="modal-footer-strip">
          <span>MINDU &amp; BLOOM JOURNAL</span>
          <button type="button" class="btn btn--ghost-light" id="modal-essay-close-btn">RETURN</button>
        </div>
      </article>
    `),this.body.querySelector("#modal-essay-close-btn")?.addEventListener("click",()=>this.close())}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ca="174",yh=0,nl=1,xh=2,Tc=1,Mh=2,Dn=3,bn=0,ke=1,Un=2,Zn=0,Wi=1,il=2,sl=3,rl=4,Sh=5,ui=100,bh=101,Eh=102,wh=103,Th=104,Ah=200,Ch=201,Rh=202,Ph=203,Bo=204,ko=205,Ih=206,Lh=207,Dh=208,Uh=209,Nh=210,Fh=211,Oh=212,Bh=213,kh=214,zo=0,Ho=1,Go=2,qi=3,Vo=4,Wo=5,Xo=6,Yo=7,Ac=0,zh=1,Hh=2,Jn=0,Gh=1,Vh=2,Wh=3,Cc=4,Xh=5,Yh=6,qh=7,Rc=300,$i=301,ji=302,Dr=303,qo=304,Hr=306,qe=1e3,Se=1001,$o=1002,vn=1003,$h=1004,Ys=1005,Sn=1006,Jr=1007,pi=1008,kn=1009,Pc=1010,Ic=1011,Rs=1012,Ra=1013,vi=1014,Fn=1015,Fs=1016,Pa=1017,Ia=1018,Zi=1020,Lc=35902,Dc=1021,Uc=1022,gn=1023,Nc=1024,Fc=1025,Xi=1026,Ji=1027,Oc=1028,La=1029,Bc=1030,Da=1031,Ua=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,jo=35840,Zo=35841,Jo=35842,Ko=35843,Qo=36196,ta=37492,ea=37496,na=37808,ia=37809,sa=37810,ra=37811,oa=37812,aa=37813,la=37814,ca=37815,ha=37816,da=37817,ua=37818,fa=37819,pa=37820,ma=37821,Cr=36492,ga=36494,va=36495,kc=36283,_a=36284,ya=36285,xa=36286,jh=3200,Zh=3201,zc=0,Jh=1,Ue="",Ce="srgb",Ki="srgb-linear",Ur="linear",le="srgb",Si=7680,ol=519,Kh=512,Qh=513,td=514,Hc=515,ed=516,nd=517,id=518,sd=519,al=35044,ll="300 es",On=2e3,Nr=2001;class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cl=1234567;const bs=Math.PI/180,Ps=180/Math.PI;function xi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Na(s,t){return(s%t+t)%t}function rd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function od(s,t,e){return s!==t?(e-s)/(t-s):0}function Es(s,t,e){return(1-e)*s+e*t}function ad(s,t,e,n){return Es(s,t,1-Math.exp(-e*n))}function ld(s,t=1){return t-Math.abs(Na(s,t*2)-t)}function cd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function hd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function dd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ud(s,t){return s+Math.random()*(t-s)}function fd(s){return s*(.5-Math.random())}function pd(s){s!==void 0&&(cl=s);let t=cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function md(s){return s*bs}function gd(s){return s*Ps}function vd(s){return(s&s-1)===0&&s!==0}function _d(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xd(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),d=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*d,l*h,l*u,a*c);break;case"YZY":s.set(l*u,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*u,a*d,a*c);break;case"XZX":s.set(a*d,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*d,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Vt={DEG2RAD:bs,RAD2DEG:Ps,generateUUID:xi,clamp:ne,euclideanModulo:Na,mapLinear:rd,inverseLerp:od,lerp:Es,damp:ad,pingpong:ld,smoothstep:cd,smootherstep:hd,randInt:dd,randFloat:ud,randFloatSpread:fd,seededRandom:pd,degToRad:md,radToDeg:gd,isPowerOfTwo:vd,ceilPowerOfTwo:_d,floorPowerOfTwo:yd,setQuaternionFromProperEuler:xd,normalize:Ve,denormalize:zi};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,r,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],M=i[1],y=i[4],_=i[7],w=i[2],A=i[5],E=i[8];return r[0]=o*v+a*M+l*w,r[3]=o*g+a*y+l*A,r[6]=o*m+a*_+l*E,r[1]=c*v+d*M+h*w,r[4]=c*g+d*y+h*A,r[7]=c*m+d*_+h*E,r[2]=u*v+f*M+p*w,r[5]=u*g+f*y+p*A,r[8]=u*m+f*_+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,u=a*l-d*r,f=c*r-o*l,p=e*h+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(i*c-d*n)*v,t[2]=(a*n-i*o)*v,t[3]=u*v,t[4]=(d*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new Kt;function Gc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Md(){const s=Fr("canvas");return s.style.display="block",s}const hl={};function ci(s){s in hl||(hl[s]=!0,console.warn(s))}function Sd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ed(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const dl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){const s={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ue?Ur:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ki]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:dl,fromXYZ:ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:le,toXYZ:dl,fromXYZ:ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}const oe=wd();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bi;class Td{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Fr("canvas")),bi.width=t.width,bi.height=t.height;const n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ad=0;class Fa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Qr(i[o].image)):r.push(Qr(i[o]))}else r=Qr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Qr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Td.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cd=0;class $e extends ts{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Se,i=Se,r=Sn,o=pi,a=gn,l=kn,c=$e.DEFAULT_ANISOTROPY,d=Ue){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xi(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qe:t.x=t.x-Math.floor(t.x);break;case Se:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qe:t.y=t.y-Math.floor(t.y);break;case Se:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Rc;$e.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,i=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,w=(m+1)/2,A=(d+u)/4,E=(h+v)/4,C=(p+g)/4;return y>_&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=E/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(h-v)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rd extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new $e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Rd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vc extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(h!==v||l!==u||c!==f||d!==p){let g=1-a;const m=l*u+c*f+d*p+h*v,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const w=Math.sqrt(y),A=Math.atan2(w,m*M);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}const _=a*M;if(l=l*g+u*_,c=c*g+f*_,d=d*g+p*_,h=h*g+v*_,g===1-a){const w=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=w,c*=w,d*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+d*h+l*f-c*u,t[e+1]=l*p+d*u+c*h-a*f,t[e+2]=c*p+d*f+a*u-l*h,t[e+3]=d*p-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"YXZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"ZXY":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"ZYX":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"YZX":this._x=u*d*h+c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h-u*f*p;break;case"XZY":this._x=u*d*h-c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),d=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const to=new U,fl=new es;class Os{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),$s.subVectors(this.max,hs),Ei.subVectors(t.a,hs),wi.subVectors(t.b,hs),Ti.subVectors(t.c,hs),Vn.subVectors(wi,Ei),Wn.subVectors(Ti,wi),ni.subVectors(Ei,Ti);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ni.z,ni.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ni.z,0,-ni.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ni.y,ni.x,0];return!eo(e,Ei,wi,Ti,$s)||(e=[1,0,0,0,1,0,0,0,1],!eo(e,Ei,wi,Ti,$s))?!1:(js.crossVectors(Vn,Wn),e=[js.x,js.y,js.z],eo(e,Ei,wi,Ti,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new U,new U,new U,new U,new U,new U,new U,new U],hn=new U,qs=new Os,Ei=new U,wi=new U,Ti=new U,Vn=new U,Wn=new U,ni=new U,hs=new U,$s=new U,js=new U,ii=new U;function eo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ii.fromArray(s,r);const a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=t.dot(ii),c=e.dot(ii),d=n.dot(ii);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Id=new Os,ds=new U,no=new U;class Oa{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Id.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(no)),this.expandByPoint(ds.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new U,io=new U,Zs=new U,Xn=new U,so=new U,Js=new U,ro=new U;class Wc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){io.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(io);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Zs),a=Xn.dot(this.direction),l=-Xn.dot(Zs),c=Xn.lengthSq(),d=Math.abs(1-o*o);let h,u,f,p;if(d>0)if(h=o*l-a,u=o*a-l,p=r*d,h>=0)if(u>=-p)if(u<=p){const v=1/d;h*=v,u*=v,f=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(io).addScaledVector(Zs,u),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,r){so.subVectors(e,t),Js.subVectors(n,t),ro.crossVectors(so,Js);let o=this.direction.dot(ro),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const l=a*this.direction.dot(Js.crossVectors(Xn,Js));if(l<0)return null;const c=a*this.direction.dot(so.cross(Xn));if(c<0||l+c>o)return null;const d=-a*Xn.dot(ro);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,r,o,a,l,c,d,h,u,f,p,v,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,d,h,u,f,p,v,g)}set(t,e,n,i,r,o,a,l,c,d,h,u,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),o=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*d,f=o*h,p=a*d,v=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,p=c*d,v=c*h;e[0]=u+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,p=c*d,v=c*h;e[0]=u-v*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*d,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*d,f=o*h,p=a*d,v=a*h;e[0]=l*d,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*d,e[4]=v-u*h,e[8]=p*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=o*d,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Yn.crossVectors(n,tn),Yn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Yn.crossVectors(n,tn)),Yn.normalize(),Ks.crossVectors(tn,Yn),i[0]=Yn.x,i[4]=Ks.x,i[8]=tn.x,i[1]=Yn.y,i[5]=Ks.y,i[9]=tn.y,i[2]=Yn.z,i[6]=Ks.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],y=n[7],_=n[11],w=n[15],A=i[0],E=i[4],C=i[8],S=i[12],x=i[1],R=i[5],D=i[9],L=i[13],N=i[2],F=i[6],O=i[10],W=i[14],H=i[3],j=i[7],ct=i[11],dt=i[15];return r[0]=o*A+a*x+l*N+c*H,r[4]=o*E+a*R+l*F+c*j,r[8]=o*C+a*D+l*O+c*ct,r[12]=o*S+a*L+l*W+c*dt,r[1]=d*A+h*x+u*N+f*H,r[5]=d*E+h*R+u*F+f*j,r[9]=d*C+h*D+u*O+f*ct,r[13]=d*S+h*L+u*W+f*dt,r[2]=p*A+v*x+g*N+m*H,r[6]=p*E+v*R+g*F+m*j,r[10]=p*C+v*D+g*O+m*ct,r[14]=p*S+v*L+g*W+m*dt,r[3]=M*A+y*x+_*N+w*H,r[7]=M*E+y*R+_*F+w*j,r[11]=M*C+y*D+_*O+w*ct,r[15]=M*S+y*L+_*W+w*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*h-i*c*h-r*a*u+n*c*u+i*a*f-n*l*f)+v*(+e*l*f-e*c*u+r*o*u-i*o*f+i*c*d-r*l*d)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*d-n*c*d)+m*(-i*a*d-e*l*h+e*a*u+i*o*h-n*o*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=h*g*c-v*u*c+v*l*f-a*g*f-h*l*m+a*u*m,y=p*u*c-d*g*c-p*l*f+o*g*f+d*l*m-o*u*m,_=d*v*c-p*h*c+p*a*f-o*v*f-d*a*m+o*h*m,w=p*h*l-d*v*l-p*a*u+o*v*u+d*a*g-o*h*g,A=e*M+n*y+i*_+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=M*E,t[1]=(v*u*r-h*g*r-v*i*f+n*g*f+h*i*m-n*u*m)*E,t[2]=(a*g*r-v*l*r+v*i*c-n*g*c-a*i*m+n*l*m)*E,t[3]=(h*l*r-a*u*r-h*i*c+n*u*c+a*i*f-n*l*f)*E,t[4]=y*E,t[5]=(d*g*r-p*u*r+p*i*f-e*g*f-d*i*m+e*u*m)*E,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*m-e*l*m)*E,t[7]=(o*u*r-d*l*r+d*i*c-e*u*c-o*i*f+e*l*f)*E,t[8]=_*E,t[9]=(p*h*r-d*v*r-p*n*f+e*v*f+d*n*m-e*h*m)*E,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*E,t[11]=(d*a*r-o*h*r-d*n*c+e*h*c+o*n*f-e*a*f)*E,t[12]=w*E,t[13]=(d*v*i-p*h*i+p*n*u-e*v*u-d*n*g+e*h*g)*E,t[14]=(p*a*i-o*v*i-p*n*l+e*v*l+o*n*g-e*a*g)*E,t[15]=(o*h*i-d*a*i+d*n*l-e*h*l-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,h=a+a,u=r*c,f=r*d,p=r*h,v=o*d,g=o*h,m=a*h,M=l*c,y=l*d,_=l*h,w=n.x,A=n.y,E=n.z;return i[0]=(1-(v+m))*w,i[1]=(f+_)*w,i[2]=(p-y)*w,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(u+m))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(p+y)*E,i[9]=(g-M)*E,i[10]=(1-(u+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ai.set(i[0],i[1],i[2]).length();const o=Ai.set(i[4],i[5],i[6]).length(),a=Ai.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const c=1/r,d=1/o,h=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=d,dn.elements[5]*=d,dn.elements[6]*=d,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,e.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=On){const l=this.elements,c=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let f,p;if(a===On)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Nr)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=On){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(o-r),u=(e+t)*c,f=(n+i)*d;let p,v;if(a===On)p=(o+r)*h,v=-2*h;else if(a===Nr)p=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ai=new U,dn=new pe,Ld=new U(0,0,0),Dd=new U(1,1,1),Yn=new U,Ks=new U,tn=new U,pl=new pe,ml=new es;class En{constructor(t=0,e=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Ba{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ud=0;const gl=new U,Ci=new es,Rn=new pe,Qs=new U,us=new U,Nd=new U,Fd=new es,vl=new U(1,0,0),_l=new U(0,1,0),yl=new U(0,0,1),xl={type:"added"},Od={type:"removed"},Ri={type:"childadded",child:null},oo={type:"childremoved",child:null};class Ne extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new U,e=new En,n=new es,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Kt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(_l,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(_l,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(us,Qs,this.up):Rn.lookAt(Qs,us,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new U,Pn=new U,ao=new U,In=new U,Pi=new U,Ii=new U,Ml=new U,lo=new U,co=new U,ho=new U,uo=new be,fo=new be,po=new be;class pn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){un.subVectors(i,e),Pn.subVectors(n,e),ao.subVectors(t,e);const o=un.dot(un),a=un.dot(Pn),l=un.dot(ao),c=Pn.dot(Pn),d=Pn.dot(ao),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,p=(o*d-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(t,e),fo.fromBufferAttribute(t,n),po.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(uo,r.x),o.addScaledVector(fo,r.y),o.addScaledVector(po,r.z),o}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Pn.subVectors(t,e),un.cross(Pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Pi.subVectors(i,n),Ii.subVectors(r,n),lo.subVectors(t,n);const l=Pi.dot(lo),c=Ii.dot(lo);if(l<=0&&c<=0)return e.copy(n);co.subVectors(t,i);const d=Pi.dot(co),h=Ii.dot(co);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Pi,o);ho.subVectors(t,r);const f=Pi.dot(ho),p=Ii.dot(ho);if(p>=0&&f<=p)return e.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ii,a);const g=d*p-f*h;if(g<=0&&h-d>=0&&f-p>=0)return Ml.subVectors(r,i),a=(h-d)/(h-d+(f-p)),e.copy(i).addScaledVector(Ml,a);const m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Pi,o).addScaledVector(Ii,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function mo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Na(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mo(o,r,t+1/3),this.g=mo(o,r,t),this.b=mo(o,r,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Xc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return oe.fromWorkingColorSpace(Be.copy(this),t),Math.round(ne(Be.r*255,0,255))*65536+Math.round(ne(Be.g*255,0,255))*256+Math.round(ne(Be.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,r=Be.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ce){oe.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(tr);const n=Es(qn.h,tr.h,e),i=Es(qn.s,tr.s,e),r=Es(qn.l,tr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new ie;ie.NAMES=Xc;let Bd=0;class Bs extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Wi,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=ko,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==ko&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gr extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new U,er=new at;let kd=0;class Ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),i=Ve(i,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}}class Yc extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qc extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zd=0;const on=new pe,go=new Ne,Li=new U,en=new Os,fs=new Os,Le=new U;class je extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gc(t)?qc:Yc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(en.min,fs.min),en.expandByPoint(Le),Le.addVectors(en.max,fs.max),en.expandByPoint(Le)):(en.expandByPoint(fs.min),en.expandByPoint(fs.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Le.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(t,c),Le.add(Li)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;const c=new U,d=new U,h=new U,u=new at,f=new at,p=new at,v=new U,g=new U;function m(C,S,x){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,x),d.sub(c),h.sub(c),f.sub(u),p.sub(u);const R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(v.copy(d).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(R),a[C].add(v),a[S].add(v),a[x].add(v),l[C].add(g),l[S].add(g),l[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const x=M[C],R=x.start,D=x.count;for(let L=R,N=R+D;L<N;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new U,_=new U,w=new U,A=new U;function E(C){w.fromBufferAttribute(i,C),A.copy(w);const S=a[C];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(A,S);const R=_.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,S=M.length;C<S;++C){const x=M[C],R=x.start,D=x.count;for(let L=R,N=R+D;L<N;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,d=new U,h=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*d;for(let m=0;m<d;m++)u[p++]=c[f++]}return new Ke(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new je,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sl=new pe,si=new Wc,nr=new Oa,bl=new U,ir=new U,sr=new U,rr=new U,vo=new U,or=new U,El=new U,ar=new U;class Pt extends Ne{constructor(t=new je,e=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(vo.fromBufferAttribute(h,t),o?or.addScaledVector(vo,d):or.addScaledVector(vo.sub(e),d))}e.add(or)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(nr.containsPoint(si.origin)===!1&&(si.intersectSphere(nr,bl)===null||si.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(Sl.copy(r).invert(),si.copy(t.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,w=y;_<w;_+=3){const A=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);i=lr(this,m,t,n,c,d,h,A,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const M=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=lr(this,o,t,n,c,d,h,M,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,w=y;_<w;_+=3){const A=_,E=_+1,C=_+2;i=lr(this,m,t,n,c,d,h,A,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const M=g,y=g+1,_=g+2;i=lr(this,o,t,n,c,d,h,M,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Hd(s,t,e,n,i,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===bn,a),l===null)return null;ar.copy(a),ar.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ar);return c<e.near||c>e.far?null:{distance:c,point:ar.clone(),object:s}}function lr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ir),s.getVertexPosition(l,sr),s.getVertexPosition(c,rr);const d=Hd(s,t,e,n,ir,sr,rr,El);if(d){const h=new U;pn.getBarycoord(El,ir,sr,rr,h),i&&(d.uv=pn.getInterpolatedAttribute(i,a,l,c,h,new at)),r&&(d.uv1=pn.getInterpolatedAttribute(r,a,l,c,h,new at)),o&&(d.normal=pn.getInterpolatedAttribute(o,a,l,c,h,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new U,materialIndex:0};pn.getNormal(ir,sr,rr,u.normal),d.face=u,d.barycoord=h}return d}class ks extends je{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(h,2));function p(v,g,m,M,y,_,w,A,E,C,S){const x=_/E,R=w/C,D=_/2,L=w/2,N=A/2,F=E+1,O=C+1;let W=0,H=0;const j=new U;for(let ct=0;ct<O;ct++){const dt=ct*R-L;for(let _t=0;_t<F;_t++){const Ft=_t*x-D;j[v]=Ft*M,j[g]=dt*y,j[m]=N,c.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[m]=A>0?1:-1,d.push(j.x,j.y,j.z),h.push(_t/E),h.push(1-ct/C),W+=1}}for(let ct=0;ct<C;ct++)for(let dt=0;dt<E;dt++){const _t=u+dt+F*ct,Ft=u+dt+F*(ct+1),V=u+(dt+1)+F*(ct+1),J=u+(dt+1)+F*ct;l.push(_t,Ft,J),l.push(Ft,V,J),H+=6}a.addGroup(f,H,S),f+=H,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(s){const t={};for(let e=0;e<s.length;e++){const n=Qi(s[e]);for(const i in n)t[i]=n[i]}return t}function Gd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $c(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Vd={clone:Qi,merge:Xe};var Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jc extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new U,wl=new at,Tl=new at;class cn extends jc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,wl,Tl),e.subVectors(Tl,wl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Di=-90,Ui=1;class Yd extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(Di,Ui,t,e);i.layers=this.layers,this.add(i);const r=new cn(Di,Ui,t,e);r.layers=this.layers,this.add(r);const o=new cn(Di,Ui,t,e);o.layers=this.layers,this.add(o);const a=new cn(Di,Ui,t,e);a.layers=this.layers,this.add(a);const l=new cn(Di,Ui,t,e);l.layers=this.layers,this.add(l);const c=new cn(Di,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Zc extends $e{constructor(t,e,n,i,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qd extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ks(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Zn});r.uniforms.tEquirect.value=e;const o=new Pt(i,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=Sn),new Yd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class de extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $d={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($d)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class jd extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yo=new U,Zd=new U,Jd=new Kt;class hi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=yo.subVectors(n,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Jd.getNormalMatrix(t),i=this.coplanarPoint(yo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Oa,cr=new U;class ka{constructor(t=new hi,e=new hi,n=new hi,i=new hi,r=new hi,o=new hi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],f=i[8],p=i[9],v=i[10],g=i[11],m=i[12],M=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,u-c,g-f,_-m).normalize(),n[1].setComponents(l+r,u+c,g+f,_+m).normalize(),n[2].setComponents(l+o,u+d,g+p,_+M).normalize(),n[3].setComponents(l-o,u-d,g-p,_-M).normalize(),n[4].setComponents(l-a,u-h,g-v,_-y).normalize(),e===On)n[5].setComponents(l+a,u+h,g+v,_+y).normalize();else if(e===Nr)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(cr.x=i.normal.x>0?t.max.x:t.min.x,cr.y=i.normal.y>0?t.max.y:t.min.y,cr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ye extends $e{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jc extends $e{constructor(t,e,n,i,r,o,a,l,c,d=Xi){if(d!==Xi&&d!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Xi&&(n=vi),n===void 0&&d===Ji&&(n=Zi),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const d=n[i],u=n[i+1]-d,f=(o-d)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new at:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,i=[],r=[],o=[],a=new U,l=new pe;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ne(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class za extends Tn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kd extends za{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ha(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let u=(o-r)/c-(a-r)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+h)+(l-a)/h;u*=d,f*=d,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const hr=new U,xo=new Ha,Mo=new Ha,So=new Ha;class Ga extends Tn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%r]:(hr.subVectors(i[0],i[1]).add(i[0]),c=hr);const h=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?d=i[(a+2)%r]:(hr.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=hr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),xo.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,p,v,g),Mo.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,p,v,g),So.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,p,v,g)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Mo.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),So.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(xo.calc(l),Mo.calc(l),So.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Al(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Qd(s,t){const e=1-s;return e*e*t}function tu(s,t){return 2*(1-s)*s*t}function eu(s,t){return s*s*t}function ws(s,t,e,n){return Qd(s,t)+tu(s,e)+eu(s,n)}function nu(s,t){const e=1-s;return e*e*e*t}function iu(s,t){const e=1-s;return 3*e*e*s*t}function su(s,t){return 3*(1-s)*s*s*t}function ru(s,t){return s*s*s*t}function Ts(s,t,e,n,i){return nu(s,t)+iu(s,e)+su(s,n)+ru(s,i)}class Kc extends Tn{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,i.x,r.x,o.x,a.x),Ts(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ou extends Tn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,i.x,r.x,o.x,a.x),Ts(t,i.y,r.y,o.y,a.y),Ts(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qc extends Tn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends Tn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class th extends Tn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,i.x,r.x,o.x),ws(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends Tn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,i.x,r.x,o.x),ws(t,i.y,r.y,o.y),ws(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Va extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Al(a,l.x,c.x,d.x,h.x),Al(a,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var Or=Object.freeze({__proto__:null,ArcCurve:Kd,CatmullRomCurve3:Ga,CubicBezierCurve:Kc,CubicBezierCurve3:ou,EllipseCurve:za,LineCurve:Qc,LineCurve3:au,QuadraticBezierCurve:th,QuadraticBezierCurve3:eh,SplineCurve:Va});class lu extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Or[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Or[i.type]().fromJSON(i))}return this}}class Ma extends lu{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Qc(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new th(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Kc(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new za(t,e,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wa extends je{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,d=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ln extends je{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],u=[],f=[];let p=0;const v=[],g=n/2;let m=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function M(){const _=new U,w=new U;let A=0;const E=(e-t)/n;for(let C=0;C<=r;C++){const S=[],x=C/r,R=x*(e-t)+t;for(let D=0;D<=i;D++){const L=D/i,N=L*l+a,F=Math.sin(N),O=Math.cos(N);w.x=R*F,w.y=-x*n+g,w.z=R*O,h.push(w.x,w.y,w.z),_.set(F,E,O).normalize(),u.push(_.x,_.y,_.z),f.push(L,1-x),S.push(p++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const x=v[S][C],R=v[S+1][C],D=v[S+1][C+1],L=v[S][C+1];(t>0||S!==0)&&(d.push(x,R,L),A+=3),(e>0||S!==r-1)&&(d.push(R,D,L),A+=3)}c.addGroup(m,A,0),m+=A}function y(_){const w=p,A=new at,E=new U;let C=0;const S=_===!0?t:e,x=_===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,g*x,0),u.push(0,x,0),f.push(.5,.5),p++;const R=p;for(let D=0;D<=i;D++){const N=D/i*l+a,F=Math.cos(N),O=Math.sin(N);E.x=S*O,E.y=g*x,E.z=S*F,h.push(E.x,E.y,E.z),u.push(0,x,0),A.x=F*.5+.5,A.y=O*.5*x+.5,f.push(A.x,A.y),p++}for(let D=0;D<i;D++){const L=w+D,N=R+D;_===!0?d.push(N,N+1,L):d.push(N+1,N,L),C+=3}c.addGroup(m,C,_===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Br extends ln{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Br(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rr extends Ma{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ma().fromJSON(i))}return this}}class cu{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=nh(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,d,h,u,f,p;if(i&&(o=pu(t,e,o,n)),t.length>80*n){l=d=t[0],c=h=t[1];for(let v=n;v<r;v+=n)u=t[v],f=t[v+1],u<l&&(l=u),f<c&&(c=f),u>d&&(d=u),f>h&&(h=f);p=Math.max(d-l,h-c),p=p!==0?32767/p:0}return Is(o,a,n,l,c,p,0),a}}function nh(s,t,e,n,i){let r,o;if(i===wu(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Cl(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Cl(r,s[r],s[r+1],o);return o&&Vr(o,o.next)&&(Ds(o),o=o.next),o}function yi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||ye(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Is(s,t,e,n,i,r,o){if(!s)return;!o&&r&&yu(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?du(s,n,i,r):hu(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Ds(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=uu(yi(s),t,e),Is(s,t,e,n,i,r,2)):o===2&&fu(s,t,e,n,i,r):Is(yi(s),t,e,n,i,r,1);break}}}function hu(s){const t=s.prev,e=s,n=s.next;if(ye(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=i<r?i<o?i:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,u=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=u&&p.y>=h&&p.y<=f&&Gi(i,a,r,l,o,c,p.x,p.y)&&ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function du(s,t,e,n){const i=s.prev,r=s,o=s.next;if(ye(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,d=i.y,h=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=d<h?d<u?d:u:h<u?h:u,v=a>l?a>c?a:c:l>c?l:c,g=d>h?d>u?d:u:h>u?h:u,m=Sa(f,p,t,e,n),M=Sa(v,g,t,e,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Gi(a,d,l,h,c,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Gi(a,d,l,h,c,u,_.x,_.y)&&ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Gi(a,d,l,h,c,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Gi(a,d,l,h,c,u,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function uu(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Vr(i,r)&&ih(i,n,n.next,r)&&Ls(i,r)&&Ls(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ds(n),Ds(n.next),n=s=r),n=n.next}while(n!==s);return yi(n)}function fu(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Su(o,a)){let l=sh(o,a);o=yi(o,o.next),l=yi(l,l.next),Is(o,t,e,n,i,r,0),Is(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function pu(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=nh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Mu(c));for(i.sort(mu),r=0;r<i.length;r++)e=gu(i[r],e);return e}function mu(s,t){return s.x-t.x}function gu(s,t){const e=vu(s,t);if(!e)return t;const n=sh(e,s);return yi(n,n.next),yi(e,e.next)}function vu(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let d=1/0,h;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Gi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Ls(e,s)&&(h<d||h===d&&(e.x>i.x||e.x===i.x&&_u(i,e)))&&(i=e,d=h)),e=e.next;while(e!==a);return i}function _u(s,t){return ye(s.prev,s,t.prev)<0&&ye(t.next,s,s.next)<0}function yu(s,t,e,n){let i=s;do i.z===0&&(i.z=Sa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xu(i)}function xu(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Sa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Mu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Su(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!bu(s,t)&&(Ls(s,t)&&Ls(t,s)&&Eu(s,t)&&(ye(s.prev,s,t.prev)||ye(s,t.prev,t))||Vr(s,t)&&ye(s.prev,s,s.next)>0&&ye(t.prev,t,t.next)>0)}function ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vr(s,t){return s.x===t.x&&s.y===t.y}function ih(s,t,e,n){const i=ur(ye(s,t,e)),r=ur(ye(s,t,n)),o=ur(ye(e,n,s)),a=ur(ye(e,n,t));return!!(i!==r&&o!==a||i===0&&dr(s,e,t)||r===0&&dr(s,n,t)||o===0&&dr(e,s,n)||a===0&&dr(e,t,n))}function dr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ur(s){return s>0?1:s<0?-1:0}function bu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ih(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ls(s,t){return ye(s.prev,s,s.next)<0?ye(s,t,s.next)>=0&&ye(s,s.prev,t)>=0:ye(s,t,s.prev)<0||ye(s,s.next,t)<0}function Eu(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function sh(s,t){const e=new ba(s.i,s.x,s.y),n=new ba(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cl(s,t,e,n){const i=new ba(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ds(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ba(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wu(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class As{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return As.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Rl(t),Pl(n,t);let o=t.length;e.forEach(Rl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Pl(n,e[l]);const a=cu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Rl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Pl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Cs extends je{constructor(t=new Rr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new me(i,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Tu;let y,_=!1,w,A,E,C;m&&(y=m.getSpacedPoints(d),_=!0,u=!1,w=m.computeFrenetFrames(d,!1),A=new U,E=new U,C=new U),u||(g=0,f=0,p=0,v=0);const S=a.extractPoints(c);let x=S.shape;const R=S.holes;if(!As.isClockWise(x)){x=x.reverse();for(let nt=0,tt=R.length;nt<tt;nt++){const I=R[nt];As.isClockWise(I)&&(R[nt]=I.reverse())}}const L=As.triangulateShape(x,R),N=x;for(let nt=0,tt=R.length;nt<tt;nt++){const I=R[nt];x=x.concat(I)}function F(nt,tt,I){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(tt,I)}const O=x.length,W=L.length;function H(nt,tt,I){let It,st,Et;const rt=nt.x-tt.x,Ot=nt.y-tt.y,pt=I.x-nt.x,P=I.y-nt.y,b=rt*rt+Ot*Ot,G=rt*P-Ot*pt;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(b),et=Math.sqrt(pt*pt+P*P),Z=tt.x-Ot/$,Tt=tt.y+rt/$,Q=I.x-P/et,lt=I.y+pt/et,Bt=((Q-Z)*P-(lt-Tt)*pt)/(rt*P-Ot*pt);It=Z+rt*Bt-nt.x,st=Tt+Ot*Bt-nt.y;const it=It*It+st*st;if(it<=2)return new at(It,st);Et=Math.sqrt(it/2)}else{let $=!1;rt>Number.EPSILON?pt>Number.EPSILON&&($=!0):rt<-Number.EPSILON?pt<-Number.EPSILON&&($=!0):Math.sign(Ot)===Math.sign(P)&&($=!0),$?(It=-Ot,st=rt,Et=Math.sqrt(b)):(It=rt,st=Ot,Et=Math.sqrt(b/2))}return new at(It/Et,st/Et)}const j=[];for(let nt=0,tt=N.length,I=tt-1,It=nt+1;nt<tt;nt++,I++,It++)I===tt&&(I=0),It===tt&&(It=0),j[nt]=H(N[nt],N[I],N[It]);const ct=[];let dt,_t=j.concat();for(let nt=0,tt=R.length;nt<tt;nt++){const I=R[nt];dt=[];for(let It=0,st=I.length,Et=st-1,rt=It+1;It<st;It++,Et++,rt++)Et===st&&(Et=0),rt===st&&(rt=0),dt[It]=H(I[It],I[Et],I[rt]);ct.push(dt),_t=_t.concat(dt)}for(let nt=0;nt<g;nt++){const tt=nt/g,I=f*Math.cos(tt*Math.PI/2),It=p*Math.sin(tt*Math.PI/2)+v;for(let st=0,Et=N.length;st<Et;st++){const rt=F(N[st],j[st],It);ht(rt.x,rt.y,-I)}for(let st=0,Et=R.length;st<Et;st++){const rt=R[st];dt=ct[st];for(let Ot=0,pt=rt.length;Ot<pt;Ot++){const P=F(rt[Ot],dt[Ot],It);ht(P.x,P.y,-I)}}}const Ft=p+v;for(let nt=0;nt<O;nt++){const tt=u?F(x[nt],_t[nt],Ft):x[nt];_?(E.copy(w.normals[0]).multiplyScalar(tt.x),A.copy(w.binormals[0]).multiplyScalar(tt.y),C.copy(y[0]).add(E).add(A),ht(C.x,C.y,C.z)):ht(tt.x,tt.y,0)}for(let nt=1;nt<=d;nt++)for(let tt=0;tt<O;tt++){const I=u?F(x[tt],_t[tt],Ft):x[tt];_?(E.copy(w.normals[nt]).multiplyScalar(I.x),A.copy(w.binormals[nt]).multiplyScalar(I.y),C.copy(y[nt]).add(E).add(A),ht(C.x,C.y,C.z)):ht(I.x,I.y,h/d*nt)}for(let nt=g-1;nt>=0;nt--){const tt=nt/g,I=f*Math.cos(tt*Math.PI/2),It=p*Math.sin(tt*Math.PI/2)+v;for(let st=0,Et=N.length;st<Et;st++){const rt=F(N[st],j[st],It);ht(rt.x,rt.y,h+I)}for(let st=0,Et=R.length;st<Et;st++){const rt=R[st];dt=ct[st];for(let Ot=0,pt=rt.length;Ot<pt;Ot++){const P=F(rt[Ot],dt[Ot],It);_?ht(P.x,P.y+y[d-1].y,y[d-1].x+I):ht(P.x,P.y,h+I)}}}V(),J();function V(){const nt=i.length/3;if(u){let tt=0,I=O*tt;for(let It=0;It<W;It++){const st=L[It];bt(st[2]+I,st[1]+I,st[0]+I)}tt=d+g*2,I=O*tt;for(let It=0;It<W;It++){const st=L[It];bt(st[0]+I,st[1]+I,st[2]+I)}}else{for(let tt=0;tt<W;tt++){const I=L[tt];bt(I[2],I[1],I[0])}for(let tt=0;tt<W;tt++){const I=L[tt];bt(I[0]+O*d,I[1]+O*d,I[2]+O*d)}}n.addGroup(nt,i.length/3-nt,0)}function J(){const nt=i.length/3;let tt=0;mt(N,tt),tt+=N.length;for(let I=0,It=R.length;I<It;I++){const st=R[I];mt(st,tt),tt+=st.length}n.addGroup(nt,i.length/3-nt,1)}function mt(nt,tt){let I=nt.length;for(;--I>=0;){const It=I;let st=I-1;st<0&&(st=nt.length-1);for(let Et=0,rt=d+g*2;Et<rt;Et++){const Ot=O*Et,pt=O*(Et+1),P=tt+It+Ot,b=tt+st+Ot,G=tt+st+pt,$=tt+It+pt;Zt(P,b,G,$)}}}function ht(nt,tt,I){l.push(nt),l.push(tt),l.push(I)}function bt(nt,tt,I){Ct(nt),Ct(tt),Ct(I);const It=i.length/3,st=M.generateTopUV(n,i,It-3,It-2,It-1);Qt(st[0]),Qt(st[1]),Qt(st[2])}function Zt(nt,tt,I,It){Ct(nt),Ct(tt),Ct(It),Ct(tt),Ct(I),Ct(It);const st=i.length/3,Et=M.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);Qt(Et[0]),Qt(Et[1]),Qt(Et[3]),Qt(Et[1]),Qt(Et[2]),Qt(Et[3])}function Ct(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function Qt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Au(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Or[i.type]().fromJSON(i)),new Cs(n,t.options)}}const Tu={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],d=t[i*3+1];return[new at(r,o),new at(a,l),new at(c,d)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-h),new at(u,1-p),new at(v,1-m)]:[new at(a,1-l),new at(d,1-h),new at(f,1-p),new at(g,1-m)]}};function Au(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class zs extends je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=t/a,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<d;m++){const M=m*u-o;for(let y=0;y<c;y++){const _=y*h-r;p.push(_,-M,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){const y=M+c*m,_=M+c*(m+1),w=M+1+c*(m+1),A=M+1+c*m;f.push(y,_,A),f.push(_,w,A)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Kn extends je{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new U,u=new U,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const M=[],y=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const A=w/e;h.x=-t*Math.cos(i+A*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(i+A*r)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(A+_,1-y),M.push(c++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const y=d[m][M+1],_=d[m][M],w=d[m+1][M],A=d[m+1][M+1];(m!==0||o>0)&&f.push(y,_,A),(m!==n-1||l<Math.PI)&&f.push(_,w,A)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xn extends je{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],d=new U,h=new U,u=new U;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,M=(i+1)*f+p;o.push(v,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xa extends je{constructor(t=new eh(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new at;let d=new U;const h=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),M(),m()}function g(y){d=t.getPointAt(y/e,d);const _=o.normals[y],w=o.binormals[y];for(let A=0;A<=i;A++){const E=A/i*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*_.x+C*w.x,l.y=S*_.y+C*w.y,l.z=S*_.z+C*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){const w=(i+1)*(y-1)+(_-1),A=(i+1)*y+(_-1),E=(i+1)*y+_,C=(i+1)*(y-1)+_;p.push(w,A,C),p.push(A,E,C)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Xa(new Or[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class we extends Bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ya extends we{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Cu extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ru extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class rh extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Pu extends rh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bo=new pe,Il=new U,Ll=new U;class Iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Il.setFromMatrixPosition(t.matrixWorld),e.position.copy(Il),Ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ll),e.updateMatrixWorld(),bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class oh extends jc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Lu extends Iu{constructor(){super(new oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ps extends rh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Du extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Dl=new pe;class Uu{constructor(t,e,n=0,i=1/0){this.ray=new Wc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dl),this}intersectObject(t,e=!0,n=[]){return Ea(t,this,n,e),n.sort(Ul),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ea(t[i],this,n,e);return n.sort(Ul),n}}function Ul(s,t){return s.distance-t.distance}function Ea(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Ea(r[o],t,e,!0)}}function Nl(s,t,e,n){const i=Nu(n);switch(e){case Dc:return s*t;case Nc:return s*t;case Fc:return s*t*2;case Oc:return s*t/i.components*i.byteLength;case La:return s*t/i.components*i.byteLength;case Bc:return s*t*2/i.components*i.byteLength;case Da:return s*t*2/i.components*i.byteLength;case Uc:return s*t*3/i.components*i.byteLength;case gn:return s*t*4/i.components*i.byteLength;case Ua:return s*t*4/i.components*i.byteLength;case Er:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Ko:return Math.max(s,16)*Math.max(t,8)/4;case jo:case Jo:return Math.max(s,8)*Math.max(t,8)/2;case Qo:case ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case da:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ma:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Cr:case ga:case va:return Math.ceil(s/4)*Math.ceil(t/4)*16;case kc:case _a:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ya:case xa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nu(s){switch(s){case kn:case Pc:return{byteLength:1,components:1};case Rs:case Ic:case Fs:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case vi:case Ra:case Fn:return{byteLength:4,components:1};case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ca}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ca);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ah(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Fu(s){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<h.length;f++){const p=h[u],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,p=h.length;f<p;f++){const v=h[f];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ju=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ju=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,af=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ff=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Of=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,om=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,um=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:Ou,alphahash_pars_fragment:Bu,alphamap_fragment:ku,alphamap_pars_fragment:zu,alphatest_fragment:Hu,alphatest_pars_fragment:Gu,aomap_fragment:Vu,aomap_pars_fragment:Wu,batching_pars_vertex:Xu,batching_vertex:Yu,begin_vertex:qu,beginnormal_vertex:$u,bsdfs:ju,iridescence_fragment:Zu,bumpmap_pars_fragment:Ju,clipping_planes_fragment:Ku,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:of,common:af,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:df,emissivemap_fragment:uf,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:vf,envmap_pars_fragment:_f,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Pf,envmap_vertex:xf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:bf,fog_pars_fragment:Ef,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Cf,lights_pars_begin:Rf,lights_toon_fragment:If,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:Uf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:kf,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Vf,map_fragment:Wf,map_pars_fragment:Xf,map_particle_fragment:Yf,map_particle_pars_fragment:qf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:jf,morphinstance_vertex:Zf,morphcolor_vertex:Jf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Qf,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:dp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:xp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:bp,skinning_pars_vertex:Ep,skinning_vertex:wp,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Cp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Pp,transmission_fragment:Ip,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:Up,uv_vertex:Np,worldpos_vertex:Fp,background_vert:Op,background_frag:Bp,backgroundCube_vert:kp,backgroundCube_frag:zp,cube_vert:Hp,cube_frag:Gp,depth_vert:Vp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:Yp,equirect_vert:qp,equirect_frag:$p,linedashed_vert:jp,linedashed_frag:Zp,meshbasic_vert:Jp,meshbasic_frag:Kp,meshlambert_vert:Qp,meshlambert_frag:tm,meshmatcap_vert:em,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:rm,meshphong_frag:om,meshphysical_vert:am,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:dm,points_frag:um,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},St={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},yn={basic:{uniforms:Xe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Xe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ie(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Xe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Xe([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Xe([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ie(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Xe([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Xe([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Xe([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Xe([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Xe([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Xe([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Xe([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Xe([St.lights,St.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};yn.physical={uniforms:Xe([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const fr={r:0,b:0,g:0},oi=new En,vm=new pe;function _m(s,t,e,n,i,r,o){const a=new ie(0);let l=r===!0?0:1,c,d,h=null,u=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const w=p(y);w===null?m(a,l):w&&w.isColor&&(m(w,1),_=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,_){const w=p(_);w&&(w.isCubeTexture||w.mapping===Hr)?(d===void 0&&(d=new Pt(new ks(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Qi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(oi)),d.material.toneMapped=oe.getTransfer(w.colorSpace)!==le,(h!==w||u!==w.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=w,u=w.version,f=s.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Pt(new zs(2,2),new Qn({name:"BackgroundMaterial",uniforms:Qi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=oe.getTransfer(w.colorSpace)!==le,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(fr,$c(s)),n.buffers.color.setClear(fr.r,fr.g,fr.b,_,o)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:g,dispose:M}}function ym(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(x,R,D,L,N){let F=!1;const O=h(L,D,R);r!==O&&(r=O,c(r.object)),F=f(x,L,D,N),F&&p(x,L,D,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(x,R,D,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function h(x,R,D){const L=D.wireframe===!0;let N=n[x.id];N===void 0&&(N={},n[x.id]=N);let F=N[R.id];F===void 0&&(F={},N[R.id]=F);let O=F[L];return O===void 0&&(O=u(l()),F[L]=O),O}function u(x){const R=[],D=[],L=[];for(let N=0;N<e;N++)R[N]=0,D[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,R,D,L){const N=r.attributes,F=R.attributes;let O=0;const W=D.getAttributes();for(const H in W)if(W[H].location>=0){const ct=N[H];let dt=F[H];if(dt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor)),ct===void 0||ct.attribute!==dt||dt&&ct.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function p(x,R,D,L){const N={},F=R.attributes;let O=0;const W=D.getAttributes();for(const H in W)if(W[H].location>=0){let ct=F[H];ct===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));const dt={};dt.attribute=ct,ct&&ct.data&&(dt.data=ct.data),N[H]=dt,O++}r.attributes=N,r.attributesNum=O,r.index=L}function v(){const x=r.newAttributes;for(let R=0,D=x.length;R<D;R++)x[R]=0}function g(x){m(x,0)}function m(x,R){const D=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;D[x]=1,L[x]===0&&(s.enableVertexAttribArray(x),L[x]=1),N[x]!==R&&(s.vertexAttribDivisor(x,R),N[x]=R)}function M(){const x=r.newAttributes,R=r.enabledAttributes;for(let D=0,L=R.length;D<L;D++)R[D]!==x[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function y(x,R,D,L,N,F,O){O===!0?s.vertexAttribIPointer(x,R,D,N,F):s.vertexAttribPointer(x,R,D,L,N,F)}function _(x,R,D,L){v();const N=L.attributes,F=D.getAttributes(),O=R.defaultAttributeValues;for(const W in F){const H=F[W];if(H.location>=0){let j=N[W];if(j===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){const ct=j.normalized,dt=j.itemSize,_t=t.get(j);if(_t===void 0)continue;const Ft=_t.buffer,V=_t.type,J=_t.bytesPerElement,mt=V===s.INT||V===s.UNSIGNED_INT||j.gpuType===Ra;if(j.isInterleavedBufferAttribute){const ht=j.data,bt=ht.stride,Zt=j.offset;if(ht.isInstancedInterleavedBuffer){for(let Ct=0;Ct<H.locationSize;Ct++)m(H.location+Ct,ht.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ct=0;Ct<H.locationSize;Ct++)g(H.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let Ct=0;Ct<H.locationSize;Ct++)y(H.location+Ct,dt/H.locationSize,V,ct,bt*J,(Zt+dt/H.locationSize*Ct)*J,mt)}else{if(j.isInstancedBufferAttribute){for(let ht=0;ht<H.locationSize;ht++)m(H.location+ht,j.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ht=0;ht<H.locationSize;ht++)g(H.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let ht=0;ht<H.locationSize;ht++)y(H.location+ht,dt/H.locationSize,V,ct,dt*J,dt/H.locationSize*ht*J,mt)}}else if(O!==void 0){const ct=O[W];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(H.location,ct);break;case 3:s.vertexAttrib3fv(H.location,ct);break;case 4:s.vertexAttrib4fv(H.location,ct);break;default:s.vertexAttrib1fv(H.location,ct)}}}}M()}function w(){C();for(const x in n){const R=n[x];for(const D in R){const L=R[D];for(const N in L)d(L[N].object),delete L[N];delete R[D]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const D in R){const L=R[D];for(const N in L)d(L[N].object),delete L[N];delete R[D]}delete n[x.id]}function E(x){for(const R in n){const D=n[R];if(D[x.id]===void 0)continue;const L=D[x.id];for(const N in L)d(L[N].object),delete L[N];delete D[x.id]}}function C(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function xm(s,t,e){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let p=0;p<h;p++)f+=d[p];e.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],d[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=d[v]*u[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==gn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==kn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Fn&&!C)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function Sm(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new hi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?d(null):c();else{const M=r?0:n,y=M*4;let _=m.clippingState||null;l.value=_,_=d(p,u,y,f);for(let w=0;w!==y;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(h[y]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function bm(s){let t=new WeakMap;function e(o,a){return a===Dr?o.mapping=$i:a===qo&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Dr||a===qo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new qd(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Vi=4,Fl=[.125,.215,.35,.446,.526,.582],fi=20,Eo=new oh,Ol=new ie;let wo=null,To=0,Ao=0,Co=!1;const di=(1+Math.sqrt(5))/2,Ni=1/di,Bl=[new U(-di,Ni,0),new U(di,Ni,0),new U(-Ni,0,di),new U(Ni,0,di),new U(0,di,-Ni),new U(0,di,Ni),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Em=new U;class wa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Em}=r;wo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wo,To,Ao),this._renderer.xr.enabled=Co,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Fs,format:gn,colorSpace:Ki,depthBuffer:!1},i=kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=Tm(r,t,e)}return i}_compileMaterial(t){const e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,Eo)}_sceneToCubeUV(t,e,n,i,r){const l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ol),h.toneMapping=Jn,h.autoClear=!1;const p=new Gr({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),v=new Pt(new ks,p);let g=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Ol),g=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const _=this._cubeSize;pr(i,y*_,M>2?_:0,_,_),h.setRenderTarget(i),g&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===$i||t.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Eo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bl[(i-r-1)%Bl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Pt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fi-1),v=r/p,g=isFinite(r)?1+Math.floor(d*v):fi;g>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fi}`);const m=[];let M=0;for(let E=0;E<fi;++E){const C=E/v,S=Math.exp(-C*C/2);m.push(S),E===0?M+=S:E<g&&(M+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;const _=this._sizeLods[i],w=3*_*(i>y-Vi?i-y+Vi:0),A=4*(this._cubeSize-_);pr(e,w,A,3*_,2*_),l.setRenderTarget(e),l.render(h,Eo)}}function wm(s){const t=[],e=[],n=[];let i=s;const r=s-Vi+1+Fl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Vi?l=Fl[o-s+Vi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*f),y=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,C=A>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(S,v*p*A),y.set(u,g*p*A);const x=[A,A,A,A,A,A];_.set(x,m*p*A)}const w=new je;w.setAttribute("position",new Ke(M,v)),w.setAttribute("uv",new Ke(y,g)),w.setAttribute("faceIndex",new Ke(_,m)),t.push(w),i>Vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kl(s,t,e){const n=new _i(s,t,e);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Tm(s,t,e){const n=new Float32Array(fi),i=new U(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function zl(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Hl(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function qa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Am(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Dr||l===qo,d=l===$i||l===ji;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new wa(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new wa(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ci("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Rm(s,t,e,n){const i={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let y=0,_=M.length;y<_;y+=3){const w=M[y+0],A=M[y+1],E=M[y+2];u.push(w,A,A,E,E,w)}}else if(p!==void 0){const M=p.array;v=p.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const w=y+0,A=y+1,E=y+2;u.push(w,A,A,E,E,w)}}else return;const g=new(Gc(u)?qc:Yc)(u,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Pm(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function d(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(u,f,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*v[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Im(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Lm(s,t,e){const n=new WeakMap,i=new be;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let w=a.attributes.position.count*_,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const E=new Float32Array(w*A*4*h),C=new Vc(E,w,A,h);C.type=Fn,C.needsUpdate=!0;const S=_*4;for(let R=0;R<h;R++){const D=m[R],L=M[R],N=y[R],F=w*A*4*R;for(let O=0;O<D.count;O++){const W=O*S;p===!0&&(i.fromBufferAttribute(D,O),E[F+W+0]=i.x,E[F+W+1]=i.y,E[F+W+2]=i.z,E[F+W+3]=0),v===!0&&(i.fromBufferAttribute(L,O),E[F+W+4]=i.x,E[F+W+5]=i.y,E[F+W+6]=i.z,E[F+W+7]=0),g===!0&&(i.fromBufferAttribute(N,O),E[F+W+8]=i.x,E[F+W+9]=i.y,E[F+W+10]=i.z,E[F+W+11]=N.itemSize===4?i.w:1)}}u={count:h,texture:C,size:new at(w,A)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Dm(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const lh=new $e,Gl=new Jc(1,1),ch=new Vc,hh=new Pd,dh=new Zc,Vl=[],Wl=[],Xl=new Float32Array(16),Yl=new Float32Array(9),ql=new Float32Array(4);function ns(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Vl[i];if(r===void 0&&(r=new Float32Array(i),Vl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wr(s,t){let e=Wl[t];e===void 0&&(e=new Int32Array(t),Wl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Um(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function Fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function Bm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;ql.set(n),s.uniformMatrix2fv(this.addr,!1,ql),Ie(e,n)}}function km(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Yl.set(n),s.uniformMatrix3fv(this.addr,!1,Yl),Ie(e,n)}}function zm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Xl.set(n),s.uniformMatrix4fv(this.addr,!1,Xl),Ie(e,n)}}function Hm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function Xm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function $m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function jm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Gl.compareFunction=Hc,r=Gl):r=lh,e.setTexture2D(t||r,i)}function Zm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hh,i)}function Jm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||dh,i)}function Km(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ch,i)}function Qm(s){switch(s){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return km;case 35676:return zm;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return Ym;case 36295:return qm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}function t0(s,t){s.uniform1fv(this.addr,t)}function e0(s,t){const e=ns(t,this.size,2);s.uniform2fv(this.addr,e)}function n0(s,t){const e=ns(t,this.size,3);s.uniform3fv(this.addr,e)}function i0(s,t){const e=ns(t,this.size,4);s.uniform4fv(this.addr,e)}function s0(s,t){const e=ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function r0(s,t){const e=ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function o0(s,t){const e=ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function a0(s,t){s.uniform1iv(this.addr,t)}function l0(s,t){s.uniform2iv(this.addr,t)}function c0(s,t){s.uniform3iv(this.addr,t)}function h0(s,t){s.uniform4iv(this.addr,t)}function d0(s,t){s.uniform1uiv(this.addr,t)}function u0(s,t){s.uniform2uiv(this.addr,t)}function f0(s,t){s.uniform3uiv(this.addr,t)}function p0(s,t){s.uniform4uiv(this.addr,t)}function m0(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||lh,r[o])}function g0(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||hh,r[o])}function v0(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||dh,r[o])}function _0(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ch,r[o])}function y0(s){switch(s){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return d0;case 36294:return u0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return _0}}class x0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}}class M0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y0(e.type)}}class S0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function $l(s,t){s.seq.push(t),s.map[t.id]=t}function b0(s,t,e){const n=s.name,i=n.length;for(Ro.lastIndex=0;;){const r=Ro.exec(n),o=Ro.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){$l(e,c===void 0?new x0(a,s,t):new M0(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new S0(a),$l(e,h)),e=h}}}class Pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);b0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function jl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const E0=37297;let w0=0;function T0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Zl=new Kt;function A0(s){oe._getMatrix(Zl,oe.workingColorSpace,s);const t=`mat3( ${Zl.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Ur:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Jl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+T0(s.getShaderSource(t),o)}else return i}function C0(s,t){const e=A0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R0(s,t){let e;switch(t){case Gh:e="Linear";break;case Vh:e="Reinhard";break;case Wh:e="Cineon";break;case Cc:e="ACESFilmic";break;case Yh:e="AgX";break;case qh:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new U;function P0(){oe.getLuminanceCoefficients(mr);const s=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function L0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ss(s){return s!==""}function Kl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ql(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(s){return s.replace(U0,F0)}const N0=new Map;function F0(s,t){let e=te[t];if(e===void 0){const n=N0.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ta(e)}const O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(s){return s.replace(O0,B0)}function B0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ec(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function k0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function z0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $i:case ji:t="ENVMAP_TYPE_CUBE";break;case Hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function G0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ac:t="ENVMAP_BLENDING_MULTIPLY";break;case zh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function V0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function W0(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=k0(e),c=z0(e),d=H0(e),h=G0(e),u=V0(e),f=I0(e),p=L0(r),v=i.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ss).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ss).join(`
`),m.length>0&&(m+=`
`)):(g=[ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),m=[ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?te.tonemapping_pars_fragment:"",e.toneMapping!==Jn?R0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,C0("linearToOutputTexel",e.outputColorSpace),P0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Ta(o),o=Kl(o,e),o=Ql(o,e),a=Ta(a),a=Kl(a,e),a=Ql(a,e),o=tc(o),a=tc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=M+g+o,_=M+m+a,w=jl(i,i.VERTEX_SHADER,y),A=jl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,w),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(R){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(w).trim(),N=i.getShaderInfoLog(A).trim();let F=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,w,A);else{const W=Jl(i,w,"vertex"),H=Jl(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+W+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||N==="")&&(O=!1);O&&(R.diagnostics={runnable:F,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:N,prefix:m}})}i.deleteShader(w),i.deleteShader(A),C=new Pr(i,v),S=D0(i,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,E0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}let X0=0;class Y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new q0(t),e.set(t,n)),n}}class q0{constructor(t){this.id=X0++,this.code=t,this.usedTimes=0}}function $0(s,t,e,n,i,r,o){const a=new Ba,l=new Y0,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,x,R,D,L){const N=D.fog,F=L.geometry,O=S.isMeshStandardMaterial?D.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),H=W&&W.mapping===Hr?W.image.height:null,j=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=ct!==void 0?ct.length:0;let _t=0;F.morphAttributes.position!==void 0&&(_t=1),F.morphAttributes.normal!==void 0&&(_t=2),F.morphAttributes.color!==void 0&&(_t=3);let Ft,V,J,mt;if(j){const re=yn[j];Ft=re.vertexShader,V=re.fragmentShader}else Ft=S.vertexShader,V=S.fragmentShader,l.update(S),J=l.getVertexShaderID(S),mt=l.getFragmentShaderID(S);const ht=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Zt=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,Qt=!!S.map,nt=!!S.matcap,tt=!!W,I=!!S.aoMap,It=!!S.lightMap,st=!!S.bumpMap,Et=!!S.normalMap,rt=!!S.displacementMap,Ot=!!S.emissiveMap,pt=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,G=S.clearcoat>0,$=S.dispersion>0,et=S.iridescence>0,Z=S.sheen>0,Tt=S.transmission>0,Q=b&&!!S.anisotropyMap,lt=G&&!!S.clearcoatMap,Bt=G&&!!S.clearcoatNormalMap,it=G&&!!S.clearcoatRoughnessMap,ft=et&&!!S.iridescenceMap,wt=et&&!!S.iridescenceThicknessMap,Nt=Z&&!!S.sheenColorMap,yt=Z&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,qt=!!S.specularColorMap,ae=!!S.specularIntensityMap,B=Tt&&!!S.transmissionMap,gt=Tt&&!!S.thicknessMap,q=!!S.gradientMap,K=!!S.alphaMap,vt=S.alphaTest>0,xt=!!S.alphaHash,Xt=!!S.extensions;let ce=Jn;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ce=s.toneMapping);const Ae={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Ft,fragmentShader:V,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&L.instanceColor!==null,instancingMorph:Zt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ki,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:nt,envMap:tt,envMapMode:tt&&W.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:It,bumpMap:st,normalMap:Et,displacementMap:u&&rt,emissiveMap:Ot,normalMapObjectSpace:Et&&S.normalMapType===Jh,normalMapTangentSpace:Et&&S.normalMapType===zc,metalnessMap:pt,roughnessMap:P,anisotropy:b,anisotropyMap:Q,clearcoat:G,clearcoatMap:lt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:it,dispersion:$,iridescence:et,iridescenceMap:ft,iridescenceThicknessMap:wt,sheen:Z,sheenColorMap:Nt,sheenRoughnessMap:yt,specularMap:Wt,specularColorMap:qt,specularIntensityMap:ae,transmission:Tt,transmissionMap:B,thicknessMap:gt,gradientMap:q,opaque:S.transparent===!1&&S.blending===Wi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:vt,alphaHash:xt,combine:S.combine,mapUv:Qt&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:It&&v(S.lightMap.channel),bumpMapUv:st&&v(S.bumpMap.channel),normalMapUv:Et&&v(S.normalMap.channel),displacementMapUv:rt&&v(S.displacementMap.channel),emissiveMapUv:Ot&&v(S.emissiveMap.channel),metalnessMapUv:pt&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:Q&&v(S.anisotropyMap.channel),clearcoatMapUv:lt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(S.sheenRoughnessMap.channel),specularMapUv:Wt&&v(S.specularMap.channel),specularColorMapUv:qt&&v(S.specularColorMap.channel),specularIntensityMapUv:ae&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:gt&&v(S.thicknessMap.channel),alphaMapUv:K&&v(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Et||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Qt||K),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:_t,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Ot&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Un,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&S.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function m(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(s.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const x=p[S.type];let R;if(x){const D=yn[x];R=Vd.clone(D.uniforms)}else R=S.uniforms;return R}function w(S,x){let R;for(let D=0,L=d.length;D<L;D++){const N=d[D];if(N.cacheKey===x){R=N,++R.usedTimes;break}}return R===void 0&&(R=new W0(s,x,S,r),d.push(R)),R}function A(S){if(--S.usedTimes===0){const x=d.indexOf(S);d[x]=d[d.length-1],d.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:d,dispose:C}}function j0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Z0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function nc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ic(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,u,f,p,v,g){let m=s[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},s[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,u,f,p,v,g){const m=o(h,u,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(h,u,f,p,v,g){const m=o(h,u,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,u){e.length>1&&e.sort(h||Z0),n.length>1&&n.sort(u||nc),i.length>1&&i.sort(u||nc)}function d(){for(let h=t,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function J0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new ic,s.set(n,[o])):i>=r.length?(o=new ic,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function K0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ie};break;case"SpotLight":e={position:new U,direction:new U,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Q0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let tg=0;function eg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ng(s){const t=new K0,e=Q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new pe,o=new pe;function a(c){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,M=0,y=0,_=0,w=0,A=0,E=0;c.sort(eg);for(let S=0,x=c.length;S<x;S++){const R=c[S],D=R.color,L=R.intensity,N=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=D.r*L,h+=D.g*L,u+=D.b*L;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],L);E++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const W=R.shadow,H=e.get(R);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=O,f++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(L),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;const W=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,W.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=W.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=F,_++}v++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(D).multiplyScalar(L),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const W=R.shadow,H=e.get(R);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=R.shadow.matrix,y++}n.point[p]=O,p++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(L),O.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[m]=O,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=f,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=E,n.version=tg++)}function l(c,d){let h=0,u=0,f=0,p=0,v=0;const g=d.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const y=c[m];if(y.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),h++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function sc(s){const t=new ng(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ig(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new sc(s),t.set(i,[a])):r>=o.length?(a=new sc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function og(s,t,e){let n=new ka;const i=new at,r=new at,o=new be,a=new Cu({depthPacking:Zh}),l=new Ru,c={},d=e.maxTextureSize,h={[bn]:ke,[ke]:bn,[Un]:Un},u=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:sg,fragmentShader:rg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new je;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let m=this.type;this.render=function(A,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const S=s.getRenderTarget(),x=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Zn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=m!==Dn&&this.type===Dn,N=m===Dn&&this.type!==Dn;for(let F=0,O=A.length;F<O;F++){const W=A[F],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const j=H.getFrameExtents();if(i.multiply(j),r.copy(H.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/j.x),i.x=r.x*j.x,H.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/j.y),i.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||L===!0||N===!0){const dt=this.type!==Dn?{minFilter:vn,magFilter:vn}:{};H.map!==null&&H.map.dispose(),H.map=new _i(i.x,i.y,dt),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ct=H.getViewportCount();for(let dt=0;dt<ct;dt++){const _t=H.getViewport(dt);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),D.viewport(o),H.updateMatrices(W,dt),n=H.getFrustum(),_(E,C,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Dn&&M(H,C),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,x,R)};function M(A,E){const C=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _i(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,C,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,C,f,v,null)}function y(A,E,C,S){let x=null;const R=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=x.uuid,L=E.uuid;let N=c[D];N===void 0&&(N={},c[D]=N);let F=N[L];F===void 0&&(F=x.clone(),N[L]=F,E.addEventListener("dispose",w)),x=F}if(x.visible=E.visible,x.wireframe=E.wireframe,S===Dn?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:h[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=s.properties.get(x);D.light=C}return x}function _(A,E,C,S,x){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Dn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const L=t.update(A),N=A.material;if(Array.isArray(N)){const F=L.groups;for(let O=0,W=F.length;O<W;O++){const H=F[O],j=N[H.materialIndex];if(j&&j.visible){const ct=y(A,j,S,x);A.onBeforeShadow(s,A,E,C,L,ct,H),s.renderBufferDirect(C,null,L,ct,A,H),A.onAfterShadow(s,A,E,C,L,ct,H)}}}else if(N.visible){const F=y(A,N,S,x);A.onBeforeShadow(s,A,E,C,L,F,null),s.renderBufferDirect(C,null,L,F,A,null),A.onAfterShadow(s,A,E,C,L,F,null)}}const D=A.children;for(let L=0,N=D.length;L<N;L++)_(D[L],E,C,S,x)}function w(A){A.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],x=A.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const ag={[zo]:Ho,[Go]:Xo,[Vo]:Yo,[qi]:Wo,[Ho]:zo,[Xo]:Go,[Yo]:Vo,[Wo]:qi};function lg(s,t){function e(){let B=!1;const gt=new be;let q=null;const K=new be(0,0,0,0);return{setMask:function(vt){q!==vt&&!B&&(s.colorMask(vt,vt,vt,vt),q=vt)},setLocked:function(vt){B=vt},setClear:function(vt,xt,Xt,ce,Ae){Ae===!0&&(vt*=ce,xt*=ce,Xt*=ce),gt.set(vt,xt,Xt,ce),K.equals(gt)===!1&&(s.clearColor(vt,xt,Xt,ce),K.copy(gt))},reset:function(){B=!1,q=null,K.set(-1,0,0,0)}}}function n(){let B=!1,gt=!1,q=null,K=null,vt=null;return{setReversed:function(xt){if(gt!==xt){const Xt=t.get("EXT_clip_control");gt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const ce=vt;vt=null,this.setClear(ce)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?ht(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(xt){q!==xt&&!B&&(s.depthMask(xt),q=xt)},setFunc:function(xt){if(gt&&(xt=ag[xt]),K!==xt){switch(xt){case zo:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case qi:s.depthFunc(s.LEQUAL);break;case Vo:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case Xo:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=xt}},setLocked:function(xt){B=xt},setClear:function(xt){vt!==xt&&(gt&&(xt=1-xt),s.clearDepth(xt),vt=xt)},reset:function(){B=!1,q=null,K=null,vt=null,gt=!1}}}function i(){let B=!1,gt=null,q=null,K=null,vt=null,xt=null,Xt=null,ce=null,Ae=null;return{setTest:function(re){B||(re?ht(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(re){gt!==re&&!B&&(s.stencilMask(re),gt=re)},setFunc:function(re,Fe,Dt){(q!==re||K!==Fe||vt!==Dt)&&(s.stencilFunc(re,Fe,Dt),q=re,K=Fe,vt=Dt)},setOp:function(re,Fe,Dt){(xt!==re||Xt!==Fe||ce!==Dt)&&(s.stencilOp(re,Fe,Dt),xt=re,Xt=Fe,ce=Dt)},setLocked:function(re){B=re},setClear:function(re){Ae!==re&&(s.clearStencil(re),Ae=re)},reset:function(){B=!1,gt=null,q=null,K=null,vt=null,xt=null,Xt=null,ce=null,Ae=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,M=null,y=null,_=null,w=null,A=null,E=new ie(0,0,0),C=0,S=!1,x=null,R=null,D=null,L=null,N=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,W=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=W>=2);let j=null,ct={};const dt=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),Ft=new be().fromArray(dt),V=new be().fromArray(_t);function J(B,gt,q,K){const vt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(B,xt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<q;Xt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(gt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return xt}const mt={};mt[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(qi),st(!1),Et(nl),ht(s.CULL_FACE),I(Zn);function ht(B){d[B]!==!0&&(s.enable(B),d[B]=!0)}function bt(B){d[B]!==!1&&(s.disable(B),d[B]=!1)}function Zt(B,gt){return h[B]!==gt?(s.bindFramebuffer(B,gt),h[B]=gt,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=gt),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ct(B,gt){let q=f,K=!1;if(B){q=u.get(gt),q===void 0&&(q=[],u.set(gt,q));const vt=B.textures;if(q.length!==vt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Xt=vt.length;xt<Xt;xt++)q[xt]=s.COLOR_ATTACHMENT0+xt;q.length=vt.length,K=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,K=!0);K&&s.drawBuffers(q)}function Qt(B){return p!==B?(s.useProgram(B),p=B,!0):!1}const nt={[ui]:s.FUNC_ADD,[bh]:s.FUNC_SUBTRACT,[Eh]:s.FUNC_REVERSE_SUBTRACT};nt[wh]=s.MIN,nt[Th]=s.MAX;const tt={[Ah]:s.ZERO,[Ch]:s.ONE,[Rh]:s.SRC_COLOR,[Bo]:s.SRC_ALPHA,[Nh]:s.SRC_ALPHA_SATURATE,[Dh]:s.DST_COLOR,[Ih]:s.DST_ALPHA,[Ph]:s.ONE_MINUS_SRC_COLOR,[ko]:s.ONE_MINUS_SRC_ALPHA,[Uh]:s.ONE_MINUS_DST_COLOR,[Lh]:s.ONE_MINUS_DST_ALPHA,[Fh]:s.CONSTANT_COLOR,[Oh]:s.ONE_MINUS_CONSTANT_COLOR,[Bh]:s.CONSTANT_ALPHA,[kh]:s.ONE_MINUS_CONSTANT_ALPHA};function I(B,gt,q,K,vt,xt,Xt,ce,Ae,re){if(B===Zn){v===!0&&(bt(s.BLEND),v=!1);return}if(v===!1&&(ht(s.BLEND),v=!0),B!==Sh){if(B!==g||re!==S){if((m!==ui||_!==ui)&&(s.blendEquation(s.FUNC_ADD),m=ui,_=ui),re)switch(B){case Wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case il:s.blendFunc(s.ONE,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case il:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,y=null,w=null,A=null,E.set(0,0,0),C=0,g=B,S=re}return}vt=vt||gt,xt=xt||q,Xt=Xt||K,(gt!==m||vt!==_)&&(s.blendEquationSeparate(nt[gt],nt[vt]),m=gt,_=vt),(q!==M||K!==y||xt!==w||Xt!==A)&&(s.blendFuncSeparate(tt[q],tt[K],tt[xt],tt[Xt]),M=q,y=K,w=xt,A=Xt),(ce.equals(E)===!1||Ae!==C)&&(s.blendColor(ce.r,ce.g,ce.b,Ae),E.copy(ce),C=Ae),g=B,S=!1}function It(B,gt){B.side===Un?bt(s.CULL_FACE):ht(s.CULL_FACE);let q=B.side===ke;gt&&(q=!q),st(q),B.blending===Wi&&B.transparent===!1?I(Zn):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const K=B.stencilWrite;a.setTest(K),K&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ot(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(B){x!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),x=B)}function Et(B){B!==yh?(ht(s.CULL_FACE),B!==R&&(B===nl?s.cullFace(s.BACK):B===xh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),R=B}function rt(B){B!==D&&(O&&s.lineWidth(B),D=B)}function Ot(B,gt,q){B?(ht(s.POLYGON_OFFSET_FILL),(L!==gt||N!==q)&&(s.polygonOffset(gt,q),L=gt,N=q)):bt(s.POLYGON_OFFSET_FILL)}function pt(B){B?ht(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function P(B){B===void 0&&(B=s.TEXTURE0+F-1),j!==B&&(s.activeTexture(B),j=B)}function b(B,gt,q){q===void 0&&(j===null?q=s.TEXTURE0+F-1:q=j);let K=ct[q];K===void 0&&(K={type:void 0,texture:void 0},ct[q]=K),(K.type!==B||K.texture!==gt)&&(j!==q&&(s.activeTexture(q),j=q),s.bindTexture(B,gt||mt[B]),K.type=B,K.texture=gt)}function G(){const B=ct[j];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function $(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(B){Ft.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Ft.copy(B))}function yt(B){V.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function Wt(B,gt){let q=c.get(gt);q===void 0&&(q=new WeakMap,c.set(gt,q));let K=q.get(B);K===void 0&&(K=s.getUniformBlockIndex(gt,B.name),q.set(B,K))}function qt(B,gt){const K=c.get(gt).get(B);l.get(gt)!==K&&(s.uniformBlockBinding(gt,K,B.__bindingPointIndex),l.set(gt,K))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},j=null,ct={},h={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,M=null,y=null,_=null,w=null,A=null,E=new ie(0,0,0),C=0,S=!1,x=null,R=null,D=null,L=null,N=null,Ft.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:bt,bindFramebuffer:Zt,drawBuffers:Ct,useProgram:Qt,setBlending:I,setMaterial:It,setFlipSided:st,setCullFace:Et,setLineWidth:rt,setPolygonOffset:Ot,setScissorTest:pt,activeTexture:P,bindTexture:b,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:ft,texImage3D:wt,updateUBOMapping:Wt,uniformBlockBinding:qt,texStorage2D:Bt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:Tt,compressedTexSubImage2D:Q,compressedTexSubImage3D:lt,scissor:Nt,viewport:yt,reset:ae}}function cg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,b){return f?new OffscreenCanvas(P,b):Fr("canvas")}function v(P,b,G){let $=1;const et=pt(P);if((et.width>G||et.height>G)&&($=G/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor($*et.width),Tt=Math.floor($*et.height);h===void 0&&(h=p(Z,Tt));const Q=b?p(Z,Tt):h;return Q.width=Z,Q.height=Tt,Q.getContext("2d").drawImage(P,0,0,Z,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+Tt+")."),Q}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,b,G,$,et=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=b;if(b===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8)),b===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),b===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8)),b===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),b===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),b===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),b===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),b===s.RGBA){const Tt=et?Ur:oe.getTransfer($);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=Tt===le?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,b){let G;return P?b===null||b===vi||b===Zi?G=s.DEPTH24_STENCIL8:b===Fn?G=s.DEPTH32F_STENCIL8:b===Rs&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vi||b===Zi?G=s.DEPTH_COMPONENT24:b===Fn?G=s.DEPTH_COMPONENT32F:b===Rs&&(G=s.DEPTH_COMPONENT16),G}function w(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&d.delete(b)}function E(P){const b=P.target;b.removeEventListener("dispose",E),x(b)}function C(P){const b=n.get(P);if(b.__webglInit===void 0)return;const G=P.source,$=u.get(G);if($){const et=$[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(P),Object.keys($).length===0&&u.delete(G)}n.remove(P)}function S(P){const b=n.get(P);s.deleteTexture(b.__webglTexture);const G=P.source,$=u.get(G);delete $[b.__cacheKey],o.memory.textures--}function x(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let et=0;et<b.__webglFramebuffer[$].length;et++)s.deleteFramebuffer(b.__webglFramebuffer[$][et]);else s.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)s.deleteFramebuffer(b.__webglFramebuffer[$]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=P.textures;for(let $=0,et=G.length;$<et;$++){const Z=n.get(G[$]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(P)}let R=0;function D(){R=0}function L(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function N(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function F(P,b){const G=n.get(P);if(P.isVideoTexture&&rt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(G,P,b);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+b)}function O(P,b){const G=n.get(P);if(P.version>0&&G.__version!==P.version){V(G,P,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+b)}function W(P,b){const G=n.get(P);if(P.version>0&&G.__version!==P.version){V(G,P,b);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+b)}function H(P,b){const G=n.get(P);if(P.version>0&&G.__version!==P.version){J(G,P,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+b)}const j={[qe]:s.REPEAT,[Se]:s.CLAMP_TO_EDGE,[$o]:s.MIRRORED_REPEAT},ct={[vn]:s.NEAREST,[$h]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},dt={[Kh]:s.NEVER,[sd]:s.ALWAYS,[Qh]:s.LESS,[Hc]:s.LEQUAL,[td]:s.EQUAL,[id]:s.GEQUAL,[ed]:s.GREATER,[nd]:s.NOTEQUAL};function _t(P,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===Jr||b.magFilter===Ys||b.magFilter===pi||b.minFilter===Sn||b.minFilter===Jr||b.minFilter===Ys||b.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,j[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,j[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,j[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ct[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vn||b.minFilter!==Ys&&b.minFilter!==pi||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ft(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const $=b.source;let et=u.get($);et===void 0&&(et={},u.set($,et));const Z=N(b);if(Z!==P.__cacheKey){et[Z]===void 0&&(et[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[Z].usedTimes++;const Tt=et[P.__cacheKey];Tt!==void 0&&(et[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(b)),P.__cacheKey=Z,P.__webglTexture=et[Z].texture}return G}function V(P,b,G){let $=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=s.TEXTURE_3D);const et=Ft(P,b),Z=b.source;e.bindTexture($,P.__webglTexture,s.TEXTURE0+G);const Tt=n.get(Z);if(Z.version!==Tt.__version||et===!0){e.activeTexture(s.TEXTURE0+G);const Q=oe.getPrimaries(oe.workingColorSpace),lt=b.colorSpace===Ue?null:oe.getPrimaries(b.colorSpace),Bt=b.colorSpace===Ue||Q===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let it=v(b.image,!1,i.maxTextureSize);it=Ot(b,it);const ft=r.convert(b.format,b.colorSpace),wt=r.convert(b.type);let Nt=y(b.internalFormat,ft,wt,b.colorSpace,b.isVideoTexture);_t($,b);let yt;const Wt=b.mipmaps,qt=b.isVideoTexture!==!0,ae=Tt.__version===void 0||et===!0,B=Z.dataReady,gt=w(b,it);if(b.isDepthTexture)Nt=_(b.format===Ji,b.type),ae&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Nt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Nt,it.width,it.height,0,ft,wt,null));else if(b.isDataTexture)if(Wt.length>0){qt&&ae&&e.texStorage2D(s.TEXTURE_2D,gt,Nt,Wt[0].width,Wt[0].height);for(let q=0,K=Wt.length;q<K;q++)yt=Wt[q],qt?B&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,ft,wt,yt.data):e.texImage2D(s.TEXTURE_2D,q,Nt,yt.width,yt.height,0,ft,wt,yt.data);b.generateMipmaps=!1}else qt?(ae&&e.texStorage2D(s.TEXTURE_2D,gt,Nt,it.width,it.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,ft,wt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,it.width,it.height,0,ft,wt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Nt,Wt[0].width,Wt[0].height,it.depth);for(let q=0,K=Wt.length;q<K;q++)if(yt=Wt[q],b.format!==gn)if(ft!==null)if(qt){if(B)if(b.layerUpdates.size>0){const vt=Nl(yt.width,yt.height,b.format,b.type);for(const xt of b.layerUpdates){const Xt=yt.data.subarray(xt*vt/yt.data.BYTES_PER_ELEMENT,(xt+1)*vt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,xt,yt.width,yt.height,1,ft,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,it.depth,ft,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Nt,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,it.depth,ft,wt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Nt,yt.width,yt.height,it.depth,0,ft,wt,yt.data)}else{qt&&ae&&e.texStorage2D(s.TEXTURE_2D,gt,Nt,Wt[0].width,Wt[0].height);for(let q=0,K=Wt.length;q<K;q++)yt=Wt[q],b.format!==gn?ft!==null?qt?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,ft,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?B&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,ft,wt,yt.data):e.texImage2D(s.TEXTURE_2D,q,Nt,yt.width,yt.height,0,ft,wt,yt.data)}else if(b.isDataArrayTexture)if(qt){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Nt,it.width,it.height,it.depth),B)if(b.layerUpdates.size>0){const q=Nl(it.width,it.height,b.format,b.type);for(const K of b.layerUpdates){const vt=it.data.subarray(K*q/it.data.BYTES_PER_ELEMENT,(K+1)*q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,ft,wt,vt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,wt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,it.width,it.height,it.depth,0,ft,wt,it.data);else if(b.isData3DTexture)qt?(ae&&e.texStorage3D(s.TEXTURE_3D,gt,Nt,it.width,it.height,it.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,wt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,it.width,it.height,it.depth,0,ft,wt,it.data);else if(b.isFramebufferTexture){if(ae)if(qt)e.texStorage2D(s.TEXTURE_2D,gt,Nt,it.width,it.height);else{let q=it.width,K=it.height;for(let vt=0;vt<gt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Nt,q,K,0,ft,wt,null),q>>=1,K>>=1}}else if(Wt.length>0){if(qt&&ae){const q=pt(Wt[0]);e.texStorage2D(s.TEXTURE_2D,gt,Nt,q.width,q.height)}for(let q=0,K=Wt.length;q<K;q++)yt=Wt[q],qt?B&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,ft,wt,yt):e.texImage2D(s.TEXTURE_2D,q,Nt,ft,wt,yt);b.generateMipmaps=!1}else if(qt){if(ae){const q=pt(it);e.texStorage2D(s.TEXTURE_2D,gt,Nt,q.width,q.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,wt,it)}else e.texImage2D(s.TEXTURE_2D,0,Nt,ft,wt,it);g(b)&&m($),Tt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function J(P,b,G){if(b.image.length!==6)return;const $=Ft(P,b),et=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);const Z=n.get(et);if(et.version!==Z.__version||$===!0){e.activeTexture(s.TEXTURE0+G);const Tt=oe.getPrimaries(oe.workingColorSpace),Q=b.colorSpace===Ue?null:oe.getPrimaries(b.colorSpace),lt=b.colorSpace===Ue||Tt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const Bt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!Bt&&!it?ft[K]=v(b.image[K],!0,i.maxCubemapSize):ft[K]=it?b.image[K].image:b.image[K],ft[K]=Ot(b,ft[K]);const wt=ft[0],Nt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Wt=y(b.internalFormat,Nt,yt,b.colorSpace),qt=b.isVideoTexture!==!0,ae=Z.__version===void 0||$===!0,B=et.dataReady;let gt=w(b,wt);_t(s.TEXTURE_CUBE_MAP,b);let q;if(Bt){qt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Wt,wt.width,wt.height);for(let K=0;K<6;K++){q=ft[K].mipmaps;for(let vt=0;vt<q.length;vt++){const xt=q[vt];b.format!==gn?Nt!==null?qt?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,xt.width,xt.height,Nt,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,Wt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,xt.width,xt.height,Nt,yt,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,Wt,xt.width,xt.height,0,Nt,yt,xt.data)}}}else{if(q=b.mipmaps,qt&&ae){q.length>0&&gt++;const K=pt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Wt,K.width,K.height)}for(let K=0;K<6;K++)if(it){qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Nt,yt,ft[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,ft[K].width,ft[K].height,0,Nt,yt,ft[K].data);for(let vt=0;vt<q.length;vt++){const Xt=q[vt].image[K].image;qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,Xt.width,Xt.height,Nt,yt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,Wt,Xt.width,Xt.height,0,Nt,yt,Xt.data)}}else{qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Nt,yt,ft[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,Nt,yt,ft[K]);for(let vt=0;vt<q.length;vt++){const xt=q[vt];qt?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,Nt,yt,xt.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,Wt,Nt,yt,xt.image[K])}}}g(b)&&m(s.TEXTURE_CUBE_MAP),Z.__version=et.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function mt(P,b,G,$,et,Z){const Tt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),lt=y(G.internalFormat,Tt,Q,G.colorSpace),Bt=n.get(b),it=n.get(G);if(it.__renderTarget=b,!Bt.__hasExternalTextures){const ft=Math.max(1,b.width>>Z),wt=Math.max(1,b.height>>Z);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,lt,ft,wt,b.depth,0,Tt,Q,null):e.texImage2D(et,Z,lt,ft,wt,0,Tt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Et(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,et,it.__webglTexture,0,st(b)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,et,it.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(P,b,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){const $=b.depthTexture,et=$&&$.isDepthTexture?$.type:null,Z=_(b.stencilBuffer,et),Tt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=st(b);Et(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,Z,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,Z,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Z,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,P)}else{const $=b.textures;for(let et=0;et<$.length;et++){const Z=$[et],Tt=r.convert(Z.format,Z.colorSpace),Q=r.convert(Z.type),lt=y(Z.internalFormat,Tt,Q,Z.colorSpace),Bt=st(b);G&&Et(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,lt,b.width,b.height):Et(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Bt,lt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,lt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const et=$.__webglTexture,Z=st(b);if(b.depthTexture.format===Xi)Et(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(b.depthTexture.format===Ji)Et(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Zt(P){const b=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=$}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");bt(b.__webglFramebuffer,P)}else if(G){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=s.createRenderbuffer(),ht(b.__webglDepthbuffer[$],P,!1);else{const et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ht(b.__webglDepthbuffer,P,!1);else{const $=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(P,b,G){const $=n.get(P);b!==void 0&&mt($.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Zt(P)}function Qt(P){const b=P.texture,G=n.get(P),$=n.get(b);P.addEventListener("dispose",E);const et=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=b.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let lt=0;lt<b.mipmaps.length;lt++)G.__webglFramebuffer[Q][lt]=s.createFramebuffer()}else G.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[Q]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let Q=0,lt=et.length;Q<lt;Q++){const Bt=n.get(et[Q]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Et(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){const lt=et[Q];G.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);const Bt=r.convert(lt.format,lt.colorSpace),it=r.convert(lt.type),ft=y(lt.internalFormat,Bt,it,lt.colorSpace,P.isXRRenderTarget===!0),wt=st(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,ft,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),_t(s.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)mt(G.__webglFramebuffer[Q][lt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt);else mt(G.__webglFramebuffer[Q],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(b)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let Q=0,lt=et.length;Q<lt;Q++){const Bt=et[Q],it=n.get(Bt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),_t(s.TEXTURE_2D,Bt),mt(G.__webglFramebuffer,P,Bt,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,0),g(Bt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,$.__webglTexture),_t(Q,b),b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)mt(G.__webglFramebuffer[lt],P,b,s.COLOR_ATTACHMENT0,Q,lt);else mt(G.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,Q,0);g(b)&&m(Q),e.unbindTexture()}P.depthBuffer&&Zt(P)}function nt(P){const b=P.textures;for(let G=0,$=b.length;G<$;G++){const et=b[G];if(g(et)){const Z=M(P),Tt=n.get(et).__webglTexture;e.bindTexture(Z,Tt),m(Z),e.unbindTexture()}}}const tt=[],I=[];function It(P){if(P.samples>0){if(Et(P)===!1){const b=P.textures,G=P.width,$=P.height;let et=s.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(P),Q=b.length>1;if(Q)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[lt]);const Bt=n.get(b[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Bt,0)}s.blitFramebuffer(0,0,G,$,0,0,G,$,et,s.NEAREST),l===!0&&(tt.length=0,I.length=0,tt.push(s.COLOR_ATTACHMENT0+lt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(Z),I.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[lt]);const Bt=n.get(b[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,Bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function st(P){return Math.min(i.maxSamples,P.samples)}function Et(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function rt(P){const b=o.render.frame;d.get(P)!==b&&(d.set(P,b),P.update())}function Ot(P,b){const G=P.colorSpace,$=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ki&&G!==Ue&&(oe.getTransfer(G)===le?($!==gn||et!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Ct,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Et}function hg(s,t){function e(n,i=Ue){let r;const o=oe.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===Pa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return s.BYTE;if(n===Ic)return s.SHORT;if(n===Rs)return s.UNSIGNED_SHORT;if(n===Ra)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===Fs)return s.HALF_FLOAT;if(n===Dc)return s.ALPHA;if(n===Uc)return s.RGB;if(n===gn)return s.RGBA;if(n===Nc)return s.LUMINANCE;if(n===Fc)return s.LUMINANCE_ALPHA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===Oc)return s.RED;if(n===La)return s.RED_INTEGER;if(n===Bc)return s.RG;if(n===Da)return s.RG_INTEGER;if(n===Ua)return s.RGBA_INTEGER;if(n===Er||n===wr||n===Tr||n===Ar)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Zo||n===Jo||n===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===ta)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cr||n===ga||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===_a||n===ya||n===xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new $e,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qn({vertexShader:dg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pg extends ts{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,p=null;const v=new fg,g=e.getContextAttributes();let m=null,M=null;const y=[],_=[],w=new at;let A=null;const E=new cn;E.viewport=new be;const C=new cn;C.viewport=new be;const S=[E,C],x=new Du;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=y[V];return J===void 0&&(J=new _o,y[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=y[V];return J===void 0&&(J=new _o,y[V]=J),J.getGripSpace()},this.getHand=function(V){let J=y[V];return J===void 0&&(J=new _o,y[V]=J),J.getHandSpace()};function L(V){const J=_.indexOf(V.inputSource);if(J===-1)return;const mt=y[J];mt!==void 0&&(mt.update(V.inputSource,V.frame,c||o),mt.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",F);for(let V=0;V<y.length;V++){const J=_[V];J!==null&&(_[V]=null,y[V].disconnect(J))}R=null,D=null,v.reset(),t.setRenderTarget(m),f=null,u=null,h=null,i=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",N),i.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ht=null,bt=null;g.depth&&(bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?Ji:Xi,ht=g.stencil?Zi:vi);const Zt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(Zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new _i(u.textureWidth,u.textureHeight,{format:gn,type:kn,depthTexture:new Jc(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _i(f.framebufferWidth,f.framebufferHeight,{format:gn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(V){for(let J=0;J<V.removed.length;J++){const mt=V.removed[J],ht=_.indexOf(mt);ht>=0&&(_[ht]=null,y[ht].disconnect(mt))}for(let J=0;J<V.added.length;J++){const mt=V.added[J];let ht=_.indexOf(mt);if(ht===-1){for(let Zt=0;Zt<y.length;Zt++)if(Zt>=_.length){_.push(mt),ht=Zt;break}else if(_[Zt]===null){_[Zt]=mt,ht=Zt;break}if(ht===-1)break}const bt=y[ht];bt&&bt.connect(mt)}}const O=new U,W=new U;function H(V,J,mt){O.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(mt.matrixWorld);const ht=O.distanceTo(W),bt=J.projectionMatrix.elements,Zt=mt.projectionMatrix.elements,Ct=bt[14]/(bt[10]-1),Qt=bt[14]/(bt[10]+1),nt=(bt[9]+1)/bt[5],tt=(bt[9]-1)/bt[5],I=(bt[8]-1)/bt[0],It=(Zt[8]+1)/Zt[0],st=Ct*I,Et=Ct*It,rt=ht/(-I+It),Ot=rt*-I;if(J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ot),V.translateZ(rt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),bt[10]===-1)V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const pt=Ct+rt,P=Qt+rt,b=st-Ot,G=Et+(ht-Ot),$=nt*Qt/P*pt,et=tt*Qt/P*pt;V.projectionMatrix.makePerspective(b,G,$,et,pt,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function j(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let J=V.near,mt=V.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(mt=v.depthFar)),x.near=C.near=E.near=J,x.far=C.far=E.far=mt,(R!==x.near||D!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,D=x.far),E.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,x.layers.mask=E.layers.mask|C.layers.mask;const ht=V.parent,bt=x.cameras;j(x,ht);for(let Zt=0;Zt<bt.length;Zt++)j(bt[Zt],ht);bt.length===2?H(x,E,C):x.projectionMatrix.copy(E.projectionMatrix),ct(V,x,ht)};function ct(V,J,mt){mt===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(mt.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ps*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let dt=null;function _t(V,J){if(d=J.getViewerPose(c||o),p=J,d!==null){const mt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ht=!1;mt.length!==x.cameras.length&&(x.cameras.length=0,ht=!0);for(let Ct=0;Ct<mt.length;Ct++){const Qt=mt[Ct];let nt=null;if(f!==null)nt=f.getViewport(Qt);else{const I=h.getViewSubImage(u,Qt);nt=I.viewport,Ct===0&&(t.setRenderTargetTextures(M,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(M))}let tt=S[Ct];tt===void 0&&(tt=new cn,tt.layers.enable(Ct),tt.viewport=new be,S[Ct]=tt),tt.matrix.fromArray(Qt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Qt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(nt.x,nt.y,nt.width,nt.height),Ct===0&&(x.matrix.copy(tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ht===!0&&x.cameras.push(tt)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Ct=h.getDepthInformation(mt[0]);Ct&&Ct.isValid&&Ct.texture&&v.init(t,Ct,i.renderState)}}for(let mt=0;mt<y.length;mt++){const ht=_[mt],bt=y[mt];ht!==null&&bt!==void 0&&bt.update(ht,J,c||o)}dt&&dt(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}const Ft=new ah;Ft.setAnimationLoop(_t),this.setAnimationLoop=function(V){dt=V},this.dispose=function(){}}}const ai=new En,mg=new pe;function gg(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$c(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ke&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ke&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),y=M.envMap,_=M.envMapRotation;y&&(g.envMap.value=y,ai.copy(_),ai.x*=-1,ai.y*=-1,ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),g.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(ai)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ke&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=i[M.id];_===void 0&&(p(M),_=d(M),i[M.id]=_,M.addEventListener("dispose",g));const w=y.program;n.updateUBOMapping(M,w);const A=t.render.frame;r[M.id]!==A&&(u(M),r[M.id]=A)}function d(M){const y=h();M.__bindingPointIndex=y;const _=s.createBuffer(),w=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const y=i[M.id],_=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,E=_.length;A<E;A++){const C=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,x=C.length;S<x;S++){const R=C[S];if(f(R,A,S,w)===!0){const D=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let F=0;F<L.length;F++){const O=L[F],W=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+N,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,y,_,w){const A=M.value,E=y+"_"+_;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{const C=w[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function p(M){const y=M.uniforms;let _=0;const w=16;for(let E=0,C=y.length;E<C;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,R=S.length;x<R;x++){const D=S[x],L=Array.isArray(D.value)?D.value:[D.value];for(let N=0,F=L.length;N<F;N++){const O=L[N],W=v(O),H=_%w,j=H%W.boundary,ct=H+j;_+=j,ct!==0&&w-ct<W.storage&&(_+=w-ct),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=W.storage}}}const A=_%w;return A>0&&(_+=w-A),M.__size=_,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class _g{constructor(t={}){const{canvas:e=Md(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Jn,this.toneMappingExposure=1;const _=this;let w=!1,A=0,E=0,C=null,S=-1,x=null;const R=new be,D=new be;let L=null;const N=new ie(0);let F=0,O=e.width,W=e.height,H=1,j=null,ct=null;const dt=new be(0,0,O,W),_t=new be(0,0,O,W);let Ft=!1;const V=new ka;let J=!1,mt=!1;this.transmissionResolutionScale=1;const ht=new pe,bt=new pe,Zt=new U,Ct=new be,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function tt(){return C===null?H:1}let I=n;function It(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ca}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){const k="webgl2";if(I=It(k,T),I===null)throw It(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let st,Et,rt,Ot,pt,P,b,G,$,et,Z,Tt,Q,lt,Bt,it,ft,wt,Nt,yt,Wt,qt,ae,B;function gt(){st=new Cm(I),st.init(),qt=new hg(I,st),Et=new Mm(I,st,t,qt),rt=new lg(I,st),Et.reverseDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),Ot=new Im(I),pt=new j0,P=new cg(I,st,rt,pt,Et,qt,Ot),b=new bm(_),G=new Am(_),$=new Fu(I),ae=new ym(I,$),et=new Rm(I,$,Ot,ae),Z=new Dm(I,et,$,Ot),Nt=new Lm(I,Et,P),it=new Sm(pt),Tt=new $0(_,b,G,st,Et,ae,it),Q=new gg(_,pt),lt=new J0,Bt=new ig(st),wt=new _m(_,b,G,rt,Z,f,l),ft=new og(_,Z,Et),B=new vg(I,Ot,Et,rt),yt=new xm(I,st,Ot),Wt=new Pm(I,st,Ot),Ot.programs=Tt.programs,_.capabilities=Et,_.extensions=st,_.properties=pt,_.renderLists=lt,_.shadowMap=ft,_.state=rt,_.info=Ot}gt();const q=new pg(_,I);this.xr=q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(O,W,!1))},this.getSize=function(T){return T.set(O,W)},this.setSize=function(T,k,X=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,W=k,e.width=Math.floor(T*H),e.height=Math.floor(k*H),X===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(O*H,W*H).floor()},this.setDrawingBufferSize=function(T,k,X){O=T,W=k,H=X,e.width=Math.floor(T*X),e.height=Math.floor(k*X),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(dt)},this.setViewport=function(T,k,X,Y){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,k,X,Y),rt.viewport(R.copy(dt).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,k,X,Y){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,k,X,Y),rt.scissor(D.copy(_t).multiplyScalar(H).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){rt.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,X=!0){let Y=0;if(T){let z=!1;if(C!==null){const ot=C.texture.format;z=ot===Ua||ot===Da||ot===La}if(z){const ot=C.texture.type,Mt=ot===kn||ot===vi||ot===Rs||ot===Zi||ot===Pa||ot===Ia,Rt=wt.getClearColor(),Lt=wt.getClearAlpha(),Yt=Rt.r,jt=Rt.g,zt=Rt.b;Mt?(p[0]=Yt,p[1]=jt,p[2]=zt,p[3]=Lt,I.clearBufferuiv(I.COLOR,0,p)):(v[0]=Yt,v[1]=jt,v[2]=zt,v[3]=Lt,I.clearBufferiv(I.COLOR,0,v))}else Y|=I.COLOR_BUFFER_BIT}k&&(Y|=I.DEPTH_BUFFER_BIT),X&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),wt.dispose(),lt.dispose(),Bt.dispose(),pt.dispose(),b.dispose(),G.dispose(),Z.dispose(),ae.dispose(),B.dispose(),Tt.dispose(),q.dispose(),q.removeEventListener("sessionstart",$t),q.removeEventListener("sessionend",ue),ge.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=Ot.autoReset,k=ft.enabled,X=ft.autoUpdate,Y=ft.needsUpdate,z=ft.type;gt(),Ot.autoReset=T,ft.enabled=k,ft.autoUpdate=X,ft.needsUpdate=Y,ft.type=z}function xt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){const k=T.target;k.removeEventListener("dispose",Xt),ce(k)}function ce(T){Ae(T),pt.remove(T)}function Ae(T){const k=pt.get(T).programs;k!==void 0&&(k.forEach(function(X){Tt.releaseProgram(X)}),T.isShaderMaterial&&Tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,X,Y,z,ot){k===null&&(k=Qt);const Mt=z.isMesh&&z.matrixWorld.determinant()<0,Rt=Gs(T,k,X,Y,z);rt.setMaterial(Y,Mt);let Lt=X.index,Yt=1;if(Y.wireframe===!0){if(Lt=et.getWireframeAttribute(X),Lt===void 0)return;Yt=2}const jt=X.drawRange,zt=X.attributes.position;let ut=jt.start*Yt,At=(jt.start+jt.count)*Yt;ot!==null&&(ut=Math.max(ut,ot.start*Yt),At=Math.min(At,(ot.start+ot.count)*Yt)),Lt!==null?(ut=Math.max(ut,0),At=Math.min(At,Lt.count)):zt!=null&&(ut=Math.max(ut,0),At=Math.min(At,zt.count));const Gt=At-ut;if(Gt<0||Gt===1/0)return;ae.setup(z,Y,Rt,X,Lt);let Ht,kt=yt;if(Lt!==null&&(Ht=$.get(Lt),kt=Wt,kt.setIndex(Ht)),z.isMesh)Y.wireframe===!0?(rt.setLineWidth(Y.wireframeLinewidth*tt()),kt.setMode(I.LINES)):kt.setMode(I.TRIANGLES);else if(z.isLine){let Ut=Y.linewidth;Ut===void 0&&(Ut=1),rt.setLineWidth(Ut*tt()),z.isLineSegments?kt.setMode(I.LINES):z.isLineLoop?kt.setMode(I.LINE_LOOP):kt.setMode(I.LINE_STRIP)}else z.isPoints?kt.setMode(I.POINTS):z.isSprite&&kt.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))kt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,he=z._multiDrawCounts,Jt=z._multiDrawCount,Ze=Lt?$.get(Lt).bytesPerElement:1,Gn=pt.get(Y).currentProgram.getUniforms();for(let Qe=0;Qe<Jt;Qe++)Gn.setValue(I,"_gl_DrawID",Qe),kt.render(Ut[Qe]/Ze,he[Qe])}else if(z.isInstancedMesh)kt.renderInstances(ut,Gt,z.count);else if(X.isInstancedBufferGeometry){const Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,he=Math.min(X.instanceCount,Ut);kt.renderInstances(ut,Gt,he)}else kt.render(ut,Gt)};function re(T,k,X){T.transparent===!0&&T.side===Un&&T.forceSinglePass===!1?(T.side=ke,T.needsUpdate=!0,Mi(T,k,X),T.side=bn,T.needsUpdate=!0,Mi(T,k,X),T.side=Un):Mi(T,k,X)}this.compile=function(T,k,X=null){X===null&&(X=T),m=Bt.get(X),m.init(k),y.push(m),X.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ot=z.material;if(ot)if(Array.isArray(ot))for(let Mt=0;Mt<ot.length;Mt++){const Rt=ot[Mt];re(Rt,X,z),Y.add(Rt)}else re(ot,X,z),Y.add(ot)}),m=y.pop(),Y},this.compileAsync=function(T,k,X=null){const Y=this.compile(T,k,X);return new Promise(z=>{function ot(){if(Y.forEach(function(Mt){pt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){z(T);return}setTimeout(ot,10)}st.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Fe=null;function Dt(T){Fe&&Fe(T)}function $t(){ge.stop()}function ue(){ge.start()}const ge=new ah;ge.setAnimationLoop(Dt),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(T){Fe=T,q.setAnimationLoop(T),T===null?ge.stop():ge.start()},q.addEventListener("sessionstart",$t),q.addEventListener("sessionend",ue),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,k,C),m=Bt.get(T,y.length),m.init(k),y.push(m),bt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V.setFromProjectionMatrix(bt),mt=this.localClippingEnabled,J=it.init(this.clippingPlanes,mt),g=lt.get(T,M.length),g.init(),M.push(g),q.enabled===!0&&q.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&xe(ot,k,-1/0,_.sortObjects)}xe(T,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(j,ct),nt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,nt&&wt.addToRenderList(g,T),this.info.render.frame++,J===!0&&it.beginShadows();const X=m.state.shadowsArray;ft.render(X,T,k),J===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,z=g.transmissive;if(m.setupLights(),k.isArrayCamera){const ot=k.cameras;if(z.length>0)for(let Mt=0,Rt=ot.length;Mt<Rt;Mt++){const Lt=ot[Mt];Hn(Y,z,T,Lt)}nt&&wt.render(T);for(let Mt=0,Rt=ot.length;Mt<Rt;Mt++){const Lt=ot[Mt];ze(g,T,Lt,Lt.viewport)}}else z.length>0&&Hn(Y,z,T,k),nt&&wt.render(T),ze(g,T,k);C!==null&&E===0&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,k),ae.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(m=y[y.length-1],J===!0&&it.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function xe(T,k,X,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||V.intersectsSprite(T)){Y&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);const Mt=Z.update(T),Rt=T.material;Rt.visible&&g.push(T,Mt,Rt,X,Ct.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||V.intersectsObject(T))){const Mt=Z.update(T),Rt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ct.copy(Mt.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(Rt)){const Lt=Mt.groups;for(let Yt=0,jt=Lt.length;Yt<jt;Yt++){const zt=Lt[Yt],ut=Rt[zt.materialIndex];ut&&ut.visible&&g.push(T,Mt,ut,X,Ct.z,zt)}}else Rt.visible&&g.push(T,Mt,Rt,X,Ct.z,null)}}const ot=T.children;for(let Mt=0,Rt=ot.length;Mt<Rt;Mt++)xe(ot[Mt],k,X,Y)}function ze(T,k,X,Y){const z=T.opaque,ot=T.transmissive,Mt=T.transparent;m.setupLightsView(X),J===!0&&it.setGlobalState(_.clippingPlanes,X),Y&&rt.viewport(R.copy(Y)),z.length>0&&ti(z,k,X),ot.length>0&&ti(ot,k,X),Mt.length>0&&ti(Mt,k,X),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Hn(T,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new _i(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Fs:kn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ot=m.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||R;ot.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);const Rt=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(N),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),nt&&wt.render(X);const Lt=_.toneMapping;_.toneMapping=Jn;const Yt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),J===!0&&it.setGlobalState(_.clippingPlanes,Y),ti(T,X,Y),P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot),st.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let zt=0,ut=k.length;zt<ut;zt++){const At=k[zt],Gt=At.object,Ht=At.geometry,kt=At.material,Ut=At.group;if(kt.side===Un&&Gt.layers.test(Y.layers)){const he=kt.side;kt.side=ke,kt.needsUpdate=!0,is(Gt,X,Y,Ht,kt,Ut),kt.side=he,kt.needsUpdate=!0,jt=!0}}jt===!0&&(P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot))}_.setRenderTarget(Rt),_.setClearColor(N,F),Yt!==void 0&&(Y.viewport=Yt),_.toneMapping=Lt}function ti(T,k,X){const Y=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ot=T.length;z<ot;z++){const Mt=T[z],Rt=Mt.object,Lt=Mt.geometry,Yt=Y===null?Mt.material:Y,jt=Mt.group;Rt.layers.test(X.layers)&&is(Rt,k,X,Lt,Yt,jt)}}function is(T,k,X,Y,z,ot){T.onBeforeRender(_,k,X,Y,z,ot),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(_,k,X,Y,T,ot),z.transparent===!0&&z.side===Un&&z.forceSinglePass===!1?(z.side=ke,z.needsUpdate=!0,_.renderBufferDirect(X,k,Y,z,T,ot),z.side=bn,z.needsUpdate=!0,_.renderBufferDirect(X,k,Y,z,T,ot),z.side=Un):_.renderBufferDirect(X,k,Y,z,T,ot),T.onAfterRender(_,k,X,Y,z,ot)}function Mi(T,k,X){k.isScene!==!0&&(k=Qt);const Y=pt.get(T),z=m.state.lights,ot=m.state.shadowsArray,Mt=z.state.version,Rt=Tt.getParameters(T,z.state,ot,k,X),Lt=Tt.getProgramCacheKey(Rt);let Yt=Y.programs;Y.environment=T.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",Xt),Yt=new Map,Y.programs=Yt);let jt=Yt.get(Lt);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===Mt)return rs(T,Rt),jt}else Rt.uniforms=Tt.getUniforms(T),T.onBeforeCompile(Rt,_),jt=Tt.acquireProgram(Rt,Lt),Yt.set(Lt,jt),Y.uniforms=Rt.uniforms;const zt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=it.uniform),rs(T,Rt),Y.needsLights=as(T),Y.lightsStateVersion=Mt,Y.needsLights&&(zt.ambientLightColor.value=z.state.ambient,zt.lightProbe.value=z.state.probe,zt.directionalLights.value=z.state.directional,zt.directionalLightShadows.value=z.state.directionalShadow,zt.spotLights.value=z.state.spot,zt.spotLightShadows.value=z.state.spotShadow,zt.rectAreaLights.value=z.state.rectArea,zt.ltc_1.value=z.state.rectAreaLTC1,zt.ltc_2.value=z.state.rectAreaLTC2,zt.pointLights.value=z.state.point,zt.pointLightShadows.value=z.state.pointShadow,zt.hemisphereLights.value=z.state.hemi,zt.directionalShadowMap.value=z.state.directionalShadowMap,zt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,zt.spotShadowMap.value=z.state.spotShadowMap,zt.spotLightMatrix.value=z.state.spotLightMatrix,zt.spotLightMap.value=z.state.spotLightMap,zt.pointShadowMap.value=z.state.pointShadowMap,zt.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=jt,Y.uniformsList=null,jt}function ss(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function rs(T,k){const X=pt.get(T);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Gs(T,k,X,Y,z){k.isScene!==!0&&(k=Qt),P.resetTextureUnits();const ot=k.fog,Mt=Y.isMeshStandardMaterial?k.environment:null,Rt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ki,Lt=(Y.isMeshStandardMaterial?G:b).get(Y.envMap||Mt),Yt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,At=!!X.morphAttributes.color;let Gt=Jn;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Gt=_.toneMapping);const Ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kt=Ht!==void 0?Ht.length:0,Ut=pt.get(Y),he=m.state.lights;if(J===!0&&(mt===!0||T!==x)){const He=T===x&&Y.id===S;it.setState(Y,T,He)}let Jt=!1;Y.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==he.state.version||Ut.outputColorSpace!==Rt||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==Lt||Y.fog===!0&&Ut.fog!==ot||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==it.numPlanes||Ut.numIntersection!==it.numIntersection)||Ut.vertexAlphas!==Yt||Ut.vertexTangents!==jt||Ut.morphTargets!==zt||Ut.morphNormals!==ut||Ut.morphColors!==At||Ut.toneMapping!==Gt||Ut.morphTargetsCount!==kt)&&(Jt=!0):(Jt=!0,Ut.__version=Y.version);let Ze=Ut.currentProgram;Jt===!0&&(Ze=Mi(Y,k,z));let Gn=!1,Qe=!1,ls=!1;const fe=Ze.getUniforms(),sn=Ut.uniforms;if(rt.useProgram(Ze.program)&&(Gn=!0,Qe=!0,ls=!0),Y.id!==S&&(S=Y.id,Qe=!0),Gn||x!==T){rt.buffers.depth.getReversed()?(ht.copy(T.projectionMatrix),bd(ht),Ed(ht),fe.setValue(I,"projectionMatrix",ht)):fe.setValue(I,"projectionMatrix",T.projectionMatrix),fe.setValue(I,"viewMatrix",T.matrixWorldInverse);const Je=fe.map.cameraPosition;Je!==void 0&&Je.setValue(I,Zt.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&fe.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&fe.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Qe=!0,ls=!0)}if(z.isSkinnedMesh){fe.setOptional(I,z,"bindMatrix"),fe.setOptional(I,z,"bindMatrixInverse");const He=z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),fe.setValue(I,"boneTexture",He.boneTexture,P))}z.isBatchedMesh&&(fe.setOptional(I,z,"batchingTexture"),fe.setValue(I,"batchingTexture",z._matricesTexture,P),fe.setOptional(I,z,"batchingIdTexture"),fe.setValue(I,"batchingIdTexture",z._indirectTexture,P),fe.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&fe.setValue(I,"batchingColorTexture",z._colorsTexture,P));const rn=X.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Nt.update(z,X,Ze),(Qe||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,fe.setValue(I,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(sn.envMap.value=Lt,sn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(sn.envMapIntensity.value=k.environmentIntensity),Qe&&(fe.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&os(sn,ls),ot&&Y.fog===!0&&Q.refreshFogUniforms(sn,ot),Q.refreshMaterialUniforms(sn,Y,H,W,m.state.transmissionRenderTarget[T.id]),Pr.upload(I,ss(Ut),sn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pr.upload(I,ss(Ut),sn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&fe.setValue(I,"center",z.center),fe.setValue(I,"modelViewMatrix",z.modelViewMatrix),fe.setValue(I,"normalMatrix",z.normalMatrix),fe.setValue(I,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const He=Y.uniformsGroups;for(let Je=0,Yr=He.length;Je<Yr;Je++){const ei=He[Je];B.update(ei,Ze),B.bind(ei,Ze)}}return Ze}function os(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function as(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,k,X){pt.get(T.texture).__webglTexture=k,pt.get(T.depthTexture).__webglTexture=X;const Y=pt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){const X=pt.get(T);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const Vs=I.createFramebuffer();this.setRenderTarget=function(T,k=0,X=0){C=T,A=k,E=X;let Y=!0,z=null,ot=!1,Mt=!1;if(T){const Lt=pt.get(T);if(Lt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Lt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Lt.__hasExternalTextures)P.rebindTextures(T,pt.get(T.texture).__webglTexture,pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const zt=T.depthTexture;if(Lt.__boundDepthTexture!==zt){if(zt!==null&&pt.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Yt=T.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Mt=!0);const jt=pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[k])?z=jt[k][X]:z=jt[k],ot=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?z=pt.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?z=jt[X]:z=jt,R.copy(T.viewport),D.copy(T.scissor),L=T.scissorTest}else R.copy(dt).multiplyScalar(H).floor(),D.copy(_t).multiplyScalar(H).floor(),L=Ft;if(X!==0&&(z=Vs),rt.bindFramebuffer(I.FRAMEBUFFER,z)&&Y&&rt.drawBuffers(T,z),rt.viewport(R),rt.scissor(D),rt.setScissorTest(L),ot){const Lt=pt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Lt.__webglTexture,X)}else if(Mt){const Lt=pt.get(T.texture),Yt=k;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.__webglTexture,X,Yt)}else if(T!==null&&X!==0){const Lt=pt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Lt.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(T,k,X,Y,z,ot,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){rt.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const Lt=T.texture,Yt=Lt.format,jt=Lt.type;if(!Et.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&X>=0&&X<=T.height-z&&I.readPixels(k,X,Y,z,qt.convert(Yt),qt.convert(jt),ot)}finally{const Lt=C!==null?pt.get(C).__webglFramebuffer:null;rt.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,k,X,Y,z,ot,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){const Lt=T.texture,Yt=Lt.format,jt=Lt.type;if(!Et.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-Y&&X>=0&&X<=T.height-z){rt.bindFramebuffer(I.FRAMEBUFFER,Rt);const zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(k,X,Y,z,qt.convert(Yt),qt.convert(jt),0);const ut=C!==null?pt.get(C).__webglFramebuffer:null;rt.bindFramebuffer(I.FRAMEBUFFER,ut);const At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Sd(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.deleteBuffer(zt),I.deleteSync(At),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,X=0){T.isTexture!==!0&&(ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-X),z=Math.floor(T.image.width*Y),ot=Math.floor(T.image.height*Y),Mt=k!==null?k.x:0,Rt=k!==null?k.y:0;P.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Mt,Rt,z,ot),rt.unbindTexture()};const Ws=I.createFramebuffer(),Xs=I.createFramebuffer();this.copyTextureToTexture=function(T,k,X=null,Y=null,z=0,ot=null){T.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],k=arguments[2],ot=arguments[3]||0,X=null),ot===null&&(z!==0?(ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=z,z=0):ot=0);let Mt,Rt,Lt,Yt,jt,zt,ut,At,Gt;const Ht=T.isCompressedTexture?T.mipmaps[ot]:T.image;if(X!==null)Mt=X.max.x-X.min.x,Rt=X.max.y-X.min.y,Lt=X.isBox3?X.max.z-X.min.z:1,Yt=X.min.x,jt=X.min.y,zt=X.isBox3?X.min.z:0;else{const rn=Math.pow(2,-z);Mt=Math.floor(Ht.width*rn),Rt=Math.floor(Ht.height*rn),T.isDataArrayTexture?Lt=Ht.depth:T.isData3DTexture?Lt=Math.floor(Ht.depth*rn):Lt=1,Yt=0,jt=0,zt=0}Y!==null?(ut=Y.x,At=Y.y,Gt=Y.z):(ut=0,At=0,Gt=0);const kt=qt.convert(k.format),Ut=qt.convert(k.type);let he;k.isData3DTexture?(P.setTexture3D(k,0),he=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),he=I.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),he=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const Jt=I.getParameter(I.UNPACK_ROW_LENGTH),Ze=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gn=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),ls=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ht.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ht.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Yt),I.pixelStorei(I.UNPACK_SKIP_ROWS,jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zt);const fe=T.isDataArrayTexture||T.isData3DTexture,sn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const rn=pt.get(T),He=pt.get(k),Je=pt.get(rn.__renderTarget),Yr=pt.get(He.__renderTarget);rt.bindFramebuffer(I.READ_FRAMEBUFFER,Je.__webglFramebuffer),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yr.__webglFramebuffer);for(let ei=0;ei<Lt;ei++)fe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.get(T).__webglTexture,z,zt+ei),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.get(k).__webglTexture,ot,Gt+ei)),I.blitFramebuffer(Yt,jt,Mt,Rt,ut,At,Mt,Rt,I.DEPTH_BUFFER_BIT,I.NEAREST);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||pt.has(T)){const rn=pt.get(T),He=pt.get(k);rt.bindFramebuffer(I.READ_FRAMEBUFFER,Ws),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xs);for(let Je=0;Je<Lt;Je++)fe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,z,zt+Je):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,z),sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.__webglTexture,ot,Gt+Je):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,ot),z!==0?I.blitFramebuffer(Yt,jt,Mt,Rt,ut,At,Mt,Rt,I.COLOR_BUFFER_BIT,I.NEAREST):sn?I.copyTexSubImage3D(he,ot,ut,At,Gt+Je,Yt,jt,Mt,Rt):I.copyTexSubImage2D(he,ot,ut,At,Yt,jt,Mt,Rt);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else sn?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(he,ot,ut,At,Gt,Mt,Rt,Lt,kt,Ut,Ht.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(he,ot,ut,At,Gt,Mt,Rt,Lt,kt,Ht.data):I.texSubImage3D(he,ot,ut,At,Gt,Mt,Rt,Lt,kt,Ut,Ht):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ot,ut,At,Mt,Rt,kt,Ut,Ht.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ot,ut,At,Ht.width,Ht.height,kt,Ht.data):I.texSubImage2D(I.TEXTURE_2D,ot,ut,At,Mt,Rt,kt,Ut,Ht);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ze),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ls),ot===0&&k.generateMipmaps&&I.generateMipmap(he),rt.unbindTexture()},this.copyTextureToTexture3D=function(T,k,X=null,Y=null,z=0){return T.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],k=arguments[3],z=arguments[4]||0),ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,X,Y,z)},this.initRenderTarget=function(T){pt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),rt.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,rt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}function Hs(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Re(s,t,e){return s<t?t:s>e?e:s}function yg(s){const t=parseInt(s.replace("#",""),16);return[t>>16&255,t>>8&255,t&255]}function gr(s,t,e,n=1){const i=Re(Math.round(s),0,255),r=Re(Math.round(t),0,255),o=Re(Math.round(e),0,255);return n<1?`rgba(${i},${r},${o},${n})`:`rgb(${i},${r},${o})`}function li(s,t){return[Re(Math.round(s[0]*t),0,255),Re(Math.round(s[1]*t),0,255),Re(Math.round(s[2]*t),0,255)]}function De(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function uh(s,t,e,n=2.6,i=!1){const r=De(t,e),o=r.getContext("2d",{willReadFrequently:!0}),a=o.createImageData(t,e),l=a.data,c=(d,h)=>{const u=i?(d%t+t)%t:Re(d,0,t-1),f=Re(h,0,e-1);return s[f*t+u]};for(let d=0;d<e;d++)for(let h=0;h<t;h++){const u=c(h-1,d-1),f=c(h,d-1),p=c(h+1,d-1),v=c(h-1,d),g=c(h+1,d),m=c(h-1,d+1),M=c(h,d+1),y=c(h+1,d+1),_=p+2*g+y-(u+2*v+m),w=m+2*M+y-(u+2*f+p);let A=-_*n,E=w*n,C=1;const S=1/Math.hypot(A,E,C);A*=S,E*=S,C*=S;const x=(d*t+h)*4;l[x]=Math.round((A*.5+.5)*255),l[x+1]=Math.round((E*.5+.5)*255),l[x+2]=Math.round((C*.5+.5)*255),l[x+3]=255}return o.putImageData(a,0,0),r}function Xr(s,t,e,n=2.6,i=!1){const r=uh(s,t,e,n,i),o=new Ye(r);return o.colorSpace=Ue,o.wrapS=i?qe:Se,o.wrapT=Se,o.needsUpdate=!0,o}function xg(){const t=Hs(40119),e=new Float32Array(256*256),n=De(256,256),i=n.getContext("2d",{willReadFrequently:!0}),r=i.createImageData(256,256);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const d=(t()-.5)*.05;e[l*256+c]=Re(.5+d,0,1);const h=Re(Math.round((.92+(t()-.5)*.05)*255),222,246),u=(l*256+c)*4;r.data[u]=h,r.data[u+1]=h,r.data[u+2]=h,r.data[u+3]=255}i.putImageData(r,0,0);const o=Xr(e,256,256,.16,!0);o.wrapS=qe,o.wrapT=qe,o.repeat.set(5,5);const a=new Ye(n);return a.colorSpace=Ue,a.wrapS=qe,a.wrapT=qe,a.repeat.set(5,5),{normalMap:o,roughnessMap:a}}function Mg(){const e=Hs(7723),n=new Float32Array(256*128),i=De(256,128),r=i.getContext("2d",{willReadFrequently:!0}),o=r.createImageData(256,128),a=De(256,128),l=a.getContext("2d",{willReadFrequently:!0}),c=l.createImageData(256,128);for(let f=0;f<128;f++){const p=f/127,v=p<.08||p>.92?.66:1;for(let g=0;g<256;g++){const m=g/256,M=Math.sin((m*36+p*7.5)*Math.PI*2),y=Math.sin((m*36-p*7.5)*Math.PI*2),_=Math.sin(p*9*Math.PI*2),w=.5+.28*M+.18*y+.12*_,A=(e()-.5)*.05,E=Re(w*v+A,.08,1);n[f*256+g]=E;const C=(.56+E*.5)*v,S=(f*256+g)*4;o.data[S]=Re(Math.round(202*C),0,255),o.data[S+1]=Re(Math.round(170*C),0,255),o.data[S+2]=Re(Math.round(94*C),0,255),o.data[S+3]=255;const x=Re(Math.round((.44+(1-E)*.28)*255),104,194);c.data[S]=x,c.data[S+1]=x,c.data[S+2]=x,c.data[S+3]=255}}r.putImageData(o,0,0),l.putImageData(c,0,0);const d=new Ye(i);d.colorSpace=Ce,d.wrapS=qe,d.wrapT=Se;const h=new Ye(a);h.colorSpace=Ue,h.wrapS=qe,h.wrapT=Se;const u=Xr(n,256,128,3.2,!0);return{map:d,roughnessMap:h,normalMap:u}}function Sg(){const e=Hs(8841),n=new Float32Array(256*64);for(let r=0;r<64;r++){const o=r/64;for(let a=0;a<256;a++){const l=a/256,c=Math.sin((l*34+o*3)*Math.PI*2),d=Math.sin(l*Math.PI*16+Math.sin(o*Math.PI*4))*.25;n[r*256+a]=Re(.5+c*.34+d*.16+(e()-.5)*.08,0,1)}}const i=Xr(n,256,64,3,!0);return i.wrapS=qe,i.wrapT=qe,i.repeat.set(7,1),{normalMap:i}}function vr(s,t,e,n,i,r,o){const a=i?.number||String(n+1).padStart(2,"0"),l=i?.sealCn||["壹","贰","叁"][n]||"壹",c=t/2048,d=t*.5;let h=.735,u=1.06,f=152,p=44,v=26,g=56;n===1?(h=.57,u=.6,f=204,p=56,v=33,g=72):n===2&&(h=.485,u=.73,f=178,p=50,v=30,g=64);const m=h*e;s.save(),s.translate(d,m),s.scale(u*c,c),s.fillStyle=r,s.strokeStyle=o,s.textBaseline="alphabetic";const M="'Cormorant Garamond', 'Didot', 'Bodoni MT', 'Playfair Display', 'Times New Roman', Georgia, serif";s.font=`400 ${f}px ${M}`;const y=s.measureText("N"),_=s.measureText(a),w=f*.34,E=-(y.width+w+_.width)*.5,C=f*.14;s.fillText("N",E,C);const S=E+y.width+w*.44,x=C-f*.56,R=f*.088;s.lineWidth=Math.max(4,f*.028),s.beginPath(),s.arc(S,x,R,0,Math.PI*2),s.stroke(),s.lineWidth=Math.max(3.4,f*.023),s.beginPath(),s.moveTo(S-R*1.18,x+R*1.65),s.lineTo(S+R*1.18,x+R*1.65),s.stroke(),s.fillText(a,E+y.width+w*.92,C);const D=C+g;s.lineWidth=Math.max(2.4,p*.056),s.strokeRect(-p*.5,D-p*.5,p,p),s.font=`500 ${v}px 'Noto Serif SC', 'Songti SC', 'STSong', 'PingFang SC', 'Hiragino Sans GB', serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(l,0,D+1),s.restore()}function $a(s,t,e=8){const r=Hs(9123+s*313),o=De(1536,768),a=o.getContext("2d"),l=De(1536,768),c=l.getContext("2d");c.fillStyle=s===1?"rgb(230,230,230)":"rgb(235,235,235)",c.fillRect(0,0,1536,768);const d=De(1536,768),h=d.getContext("2d");h.fillStyle="rgb(6,6,6)",h.fillRect(0,0,1536,768);const u=768,f=384,v=De(u,f).getContext("2d",{willReadFrequently:!0});if(v.fillStyle="#000000",v.fillRect(0,0,u,f),s===0){const E=a.createLinearGradient(0,0,0,768);E.addColorStop(0,"#28292e"),E.addColorStop(.22,"#222327"),E.addColorStop(.5,"#1d1e22"),E.addColorStop(.84,"#18191c"),E.addColorStop(1,"#131417"),a.fillStyle=E,a.fillRect(0,0,1536,768);const C=32,S=768*.038,x=768*.095;a.strokeStyle="rgba(10, 10, 12, 0.55)",a.lineWidth=2.4,v.strokeStyle="#999999",v.lineWidth=2.2;for(let L=0;L<C;L++){const N=L/C*1536,F=(L+.5)/C*1536,O=(L+1)/C*1536;a.beginPath(),a.moveTo(N,S),a.quadraticCurveTo(F,x,O,S),a.stroke();const W=L/C*u,H=(L+.5)/C*u,j=(L+1)/C*u;v.beginPath(),v.moveTo(W,f*.038),v.quadraticCurveTo(H,f*.095,j,f*.038),v.stroke()}const R=Math.round(768*.015);a.fillStyle="#dbb862",a.fillRect(0,0,1536,R),h.fillStyle="rgb(218,218,218)",h.fillRect(0,0,1536,R),c.fillStyle="rgb(88,88,88)",c.fillRect(0,0,1536,R);const D=768*.955;a.fillStyle="rgba(182, 148, 76, 0.72)",a.fillRect(0,D,1536,3.5),h.fillStyle="rgb(185,185,185)",h.fillRect(0,D,1536,3.5),c.fillStyle="rgb(108,108,108)",c.fillRect(0,D,1536,3.5)}else if(s===1){const E=a.createLinearGradient(0,0,0,768);E.addColorStop(0,"#141518"),E.addColorStop(.16,"#232528"),E.addColorStop(.54,"#1d1f22"),E.addColorStop(.88,"#17191c"),E.addColorStop(1,"#121316"),a.fillStyle=E,a.fillRect(0,0,1536,768),a.fillStyle="rgba(255, 248, 232, 0.018)";for(let x=0;x<650;x++){const R=r()*1536,D=r()*768,L=4+r()*16,N=(r()-.5)*.9;a.save(),a.translate(R,D),a.rotate(N),a.fillRect(-L*.5,0,L,1.1),a.restore()}const C=24;for(let x=0;x<C;x++){const R=x/C*1536,D=1536/C,L=a.createLinearGradient(R,0,R+D,0);L.addColorStop(0,"rgba(255, 250, 240, 0.075)"),L.addColorStop(.1,"rgba(6, 7, 9, 0.36)"),L.addColorStop(.5,"rgba(255, 252, 246, 0.035)"),L.addColorStop(.9,"rgba(6, 7, 9, 0.36)"),L.addColorStop(1,"rgba(255, 250, 240, 0.075)"),a.fillStyle=L,a.fillRect(R,0,D,768),a.fillStyle="rgba(46, 30, 22, 0.55)",a.fillRect(R-1.5,0,3,768);const N=x/C*u;v.fillStyle="#c8c8c8",v.fillRect(N-1.2,0,2.4,f)}const S=768*.945;a.fillStyle="rgba(196, 162, 86, 0.85)",a.fillRect(0,S,1536,4.5),a.fillStyle="rgba(176, 142, 70, 0.42)",a.fillRect(0,S-11,1536,2),h.fillStyle="rgb(200,200,200)",h.fillRect(0,S,1536,4.5),c.fillStyle="rgb(96,96,96)",c.fillRect(0,S,1536,4.5),a.fillStyle="rgba(18, 16, 15, 0.65)",a.fillRect(0,0,1536,768*.09)}else{const E=a.createLinearGradient(0,0,0,768);E.addColorStop(0,"#26272c"),E.addColorStop(.24,"#202126"),E.addColorStop(.74,"#191a1e"),E.addColorStop(.91,"#1d1616"),E.addColorStop(.965,"#3b1514"),E.addColorStop(1,"#4d1a17"),a.fillStyle=E,a.fillRect(0,0,1536,768),a.strokeStyle="rgba(188, 182, 198, 0.025)",a.lineWidth=2;for(let x=0;x<48;x++){const R=r()*1536,D=r()*768*.88;a.beginPath(),a.moveTo(R,D),a.bezierCurveTo(R+40+r()*80,D-20+r()*40,R+110+r()*90,D-30+r()*60,R+180+r()*120,D+(r()-.5)*50),a.stroke()}const C=768*.125,S=768*.875;a.fillStyle="rgba(196, 164, 88, 0.72)",a.fillRect(0,C,1536,3),a.fillRect(0,S,1536,3),h.fillStyle="rgb(200,200,200)",h.fillRect(0,C,1536,3),h.fillRect(0,S,1536,3),c.fillStyle="rgb(92,92,92)",c.fillRect(0,C,1536,3),c.fillRect(0,S,1536,3)}const g=a.createLinearGradient(1536*.42,768*.36,1536*.58,768*.82);g.addColorStop(0,"#caa650"),g.addColorStop(.38,"#eed488"),g.addColorStop(.68,"#d6b25a"),g.addColorStop(1,"#b8903e"),vr(a,1536,768,s,t,g,g),vr(c,1536,768,s,t,"rgb(74,74,74)","rgb(74,74,74)"),vr(h,1536,768,s,t,"rgb(228,228,228)","rgb(228,228,228)"),vr(v,u,f,s,t,"#ffffff","#ffffff");const m=v.getImageData(0,0,u,f).data,M=new Float32Array(u*f);for(let E=0;E<u*f;E++)M[E]=.5+m[E*4]/255*.24;const y=new Ye(o);y.colorSpace=Ce,y.anisotropy=e,y.wrapS=qe,y.wrapT=Se;const _=new Ye(l);_.colorSpace=Ue,_.anisotropy=e,_.wrapS=qe,_.wrapT=Se;const w=new Ye(d);w.colorSpace=Ue,w.anisotropy=e,w.wrapS=qe,w.wrapT=Se;const A=Xr(M,u,f,1.35,!0);return A.anisotropy=e,{map:y,roughnessMap:_,metalnessMap:w,normalMap:A}}function bg(s,t){return{cols:s,rows:t,cells:new Array(s*t).fill(null),set(e,n,i,r={}){const o=Math.round(e),a=Math.round(n);if(o<0||o>=s||a<0||a>=t)return;const l=a*s+o,c=this.cells[l],d=r.priority??1;c&&(c.priority??1)>d||(this.cells[l]={color:i,metallic:!!r.metallic,priority:d})},get(e,n){return e<0||e>=s||n<0||n>=t?null:this.cells[n*s+e]}}}function _r(s,t,e,n,i,r,{tilt:o=0,priority:a=10}={}){const c=Math.ceil(n+2);for(let d=-c;d<=c;d++)for(let h=-c;h<=c;h++){const u=Math.hypot(h,d*(1+o*.18)),f=Math.atan2(d,h),p=.85+.17*Math.cos(f*5+.35)+.06*Math.sin(f*11-.8),v=n*p;if(u>v)continue;const g=u/v;let m,M=!1;if(g<.25)u>n*.08&&u<n*.24&&Math.abs(h+d*2)%3===0||h===0&&d===0?(m=i.gold,M=!0):m=g<.14?i.coreDeep:i.coreMid;else{const y=Math.abs(Math.sin((f+.25)*5*.5)),_=(-h*.4-d*.6)/n,w=g*.65+_*.25+(1-y)*.22+(r()-.5)*.1;w<.32?m=i.deep:w<.52?m=i.mid:w<.78?m=i.bright:m=i.highlight}s.set(t+h,e+d,m,{metallic:M,priority:a})}}function Po(s,t,e,n,i,r,o,a,l=5){const c=Math.cos(n),d=Math.sin(n),h=Math.ceil(i*1.8);for(let u=0;u<=h;u++){const f=u/h,p=Math.sin(f*Math.PI)*r*(.88+.12*Math.sin(f*Math.PI*5)),v=Math.ceil(p+1);for(let g=-v;g<=v;g++){if(Math.abs(g)>p+.35)continue;const m=f*i,M=g,y=t+m*c-M*d,_=e+m*d+M*c;let w;Math.abs(g)<.55&&f>.1&&f<.85?w=o.vein:g<0?w=a()>.3?o.light:o.mid:w=a()>.4?o.dark:o.mid,s.set(y,_,w,{priority:l})}}}function Fi(s,t,e,n,i,r,o=12){const l=Math.ceil(n+2);for(let c=-l;c<=l;c++)for(let d=-l;d<=l;d++){const h=Math.hypot(d,c),u=Math.atan2(c,d),f=.58+.44*Math.pow(.5+.5*Math.cos(u*6+.3),.85),p=n*f;if(h>p)continue;const v=h/p;let g,m=!1;if(v<.22)g=h<n*.11?i.goldCore:i.chartreuse,m=h<n*.11;else{const M=v*.62+(-d-c)/(n*2.5)+(r()-.5)*.08;M<.32?g=i.petalShadow:M<.62?g=i.petalCream:g=i.petalPure}s.set(t+d,e+c,g,{metallic:m,priority:o})}}function Eg(s){const n=bg(84,44),i=Hs(5521+s*997);if(s===0){const r={coreDeep:"#100406",coreMid:"#2a090d",gold:"#f5cc4c",deep:"#8a0812",mid:"#c9101c",bright:"#ec1e26",highlight:"#ff4234"},o={dark:"#183c17",mid:"#2d6826",light:"#4f9638",vein:"#7fc250"},a=[[18,35,-2.5,11,3.2],[25,39,-2,10,2.8],[38,38,-.5,12,3.4],[48,39,-.9,11,3],[54,34,-.25,12,3.2],[62,35,-.6,11,2.9],[67,25,-.2,10,2.6],[44,15,-.8,9,2.5],[14,20,-2.4,9,2.5]];for(const[l,c,d,h,u]of a)Po(n,l,c,d,h,u,o,i,5);for(let l=14;l<=70;l++){const c=Math.sin((l-14)/56*Math.PI),d=Math.floor(c*7+i()*3);for(let h=0;h<d;h++){const u=41-h,f=h<2?o.dark:h<5?o.mid:o.light;i()>.14&&n.set(l,u,f,{priority:2})}}_r(n,33,22,13.5,r,i,{tilt:.06,priority:14}),_r(n,58,25,8.8,r,i,{tilt:.14,priority:12}),_r(n,13,24,5.2,r,i,{tilt:.2,priority:10}),_r(n,71,20,4.6,r,i,{tilt:.2,priority:10})}else if(s===1){const r={goldCore:"#f4d45e",chartreuse:"#b4cc58",petalShadow:"#cfd9c6",petalCream:"#f2f5eb",petalPure:"#ffffff"},o={deep:"#1b3e22",dark:"#2e6132",mid:"#4d8a45",sage:"#78b262",silver:"#b0d696"},a={dark:"#1e4425",mid:"#38723a",light:"#62a652",vein:"#9ad280"};for(let d=10;d<=40;d++)for(let h=14;h<=70;h++){const u=27+Math.sin((h-14)/56*Math.PI-.5)*-5+(h-42)*-.14,f=(h-42)/24,p=(d-u)/11.5,v=Math.hypot(f,p),g=Math.atan2(p,f),m=.92+.22*Math.sin(g*3+.4)+.14*Math.cos(g*5-1.1)+(i()-.5)*.24;if(v<m){const M=v/m;let y;M>.8?y=i()>.4?o.deep:o.dark:M>.52?y=i()>.4?o.dark:o.mid:M>.26?y=i()>.45?o.mid:o.sage:y=i()>.5?o.sage:o.silver,(M<.78||i()>.3)&&n.set(h,d,y,{priority:2})}}const l=[[30,26,-2.65,11,2.8],[34,34,2.45,10,2.7],[45,22,-.75,12,3],[48,33,.58,11,2.8],[56,20,-.35,10,2.6],[60,29,.42,9,2.5],[22,31,-2.25,9,2.4],[40,16,-1.55,9,2.5]];for(const[d,h,u,f,p]of l)Po(n,d,h,u,f,p,a,i,6);Fi(n,39,27,10.6,r,i,15),Fi(n,55,23,7.2,r,i,13),Fi(n,24,31,6.4,r,i,12),Fi(n,48,34,4.8,r,i,11),Fi(n,65,28,4.5,r,i,11),Fi(n,33,17,4.4,r,i,11);const c=[[29,21],[46,19],[59,32],[20,27],[52,28]];for(const[d,h]of c)n.set(d,h,"#f0d068",{metallic:!0,priority:16})}else{const r=["#3b1b85","#5d32c2","#8252eb","#a67dff","#cbb0ff","#efe8ff"],o={dark:"#143b38",mid:"#23635a",light:"#3e917e",vein:"#75c7ad"},a=[[18,39,-2.1,12,2.5],[28,40,-1.8,13,2.7],[39,41,-1.5,13,2.8],[49,41,-1.6,13,2.8],[59,40,-1.2,12,2.6],[67,38,-.9,11,2.4]];for(const[c,d,h,u,f]of a)Po(n,c,d,h,u,f,o,i,5);const l=[{x:17,topY:14,botY:39,spread:3.6,bend:-1.4},{x:27,topY:10,botY:40,spread:4.4,bend:-1},{x:37,topY:7,botY:41,spread:5,bend:.7},{x:47,topY:9,botY:41,spread:4.8,bend:-.6},{x:57,topY:12,botY:40,spread:4.4,bend:1.1},{x:66,topY:16,botY:39,spread:3.6,bend:1.4}];for(const c of l){for(let h=c.topY+3;h<=c.botY;h++){const u=(h-c.topY)/(c.botY-c.topY),f=c.x+Math.sin(u*Math.PI)*c.bend;n.set(f,h,"#1e4a42",{priority:4})}const d=c.topY+Math.floor((c.botY-c.topY)*.78);for(let h=c.topY;h<=d;h++){const u=(h-c.topY)/Math.max(1,d-c.topY),f=c.spread*Math.sin(Math.pow(u,.7)*Math.PI*.92)+1.1,p=c.x+Math.sin(u*Math.PI)*c.bend;for(let v=-Math.ceil(f);v<=Math.ceil(f);v++){const g=Math.abs(v)/Math.max(1,f);if(g>1.05)continue;const m=Math.sin(h*1.4+v*.9)+(i()-.5)*.7;if(g>.74&&m<-.1)continue;const M=(1-u)*.35+(1-g)*.36+-v/Math.max(1,f)*.24+i()*.24,y=Re(Math.floor(M*r.length),0,r.length-1);n.set(p+v,h,r[y],{priority:10})}}}for(let c=0;c<22;c++){const d=16+Math.floor(i()*52),h=12+Math.floor(i()*24);n.get(d,h)&&i()>.45&&n.set(d,h,i()>.35?"#ebd068":"#f5f0ff",{metallic:!0,priority:12})}}return n}let ms=null;function wg(s){if(ms&&ms.cell===s)return ms;const t=new Float32Array(s*s);for(let a=0;a<s;a++){const l=(a+.5)/s;for(let c=0;c<s;c++){const d=(c+.5)/s,h=Math.abs(d-l)*.7071,u=Math.abs(d+l-1)*.7071,f=Math.sin(Re(d,.05,.95)*Math.PI)*Math.sin(Re(l,.05,.95)*Math.PI),p=.48+.52*Math.sqrt(Math.max(0,f)),v=Math.max(0,1-h/.28)*.72*p,g=Math.max(0,1-u/.29)*1*p;t[a*s+c]=Math.max(.14,v,g)}}const e=uh(t,s,s,3.8,!1),n=De(s,s),i=n.getContext("2d");i.fillStyle="#09090b",i.fillRect(0,0,s,s),i.fillStyle="#121216",i.fillRect(0,0,s,1),i.fillRect(0,0,1,s),i.fillStyle="#050507",i.fillRect(s-1,s-1,1,1);const r=new Map;return ms={cell:s,normalTile:e,cuffBaseTile:n,getColorSprite:(a,l,c)=>{const d=`${a}_${l?1:0}_${c}`;if(r.has(d))return r.get(d);const h=De(s,s),u=h.getContext("2d"),f=c===0?.95:1.06,p=li(yg(a),f),v=li(p,.22);u.fillStyle=gr(v[0],v[1],v[2]),u.fillRect(1,1,s-2,s-2);const g=(M,y,_,w,A)=>{const E=s*.35,C=A?li(p,1.08):li(p,.8),S=li(p,A?.52:.4),x=l?li(p,1.4):li(p,A?1.24:.96);u.lineCap="round",A&&(u.strokeStyle="rgba(4, 3, 5, 0.48)",u.lineWidth=E+1.4,u.beginPath(),u.moveTo(M,y+.8),u.lineTo(_,w+.8),u.stroke()),u.strokeStyle=gr(S[0],S[1],S[2]),u.lineWidth=E+.6,u.beginPath(),u.moveTo(M,y),u.lineTo(_,w),u.stroke(),u.strokeStyle=gr(C[0],C[1],C[2]),u.lineWidth=E*.8,u.beginPath(),u.moveTo(M,y),u.lineTo(_,w),u.stroke(),u.strokeStyle=gr(x[0],x[1],x[2],.78),u.lineWidth=E*.3,u.beginPath(),u.moveTo(M-.4,y-.5),u.lineTo(_-.4,w-.5),u.stroke()},m=s*.15;return g(m,m,s-m,s-m,!1),g(m,s-m,s-m,m,!0),r.set(d,h),h}},ms}function ja(s,t=8){const a=s===1,l=Eg(s),c=wg(16),d=De(1344,704),h=d.getContext("2d");a&&(h.fillStyle="#111214",h.fillRect(0,0,1344,704));const u=De(1344,704),f=u.getContext("2d");f.fillStyle="#000000",f.fillRect(0,0,1344,704);const p=De(1344,704),v=p.getContext("2d");if(a)v.fillStyle="#000000",v.fillRect(0,0,1344,704);else{v.fillStyle="#ffffff",v.fillRect(0,0,1344,704);const D=v.createLinearGradient(0,0,64,0);D.addColorStop(0,"#000000"),D.addColorStop(1,"#ffffff"),v.fillStyle=D,v.fillRect(0,0,64,704);const L=v.createLinearGradient(1280,0,1344,0);if(L.addColorStop(0,"#ffffff"),L.addColorStop(1,"#000000"),v.fillStyle=L,v.fillRect(1280,0,64,704),s===0){v.globalCompositeOperation="multiply";const N=v.createLinearGradient(0,0,0,16*3.5);N.addColorStop(0,"#000000"),N.addColorStop(1,"#ffffff"),v.fillStyle=N,v.fillRect(0,0,1344,16*3.5);const F=v.createLinearGradient(0,704-16*2.5,0,704);F.addColorStop(0,"#ffffff"),F.addColorStop(1,"#000000"),v.fillStyle=F,v.fillRect(0,704-16*2.5,1344,16*2.5),v.globalCompositeOperation="source-over"}}const g=De(1344,704),m=g.getContext("2d");m.fillStyle="rgb(128,128,255)",m.fillRect(0,0,1344,704);const M=De(1344,704),y=M.getContext("2d");y.fillStyle="rgb(244,244,244)",y.fillRect(0,0,1344,704);const _=De(1344,704),w=_.getContext("2d");w.fillStyle="rgb(4,4,4)",w.fillRect(0,0,1344,704);for(let D=0;D<44;D++){const L=D*16;for(let N=0;N<84;N++){const F=N*16,O=l.get(N,D);if(!O){a||h.drawImage(c.cuffBaseTile,F,L);continue}const W=N*7+D*13&1,H=c.getColorSprite(O.color,O.metallic,W);h.drawImage(H,F,L),f.drawImage(H,F,L),m.drawImage(c.normalTile,F,L),a&&(v.fillStyle="#ffffff",v.fillRect(F,L,16,16)),O.metallic?(y.fillStyle="rgb(96,96,96)",y.fillRect(F,L,16,16),w.fillStyle="rgb(212,212,212)",w.fillRect(F,L,16,16)):(y.fillStyle="rgb(216,216,216)",y.fillRect(F,L,16,16))}}const A=new Ye(d);A.colorSpace=Ce,A.anisotropy=t,A.wrapS=Se,A.wrapT=Se;const E=new Ye(u);E.colorSpace=Ce,E.anisotropy=t,E.wrapS=Se,E.wrapT=Se;const C=new Ye(p);C.colorSpace=Ue,C.anisotropy=t,C.wrapS=Se,C.wrapT=Se;const S=new Ye(g);S.colorSpace=Ue,S.anisotropy=t,S.wrapS=Se,S.wrapT=Se;const x=new Ye(M);x.colorSpace=Ue,x.anisotropy=t;const R=new Ye(_);return R.colorSpace=Ue,R.anisotropy=t,{map:A,emissiveMap:E,alphaMap:C,normalMap:S,roughnessMap:x,metalnessMap:R,isDirectOnSurface:a}}function Tg(s){const n=De(512,256),i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,256);r.addColorStop(0,"#3a3835"),r.addColorStop(.45,"#262523"),r.addColorStop(.65,"#423b32"),r.addColorStop(1,"#6a5d4e"),i.fillStyle=r,i.fillRect(0,0,512,256);const o=(d,h,u,f,p,v)=>{i.save(),i.translate(d,h),i.scale(1,f/u);const g=i.createRadialGradient(0,0,u*.12,0,0,u);g.addColorStop(0,p),g.addColorStop(.6,v),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.beginPath(),i.arc(0,0,u,0,Math.PI*2),i.fill(),i.restore()};o(512*.26,256*.28,128,72,"rgba(255, 248, 236, 0.82)","rgba(235, 224, 206, 0.34)"),o(512*.78,256*.42,72,92,"rgba(230, 226, 220, 0.65)","rgba(180, 174, 168, 0.20)"),o(512*.92,256*.32,74,64,"rgba(255, 240, 212, 0.74)","rgba(218, 194, 152, 0.24)");const a=new Ye(n);a.mapping=Dr,a.colorSpace=Ce;const l=new wa(s);l.compileEquirectangularShader();const c=l.fromEquirectangular(a);return a.dispose(),l.dispose(),c}function Ag(){const e=De(512,256),n=e.getContext("2d");n.save(),n.translate(512*.56,256*.52),n.scale(1,.44);const i=n.createRadialGradient(0,0,14,0,0,512*.42);i.addColorStop(0,"rgba(58, 48, 38, 0.52)"),i.addColorStop(.58,"rgba(66, 56, 44, 0.36)"),i.addColorStop(.84,"rgba(78, 66, 52, 0.14)"),i.addColorStop(1,"rgba(78, 66, 52, 0.0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,512*.42,0,Math.PI*2),n.fill(),n.restore(),n.save(),n.translate(512*.33,256*.52),n.scale(1,.52);const r=n.createRadialGradient(0,0,6,0,0,512*.24);r.addColorStop(0,"rgba(20, 16, 12, 0.72)"),r.addColorStop(.55,"rgba(32, 26, 20, 0.42)"),r.addColorStop(1,"rgba(32, 26, 20, 0.0)"),n.fillStyle=r,n.beginPath(),n.arc(0,0,512*.24,0,Math.PI*2),n.fill(),n.restore();const o=new Ye(e);return o.colorSpace=Ce,o}function Aa(s,t=48){const e=s.map(([r,o])=>new at(r,o));return new Va(e).getPoints(t).map(r=>[Math.max(1e-4,r.x),r.y])}function yr(s,t,e=.13){const n=Math.abs(Math.sin(s)),i=Math.abs(Math.cos(s)),r=t/Math.max(n,i,1e-5),o=t*e,a=(2*t-o)/Math.max(n+i,1e-5),l=t*.016,c=Math.max(l-Math.abs(r-a),0)/l;return Math.min(r,a)-c*c*l*.25}function nn({profile:s,radialFn:t,yOffsetFn:e=null,segmentsU:n=96,phiStart:i=0,phiLength:r=Math.PI*2,closedLoop:o=!0,uvMode:a="height",capBottom:l=!1,capTop:c=!1}){const d=s.length,h=n+1,u=d*h,f=new Float32Array(u*3),p=new Float32Array(u*2),v=[],g=s[0][1],m=s[d-1][1],M=Math.max(1e-5,m-g),y=new Float32Array(d);if(a==="arclength"){let D=0;y[0]=0;for(let N=1;N<d;N++){const F=s[N][0]-s[N-1][0],O=s[N][1]-s[N-1][1];D+=Math.hypot(F,O),y[N]=D}const L=Math.max(1e-5,D);for(let N=0;N<d;N++)y[N]/=L}else for(let D=0;D<d;D++)y[D]=(s[D][1]-g)/M;const _=s[Math.floor(d*.45)],w=new Float32Array(h);{let D=0,L=0,N=0;for(let O=0;O<h;O++){const W=O/n,H=i+W*r,j=t(H,_[0],_[1],.45),ct=j*Math.sin(H),dt=j*Math.cos(H);O>0&&(N+=Math.hypot(ct-D,dt-L)),w[O]=N,D=ct,L=dt}const F=Math.max(1e-5,N);for(let O=0;O<h;O++)w[O]/=F}for(let D=0;D<d;D++){const[L,N]=s[D],F=D/Math.max(1,d-1),O=y[D];for(let W=0;W<h;W++){const H=W/n,j=i+H*r,ct=t(j,L,N,F),dt=e?e(j,L,N,F):0,_t=ct*Math.sin(j),Ft=ct*Math.cos(j),V=D*h+W;f[V*3]=_t,f[V*3+1]=N+dt,f[V*3+2]=Ft,p[V*2]=w[W],p[V*2+1]=O}}for(let D=0;D<d-1;D++)for(let L=0;L<n;L++){const N=D*h+L,F=N+1,O=(D+1)*h+L+1,W=(D+1)*h+L;v.push(N,F,W),v.push(F,O,W)}const A=[],E=[];let C=u;if(l&&o){const D=C++;A.push(0,g,0),E.push(.5,0);for(let L=0;L<n;L++)v.push(D,L+1,L)}if(c&&o){const D=C++;A.push(0,m,0),E.push(.5,1);const L=(d-1)*h;for(let N=0;N<n;N++)v.push(D,L+N,L+N+1)}const S=new Float32Array(f.length+A.length);S.set(f),A.length&&S.set(A,f.length);const x=new Float32Array(p.length+E.length);x.set(p),E.length&&x.set(E,p.length);const R=new je;if(R.setAttribute("position",new Ke(S,3)),R.setAttribute("uv",new Ke(x,2)),R.setIndex(v),R.computeVertexNormals(),o){const D=R.attributes.normal;for(let L=0;L<d;L++){const N=L*h,F=L*h+n,O=D.getX(N)+D.getX(F),W=D.getY(N)+D.getY(F),H=D.getZ(N)+D.getZ(F),j=1/Math.max(1e-5,Math.hypot(O,W,H));D.setXYZ(N,O*j,W*j,H*j),D.setXYZ(F,O*j,W*j,H*j)}D.needsUpdate=!0}return R}function Cg(s,t){if(t<=s[0][1])return s[0][0];if(t>=s[s.length-1][1])return s[s.length-1][0];for(let e=0;e<s.length-1;e++){const[n,i]=s[e],[r,o]=s[e+1];if(t>=i&&t<=o){const a=(t-i)/Math.max(1e-5,o-i);return n+(r-n)*a}}return s[0][0]}function Mn(s,t,e=t,n=96,i=8,r=0){const o=new Ga(s,!1,"centripetal",.45),a=o.computeFrenetFrames(n,!1),l=(n+1)*(i+1),c=new Float32Array(l*3),d=new Float32Array(l*2),h=[],u=new U,f=new U,p=new U,v=new U;for(let M=0;M<=n;M++){const y=M/n;o.getPointAt(y,u),f.copy(a.normals[M]),p.copy(a.binormals[M]);const _=r>0?1+r*Math.sin(y*29)*Math.cos(y*13):1,w=Vt.lerp(t,e,y)*_;for(let A=0;A<=i;A++){const E=A/i,C=E*Math.PI*2,S=Math.sin(C),x=-Math.cos(C);v.x=u.x+w*(x*f.x+S*p.x),v.y=u.y+w*(x*f.y+S*p.y),v.z=u.z+w*(x*f.z+S*p.z);const R=M*(i+1)+A;c[R*3]=v.x,c[R*3+1]=v.y,c[R*3+2]=v.z,d[R*2]=y,d[R*2+1]=E}}const g=i+1;for(let M=0;M<n;M++)for(let y=0;y<i;y++){const _=M*g+y,w=(M+1)*g+y,A=(M+1)*g+(y+1),E=M*g+(y+1);h.push(_,w,E),h.push(w,A,E)}const m=new je;return m.setAttribute("position",new Ke(c,3)),m.setAttribute("uv",new Ke(d,2)),m.setIndex(h),m.computeVertexNormals(),{geometry:m,curve:o}}function Rg(s,t,e,n,i=n,r=128,o=9,a=0){const l=e.map(({theta:c,y:d,lift:h=.022})=>{const u=Cg(s,d),f=t(c,u,d,.5)+h;return new U(f*Math.sin(c),d,f*Math.cos(c))});return Mn(l,n,i,r,o,a)}function Za(s,t){const e=!!s.isDirectOnSurface,n=new we({color:"#ffffff",map:s.map,emissive:new ie("#ffffff"),emissiveMap:s.emissiveMap,emissiveIntensity:e?.28:.24,alphaMap:s.alphaMap,normalMap:s.normalMap,normalScale:new at(1.25,1.25),roughness:1,roughnessMap:s.roughnessMap,metalness:1,metalnessMap:s.metalnessMap,transparent:!0,alphaTest:e?.12:.06,opacity:1,depthWrite:!0,side:bn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,envMapIntensity:.18});return n.onBeforeCompile=i=>{i.uniforms.uReveal=t,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uReveal;`).replace("#include <map_fragment>",e?`#include <map_fragment>
        #ifdef USE_MAP
          vec2 cellUv = floor(vMapUv * vec2(84.0, 44.0)) / vec2(84.0, 44.0);
          float clusterNoise = fract(sin(dot(cellUv, vec2(127.1, 311.7))) * 43758.5453);
          float growField = (1.0 - cellUv.y) * 0.44 + abs(cellUv.x - 0.48) * 0.34 + clusterNoise * 0.34;
          float stitchVis = smoothstep(growField - 0.06, growField + 0.04, clamp((uReveal - 0.05) / 0.95, 0.0, 1.0) * 1.24);
          diffuseColor.a *= stitchVis;
        #endif`:`#include <map_fragment>
        #ifdef USE_MAP
          float stitchLuma = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
          float isStitch = smoothstep(0.08, 0.14, stitchLuma);
          vec2 cellUv = floor(vMapUv * vec2(84.0, 44.0)) / vec2(84.0, 44.0);
          float clusterNoise = fract(sin(dot(cellUv, vec2(127.1, 311.7))) * 43758.5453);
          float growField = cellUv.y * 0.56 + abs(cellUv.x - 0.48) * 0.30 + clusterNoise * 0.34;
          float stitchVis = smoothstep(growField - 0.06, growField + 0.04, clamp((uReveal - 0.12) / 0.88, 0.0, 1.0) * 1.24);
          vec3 cuffCol = vec3(0.012, 0.012, 0.015);
          diffuseColor.rgb = mix(cuffCol, diffuseColor.rgb, mix(1.0, stitchVis, isStitch));
        #endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        #ifdef USE_EMISSIVEMAP
          vec2 eCellUv = floor(vEmissiveMapUv * vec2(84.0, 44.0)) / vec2(84.0, 44.0);
          float eNoise = fract(sin(dot(eCellUv, vec2(127.1, 311.7))) * 43758.5453);
          float eGrow = ${e?"(1.0 - eCellUv.y) * 0.44 + abs(eCellUv.x - 0.48) * 0.34":"eCellUv.y * 0.56 + abs(eCellUv.x - 0.48) * 0.30"} + eNoise * 0.34;
          float eVis = smoothstep(eGrow - 0.06, eGrow + 0.04, clamp((uReveal - ${e?"0.05":"0.12"}) / ${e?"0.95":"0.88"}, 0.0, 1.0) * 1.24);
          totalEmissiveRadiance *= eVis;
        #endif`)},n}function Ja(s,t,e){const n=new zs(t[0],t[1]);n.rotateX(-Math.PI*.5);const i=new Gr({map:s,transparent:!0,opacity:.9,depthWrite:!1}),r=new Pt(n,i);return r.position.set(e,.004,-.02),{shadowMesh:r,shadowGeo:n,shadowMat:i}}function Pg(s,t){const{goldCollarTex:n,braidedCordTex:i,shadowTex:r,maxAnisotropy:o}=t,a=new de;a.name="vessel-0-double-gourd-vase";const l=new de;a.add(l);const c=new de;l.add(c);const d=[],h=[],u=[],f=[],p=(Q,lt=!0)=>(Q.userData.vesselIndex=0,lt&&f.push(Q),Q),v=Aa([[.415,0],[.442,.024],[.422,.058],[.458,.105],[.615,.22],[.728,.42],[.748,.62],[.712,.82],[.585,.99],[.405,1.115],[.308,1.175],[.304,1.22],[.345,1.28],[.482,1.43],[.538,1.61],[.515,1.78],[.412,1.945],[.278,2.07],[.212,2.165],[.206,2.255],[.242,2.345],[.318,2.425],[.352,2.468],[.335,2.498],[.296,2.5]],64),g=(Q,lt)=>lt,m=$a(0,s,o);Object.values(m).forEach(Q=>Q&&u.push(Q));const M=nn({profile:v,radialFn:g,segmentsU:112,phiStart:0,phiLength:Math.PI*2,closedLoop:!0,uvMode:"height",capBottom:!0,capTop:!1});d.push(M);const y=new we({color:"#ffffff",map:m.map,roughness:1,roughnessMap:m.roughnessMap,metalness:1,metalnessMap:m.metalnessMap,normalMap:m.normalMap,normalScale:new at(.55,.55),envMapIntensity:.44});h.push(y);const _=p(new Pt(M,y));c.add(_);const w=Aa([[.155,2.13],[.18,2.26],[.222,2.375],[.274,2.458],[.298,2.498]],22),A=nn({profile:w,radialFn:g,segmentsU:72,closedLoop:!0,uvMode:"height",capBottom:!1,capTop:!1});d.push(A);const E=new we({color:"#e6c572",map:n.map,roughness:.36,metalness:.8,normalMap:n.normalMap,normalScale:new at(.45,.45),side:ke,envMapIntensity:.85});h.push(E);const C=p(new Pt(A,E),!1);c.add(C);const S=new Wa(.16,36);S.rotateX(-Math.PI*.5);const x=new Gr({color:"#090705"});d.push(S),h.push(x);const R=new Pt(S,x);R.position.y=2.135,c.add(R);const D=new xn(.326,.012,14,72);D.rotateX(Math.PI*.5),d.push(D);const L=new we({color:"#e4c778",map:n.map,roughness:.36,metalness:.8,envMapIntensity:.86});h.push(L);const N=p(new Pt(D,L),!1);N.position.y=2.496,c.add(N);const F=1.198,O=new de;O.position.y=F,c.add(O);const H=nn({profile:[[.326,-.062],[.338,-.044],[.324,0],[.336,.044],[.328,.062]],radialFn:g,segmentsU:84,closedLoop:!0,uvMode:"height"});d.push(H);const j=new we({color:"#e5cc88",map:n.map,roughness:1,roughnessMap:n.roughnessMap,metalness:.68,normalMap:n.normalMap,normalScale:new at(1.15,1.15),envMapIntensity:.75});h.push(j);const ct=p(new Pt(H,j));O.add(ct);const dt=new xn(.334,.013,12,72);dt.rotateX(Math.PI*.5);const _t=new xn(.336,.013,12,72);_t.rotateX(Math.PI*.5),d.push(dt,_t);const Ft=p(new Pt(dt,j),!1);Ft.position.y=.056;const V=p(new Pt(_t,j),!1);V.position.y=-.056,O.add(Ft,V);const J=ja(0,o);Object.values(J).forEach(Q=>Q&&Q.dispose&&u.push(Q));const mt=v.filter(([,Q])=>Q>=.16&&Q<=1.04),ht=1.72,bt=nn({profile:mt,radialFn:(Q,lt,Bt,it)=>g(Q,lt)+.012,segmentsU:88,phiStart:-ht,phiLength:ht*2,closedLoop:!1,uvMode:"arclength"});d.push(bt);const Zt={value:1},Ct=Za(J,Zt);h.push(Ct);const Qt=p(new Pt(bt,Ct));c.add(Qt);const nt=new de;c.add(nt);const tt=new we({color:"#4f3827",roughness:.92,metalness:.02,normalMap:i.normalMap,normalScale:new at(.85,.85),envMapIntensity:.15}),I=new Ya({color:"#f7f4ec",roughness:.22,metalness:.02,clearcoat:.55,clearcoatRoughness:.16,envMapIntensity:.65});h.push(tt,I);const It=[],st=[],Et=(Q,lt,Bt,it=132,ft=.15)=>{const{geometry:wt,curve:Nt}=Rg(v,g,Q,lt,Bt,it,9,ft);d.push(wt);const yt=p(new Pt(wt,tt),!1);nt.add(yt);const Wt=wt.index?wt.index.count:wt.attributes.position.count;return It.push({mesh:yt,geometry:wt,totalCount:Wt,curve:Nt}),Nt},rt=(Q,lt,Bt,it)=>{const ft=Q.getPointAt(Vt.clamp(lt,.04,.96));it&&ft.add(it);const wt=new Kn(Bt,16,12);d.push(wt);const Nt=p(new Pt(wt,I),!1);Nt.position.copy(ft),nt.add(Nt),st.push({mesh:Nt,delay:.28+lt*.52})},Ot=Et([{theta:-Math.PI*.78,y:.3,lift:.022},{theta:-Math.PI*.44,y:.42,lift:.026},{theta:-Math.PI*.1,y:.54,lift:.032},{theta:Math.PI*.2,y:.38,lift:.034},{theta:Math.PI*.46,y:.3,lift:.056},{theta:Math.PI*.52,y:.41,lift:.26},{theta:Math.PI*.56,y:.54,lift:.46}],.017,.0052,132,.16),pt=Et([{theta:-Math.PI*.42,y:.98,lift:.024},{theta:-Math.PI*.14,y:.72,lift:.028},{theta:Math.PI*.24,y:.46,lift:.03},{theta:Math.PI*.64,y:.26,lift:.024},{theta:Math.PI*1.02,y:.17,lift:.024},{theta:Math.PI*1.44,y:.23,lift:.024},{theta:Math.PI*1.78,y:.2,lift:.024}],.014,.0068,136,.14);rt(Ot,.32,.03,new U(0,.022,.015)),rt(Ot,.52,.033,new U(.015,.02,.015)),rt(pt,.24,.031,new U(.01,.02,.015)),rt(pt,.42,.028,new U(.015,-.01,.01)),rt(pt,.68,.029,new U(0,.018,-.015));const P=.44,{shadowMesh:b,shadowGeo:G,shadowMat:$}=Ja(r,[2.38,1.48],P);return d.push(G),h.push($),a.add(b),{storyIndex:0,root:a,spinGroup:l,bodyGroup:c,capGroup:O,collarMesh:ct,embroideryMesh:Qt,shadowMesh:b,shadowBaseX:P,pickTargets:f,baseCapY:F,usesCustomStage:!0,setStageProgress:Q=>{const lt=Vt.clamp(Q,0,1),Bt=Vt.lerp(1.26,1,lt);O.scale.set(Bt,1,Bt),O.position.y=F+(1-lt)*.26,j.opacity=Vt.smoothstep(lt,0,.25),j.transparent=lt<.99,O.visible=lt>.01},setRevealProgress:Q=>{const lt=Vt.clamp(Q,0,1);Zt.value=lt;const Bt=Vt.smoothstep(lt,0,.24);Ct.opacity=Bt,Qt.visible=Bt>.01;const it=Vt.smoothstep(lt,.08,.95);for(const ft of It){const wt=Math.floor(ft.totalCount*it);ft.geometry.setDrawRange(0,wt-wt%3),ft.mesh.visible=wt>=3}for(const ft of st){const wt=Vt.smoothstep(lt,ft.delay*.72,Math.min(1,ft.delay*.72+.28)),Nt=wt<1?wt*(1+.14*Math.sin(wt*Math.PI)):1;ft.mesh.scale.setScalar(Math.max(.001,Nt)),ft.mesh.visible=wt>.01}},dispose:()=>{d.forEach(Q=>Q.dispose()),h.forEach(Q=>Q.dispose()),u.forEach(Q=>Q.dispose())}}}function Ig(s,t){const{lacquerMicroTex:n,goldCollarTex:i,braidedCordTex:r,shadowTex:o,maxAnisotropy:a}=t,l=new de;l.name="vessel-1-oil-paper-umbrella";const c=new de;l.add(c);const d=new de;c.add(d);const h=[],u=[],f=[],p=[],v=(ut,At=!0)=>(ut.userData.vesselIndex=1,At&&p.push(ut),ut),g=new we({color:"#1e1f23",roughness:1,roughnessMap:n.roughnessMap,metalness:.03,normalMap:n.normalMap,normalScale:new at(.14,.14),envMapIntensity:.22}),m=new we({color:"#342218",roughness:.78,metalness:.04,normalMap:r.normalMap,normalScale:new at(.32,.32),envMapIntensity:.28}),M=new we({color:"#5a251a",roughness:.72,metalness:.05,envMapIntensity:.3}),y=new we({color:"#e5ca80",map:i.map,roughness:1,roughnessMap:i.roughnessMap,metalness:.7,normalMap:i.normalMap,normalScale:new at(1.05,1.05),envMapIntensity:.78}),_=new we({color:"#2d6c52",roughness:.76,metalness:.12,envMapIntensity:.3}),w=new we({color:"#8f1b22",roughness:.76,metalness:.06,normalMap:r.normalMap,normalScale:new at(.7,.7),envMapIntensity:.28}),A=new Ya({color:"#f7f4ec",roughness:.22,metalness:.02,clearcoat:.55,clearcoatRoughness:.16,envMapIntensity:.65});u.push(g,m,M,y,_,w,A);const C=nn({profile:[[.42,0],[.445,.022],[.438,.088],[.395,.124],[.32,.146],[.005,.15]],radialFn:(ut,At)=>At,segmentsU:72,closedLoop:!0,capBottom:!0,capTop:!0});h.push(C);const S=v(new Pt(C,g));d.add(S);const x=new xn(.441,.0075,12,72);x.rotateX(Math.PI*.5),h.push(x);const R=v(new Pt(x,y),!1);R.position.y=.082,d.add(R);const D=.132,L=-.205,N=new de;N.position.set(-.2,.135,-.11),N.rotation.set(D,0,L),d.add(N);const F=new ln(.056,.084,.14,28);h.push(F);const O=v(new Pt(F,g));O.position.y=.04,N.add(O);const W=new xn(.057,.007,10,32);W.rotateX(Math.PI*.5),h.push(W);const H=v(new Pt(W,y),!1);H.position.y=.105,N.add(H);const j=2.24,ct=new ln(.023,.029,j+.06,20);h.push(ct);const dt=v(new Pt(ct,m));dt.position.y=j*.5,N.add(dt);const _t=new ln(.038,.042,.34,24);h.push(_t);const Ft=v(new Pt(_t,m));Ft.position.y=.24,N.add(Ft);const V=new xn(.04,.007,10,32);V.rotateX(Math.PI*.5),h.push(V);const J=v(new Pt(V,y),!1);J.position.y=.405;const mt=v(new Pt(V,y),!1);mt.position.y=.105,N.add(J,mt);const ht=new xn(.028,.0055,8,24);ht.rotateX(Math.PI*.5),h.push(ht);for(const ut of[.62,.94,1.28,1.62,1.94]){const At=new Pt(ht,m);At.position.y=ut,N.add(At)}const bt=new de;bt.position.set(.036,.4,.02),bt.rotation.set(-D,0,-L),N.add(bt);const Zt=[new U(0,0,0),new U(.045,-.05,.02),new U(.055,-.14,.025)],{geometry:Ct}=Mn(Zt,.0075,.007,24,7);h.push(Ct),bt.add(v(new Pt(Ct,w),!1));const Qt=new Kn(.022,14,12);h.push(Qt);const nt=new Pt(Qt,y);nt.position.set(.055,-.15,.025),bt.add(nt);const tt=new Br(.032,.21,14,1,!1);h.push(tt);const I=new Pt(tt,w);I.position.set(.055,-.265,.025),bt.add(I);const It=new ln(.014,.019,.032,14);h.push(It);const st=new Pt(It,y);st.position.set(.055,-.172,.025),bt.add(st);const Et=new ln(.048,.072,.078,32);h.push(Et);const rt=v(new Pt(Et,y));rt.position.y=j+.028,N.add(rt);const Ot=new Br(.036,.095,24);h.push(Ot);const pt=v(new Pt(Ot,g));pt.position.y=j+.105,N.add(pt);const P=j,b=new de;b.position.y=P,N.add(b);const G=24,$=Aa([[.955,-1.03],[.91,-.81],[.815,-.55],[.665,-.32],[.455,-.145],[.23,-.042],[.052,0]],34),et=(ut,At,Gt,Ht)=>{const kt=ut/(Math.PI*2)*G%1,Ut=kt<0?kt+1:kt,he=Math.sin(Ut*Math.PI),Jt=(1-Ht)*.026;return At*(1-Jt*he)},Z=(ut,At,Gt,Ht)=>{const kt=ut/(Math.PI*2)*G%1,Ut=kt<0?kt+1:kt;return .032*Math.sin(Ut*Math.PI)*Math.pow(1-Ht,3.2)},Tt=$a(1,s,a);Object.values(Tt).forEach(ut=>ut&&f.push(ut));const Q=nn({profile:$,radialFn:et,yOffsetFn:Z,segmentsU:G*4,phiStart:0,phiLength:Math.PI*2,closedLoop:!0,uvMode:"arclength"});h.push(Q);const lt=new we({color:"#ffffff",map:Tt.map,roughness:1,roughnessMap:Tt.roughnessMap,metalness:1,metalnessMap:Tt.metalnessMap,normalMap:Tt.normalMap,normalScale:new at(.75,.75),side:bn,envMapIntensity:.44});u.push(lt);const Bt=v(new Pt(Q,lt));b.add(Bt);const it=new we({color:"#251d17",roughness:.86,metalness:.03,normalMap:Tt.normalMap,normalScale:new at(.65,.65),side:ke,envMapIntensity:.22});u.push(it);const ft=v(new Pt(Q,it),!1);ft.scale.set(.994,.994,.994),b.add(ft);const wt=new de;b.add(wt);const Nt=[];for(let ut=$.length-1;ut>=0;ut-=3){const[At,Gt]=$[ut];Nt.push(new U(0,Gt-.008,Math.max(.03,At-.009)))}const[yt,Wt]=$[0];Nt.push(new U(0,Wt-.007,yt-.006));const{geometry:qt}=Mn(Nt,.0095,.0065,22,6);h.push(qt);const ae=[new U(0,Wt-.004,yt-.01),new U(0,Wt-.036,yt+.034)],{geometry:B}=Mn(ae,.0068,.0045,6,6);h.push(B);const gt=Math.floor($.length*.48),[q,K]=$[gt],vt=-1.26,xt=new U(0,vt,.046),Xt=new U(0,K-.012,q-.012),ce=new U().subVectors(Xt,xt),Ae=ce.length(),re=new ln(.0055,.0068,Ae,6),Fe=new U().addVectors(xt,Xt).multiplyScalar(.5),Dt=new es().setFromUnitVectors(new U(0,1,0),ce.clone().normalize());re.applyQuaternion(Dt),re.translate(Fe.x,Fe.y,Fe.z),h.push(re);for(let ut=0;ut<G;ut++){const At=ut/G*Math.PI*2,Gt=new de;Gt.rotation.y=At,Gt.add(new Pt(qt,m)),Gt.add(new Pt(B,M)),Gt.add(new Pt(re,m)),wt.add(Gt)}const $t=(ut,At,Gt)=>{const Ht=Vt.lerp(.046,q-.012,ut),kt=Vt.lerp(vt,K-.012,ut),Ut=[];for(let Jt=0;Jt<=G;Jt++){const Ze=Jt/G*Math.PI*2,Gn=Jt%2===0?.014:-.014;Ut.push(new U(Ht*Math.sin(Ze),kt+Gn,Ht*Math.cos(Ze)))}const he=new Xa(new Ga(Ut,!0),96,At,6,!0);h.push(he),wt.add(new Pt(he,Gt))};$t(.32,.0055,y),$t(.52,.0048,_),$t(.7,.0052,y);const ue=new de;ue.position.y=j+vt,N.add(ue);const ge=new ln(.052,.056,.13,24);h.push(ge),ue.add(v(new Pt(ge,m)));const xe=new ln(.057,.059,.068,28);h.push(xe),ue.add(v(new Pt(xe,y),!1));const ze=new xn(.058,.007,10,28);ze.rotateX(Math.PI*.5),h.push(ze);const Hn=new Pt(ze,_);Hn.position.y=.038;const ti=new Pt(ze,_);ti.position.y=-.038,ue.add(Hn,ti);const is=ja(1,a);Object.values(is).forEach(ut=>ut&&ut.dispose&&f.push(ut));const Mi=$.slice(2,$.length-4),ss=1.62,rs=nn({profile:Mi,radialFn:(ut,At,Gt,Ht)=>et(ut,At,Gt,Ht*.84+.06)+.011,yOffsetFn:(ut,At,Gt,Ht)=>Z(ut,At,Gt,Ht*.84+.06),segmentsU:76,phiStart:-ss,phiLength:ss*2,closedLoop:!1,uvMode:"arclength"});h.push(rs);const Gs={value:1},os=Za(is,Gs);u.push(os);const as=v(new Pt(rs,os));b.add(as);const Vs=[],Ws=[],Xs=[],T=G*4;for(let ut=0;ut<=T;ut++){const At=-Math.PI+ut/T*Math.PI*2.01,Gt=et(At,yt,Wt,0)+.004,Ht=Wt+Z(At,yt,Wt,0)+.008;Xs.push(new U(Gt*Math.sin(At),Ht,Gt*Math.cos(At)))}const{geometry:k,curve:X}=Mn(Xs,.0075,.0075,192,7);h.push(k);const Y=v(new Pt(k,y),!1);b.add(Y),Vs.push({mesh:Y,geometry:k,totalCount:k.index?k.index.count:k.attributes.position.count,curve:X});const z=[{th:-.58,vIdx:5,r:.028,delay:.34},{th:-.18,vIdx:11,r:.031,delay:.44},{th:.32,vIdx:14,r:.029,delay:.52},{th:.72,vIdx:8,r:.027,delay:.62},{th:.14,vIdx:4,r:.026,delay:.7}];for(const ut of z){const[At,Gt]=$[ut.vIdx],Ht=ut.vIdx/($.length-1),kt=et(ut.th,At,Gt,Ht)+.024,Ut=Gt+Z(ut.th,At,Gt,Ht),he=new Kn(ut.r,14,12);h.push(he);const Jt=v(new Pt(he,A),!1);Jt.position.set(kt*Math.sin(ut.th),Ut,kt*Math.cos(ut.th)),b.add(Jt),Ws.push({mesh:Jt,delay:ut.delay})}const ot=.42,{shadowMesh:Mt,shadowGeo:Rt,shadowMat:Lt}=Ja(o,[2.32,1.44],ot);return h.push(Rt),u.push(Lt),l.add(Mt),{storyIndex:1,root:l,spinGroup:c,bodyGroup:d,capGroup:b,collarMesh:rt,embroideryMesh:as,shadowMesh:Mt,shadowBaseX:ot,pickTargets:p,baseCapY:P,usesCustomStage:!0,setStageProgress:ut=>{const At=Vt.clamp(ut,0,1),Gt=Vt.lerp(.24,1,At),Ht=Vt.lerp(1.2,1,At);b.scale.set(Gt,Ht,Gt),b.position.y=P,ue.position.y=Vt.lerp(j-1.54,j+vt,At)},setRevealProgress:ut=>{const At=Vt.clamp(ut,0,1);Gs.value=At,os.opacity=Vt.smoothstep(At,0,.14),as.visible=At>.02;const Gt=Vt.smoothstep(At,.06,.94);for(const Ht of Vs){const kt=Math.floor(Ht.totalCount*Gt);Ht.geometry.setDrawRange(0,kt-kt%3),Ht.mesh.visible=kt>=3}for(const Ht of Ws){const kt=Vt.smoothstep(At,Ht.delay*.72,Math.min(1,Ht.delay*.72+.28)),Ut=kt<1?kt*(1+.14*Math.sin(kt*Math.PI)):1;Ht.mesh.scale.setScalar(Math.max(.001,Ut)),Ht.mesh.visible=kt>.01}},dispose:()=>{h.forEach(ut=>ut.dispose()),u.forEach(ut=>ut.dispose()),f.forEach(ut=>ut.dispose())}}}function Lg(s,t){const{lacquerMicroTex:n,goldCollarTex:i,braidedCordTex:r,shadowTex:o,maxAnisotropy:a}=t,l=new de;l.name="vessel-2-shoushan-stone-seal";const c=new de;l.add(c);const d=new de;c.add(d);const h=[],u=[],f=[],p=[],v=(Dt,$t=!0)=>(Dt.userData.vesselIndex=2,$t&&p.push(Dt),Dt),g=new we({color:"#1b1414",roughness:.8,metalness:.04,normalMap:n.normalMap,normalScale:new at(.18,.18),envMapIntensity:.28}),m=new we({color:"#212227",roughness:1,roughnessMap:n.roughnessMap,metalness:.02,normalMap:n.normalMap,normalScale:new at(.16,.16),envMapIntensity:.24}),M=new we({color:"#e5c97c",map:i.map,roughness:.36,metalness:.78,normalMap:i.normalMap,normalScale:new at(.6,.6),envMapIntensity:.82}),y=new we({color:"#6338be",roughness:.74,metalness:.08,normalMap:r.normalMap,normalScale:new at(.85,.85),envMapIntensity:.3}),_=new we({color:"#c9a650",roughness:.56,metalness:.52,normalMap:r.normalMap,normalScale:new at(.95,.95),envMapIntensity:.55}),w=new Ya({color:"#f3f0f8",roughness:.22,metalness:.02,clearcoat:.55,clearcoatRoughness:.16,envMapIntensity:.65});u.push(g,m,M,y,_,w);const A=new de;d.add(A);const C=nn({profile:[[.61,.34],[.655,.362],[.682,.402],[.665,.438],[.602,.452],[.598,.492],[.578,.502]],radialFn:(Dt,$t)=>yr(Dt,$t,.15),segmentsU:112,closedLoop:!0,capBottom:!0,capTop:!0});h.push(C),A.add(v(new Pt(C,g)));const S=nn({profile:[[.676,.398],[.686,.405],[.676,.412]],radialFn:(Dt,$t)=>yr(Dt,$t,.15),segmentsU:96,closedLoop:!0});h.push(S),A.add(v(new Pt(S,M),!1));const x=new Rr;x.moveTo(-.08,0),x.lineTo(.085,0),x.bezierCurveTo(.11,.06,.075,.14,.115,.24),x.bezierCurveTo(.14,.3,.125,.35,.095,.365),x.lineTo(-.115,.365),x.bezierCurveTo(-.105,.24,-.055,.14,-.085,.045),x.closePath();const R=new Cs(x,{depth:.145,bevelEnabled:!0,bevelThickness:.018,bevelSize:.014,bevelSegments:3,curveSegments:16});R.translate(0,0,-.0725),h.push(R);const D=[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75];for(const Dt of D){const $t=v(new Pt(R,g)),ue=.69;$t.position.set(Math.sin(Dt)*ue,0,Math.cos(Dt)*ue),$t.rotation.y=Dt-Math.PI*.5,A.add($t)}const L=new Rr;L.moveTo(-.46,.36),L.lineTo(.46,.36),L.lineTo(.46,.17),L.bezierCurveTo(.32,.19,.24,.275,.11,.265),L.quadraticCurveTo(0,.235,-.11,.265),L.bezierCurveTo(-.24,.275,-.32,.19,-.46,.17),L.closePath();const N=new Cs(L,{depth:.068,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:2,curveSegments:16});N.translate(0,0,-.034),h.push(N);const F=[{x:0,z:.565,ry:0},{x:0,z:-.565,ry:Math.PI},{x:.565,z:0,ry:Math.PI*.5},{x:-.565,z:0,ry:-Math.PI*.5}];for(const Dt of F){const $t=v(new Pt(N,g));$t.position.set(Dt.x,0,Dt.z),$t.rotation.y=Dt.ry,A.add($t)}const O=[[.482,.492],[.514,.532],[.518,.68],[.518,1.22],[.518,1.78],[.512,1.895],[.478,1.936],[.455,1.942]],W=(Dt,$t)=>yr(Dt,$t,.13),H=$a(2,s,a);Object.values(H).forEach(Dt=>Dt&&f.push(Dt));const j=nn({profile:O,radialFn:W,segmentsU:128,closedLoop:!0,uvMode:"height",capBottom:!0,capTop:!0});h.push(j);const ct=new we({color:"#ffffff",map:H.map,roughness:1,roughnessMap:H.roughnessMap,metalness:1,metalnessMap:H.metalnessMap,normalMap:H.normalMap,normalScale:new at(.55,.55),envMapIntensity:.44});u.push(ct);const dt=v(new Pt(j,ct));d.add(dt);const _t=Dt=>{const $t=nn({profile:[[.519,Dt-.008],[.525,Dt],[.519,Dt+.008]],radialFn:W,segmentsU:112,closedLoop:!0});return h.push($t),v(new Pt($t,M),!1)},Ft=_t(1.755),V=_t(.655);d.add(Ft,V);const J=1.938,mt=new de;mt.position.y=J,d.add(mt);const ht=nn({profile:[[.415,0],[.41,.036],[.372,.062],[.355,.068]],radialFn:(Dt,$t)=>yr(Dt,$t,.16),segmentsU:96,closedLoop:!0,capBottom:!0,capTop:!0});h.push(ht),mt.add(v(new Pt(ht,m)));const bt=new Rr;bt.moveTo(-.36,.04),bt.bezierCurveTo(-.42,.14,-.39,.28,-.29,.35),bt.bezierCurveTo(-.22,.39,-.18,.44,-.1,.49),bt.bezierCurveTo(-.04,.535,.04,.535,.1,.49),bt.bezierCurveTo(.18,.44,.22,.39,.29,.35),bt.bezierCurveTo(.39,.28,.42,.14,.36,.04),bt.closePath();const Zt=new Ma;Zt.absellipse(0,.215,.135,.115,0,Math.PI*2,!0,0),bt.holes.push(Zt);const Ct=new Cs(bt,{depth:.23,bevelEnabled:!0,bevelThickness:.032,bevelSize:.024,bevelSegments:4,curveSegments:28});Ct.translate(0,0,-.115),h.push(Ct),mt.add(v(new Pt(Ct,m)));const Qt=[new U(-.34,.1,.138),new U(-.33,.23,.148),new U(-.23,.31,.145),new U(-.15,.25,.142)],{geometry:nt}=Mn(Qt,.024,.015,24,8);h.push(nt);for(const Dt of[1,-1])for(const $t of[1,-1]){const ue=v(new Pt(nt,m),!1);ue.scale.set(Dt,1,$t),mt.add(ue)}const tt=new Kn(.036,18,14);h.push(tt);const I=v(new Pt(tt,M),!1);I.position.set(0,.415,.132);const It=v(new Pt(tt,M),!1);It.position.set(0,.415,-.132),mt.add(I,It);const st=[new U(-.13,.485,0),new U(0,.542,0),new U(.13,.485,0)],{geometry:Et}=Mn(st,.011,.011,20,8);h.push(Et),mt.add(v(new Pt(Et,M),!1));const rt=new de;d.add(rt);const Ot=[],pt=[],P=[new U(.32,2.06,.14),new U(.39,2.1,0),new U(.24,2.13,-.15),new U(.08,2.14,-.12),new U(.06,2.14,.02),new U(.22,2.1,.2),new U(.47,1.98,.37),new U(.565,1.84,.46),new U(.585,1.58,.465)],{geometry:b,curve:G}=Mn(P,.014,.0135,104,8);h.push(b);const $=v(new Pt(b,y),!1);rt.add($),Ot.push({mesh:$,geometry:b,totalCount:b.index?b.index.count:b.attributes.position.count,curve:G});const et=[new U(.33,2.08,.13),new U(.38,2.13,-.02),new U(.22,2.15,-.14),new U(.09,2.13,-.09),new U(.09,2.15,.05),new U(.25,2.08,.22),new U(.49,1.95,.35),new U(.58,1.8,.43),new U(.585,1.58,.465)],{geometry:Z,curve:Tt}=Mn(et,.0095,.0095,96,7);h.push(Z);const Q=v(new Pt(Z,_),!1);rt.add(Q),Ot.push({mesh:Q,geometry:Z,totalCount:Z.index?Z.index.count:Z.attributes.position.count,curve:Tt});const lt=new U(.585,1.565,.465),Bt=new de;Bt.position.copy(lt),rt.add(Bt);const it=new Kn(.036,16,12);h.push(it),Bt.add(new Pt(it,M));const ft=new ln(.022,.034,.052,16);h.push(ft);const wt=new Pt(ft,M);wt.position.y=-.044,Bt.add(wt);const Nt=[[0,0,.56,y,.015],[.024,.018,.52,y,.011],[-.022,.02,.54,_,.009],[.02,-.022,.5,y,.011],[-.02,-.018,.51,y,.011],[.032,-.004,.47,_,.0085],[-.004,.03,.49,y,.01]];for(const[Dt,$t,ue,ge,xe]of Nt){const ze=[new U(Dt*.45,-.06,$t*.45),new U(Dt*1.15,-.06-ue*.45,$t*1.15),new U(Dt*1.55+.012,-.06-ue,$t*1.45)],{geometry:Hn}=Mn(ze,xe,xe*.55,18,6);h.push(Hn),Bt.add(v(new Pt(Hn,ge),!1))}const yt=(Dt,$t,ue)=>{const ge=new Kn($t,14,12);h.push(ge);const xe=v(new Pt(ge,w),!1);xe.position.copy(Dt),rt.add(xe),pt.push({mesh:xe,delay:ue})};yt(new U(.555,1.62,.49),.027,.42),yt(new U(.615,1.55,.43),.024,.54),yt(new U(.49,1.94,.39),.026,.36);const Wt=ja(2,a);Object.values(Wt).forEach(Dt=>Dt&&Dt.dispose&&f.push(Dt));const qt=[[.518,.672],[.518,1.21],[.518,1.738]],ae=1.66,B=nn({profile:qt,radialFn:(Dt,$t)=>W(Dt,$t)+.01,segmentsU:96,phiStart:-ae,phiLength:ae*2,closedLoop:!1,uvMode:"arclength"});h.push(B);const gt={value:1},q=Za(Wt,gt);u.push(q);const K=v(new Pt(B,q));d.add(K);const vt=.46,{shadowMesh:xt,shadowGeo:Xt,shadowMat:ce}=Ja(o,[2.48,1.56],vt);return h.push(Xt),u.push(ce),l.add(xt),{storyIndex:2,root:l,spinGroup:c,bodyGroup:d,capGroup:mt,collarMesh:Ft,embroideryMesh:K,shadowMesh:xt,shadowBaseX:vt,pickTargets:p,baseCapY:J,usesCustomStage:!0,setStageProgress:Dt=>{const $t=Vt.clamp(Dt,0,1);mt.position.y=J+(1-$t)*.62;const ue=Vt.smoothstep($t,.25,.92);for(const xe of Ot){const ze=Math.floor(xe.totalCount*ue);xe.geometry.setDrawRange(0,ze-ze%3),xe.mesh.visible=ze>=3}const ge=Vt.smoothstep($t,.68,1);Bt.scale.setScalar(Math.max(.001,ge)),Bt.visible=ge>.01},setRevealProgress:Dt=>{const $t=Vt.clamp(Dt,0,1);gt.value=$t;const ue=Vt.smoothstep($t,0,.24);q.opacity=ue,K.visible=ue>.01;for(const ge of pt){const xe=Vt.smoothstep($t,ge.delay*.72,Math.min(1,ge.delay*.72+.28)),ze=xe<1?xe*(1+.14*Math.sin(xe*Math.PI)):1;ge.mesh.scale.setScalar(Math.max(.001,ze)),ge.mesh.visible=xe>.01}},dispose:()=>{h.forEach(Dt=>Dt.dispose()),u.forEach(Dt=>Dt.dispose()),f.forEach(Dt=>Dt.dispose())}}}function Dg(s,t,e){return s===0?Pg(t,e):s===1?Ig(t,e):Lg(t,e)}const _n=[-.12,.02,-.26],rc=["#d83a3e","#8db898","#8e7ce0"],gs=new ie("#ead9c3");function oc(s){const t=Vt.clamp(s,0,1);return 1-Math.pow(1-t,5)}function xr(s){const t=Vt.clamp(s,0,1);return 1-Math.pow(1-t,3)}class Ug{constructor({container:t,stories:e=[],reducedMotion:n=!1,screenshotMode:i=!1,onSelectVessel:r=null,onHoverVessel:o=null,onRotateVessel:a=null}={}){this.container=t||null,this.stories=e,this.reducedMotion=!!n,this.screenshotMode=!!i,this.onSelectVessel=r,this.onHoverVessel=o,this.onRotateVessel=a,this.mode="shelf",this.activeStory=0,this.isActive=!0,this.disposed=!1,this.parallaxTarget={x:0,y:0},this.parallaxCurrent={x:0,y:0},this.entranceMode="auto",this.entranceStarted=!1,this.entranceElapsed=0,this.entranceDone=!1,this.entranceDuration=1.85,this.entranceProgress=1,this.detailSlideMode="auto",this.detailSlideProgress=1,this.detailIntro=1,this.vesselStates=[0,1,2].map(l=>({angleY:_n[l],targetAngleY:null,velY:0,tiltX:0,targetTiltX:0,hover:0,scale:1,posX:0,posY:0,posZ:0,bodyOffsetY:0,capOffsetY:0,reveal:1,shadowOpacity:.9,shadowScale:1,shadowShiftX:0})),this.raycaster=new Uu,this.pointerNdc=new at,this.hoveredIndex=-1,this._rotateTickAccum=0,this.dragState={active:!1,pointerId:null,vesselIndex:-1,startX:0,startY:0,lastX:0,lastY:0,totalDist:0,moved:!1},this.viewportWidth=1280,this.viewportHeight=720,this._detailVisHalfW=3.2,this._initRenderer(),this._initScene(),this._initVessels(),this._bindEvents(),this.container&&this.attachTo(this.container),this.triggerEntrance({immediate:!0}),this.entranceStarted=!1,this._lastTime=performance.now(),this._rafId=null,this._renderOneFrame(),this._startLoop()}_initRenderer(){this.renderer=new _g({antialias:!0,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Ce,this.renderer.toneMapping=Cc,this.renderer.toneMappingExposure=1.12,this.renderer.setClearColor(0,0);const t=this.renderer.domElement;t.style.width="100%",t.style.height="100%",t.style.display="block",t.style.touchAction="pan-y",t.style.userSelect="none",t.style.webkitUserSelect="none",t.setAttribute("aria-label","3D 福州非遗三宝雕塑展示舞台：脱胎葫芦漆瓶、半展油纸伞与寿山石方印")}_initScene(){this.scene=new jd,this.camera=new cn(30,16/9,.1,60),this.cameraBasePos=new U(0,1.56,8.8),this.cameraLookTarget=new U(0,1.18,0),this.camera.position.copy(this.cameraBasePos),this.camera.lookAt(this.cameraLookTarget),this.envRenderTarget=Tg(this.renderer),this.scene.environment=this.envRenderTarget.texture,this.hemiLight=new Pu("#f2eee8","#8a7a66",.92),this.scene.add(this.hemiLight),this.keyLight=new ps("#fff7eb",2.05),this.keyLight.position.set(-5.4,6.2,4.8),this.scene.add(this.keyLight),this.topLight=new ps("#f4f2ee",.85),this.topLight.position.set(-.6,8,2.6),this.scene.add(this.topLight),this.rightRimLight=new ps("#d8dfe8",.95),this.rightRimLight.position.set(5.8,3.2,-3.6),this.scene.add(this.rightRimLight),this.storyRimColorCurrent=gs.clone(),this.storyRimColorTarget=gs.clone(),this.storyRimLight=new ps(this.storyRimColorCurrent,.9),this.storyRimLight.position.set(-5,2.5,-4.4),this.scene.add(this.storyRimLight),this.fillLight=new ps("#faf4ec",.88),this.fillLight.position.set(1.6,1.3,6.4),this.scene.add(this.fillLight)}_initVessels(){const t=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.sharedResources={lacquerMicroTex:xg(),goldCollarTex:Mg(),braidedCordTex:Sg(),shadowTex:Ag(),maxAnisotropy:t},this.stageGroup=new de,this.scene.add(this.stageGroup),this.vessels=[0,1,2].map(e=>{const n=this.stories[e]||{number:String(e+1).padStart(2,"0"),sealCn:["壹","贰","叁"][e]},i=Dg(e,n,this.sharedResources);return this.stageGroup.add(i.root),i})}_bindEvents(){const t=this.renderer.domElement;this._onPointerDown=e=>{if(this.disposed||e.button!==0)return;const n=this.hitTestIndex(e.clientX,e.clientY);if(n===-1)return;this.dragState.active=!0,this.dragState.pointerId=e.pointerId,this.dragState.vesselIndex=n,this.dragState.startX=e.clientX,this.dragState.startY=e.clientY,this.dragState.lastX=e.clientX,this.dragState.lastY=e.clientY,this.dragState.totalDist=0,this.dragState.moved=!1;const i=this.vesselStates[n];i.targetAngleY=null,i.velY=0;try{t.setPointerCapture(e.pointerId)}catch{}t.style.cursor="grabbing"},this._onPointerMove=e=>{if(this.disposed)return;if(this.dragState.active&&e.pointerId===this.dragState.pointerId){const i=e.clientX-this.dragState.lastX,r=e.clientY-this.dragState.lastY;this.dragState.lastX=e.clientX,this.dragState.lastY=e.clientY,this.dragState.totalDist+=Math.hypot(i,r),this.dragState.totalDist>=6&&(this.dragState.moved=!0);const o=this.dragState.vesselIndex,a=this.vesselStates[o],l=this.mode==="detail"?.0105:.0125,c=i*l;a.angleY+=c,a.velY=Vt.lerp(a.velY,c*55,.45),a.targetTiltX=Vt.clamp(a.targetTiltX+r*.0022,-.16,.16),this._rotateTickAccum+=Math.abs(c),this._rotateTickAccum>=.14&&(this._rotateTickAccum=0,this.onRotateVessel&&this.onRotateVessel(o,a.angleY,a.velY)),this.isActive||this._renderOneFrame();return}const n=this.hitTestIndex(e.clientX,e.clientY);n!==this.hoveredIndex&&(this.hoveredIndex=n,this.onHoverVessel&&this.onHoverVessel(n===-1?null:n)),t.style.cursor=n!==-1?"grab":""},this._onPointerUp=e=>{if(this.disposed||!this.dragState.active||e.pointerId!==this.dragState.pointerId)return;const n=this.dragState.vesselIndex,i=this.dragState.totalDist<6,r=this.vesselStates[n];r.targetTiltX=0,this.dragState.active=!1,this.dragState.pointerId=null,this.dragState.vesselIndex=-1;try{t.releasePointerCapture(e.pointerId)}catch{}const o=this.hitTestIndex(e.clientX,e.clientY);t.style.cursor=o!==-1?"grab":"",i&&this.mode==="shelf"&&n>=0&&this.onSelectVessel&&this.onSelectVessel(n)},this._onPointerLeave=()=>{this.disposed||this.dragState.active||(this.hoveredIndex!==-1&&(this.hoveredIndex=-1,this.onHoverVessel&&this.onHoverVessel(null)),t.style.cursor="")},t.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("pointercancel",this._onPointerUp),t.addEventListener("pointerleave",this._onPointerLeave),this._onWindowResize=()=>this.resize(),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(()=>this.resize()))}attachTo(t){this.disposed||!t||(this._resizeObserver&&this.container&&this.container!==t&&this._resizeObserver.unobserve(this.container),this.container=t,this.renderer.domElement.parentElement!==t&&t.appendChild(this.renderer.domElement),this._resizeObserver&&this._resizeObserver.observe(t),this.resize(),this._renderOneFrame())}setMode(t,e=this.activeStory,{immediate:n=!1}={}){if(this.disposed)return;const i=t==="detail"?"detail":"shelf",r=Vt.clamp(e??0,0,2);if(this.mode=i,this.activeStory=r,this.hoveredIndex=-1,this.dragState.active=!1,this.renderer.domElement.style.cursor="",i==="detail"){const o=this.vesselStates[r];o.reveal=1,o.bodyOffsetY=0,o.capOffsetY=0,this.vessels[r].setStageProgress?.(1),this.vessels[r].setRevealProgress(1);const a=this.stories[r]?.theme?.rimLight||rc[r];this.storyRimColorTarget.set(a),this.detailSlideMode="auto",n||this.reducedMotion||this.screenshotMode?(this.detailIntro=1,this.detailSlideProgress=1,o.angleY=_n[r],o.targetAngleY=null,o.velY=0,this.storyRimColorCurrent.copy(this.storyRimColorTarget),this.storyRimLight.color.copy(this.storyRimColorCurrent)):(this.detailIntro=0,this.detailSlideProgress=0,o.angleY=_n[r]-.45,o.targetAngleY=_n[r],o.velY=0)}else this.storyRimColorTarget.copy(gs),(n||this.reducedMotion)&&(this.storyRimColorCurrent.copy(gs),this.storyRimLight.color.copy(gs));this._applyLayout(!0),this._renderOneFrame()}setActiveStory(t,{immediate:e=!1}={}){if(this.disposed)return;const n=Vt.clamp(t??0,0,2);this.activeStory=n;const i=this.stories[n]?.theme?.rimLight||rc[n];this.mode==="detail"&&this.storyRimColorTarget.set(i);const r=this.vesselStates[n];r.reveal=1,r.bodyOffsetY=0,r.capOffsetY=0,this.vessels[n].setStageProgress?.(1),this.vessels[n].setRevealProgress(1),e||this.reducedMotion||this.screenshotMode?(this.detailIntro=1,this.detailSlideProgress=1,r.angleY=_n[n],r.targetAngleY=null,r.velY=0,this.mode==="detail"&&(this.storyRimColorCurrent.copy(this.storyRimColorTarget),this.storyRimLight.color.copy(this.storyRimColorCurrent))):this.mode==="detail"&&(this.detailIntro=0,this.detailSlideProgress=1,r.angleY=_n[n]-.56,r.targetAngleY=_n[n],r.velY=0),this._applyLayout(!0),this._renderOneFrame()}setEntranceProgress(t){if(this.disposed)return;const e=this.reducedMotion?1:Vt.clamp(t,0,1);this.entranceMode="scrub",this.entranceStarted=!0,this.entranceProgress=e,this.entranceDone=e>=.999,this._applyEntranceAtProgress(e),this._syncVesselTransforms(.016),this._renderOneFrame()}setDetailSlideProgress(t){this.disposed||(this.detailSlideMode="scrub",this.detailSlideProgress=this.reducedMotion||this.screenshotMode?1:Vt.clamp(t,0,1),this.detailIntro=1,this._syncVesselTransforms(.016),this._renderOneFrame())}triggerEntrance({immediate:t=!1}={}){if(!this.disposed){if(this.entranceMode="auto",t||this.reducedMotion||this.screenshotMode){this.entranceStarted=!0,this.entranceDone=!0,this.entranceElapsed=this.entranceDuration,this.entranceProgress=1,this._applyEntranceAtProgress(1);for(let e=0;e<3;e++)this.vesselStates[e].angleY=_n[e],this.vesselStates[e].velY=0;this._applyLayout(!0),this._renderOneFrame();return}this.entranceStarted=!0,this.entranceDone=!1,this.entranceElapsed=0,this.entranceProgress=0,this._applyEntranceAtProgress(0);for(let e=0;e<3;e++)this.vesselStates[e].angleY=_n[e]-.16,this.vesselStates[e].targetAngleY=_n[e],this.vesselStates[e].velY=0;this._applyLayout(!0),this._renderOneFrame()}}setParallax(t,e){this.parallaxTarget.x=Vt.clamp(t||0,-1,1),this.parallaxTarget.y=Vt.clamp(e||0,-1,1)}setVesselAngle(t,e){const n=Vt.clamp(t??0,0,2),i=this.vesselStates[n];i.angleY=e,i.targetAngleY=null,i.velY=0,this._syncVesselTransforms(.016),this._renderOneFrame()}setActive(t){const e=!!t;this.isActive!==e&&(this.isActive=e,e&&!this.disposed?(this._lastTime=performance.now(),this._startLoop()):!e&&this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null))}setReducedMotion(t){this.reducedMotion=!!t,this.reducedMotion&&this.triggerEntrance({immediate:!0})}hitTest(t,e){return this.hitTestIndex(t,e)!==-1}hitTestIndex(t,e){if(this.disposed||!this.renderer?.domElement)return-1;const n=this.renderer.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0||t<n.left||t>n.right||e<n.top||e>n.bottom)return-1;this.pointerNdc.x=(t-n.left)/n.width*2-1,this.pointerNdc.y=-((e-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const i=this.mode==="detail"?this.vessels[this.activeStory].pickTargets:this.vessels.flatMap(a=>a.pickTargets),r=this.raycaster.intersectObjects(i,!1);if(!r.length)return-1;const o=r[0].object.userData.vesselIndex;return typeof o=="number"?o:-1}resize(){if(this.disposed||!this.container)return;const t=this.container.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.viewportWidth=e,this.viewportHeight=n,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this._applyLayout(!0),this._renderOneFrame()}dispose(){if(this.disposed)return;this.disposed=!0,this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null);const t=this.renderer.domElement;t.removeEventListener("pointerdown",this._onPointerDown),t.removeEventListener("pointerleave",this._onPointerLeave),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("pointercancel",this._onPointerUp),window.removeEventListener("resize",this._onWindowResize),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this.vessels.forEach(e=>e.dispose()),this.sharedResources.lacquerMicroTex.normalMap.dispose(),this.sharedResources.lacquerMicroTex.roughnessMap.dispose(),this.sharedResources.goldCollarTex.map.dispose(),this.sharedResources.goldCollarTex.roughnessMap.dispose(),this.sharedResources.goldCollarTex.normalMap.dispose(),this.sharedResources.braidedCordTex.normalMap.dispose(),this.sharedResources.shadowTex.dispose(),this.envRenderTarget&&(this.envRenderTarget.dispose(),this.envRenderTarget=null),this.renderer.dispose(),t.parentElement&&t.parentElement.removeChild(t)}_applyEntranceAtProgress(t){const e=[[.16,.36],[.26,.4],[.2,.36]];for(let n=0;n<3;n++){const i=this.vesselStates[n],r=n*.06,o=Vt.clamp((t-r)/(1-.12),0,1),a=oc(Vt.clamp(o/.42,0,1));i.bodyOffsetY=(1-a)*3.05,i.shadowOpacity=Vt.lerp(.24,.9,a),i.shadowScale=Vt.lerp(1.22,1,a),i.shadowShiftX=(1-a)*.35;const[l,c]=e[n],d=Vt.clamp((o-l)/c,0,1),h=n===1?xr(d):oc(d);i.capOffsetY=(1-h)*1.15,this.vessels[n].setStageProgress?.(h);const u=Vt.clamp((o-.45)/.55,0,1),f=u*u*(3-2*u);i.reveal=f,this.vessels[n].setRevealProgress(f)}}_applyLayout(t=!1){const e=this.viewportWidth,n=this.viewportHeight,i=e/Math.max(1,n),r=Vt.degToRad(this.camera.fov),o=Math.tan(r*.5);if(this.mode==="shelf"){const a=i<1.05?2.15:2.68,l=a*2+2.45,d=2.54/(2*.575*o),h=l/(2*.8*o*i),u=Math.max(8.2,d,h),f=u*o,p=f*i,v=Vt.clamp(p*.58,a,3.85),g=f*.68;this.cameraBasePos.set(0,g+.46,u),this.cameraLookTarget.set(0,g,0),this.hemiLight.intensity=.96,this.keyLight.intensity=2.15,this.topLight.intensity=.85,this.rightRimLight.intensity=.92,this.storyRimLight.intensity=.82,this.fillLight.intensity=.92;for(let m=0;m<3;m++){const M=this.vessels[m],y=this.vesselStates[m];M.root.visible=!0,M.shadowMesh.visible=!0;const _=(m-1)*v,w=0,A=m===1?.05:0,E=1;t&&(y.posX=_,y.posY=w,y.posZ=A,y.scale=E)}}else{const a=e<=780,c=2.54/(2*(a?.66:.55)*o),d=a?2.5/(2*.74*o*i):0,h=Math.max(c,d,a?7:8.65),f=h*o*i;this._detailVisHalfW=f;const p=xr(this.detailSlideProgress),v=a?0:Vt.lerp(f*.04,f*.44,p),g=0,m=1,M=a?1.24:1.26;this.cameraBasePos.set(0,M+.24,h),this.cameraLookTarget.set(0,M,0),this.hemiLight.intensity=.72,this.keyLight.intensity=1.92,this.topLight.intensity=.78,this.rightRimLight.intensity=1.12,this.storyRimLight.intensity=1.65,this.fillLight.intensity=.74;for(let y=0;y<3;y++){const _=this.vessels[y],w=this.vesselStates[y],A=y===this.activeStory;_.root.visible=A,_.shadowMesh.visible=!1,A&&t&&(w.posX=v,w.posY=g,w.posZ=0,w.scale=m)}}t&&this._syncVesselTransforms(.016)}_updateEntrance(t){if(this.entranceMode!=="auto"||!this.entranceStarted||this.entranceDone)return;this.entranceElapsed+=t;const e=Vt.clamp(this.entranceElapsed/this.entranceDuration,0,1);this.entranceProgress=e,this._applyEntranceAtProgress(e),e>=1&&(this.entranceDone=!0)}_syncVesselTransforms(t){const e=1-Math.exp(-t*9.5),n=performance.now()*.001;if(this.storyRimColorCurrent.lerp(this.storyRimColorTarget,1-Math.exp(-t*5)),this.storyRimLight.color.copy(this.storyRimColorCurrent),this.mode==="detail"){this.detailIntro<1&&(this.detailIntro=Math.min(1,this.detailIntro+t*1.9)),this.detailSlideMode==="auto"&&this.detailSlideProgress<1&&(this.detailSlideProgress=Math.min(1,this.detailSlideProgress+t*1.35));const l=this.viewportWidth<=780,c=xr(this.detailSlideProgress),d=l?0:Vt.lerp(this._detailVisHalfW*.04,this._detailVisHalfW*.44,c);this.vesselStates[this.activeStory].posX=d}const i=xr(this.detailIntro);for(let l=0;l<3;l++){const c=this.vessels[l],d=this.vesselStates[l];if(!(this.dragState.active&&this.dragState.vesselIndex===l))if(d.targetAngleY!==null){const w=d.targetAngleY-d.angleY;Math.abs(w)<.002?(d.angleY=d.targetAngleY,d.targetAngleY=null):d.angleY+=w*(1-Math.exp(-t*6.5))}else Math.abs(d.velY)>5e-4?(d.angleY+=d.velY*t,d.velY*=Math.exp(-t*4.2)):d.velY=0;const f=this.mode==="shelf"&&this.hoveredIndex===l&&!this.reducedMotion&&!this.screenshotMode?1:0;d.hover+=(f-d.hover)*e,d.tiltX+=(d.targetTiltX-d.tiltX)*e;const p=this.mode==="detail"&&!this.reducedMotion&&!this.screenshotMode?Math.sin(n*1.1+l)*.018:0,v=this.mode==="detail"?(1-i)*-.16:0,g=d.hover*.06;c.root.position.set(d.posX,d.posY,d.posZ);const m=d.scale*(1+d.hover*.025);c.root.scale.setScalar(m),c.spinGroup.position.y=d.bodyOffsetY+g+p+v,c.spinGroup.rotation.y=d.angleY,c.spinGroup.rotation.x=d.tiltX+d.hover*.02,c.usesCustomStage||(c.capGroup.position.y=c.baseCapY+d.capOffsetY);const M=Math.max(0,d.bodyOffsetY+g),y=Vt.clamp(1-M*.24,.22,1),_=1+M*.12;c.shadowMesh.material.opacity=d.shadowOpacity*y,c.shadowMesh.scale.setScalar(d.shadowScale*_),c.shadowMesh.position.x=c.shadowBaseX+d.shadowShiftX+M*.14}const r=this.reducedMotion||this.screenshotMode?0:1;this.parallaxCurrent.x+=(this.parallaxTarget.x*r-this.parallaxCurrent.x)*e,this.parallaxCurrent.y+=(this.parallaxTarget.y*r-this.parallaxCurrent.y)*e;const o=this.parallaxCurrent.x*(this.mode==="detail"?.2:.26),a=this.parallaxCurrent.y*(this.mode==="detail"?.12:.16);this.camera.position.set(this.cameraBasePos.x+o,this.cameraBasePos.y-a,this.cameraBasePos.z),this.camera.lookAt(this.cameraLookTarget)}_renderOneFrame(){this.disposed||this.renderer.render(this.scene,this.camera)}_startLoop(){if(this._rafId!==null||this.disposed)return;const t=e=>{if(this.disposed||!this.isActive){this._rafId=null;return}const n=Math.min(.05,Math.max(.001,(e-this._lastTime)*.001));this._lastTime=e,this._updateEntrance(n),this._syncVesselTransforms(n),this.renderer.render(this.scene,this.camera),this._rafId=requestAnimationFrame(t)};this._rafId=requestAnimationFrame(t)}}const wn={0:{key:"crimson",name:"坊巷红焙 · RED SILENCE",base:"#1d0609",vignette:"#0f0204",glow:"#300b10",warpLight:"rgba(128, 38, 46, 0.14)",weftLight:"rgba(104, 28, 36, 0.12)",threadShadow:"rgba(6, 1, 2, 0.36)",holeColor:"rgba(4, 0, 1, 0.52)",accent:"#d62828",cursorRing:"rgba(226, 66, 66, 0.88)",cursorText:"#f6ede4"},1:{key:"forest",name:"烟山雨窨 · AFTER RAIN",base:"#071610",vignette:"#030b08",glow:"#0f2a1f",warpLight:"rgba(68, 122, 95, 0.14)",weftLight:"rgba(54, 102, 78, 0.12)",threadShadow:"rgba(1, 7, 4, 0.38)",holeColor:"rgba(1, 5, 3, 0.52)",accent:"#c9dcc2",cursorRing:"rgba(218, 86, 86, 0.84)",cursorText:"#f2f5ee"},2:{key:"indigo",name:"双杭夜炭 · NIGHT THREAD",base:"#080a1c",vignette:"#040510",glow:"#14193f",warpLight:"rgba(78, 88, 166, 0.15)",weftLight:"rgba(60, 70, 142, 0.12)",threadShadow:"rgba(2, 3, 10, 0.40)",holeColor:"rgba(1, 2, 8, 0.54)",accent:"#9b87f5",cursorRing:"rgba(214, 92, 122, 0.86)",cursorText:"#f2f0fa"},crimson:null,forest:null,indigo:null,warm:{key:"warm",name:"Warm Raw Linen",base:"#f3ede2",vignette:"#e4dac7",glow:"#faf6ee",warpLight:"rgba(255, 253, 248, 0.52)",weftLight:"rgba(214, 202, 182, 0.30)",threadShadow:"rgba(138, 124, 102, 0.17)",holeColor:"rgba(122, 108, 88, 0.20)",accent:"#c92228",cursorRing:"rgba(201, 34, 40, 0.82)",cursorText:"#261e1a"},charcoal:{key:"charcoal",name:"Deep Charcoal Linen",base:"#0d0d0f",vignette:"#060607",glow:"#1a191c",warpLight:"rgba(84, 80, 76, 0.13)",weftLight:"rgba(70, 67, 64, 0.11)",threadShadow:"rgba(0, 0, 0, 0.44)",holeColor:"rgba(0, 0, 0, 0.54)",accent:"#c92228",cursorRing:"rgba(214, 48, 48, 0.85)",cursorText:"#f5efe6"}};wn.crimson=wn[0];wn.forest=wn[1];wn.indigo=wn[2];function fh(s=0){return s&&typeof s=="object"&&s.base?s:wn[s]||wn[0]}function mi(s=1337){let t=s>>>0;return function(){t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ac(s,t=42){let e=Math.imul((s|0)^(t|0),668265261);return e=(e^e>>>15)>>>0,e=Math.imul(e,2246822507)>>>0,e=(e^e>>>13)>>>0,e/4294967296}function Ng(s,t=42){const e=Math.floor(s),n=s-e,i=n*n*(3-2*n),r=ac(e,t)*2-1,o=ac(e+1,t)*2-1;return r+(o-r)*i}function Nn(s,t=4,e=42){let n=0,i=.52,r=1,o=0;for(let a=0;a<t;a++)n+=i*Ng(s*r,e+a*97),o+=i,i*=.5,r*=2.08;return o>0?n/o:0}const lc=new Map;function Fg(s){let t=String(s||"#d62828").trim();t.startsWith("#")&&(t=t.slice(1)),t.length===3&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]);const e=parseInt(t.slice(0,6),16);return Number.isNaN(e)?[214,40,40]:[e>>16&255,e>>8&255,e&255]}function Oi(s,t,e,n=1){const i=Math.max(0,Math.min(255,Math.round(s))),r=Math.max(0,Math.min(255,Math.round(t))),o=Math.max(0,Math.min(255,Math.round(e)));return n>=.999?`rgb(${i},${r},${o})`:`rgba(${i},${r},${o},${n})`}function ph(s){let t=lc.get(s);if(t)return t;const[e,n,i]=Fg(s);return t={base:Oi(e,n,i),under:Oi(e*.82,n*.8,i*.82),over:Oi(Math.min(255,e*1.04),Math.min(255,n*1.03),Math.min(255,i*1.03)),highlight:Oi(e+(255-e)*.42,n+(250-n)*.38,i+(240-i)*.34,.46),underHighlight:Oi(e+(255-e)*.25,n+(248-n)*.22,i+(238-i)*.2,.28),shadow:Oi(e*.2,n*.16,i*.18,.56)},lc.set(s,t),t}const vs=new Map,Og=720;function Ka(s,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.ceil(s)),e.height=Math.max(1,Math.ceil(t)),e}function Bg(s,t,e=1){const n=Math.min(2.5,Math.max(1,Math.round(e*2)/2)),i=Math.max(4,Math.round(t)),r=`${s}|${i}|${n}`;let o=vs.get(r);if(o)return o;if(vs.size>=Og){let _=0;for(const w of vs.keys())if(vs.delete(w),++_>180)break}const a=1,l=i+a*2,c=Ka(l*n,l*n),d=c.getContext("2d");d.scale(n,n);const h=ph(s),u=Math.max(.85,i*.135),f=a+u,p=a+u,v=a+i-u,g=a+i-u,m=a+i*.5,M=a+i*.5,y=Math.max(1.3,i*.285);return d.lineCap="round",d.lineJoin="round",d.strokeStyle="rgba(0, 0, 0, 0.44)",d.lineWidth=y*1.06,d.beginPath(),d.moveTo(f,p+.65),d.lineTo(v,g+.65),d.moveTo(f,g+.65),d.lineTo(v,p+.65),d.stroke(),d.strokeStyle=h.under,d.lineWidth=y,d.beginPath(),d.moveTo(f,p),d.lineTo(v,g),d.stroke(),d.strokeStyle=h.underHighlight,d.lineWidth=Math.max(.55,y*.28),d.beginPath(),d.moveTo(f+.15,p-.18),d.lineTo(v-.15,g-.18),d.stroke(),d.strokeStyle="rgba(0, 0, 0, 0.30)",d.lineWidth=y*1.1,d.beginPath(),d.moveTo(m-i*.15,M+i*.15),d.lineTo(m+i*.15,M-i*.15),d.stroke(),d.strokeStyle=h.over,d.lineWidth=y,d.beginPath(),d.moveTo(f,g),d.lineTo(v,p),d.stroke(),d.strokeStyle=h.highlight,d.lineWidth=Math.max(.6,y*.31),d.beginPath(),d.moveTo(f+.22,g-.32),d.lineTo(v-.22,p-.32),d.stroke(),o={canvas:c,margin:a,logical:l},vs.set(r,o),o}function _s(s,t,e,n,i,r=1,o=null){if(r<=.01)return;const a=o?.dpr??(typeof window<"u"&&window.devicePixelRatio||1),l=o?.scale??1,c=o?.offsetX??0,d=o?.offsetY??0,h=Bg(i,n,a),u=c+t*n,f=d+e*n,p=s.globalAlpha;if(r<.999&&(s.globalAlpha=p*r),l===1)s.drawImage(h.canvas,u-h.margin,f-h.margin,h.logical,h.logical);else{const v=u+n*.5,g=f+n*.5,m=h.logical*l;s.drawImage(h.canvas,v-m*.5,g-m*.5,m,m)}r<.999&&(s.globalAlpha=p)}function kg(s,t,e,n,i,r=1,o=1,a=0,l=0){if(o<=.01)return;const c=ph(i),d=Math.max(.85,n*.14),h=a+t*n+d,u=l+e*n+d,f=a+(t+1)*n-d,p=l+(e+1)*n-d,v=Math.max(1.2,n*.27);s.save(),s.globalAlpha*=o,s.lineCap="round",s.lineWidth=v,s.strokeStyle=r>=0?c.under:c.over,s.beginPath(),r>=0?(s.moveTo(h,u),s.lineTo(f,p)):(s.moveTo(h,p),s.lineTo(f,u)),s.stroke(),s.restore()}const cc=new Map;function mh(s=0,t=7,e=1){const n=fh(s),i=Math.min(2,Math.max(1,Math.round(e*2)/2)),r=Math.max(4,Math.round(t)),o=`${n.key}|${r}|${i}`;let a=cc.get(o);if(a)return a;const l=24,c=r*l,d=Ka(c*i,c*i),h=d.getContext("2d");h.scale(i,i);const u=mi(n.key.split("").reduce((p,v)=>p*31+v.charCodeAt(0),77));h.fillStyle=n.base,h.fillRect(0,0,c,c);for(let p=0;p<l;p++){const v=p*r,g=.65+u()*.85,m=u()>.72;h.fillStyle=n.warpLight,h.globalAlpha=m?.95:.55,h.fillRect(v+1,0,Math.max(1,r*.24*g),c),h.fillRect(v+r*.52,0,Math.max(.8,r*.16),c),h.fillStyle=n.weftLight,h.globalAlpha=m?.9:.52,h.fillRect(0,v+1,c,Math.max(1,r*.24*g)),h.fillRect(0,v+r*.52,c,Math.max(.8,r*.16))}h.globalAlpha=1,h.strokeStyle=n.threadShadow,h.lineWidth=.85,h.beginPath();for(let p=0;p<=l;p++){const v=p*r+.25;h.moveTo(v,0),h.lineTo(v,c),h.moveTo(0,v),h.lineTo(c,v)}h.stroke(),h.fillStyle=n.holeColor;const f=Math.max(1.1,r*.17);for(let p=0;p<l;p++)for(let v=0;v<l;v++)h.fillRect(v*r-f*.4,p*r-f*.4,f,f);for(let p=0;p<340;p++){const v=u()*c,g=u()*c,m=u()>.5;h.fillStyle=m?n.warpLight:n.threadShadow,h.globalAlpha=.25+u()*.28,h.fillRect(v,g,1+u()*2.2,.85)}return h.globalAlpha=1,a={canvas:d,tileLogical:c,qDpr:i},cc.set(o,a),a}function zg(s,t,e,n=0,i=7,r=1,o=null){const a=fh(n),l=mh(a,i,r),c=o?.offsetX??0,d=o?.offsetY??0,h=o?.vignette!==!1;s.save();const u=(c%l.tileLogical-l.tileLogical)%l.tileLogical,f=(d%l.tileLogical-l.tileLogical)%l.tileLogical;for(let p=f;p<e;p+=l.tileLogical)for(let v=u;v<t;v+=l.tileLogical)s.drawImage(l.canvas,v,p,l.tileLogical,l.tileLogical);if(h){const p=t*(o?.glowX??.72),v=e*(o?.glowY??.5),g=Math.max(t,e)*.58,m=s.createRadialGradient(p,v,10,p,v,g);m.addColorStop(0,a.glow),m.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=a.key==="warm"?.35:.42,s.fillStyle=m,s.fillRect(0,0,t,e);const M=s.createRadialGradient(t*.58,e*.5,Math.min(t,e)*.24,t*.5,e*.5,Math.max(t,e)*.78);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(1,a.vignette),s.globalAlpha=a.key==="warm"?.28:.62,s.fillStyle=M,s.fillRect(0,0,t,e)}s.restore()}function Us(s,t,e=0,n=7,i=1,r=null){const o=Math.min(2,Math.max(1,i)),a=Ka(s*o,t*o),l=a.getContext("2d");return l.scale(o,o),zg(l,s,t,e,n,o,r),a}const ee={stemDark:"#19351d",stemMid:"#2b592e",stemLight:"#447a40",leafHighlight:"#629654",petalDeep:"#5b070e",petalShadow:"#871019",petalMid:"#c21b24",petalBright:"#e32b2f",petalHighlight:"#f74d42",throat:"#3d0409",centerDark:"#120305",centerMid:"#29080c",stamenGold:"#f0bd4f",stamenBright:"#ffe18a",spiralBright:"rgba(228, 52, 58, 0.72)",spiralSoft:"rgba(170, 28, 36, 0.40)"},se={vineDark:"#233d29",vineMid:"#375c3e",vineLight:"#527a56",leafDark:"#295033",leafMid:"#44704c",leafLight:"#669469",leafBright:"#85b085",petalWhite:"#faf7f0",petalWarm:"#ede7d9",petalSage:"#ced8c7",petalShadow:"#a6b8a2",heartGold:"#e3bb59",heartAmber:"#bd9038",mossDeep:"#102919",mossDark:"#1d4029",mossMid:"#305c3b",mossLight:"#4b7e50",mossBright:"#6ea16c",reedOchre:"#8e7849",reedGold:"#b39558",reedWarm:"#c97236",reedEmber:"#d9843b",reedUmber:"#6e4e34",mossRust:"#995238"},_e={stemDark:"#1c3540",stemMid:"#2f535c",stemLight:"#487373",leafMoss:"#3d6b47",leafMossBright:"#5c8c5e",violetDeep:"#331f66",violetShadow:"#4d3391",amethystMid:"#6e50c2",lavenderBright:"#977ff2",lilacSoft:"#b8a8ff",periwinkle:"#8091e8",ivoryLight:"#eeeafc",ivorySoft:"#d7d1f2",starCool:"#cfd8ff",starViolet:"#9e94e8",lanternGold:"#f2c162",lanternAmber:"#e69840",lanternWarm:"#ffe099"};function Io(s,t,e,n){const i=7/Math.max(5,e);return s===0?t==="small"?(3.3+n()*.9)*i:t==="hero"?(10.4+n()*1.9)*i:(6.2+n()*1.4)*i:s===1?t==="small"?(2.6+n()*.7)*i:t==="hero"?(5.6+n()*1.2)*i:(3.8+n()*.9)*i:Math.round(t==="small"?(15+n()*9)*i:t==="hero"?(44+n()*16)*i:(26+n()*12)*i)}function hc({headGx:s,headGy:t,baseRow:e,radius:n=7,rand:i,withStem:r=!0,isBud:o=!1,startDelay:a=0}){const l=[],c=new Set,d=(C,S,x,R,D=!1)=>{const L=Math.round(C),N=Math.round(S),F=`${L},${N}`;!D&&c.has(F)||(c.add(F),l.push({gx:L,gy:N,color:x,delay:R}))};let h=a;if(r&&e>t+2){const C=e-t,S=(i()-.5)*Math.min(6,C*.12),x=.55+i()*.85,R=Math.min(.013,.36/Math.max(1,C)),D=F=>s+Math.sin(F*Math.PI*x)*S;let L=4+Math.floor(i()*4),N=i()>.5?1:-1;for(let F=0;F<=C;F++){const O=F/Math.max(1,C),W=Math.round(e-F),H=Math.round(D(1-O)),j=F%5===0?ee.stemLight:F%2===0?ee.stemMid:ee.stemDark;if(d(H,W,j,h+F*R),n>8.5&&O<.45&&i()>.4&&d(H+(i()>.5?1:-1),W,ee.stemDark,h+F*R+.015),F===L&&F<C-Math.max(3,Math.round(n*.5))){const ct=N;N=-N,L+=7+Math.floor(i()*6);const dt=Math.round(2.5+i()*3.2),_t=h+F*R+.03;for(let Ft=1;Ft<=dt;Ft++){const V=H+ct*Ft,J=W-Math.floor(Ft*.52),mt=Ft===dt?ee.leafHighlight:Ft%2===0?ee.stemLight:ee.stemMid;d(V,J,mt,_t+Ft*.018),Ft>=2&&Ft<dt&&d(V,J+1,ee.stemDark,_t+Ft*.02)}}}h+=C*R}if(o)return[[0,2,ee.stemMid],[-1,1,ee.stemLight],[0,1,ee.stemMid],[1,1,ee.stemDark],[-1,0,ee.petalShadow],[0,0,ee.petalMid],[1,0,ee.petalDeep],[-1,-1,ee.petalBright],[0,-1,ee.petalHighlight],[1,-1,ee.petalMid],[0,-2,ee.petalBright],[0,-3,ee.petalDeep]].forEach(([S,x,R],D)=>{d(s+S,t+x,R,h+D*.02,!0)}),l;const u=n>9?6:5,f=i()*Math.PI*2,p=i()*Math.PI*2,v=.94+i()*.16,g=.9+i()*.16,m=Math.ceil(n*1.24),M=Math.max(1,n*.24),y=M*.42,_=M*1.05,w=[];for(let C=-m;C<=m;C++)for(let S=-m;S<=m;S++){const x=S/v,R=C/g,D=Math.hypot(x,R),L=Math.atan2(R,x),N=.88+.105*Math.sin(u*L+f)+.048*Math.cos(3*L+p)+.03*Math.sin(u*2*L+p),F=n*N;if(D<=F){const O=D/Math.max(.01,F),W=-(x*.52+R*.62)/Math.max(1,n),H=Math.sin(u*L+f);let j;if(D<M)D>=y&&D<=_&&Math.abs(S*3+C*5)%3===0&&i()>.36?j=i()>.45?ee.stamenBright:ee.stamenGold:j=D<M*.62?ee.centerDark:ee.centerMid;else if(D<n*.37)j=i()>.32?ee.throat:ee.petalDeep;else if(O>.87)j=W>.14?ee.petalBright:W>-.14?ee.petalMid:ee.petalDeep;else{const dt=Math.pow(Math.max(0,-H),1.5)*.38,_t=W*.52+H*.24-dt+(i()-.5)*.2;_t>.34?j=ee.petalHighlight:_t>.08?j=ee.petalBright:_t>-.18?j=ee.petalMid:_t>-.38?j=ee.petalShadow:j=ee.petalDeep}const ct=O+(L+Math.PI)/(Math.PI*2)*.16;w.push({gx:s+S,gy:t+C,color:j,orderKey:ct})}}w.sort((C,S)=>C.orderKey-S.orderKey);const A=Math.min(.006,.55/Math.max(1,w.length));w.forEach((C,S)=>{d(C.gx,C.gy,C.color,h+S*A,!0)});const E=t+Math.round(n*.78);return d(s-1,E,ee.stemMid,h+.03),d(s,E+1,ee.stemLight,h+.05),d(s+1,E,ee.stemDark,h+.06),l}function Ir({cx:s,cy:t,size:e=3.8,rand:n,startDelay:i=0,withLeaves:r=!0}){const o=[],a=new Set,l=(u,f,p,v,g=!1)=>{const m=Math.round(u),M=Math.round(f),y=`${m},${M}`;!g&&a.has(y)||(a.add(y),o.push({gx:m,gy:M,color:p,delay:v}))};if(r){const u=e>4.6?4:3,f=n()*Math.PI*2;for(let p=0;p<u;p++){const v=f+p*Math.PI*2/u+(n()-.5)*.45,g=Math.round(e*.9+n()*2.1);for(let m=1;m<=g;m++){const M=s+Math.cos(v)*(e*.62+m*.85),y=t+Math.sin(v)*(e*.62+m*.85),_=-Math.sin(v),w=Math.cos(v),A=m===g?se.leafBright:m%2===0?se.leafLight:se.leafMid;l(M,y,A,i+p*.03+m*.015),m>=2&&m<g&&(l(M+_*.9,y+w*.9,se.leafDark,i+p*.03+m*.018),l(M-_*.9,y-w*.9,se.leafMid,i+p*.03+m*.02))}}}const c=n()*Math.PI*2,d=Math.ceil(e*1.24),h=[];for(let u=-d;u<=d;u++)for(let f=-d;f<=d;f++){const p=Math.hypot(f,u),v=Math.atan2(u,f),g=Math.abs(Math.cos(2.5*(v+c))),m=Math.pow(g,1.35),M=e*(.42+.72*m);if(p<=M){let y;if(p<=Math.max(.95,e*.24))y=p<e*.14?se.heartGold:se.heartAmber;else if(p<=e*.44)y=n()>.35?se.petalWarm:se.petalSage;else{const _=-(f*.45+u*.55)/Math.max(1,e);_>.1?y=se.petalWhite:_>-.2?y=se.petalWarm:y=n()>.42?se.petalSage:se.petalShadow}h.push({gx:s+f,gy:t+u,color:y,dist:p})}}return h.sort((u,f)=>u.dist-f.dist),h.forEach((u,f)=>{l(u.gx,u.gy,u.color,i+.04+f*.009,!0)}),o}function Hg({points:s,rand:t,startDelay:e=0,flowerEvery:n=14}){const i=[],r=[];for(let o=0;o<s.length-1;o++){const a=s[o],l=s[o+1],c=Math.max(10,Math.ceil(Math.hypot(l.x-a.x,l.y-a.y)*1.4));for(let d=0;d<=c;d++){const h=d/c,u=Math.sin(h*Math.PI)*(a.sag??4),f=Math.round(a.x+(l.x-a.x)*h),p=Math.round(a.y+(l.y-a.y)*h+u);(r.length===0||r[r.length-1].gx!==f||r[r.length-1].gy!==p)&&r.push({gx:f,gy:p})}}return r.forEach((o,a)=>{const l=e+a*.01;if(a%2===0){const c=a%6===0?se.vineLight:a%4===0?se.vineMid:se.vineDark;i.push({gx:o.gx,gy:o.gy,color:c,delay:l})}if(a>3&&a%7===0){const c=a%14===0?1:-1;i.push({gx:o.gx,gy:o.gy+c,color:se.leafDark,delay:l+.03},{gx:o.gx+1,gy:o.gy+c*2,color:se.leafMid,delay:l+.05},{gx:o.gx+2,gy:o.gy+c*2,color:se.leafLight,delay:l+.07})}if(a>4&&a<r.length-3&&a%n===Math.floor(n/2)){const c=t(),d=c>.72?5.2+t()*1.1:c>.35?3.7+t()*.9:2.5+t()*.7,h=Ir({cx:o.gx+(t()-.5)*3,cy:o.gy+(t()-.5)*3,size:d,rand:t,startDelay:l+.04,withLeaves:t()>.25});i.push(...h)}}),i}function dc({cols:s,rows:t,startCol:e,rand:n,startDelay:i=.2,heightScale:r=1}){const o=[],a=Math.max(1,s-e);for(let l=e;l<=s;l++){const c=(l-e)/a,d=Math.pow(Math.min(1,c*1.5),.68),h=.56+.26*Math.sin(l*.14+.6)+.18*Math.cos(l*.35-1.1)+n()*.36,u=Math.round((6+h*20)*d*r),f=i+c*.42+n()*.1,p=n()>.68,v=!p&&n()>.55;for(let g=0;g<u;g++){const m=t-g,M=g/Math.max(1,u);if(M>.58&&n()>.62||M>.8&&n()>.44)continue;let y;if(M<.28)y=n()>.45?se.mossDeep:se.mossDark;else if(M<.58){const _=n();_<.42?y=se.mossMid:_<.72?y=se.mossDark:_<.88?y=se.mossLight:y=se.reedUmber}else M<.82?p?y=n()>.45?se.mossRust:se.reedOchre:v?y=n()>.45?se.reedOchre:se.reedGold:y=n()>.4?se.mossLight:se.mossBright:p?y=n()>.42?se.reedEmber:se.reedWarm:v?y=n()>.45?se.reedGold:se.reedOchre:y=se.mossBright;o.push({gx:l,gy:m,color:y,delay:f+g*.014})}}return o}function uc({baseGx:s,baseRow:t,height:e=34,rand:n,startDelay:i=0}){const r=[],o=new Set,a=(p,v,g,m,M=!1)=>{const y=Math.round(p),_=Math.round(v),w=`${y},${_}`;!M&&o.has(w)||(o.add(w),r.push({gx:y,gy:_,color:g,delay:m}))},l=(n()-.5)*4.2,c=n()*Math.PI*2,d=Math.min(.014,.46/Math.max(1,e)),h=p=>s+l*p*p+Math.sin(p*Math.PI*1.15+c)*1.25,u=2+Math.floor(n()*2);for(let p=0;p<u;p++){const v=p%2===0?-1:1,g=Math.round(4+n()*5.5);for(let m=1;m<=g;m++){const M=s+v*Math.round(m*.42+(m>3?1:0)),y=t-m,_=m>g*.65?_e.leafMossBright:_e.leafMoss;a(M,y,_,i+m*.015)}}const f=Math.round(e*.36);for(let p=0;p<=e;p++){const v=p/Math.max(1,e),g=Math.round(h(v)),m=t-p,M=i+p*d,y=p%4===0?_e.stemLight:p%2===0?_e.stemMid:_e.stemDark;if(a(g,m,y,M),p>=f){const _=(p-f)/Math.max(1,e-f),w=Math.sin(Math.pow(_,.76)*Math.PI)*2.8+(1-_)*.9,A=Math.max(0,Math.round(w));if(_<.92&&p%4===0&&n()>.72)continue;for(let E=-A;E<=A;E++){if(Math.abs(E)===A&&n()>.6)continue;const C=Math.abs(E)/Math.max(1,A+.5),S=n();let x;_>.86?x=S>.48?_e.ivorySoft:_e.lilacSoft:E<0&&C>.45&&S>.38?x=S>.72?_e.ivoryLight:_e.lilacSoft:S<.22?x=_e.violetDeep:S<.44?x=_e.violetShadow:S<.68?x=_e.amethystMid:S<.85?x=_e.lavenderBright:S<.94?x=_e.periwinkle:x=_e.ivoryLight,a(g+E,m,x,M+Math.abs(E)*.016+.015,!0)}}}return r}class Gg{constructor(t,e={}){let n=e,i=t;t&&!(t instanceof HTMLElement)&&typeof t=="object"&&(n=t,i=n.canvas||n.container||null),this.options=n,this.stories=Array.isArray(n.stories)?n.stories:null,this.onPlant=typeof n.onPlant=="function"?n.onPlant:null,this.storyIndex=this._normalizeStoryIndex(n.storyIndex??0),this.reducedMotion=!!n.reducedMotion,this.screenshotMode=!!n.screenshotMode,this.customCellSize=n.cellSize||null,i instanceof HTMLCanvasElement?(this.canvas=i,this.ownsCanvas=!1,this.container=i.parentElement||document.body):(this.container=i||document.body,this.canvas=document.createElement("canvas"),this.canvas.className="story-garden-canvas",this.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:auto;",this.container.appendChild(this.canvas),this.ownsCanvas=!0),this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.backdropBuffer=null,this.settledCanvas=document.createElement("canvas"),this.settledCtx=this.settledCanvas.getContext("2d"),this.width=0,this.height=0,this.dpr=1,this.cellSize=7,this.cols=0,this.rows=0,this.elapsed=0,this.activeStitches=[],this.plantedRecords=[],this.spirals=[],this.soundArcs=[],this.rainDrops=[],this.waterRipples=[],this.smokeTendrils=[],this.nightStars=[],this.lanternSparks=[],this.vineLines=[],this.ambientTimer=0,this._glide={lastX:null,lastY:null,accumDist:0,lastPlantTime:0,tierCursor:0},this.cursor={visible:!1,suppressed:!1,x:-200,y:-200,tx:-200,ty:-200,pulse:0,angle:0},this._externalPointer=!1,this._lastPlantStamp={time:0,x:-999,y:-999},this._pointerDownPos=null,this._rafId=null,this._lastFrameTime=0,this._active=!1,this._disposed=!1,this._hasInitialized=!1,this._populatedInstant=!1,this._onResize=this.resize.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerUp=this._handlePointerUp.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._tick=this._tick.bind(this),this.resize(),this._attachListeners(),this._hasInitialized=!0,this.screenshotMode||this.reducedMotion?this.instantPopulate(this.storyIndex):this._initStoryScene(this.storyIndex,!1)}_normalizeStoryIndex(t){if(t==="crimson"||t==="red-silence")return 0;if(t==="forest"||t==="after-rain")return 1;if(t==="indigo"||t==="night-thread")return 2;const e=Number(t);return Number.isFinite(e)?(Math.round(e)%3+3)%3:0}_getCopyZone(){return this.width>=820?{minX:0,maxX:this.width*.448,minY:0,maxY:this.height*.88}:{minX:0,maxX:this.width,minY:0,maxY:this.height*.48}}_inCopyZone(t,e){const n=this._getCopyZone();return t>=n.minX&&t<=n.maxX&&e>=n.minY&&e<=n.maxY}resize(){if(this._disposed)return;const t=this.canvas.getBoundingClientRect(),e=this.container.getBoundingClientRect(),n=t.width>10?t.width:e.width,i=t.height>10?t.height:e.height,r=Math.max(320,Math.round(n||window.innerWidth)),o=Math.max(320,Math.round(i||window.innerHeight)),a=Math.min(2,window.devicePixelRatio||1),l=this.customCellSize||(r<680?6:r>=1680?8:7),c=r!==this.width||o!==this.height||a!==this.dpr||l!==this.cellSize;this.width=r,this.height=o,this.dpr=a,this.cellSize=l,this.cols=Math.ceil(r/l),this.rows=Math.ceil(o/l),c&&(this.canvas.width=Math.round(r*a),this.canvas.height=Math.round(o*a),this.ctx.setTransform(a,0,0,a,0,0),this.settledCanvas.width=Math.round(r*a),this.settledCanvas.height=Math.round(o*a),this.settledCtx.setTransform(a,0,0,a,0,0),this._rebuildBackdrop(),this._hasInitialized&&(this._populatedInstant||this.screenshotMode||this.reducedMotion?this.instantPopulate(this.storyIndex,{preserveUserPlants:!0}):this._rehydrateLiveGarden()))}_rehydrateLiveGarden(){const t=[...this.plantedRecords];if(this._initStoryScene(this.storyIndex,!1),t.length>0){this.plantedRecords=t;const e=mi(9001+this.storyIndex*313);for(const n of t){const i=Math.round(n.nx*this.cols),r=Math.round(n.ny*this.rows),o=this._generatePlantCells(i,r,e,0,n.tier||"medium");this._bakeStitchesImmediately(o)}}this.render()}_rebuildBackdrop(){this.backdropBuffer=Us(this.width,this.height,this.storyIndex,this.cellSize,this.dpr,{glowX:.72,glowY:.5})}_clearSettledLayer(){this.settledCtx.clearRect(0,0,this.width,this.height)}setStory(t,{instant:e=!1}={}){const n=this._normalizeStoryIndex(t);this.storyIndex=n,this.plantedRecords=[],this._resetGlideState();const i=this.canvas.getBoundingClientRect();if(i.width>10&&(Math.round(i.width)!==this.width||Math.round(i.height)!==this.height)){const r=this._hasInitialized;this._hasInitialized=!1,this.resize(),this._hasInitialized=r}this._rebuildBackdrop(),e||this.screenshotMode||this.reducedMotion?this.instantPopulate(n):(this._populatedInstant=!1,this._initStoryScene(n,!1)),this.render()}_resetGlideState(){this._glide.lastX=null,this._glide.lastY=null,this._glide.accumDist=0}setReducedMotion(t){this.reducedMotion=!!t,this.reducedMotion?(this._rafId!=null&&(cancelAnimationFrame(this._rafId),this._rafId=null),this.instantPopulate(this.storyIndex,{preserveUserPlants:!0})):this._active&&!this.screenshotMode&&this._rafId==null&&(this._lastFrameTime=performance.now(),this._rafId=requestAnimationFrame(this._tick))}setScreenshotMode(t){this.screenshotMode=!!t,this.screenshotMode&&(this.cursor.visible=!1,this.instantPopulate(this.storyIndex,{preserveUserPlants:!0}))}setActive(t){!!t?(this.resize(),this._resetGlideState(),this._active||this.start()):(this.cursor.visible=!1,this._resetGlideState(),this._active&&this.stop())}start(){this._disposed||this._active||(this._active=!0,this._lastFrameTime=performance.now(),this.render(),!this.reducedMotion&&!this.screenshotMode&&(this._rafId=requestAnimationFrame(this._tick)))}stop(){this._active=!1,this._rafId!=null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}pause(){this.stop()}resume(){this.start()}instantPopulate(t=this.storyIndex,{preserveUserPlants:e=!1}={}){this.storyIndex=this._normalizeStoryIndex(t),this._populatedInstant=!0;const n=e?[...this.plantedRecords]:[];if(this._rebuildBackdrop(),this._initStoryScene(this.storyIndex,!0),n.length>0){this.plantedRecords=n;const i=mi(9001+this.storyIndex*313);for(const r of n){const o=Math.round(r.nx*this.cols),a=Math.round(r.ny*this.rows),l=this._generatePlantCells(o,a,i,0,r.tier||"medium");this._bakeStitchesImmediately(l)}}this.render()}_initStoryScene(t,e=!1){this.elapsed=0,this.ambientTimer=0,this.activeStitches=[],this.spirals=[],this.soundArcs=[],this.rainDrops=[],this.waterRipples=[],this.smokeTendrils=[],this.nightStars=[],this.lanternSparks=[],this.vineLines=[],this._clearSettledLayer();const n=mi(20262+t*7919),i=this.width>=820,r=Math.ceil(i?this.cols*.455:this.cols*.04),o=Math.max(12,this.cols-r);if(t===0){const a=e?i?[{fx:.46,fy:.72,tier:"small",delay:0},{fx:.495,fy:.78,tier:"small",delay:0},{fx:.48,fy:.88,tier:"medium",delay:0},{fx:.562,fy:.9,tier:"hero",delay:0},{fx:.618,fy:.85,tier:"medium",delay:0},{fx:.588,fy:.73,tier:"small",delay:0},{fx:.802,fy:.82,tier:"medium",delay:0},{fx:.892,fy:.88,tier:"hero",delay:0},{fx:.962,fy:.91,tier:"medium",delay:0}]:[{fx:.16,fy:.88,tier:"medium",delay:0},{fx:.44,fy:.9,tier:"hero",delay:0},{fx:.76,fy:.86,tier:"medium",delay:0},{fx:.88,fy:.74,tier:"small",delay:0}]:i?[{fx:.545,fy:.89,tier:"hero",delay:.22},{fx:.482,fy:.81,tier:"small",delay:.72},{fx:.888,fy:.88,tier:"medium",delay:1.05}]:[{fx:.24,fy:.89,tier:"medium",delay:.25},{fx:.78,fy:.87,tier:"small",delay:.8}];for(const l of a){const c=Io(0,l.tier,this.cellSize,n),d=hc({headGx:Math.round(l.fx*this.cols),headGy:Math.round(l.fy*this.rows),baseRow:this.rows+1,radius:c,rand:n,withStem:!0,isBud:!1,startDelay:e?0:l.delay});e?this._bakeStitchesImmediately(d):this._enqueueStitches(d)}e&&(this.soundArcs.push({x:this.width*(i?.545:.5),y:this.height*(i?.47:.65),radius:56,maxRadius:112,alpha:.42,age:.6,life:999,persistent:!0}),this.spirals.push({x:this.width*(i?.865:.8),y:this.height*(i?.23:.6),maxRadius:i?48:34,turns:3.8,progress:.88,age:1.5,life:999,persistent:!0,rotation:-.35}))}else if(t===1){const a=i?76:40;for(let l=0;l<a;l++)this.rainDrops.push(this._createRainDrop(n,!0));if(e){(i?[[{x:this.cols*.45,y:this.rows*.14,sag:3.5},{x:this.cols*.61,y:this.rows*.11,sag:4},{x:this.cols*.78,y:this.rows*.16,sag:4.5},{x:this.cols*.94,y:this.rows*.34,sag:3.5}],[{x:this.cols*.54,y:this.rows*.35,sag:4.5},{x:this.cols*.74,y:this.rows*.31,sag:4},{x:this.cols*.93,y:this.rows*.58,sag:3}]]:[[{x:this.cols*.08,y:this.rows*.54,sag:3.5},{x:this.cols*.52,y:this.rows*.5,sag:4},{x:this.cols*.94,y:this.rows*.62,sag:2.5}]]).forEach(u=>{this.vineLines.push(u.map(p=>({x:p.x*this.cellSize,y:p.y*this.cellSize})));const f=Hg({points:u,rand:n,startDelay:0,flowerEvery:15});this._bakeStitchesImmediately(f)});const c=i?Math.floor(this.cols*.36):0,d=dc({cols:this.cols,rows:this.rows,startCol:c,rand:n,startDelay:0,heightScale:1});this._bakeStitchesImmediately(d);const h=i?[{fx:.48,fy:.74,r:30,alpha:.6},{fx:.64,fy:.8,r:44,alpha:.58},{fx:.86,fy:.76,r:34,alpha:.56}]:[{fx:.32,fy:.82,r:28,alpha:.56},{fx:.72,fy:.8,r:34,alpha:.54}];for(const u of h)this.waterRipples.push({x:this.width*u.fx,y:this.height*u.fy,radius:u.r,maxRadius:58,rings:3,alpha:u.alpha,speed:18,persistent:!0})}else{const l=i?[{fx:.86,fy:.24,tier:"medium",d:.35},{fx:.92,fy:.52,tier:"hero",d:.85},{fx:.56,fy:.22,tier:"small",d:1.25}]:[{fx:.78,fy:.58,tier:"medium",d:.35},{fx:.24,fy:.62,tier:"small",d:.9}];for(const h of l){const u=Ir({cx:Math.round(h.fx*this.cols),cy:Math.round(h.fy*this.rows),size:Io(1,h.tier,this.cellSize,n),rand:n,startDelay:h.d,withLeaves:!0});this._enqueueStitches(u)}const c=i?Math.floor(this.cols*.46):0,d=dc({cols:this.cols,rows:this.rows,startCol:c,rand:n,startDelay:.55,heightScale:.58});this._enqueueStitches(d)}}else{const a=Math.max(.7,Math.min(1.15,this.rows/128)),l=e?i?[{fx:.442,h:24,delay:0},{fx:.482,h:36,delay:0},{fx:.522,h:28,delay:0},{fx:.564,h:46,delay:0},{fx:.608,h:52,delay:0},{fx:.715,h:26,delay:0},{fx:.836,h:48,delay:0},{fx:.892,h:34,delay:0},{fx:.946,h:44,delay:0}]:[{fx:.14,h:28,delay:0},{fx:.42,h:36,delay:0},{fx:.76,h:42,delay:0},{fx:.9,h:30,delay:0}]:i?[{fx:.575,h:44,delay:.25},{fx:.848,h:48,delay:.75},{fx:.924,h:30,delay:1.15}]:[{fx:.26,h:30,delay:.3},{fx:.82,h:38,delay:.85}];for(const u of l){const f=uc({baseGx:Math.round(u.fx*this.cols),baseRow:this.rows+1,height:Math.round(u.h*a),rand:n,startDelay:e?0:u.delay});e?this._bakeStitchesImmediately(f):this._enqueueStitches(f)}const c=i?36:20;for(let u=0;u<c;u++){const f=r+Math.floor(n()*o),p=Math.floor((.05+n()*.56)*this.rows);this.nightStars.push({gx:f,gy:p,color:u%4===0?_e.ivoryLight:u%2===0?_e.starCool:_e.starViolet,phase:n()*Math.PI*2,speed:1.1+n()*1.9,baseAlpha:.22+n()*.44})}const d=i?16:9;for(let u=0;u<d;u++){const f=(i?.48:.08)*this.width+n()*(i?.48:.84)*this.width,p=(.3+n()*.65)*this.height;this.lanternSparks.push({x:f,y:p,vy:-(6+n()*9),driftAmp:6+n()*11,driftFreq:.45+n()*.6,phase:n()*Math.PI*2,color:u%3===0?_e.lanternWarm:u%2===0?_e.lanternGold:_e.lanternAmber,alpha:.4+n()*.42})}const h=i?[{fx:.865,fy:.36,h:145,amp:10,strands:3,phase:.2},{fx:.555,fy:.48,h:120,amp:8,strands:3,phase:2.1}]:[{fx:.8,fy:.66,h:100,amp:8,strands:3,phase:.5}];for(const u of h)this.smokeTendrils.push({x:this.width*u.fx,y:this.height*u.fy,height:u.h,amp:u.amp,strands:u.strands,phase:u.phase,age:e?2.2:0,life:999,persistent:!0,alpha:.34})}}_createRainDrop(t,e=!1){const n=t()*(this.width*1.15),i=e?t()*this.height:-40-t()*120,r=.45+t()*.55;return{x:n,y:i,length:16+r*32,speed:250+r*270,slant:-.23-t()*.05,alpha:.22+r*.46,splashY:this.height*(.74+t()*.19),color:r>.8?"#d6ebe0":r>.6?"#9ec0b0":"#688c7b"}}_enqueueStitches(t){const e=this.elapsed;for(let n=0;n<t.length;n++){const i=t[n];this.activeStitches.push({gx:i.gx,gy:i.gy,color:i.color,startTime:e+(i.delay||0),duration:.22})}}_bakeStitchesImmediately(t){const e={dpr:this.dpr};for(let n=0;n<t.length;n++){const i=t[n];i.gx<-2||i.gx>this.cols+2||i.gy<-2||i.gy>this.rows+2||_s(this.settledCtx,i.gx,i.gy,this.cellSize,i.color,1,e)}}_pickNextSizeTier(t="click"){const i=t==="glide"?["small","medium","small","medium","hero"]:["medium","hero","small","medium","hero"],r=i[this._glide.tierCursor%i.length];return this._glide.tierCursor+=1,r}_generatePlantCells(t,e,n,i=0,r="medium"){const o=Io(this.storyIndex,r,this.cellSize,n);if(this.storyIndex===0){const a=e>this.rows*.34,l=Math.round(r==="hero"?18+n()*20:r==="small"?12+n()*14:15+n()*18);return hc({headGx:t,headGy:e,baseRow:Math.min(this.rows+1,e+l),radius:o,rand:n,withStem:a,isBud:r==="small"&&n()>.72,startDelay:i})}if(this.storyIndex===1){const a=Ir({cx:t,cy:e,size:o,rand:n,startDelay:i,withLeaves:!0});if(r!=="small"){const l=n()*Math.PI*2,c=Ir({cx:t+Math.round(Math.cos(l)*(o*1.35)),cy:e+Math.round(Math.sin(l)*(o*1.15)),size:Math.max(2.3,o*.64),rand:n,startDelay:i+.12,withLeaves:!1});return a.concat(c)}return a}return uc({baseGx:t,baseRow:Math.min(this.rows+1,e+Math.round(o*.52)),height:o,rand:n,startDelay:i})}setPointer(t,e,n=!0){if(this._disposed)return;if(this._externalPointer=!0,!n||this.screenshotMode){this.cursor.visible=!1,this._resetGlideState(),this.reducedMotion&&this._active&&this.render();return}const i=this.canvas.getBoundingClientRect(),r=t-i.left,o=e-i.top;this.cursor.visible||(this.cursor.x=r,this.cursor.y=o),this.cursor.tx=r,this.cursor.ty=o,this.cursor.visible=!0,this._processGlideTrail(r,o,t,e),this.reducedMotion&&this._active&&(this.cursor.x=r,this.cursor.y=o,this.render())}_processGlideTrail(t,e,n,i){if(this.reducedMotion||this.screenshotMode||!this._active)return;if(this._glide.lastX===null||this._glide.lastY===null){this._glide.lastX=t,this._glide.lastY=e;return}const r=Math.hypot(t-this._glide.lastX,e-this._glide.lastY);if(this._glide.lastX=t,this._glide.lastY=e,r<1||r>180||this._inCopyZone(t,e)||t>this.width-140&&e<84||t>this.width-170&&e>this.height-68)return;this._glide.accumDist+=r;const o=performance.now();if(this._glide.accumDist>=220&&o-this._glide.lastPlantTime>=420){this._glide.accumDist=0,this._glide.lastPlantTime=o;const a=(Math.random()-.5)*26,l=(Math.random()-.5)*22;this.plantAtLocal(Math.max(this.width*.46,Math.min(this.width-28,t+a)),Math.max(44,Math.min(this.height-28,e+l)),n,i,{source:"glide"})}}plantAt(t,e,n=null){const i=this.canvas.getBoundingClientRect();return this.plantAtLocal(t-i.left,e-i.top,t,e,n)}plantAtLocal(t,e,n=null,i=null,r=null){if(this._disposed)return!1;const o=performance.now();if(o-this._lastPlantStamp.time<65&&Math.hypot(t-this._lastPlantStamp.x,e-this._lastPlantStamp.y)<5)return!1;this._lastPlantStamp={time:o,x:t,y:e};const a=this.canvas.getBoundingClientRect(),l=n??a.left+t,c=i??a.top+e,d=r?.source||"click",h=r?.sizeTier||this._pickNextSizeTier(d),u=Math.round(t/this.cellSize),f=Math.round(e/this.cellSize),p=mi(Math.floor(t*73+e*139+this.elapsed*1e3+this.plantedRecords.length*997));this.plantedRecords.push({nx:t/Math.max(1,this.width),ny:e/Math.max(1,this.height),tier:h});const v=this._generatePlantCells(u,f,p,0,h);this.reducedMotion||this.screenshotMode?this._bakeStitchesImmediately(v):this._enqueueStitches(v);const g=this.cursor.visible?this.cursor.x:t,m=this.cursor.visible?this.cursor.y:e;if(this.soundArcs.push({x:g,y:m,radius:26,maxRadius:h==="hero"?142:h==="medium"?112:84,alpha:d==="glide"?.54:.78,age:0,life:1.45,persistent:!1}),this.storyIndex===0)(d==="click"||p()>.55)&&this.spirals.push({x:t,y:e,maxRadius:h==="hero"?68:44+p()*18,turns:3.4+p()*1.1,progress:this.reducedMotion?.9:.01,age:0,life:4.8,persistent:!1,rotation:p()*Math.PI*2});else if(this.storyIndex===1)this.waterRipples.push({x:t,y:e,radius:6,maxRadius:h==="hero"?84:58+p()*20,rings:3,alpha:.82,speed:35,persistent:!1});else{this.smokeTendrils.push({x:t,y:e,height:105+p()*55,amp:9+p()*5,strands:3,phase:p()*Math.PI*2,age:0,life:5.8,persistent:!1,alpha:.46});const M=h==="hero"?7:4;for(let y=0;y<M;y++)this.lanternSparks.push({x:t+(p()-.5)*34,y:e+(p()-.5)*20,vy:-(14+p()*18),driftAmp:8+p()*12,driftFreq:.8+p()*.8,phase:p()*Math.PI*2,color:y%2===0?_e.lanternWarm:_e.lanternGold,alpha:.85,ephemeral:!0,age:0,life:3.2+p()*1.4})}if(this.cursor.pulse=d==="glide"?.65:1,this.onPlant)try{this.onPlant(this.storyIndex,l,c,h)}catch{}return(this.reducedMotion||this.screenshotMode||!this._active)&&this.render(),!0}_isInteractiveUiTarget(t){return!t||!(t instanceof Element)?!1:!!t.closest('button, a, input, textarea, select, dialog, [role="button"], [data-no-plant], .no-plant')}_handlePointerMove(t){if(this._externalPointer)return;if(this.screenshotMode||t.pointerType==="touch"){this.cursor.visible=!1;return}const e=this.canvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top;if(!(n>=0&&i>=0&&n<=e.width&&i<=e.height)){this.cursor.visible=!1,this._resetGlideState();return}this.cursor.visible||(this.cursor.x=n,this.cursor.y=i),this.cursor.tx=n,this.cursor.ty=i,this.cursor.suppressed=this._isInteractiveUiTarget(t.target),this.cursor.visible=!this.cursor.suppressed,this.cursor.visible&&this._processGlideTrail(n,i,t.clientX,t.clientY)}_handlePointerDown(t){if(!(t.button!==0&&t.pointerType!=="touch")){if(this._isInteractiveUiTarget(t.target)){this._pointerDownPos=null;return}this._pointerDownPos={x:t.clientX,y:t.clientY,time:performance.now()}}}_handlePointerUp(t){if(!this._pointerDownPos)return;const e=t.clientX-this._pointerDownPos.x,n=t.clientY-this._pointerDownPos.y,i=Math.hypot(e,n),r=performance.now()-this._pointerDownPos.time;if(this._pointerDownPos=null,i<7&&r<480&&!this._isInteractiveUiTarget(t.target)){const o=this.canvas.getBoundingClientRect(),a=t.clientX-o.left,l=t.clientY-o.top;a>=0&&l>=0&&a<=o.width&&l<=o.height&&this.plantAtLocal(a,l,t.clientX,t.clientY,{source:"click"})}}_handlePointerLeave(){this.cursor.visible=!1,this._resetGlideState()}_attachListeners(){window.addEventListener("resize",this._onResize,{passive:!0}),this._eventTarget=this.canvas,this.canvas.addEventListener("pointermove",this._onPointerMove,{passive:!0}),this.canvas.addEventListener("pointerdown",this._onPointerDown,{passive:!0}),this.canvas.addEventListener("pointerup",this._onPointerUp,{passive:!0}),this.canvas.addEventListener("pointerleave",this._onPointerLeave,{passive:!0})}_detachListeners(){window.removeEventListener("resize",this._onResize),this._eventTarget&&(this._eventTarget.removeEventListener("pointermove",this._onPointerMove),this._eventTarget.removeEventListener("pointerdown",this._onPointerDown),this._eventTarget.removeEventListener("pointerup",this._onPointerUp),this._eventTarget.removeEventListener("pointerleave",this._onPointerLeave))}_tick(t){if(!this._active||this._disposed)return;const e=Math.min(.05,Math.max(.001,(t-this._lastFrameTime)/1e3));this._lastFrameTime=t,this._update(e),this.render(),this._rafId=requestAnimationFrame(this._tick)}_update(t){if(this.elapsed+=t,this.ambientTimer+=t,this.activeStitches.length>0){const n=[],i={dpr:this.dpr};for(let r=0;r<this.activeStitches.length;r++){const o=this.activeStitches[r];this.elapsed-o.startTime>=o.duration?o.gx>=-2&&o.gx<=this.cols+2&&o.gy>=-2&&o.gy<=this.rows+2&&_s(this.settledCtx,o.gx,o.gy,this.cellSize,o.color,1,i):n.push(o)}this.activeStitches=n}for(let n=this.soundArcs.length-1;n>=0;n--){const i=this.soundArcs[n];if(i.persistent)continue;i.age+=t;const r=Math.min(1,i.age/i.life),o=1-Math.pow(1-r,2.4);i.radius=26+o*(i.maxRadius-26),i.age>=i.life&&this.soundArcs.splice(n,1)}if(this.storyIndex===0)for(let n=this.spirals.length-1;n>=0;n--){const i=this.spirals[n];i.age+=t,i.progress=Math.min(1,i.progress+t*.44),i.rotation+=t*.08,!i.persistent&&i.age>i.life&&this.spirals.splice(n,1)}else if(this.storyIndex===1){for(let n=0;n<this.rainDrops.length;n++){const i=this.rainDrops[n];i.x+=i.slant*i.speed*t,i.y+=i.speed*t,i.y>=i.splashY&&(i.x>=this.width*.44&&i.x<=this.width*.98&&this.waterRipples.length<10&&this.waterRipples.push({x:i.x,y:i.y,radius:4,maxRadius:34+Math.random()*28,rings:Math.random()>.4?3:2,alpha:.52+Math.random()*.22,speed:19+Math.random()*11,persistent:!1}),i.x=Math.random()*(this.width*1.18),i.y=-20-Math.random()*90,i.splashY=this.height*(.74+Math.random()*.21))}for(let n=this.waterRipples.length-1;n>=0;n--){const i=this.waterRipples[n];i.persistent||(i.radius+=i.speed*t,i.radius>=i.maxRadius&&this.waterRipples.splice(n,1))}}else{for(let n=this.smokeTendrils.length-1;n>=0;n--){const i=this.smokeTendrils[n];i.age+=t,!i.persistent&&i.age>=i.life&&this.smokeTendrils.splice(n,1)}for(let n=this.lanternSparks.length-1;n>=0;n--){const i=this.lanternSparks[n];if(i.y+=i.vy*t,i.ephemeral){if(i.age+=t,i.age>=i.life){this.lanternSparks.splice(n,1);continue}}else i.y<this.height*.08&&(i.y=this.height*(.88+Math.random()*.14),i.x=this.width*(.48+Math.random()*.48))}}const e=1-Math.pow(.001,t);this.cursor.x+=(this.cursor.tx-this.cursor.x)*Math.min(1,e*.35+.18),this.cursor.y+=(this.cursor.ty-this.cursor.y)*Math.min(1,e*.35+.18),this.cursor.angle+=t*.28,this.cursor.pulse>0&&(this.cursor.pulse=Math.max(0,this.cursor.pulse-t*2.8))}render(){const t=this.ctx,e=this.width,n=this.height;if(this.backdropBuffer?t.drawImage(this.backdropBuffer,0,0,e,n):(t.fillStyle=wn[this.storyIndex].base,t.fillRect(0,0,e,n)),this.storyIndex===1?(this._renderRainThreads(t),this._renderDelicateVineHairlines(t)):this.storyIndex===2&&(this._renderNightStars(t),this._renderSmokeTendrils(t)),t.drawImage(this.settledCanvas,0,0,e,n),this.activeStitches.length>0){const i={dpr:this.dpr};for(let r=0;r<this.activeStitches.length;r++){const o=this.activeStitches[r],a=this.elapsed-o.startTime;if(a<=0)continue;const l=Math.min(1,a/o.duration);if(l<.45)kg(t,o.gx,o.gy,this.cellSize,o.color,1,l/.45);else{const c=(l-.45)/.55,d=1-Math.pow(1-c,3);_s(t,o.gx,o.gy,this.cellSize,o.color,.35+.65*d,{...i,scale:.86+.14*d})}}}this.storyIndex===0?this._renderCrimsonSpirals(t):this.storyIndex===1?this._renderWaterRipples(t):this._renderLanternSparks(t),this._renderSoundArcs(t),this.cursor.visible&&!this.screenshotMode&&this._renderPlantCursor(t)}_renderDelicateVineHairlines(t){if(this.vineLines.length!==0){t.save(),t.strokeStyle="rgba(116, 152, 114, 0.32)",t.lineWidth=1;for(let e=0;e<this.vineLines.length;e++){const n=this.vineLines[e];if(!(n.length<2)){t.beginPath(),t.moveTo(n[0].x,n[0].y);for(let i=1;i<n.length;i++){const r=n[i-1],o=n[i],a=(r.x+o.x)*.5,l=(r.y+o.y)*.5+16;t.quadraticCurveTo(a,l,o.x,o.y)}t.stroke()}}t.restore()}}_renderSoundArcs(t){if(this.soundArcs.length!==0){t.save(),t.lineCap="round";for(let e=0;e<this.soundArcs.length;e++){const n=this.soundArcs[e],i=n.persistent?.35:Math.min(1,n.age/n.life),r=n.persistent?n.alpha:n.alpha*Math.pow(1-i,1.35);if(r<=.01)continue;const o=n.persistent?[0,32,66]:[0,26];for(let a=0;a<o.length;a++){const l=n.radius+o[a],c=r*(1-a*.28);if(c<=.01)continue;t.globalAlpha=c,t.strokeStyle="rgba(244, 236, 228, 0.78)",t.lineWidth=a===0?1.05:.85;const d=.42+a*.06;t.beginPath(),t.arc(n.x,n.y,l,-d,d),t.stroke(),t.beginPath(),t.arc(n.x,n.y,l,Math.PI-d,Math.PI+d),t.stroke()}}t.restore()}}_renderCrimsonSpirals(t){if(this.spirals.length!==0){t.save();for(let e=0;e<this.spirals.length;e++){const n=this.spirals[e],r=(n.persistent?1:n.age>n.life*.65?Math.max(0,1-(n.age-n.life*.65)/(n.life*.35)):1)*.76;if(r<=.01)continue;const o=n.turns*Math.PI*2*n.progress,a=n.maxRadius/(n.turns*Math.PI*2);t.save(),t.translate(n.x,n.y),t.rotate(n.rotation),t.globalAlpha=r,t.strokeStyle=ee.spiralBright,t.lineWidth=1.3,t.lineCap="round",t.setLineDash([5,3]),t.beginPath();for(let l=0;l<=o;l+=.14){const c=a*l,d=Math.cos(l)*c,h=Math.sin(l)*c;l===0?t.moveTo(d,h):t.lineTo(d,h)}t.stroke(),t.setLineDash([]),t.globalAlpha=r*.28,t.strokeStyle=ee.spiralSoft,t.lineWidth=2.2,t.stroke(),t.restore()}t.restore()}}_renderRainThreads(t){if(this.rainDrops.length===0)return;const e=this._getCopyZone();t.save(),t.lineCap="round",t.lineWidth=1.1;for(let n=0;n<this.rainDrops.length;n++){const i=this.rainDrops[n],o=i.x>=e.minX&&i.x<=e.maxX&&i.y>=e.minY&&i.y<=e.maxY?i.alpha*.15:i.alpha;o<=.02||(t.globalAlpha=o,t.strokeStyle=i.color,t.beginPath(),t.moveTo(i.x,i.y),t.lineTo(i.x+i.slant*i.length,i.y+i.length),t.stroke())}t.restore()}_renderWaterRipples(t){if(this.waterRipples.length!==0){t.save();for(let e=0;e<this.waterRipples.length;e++){const n=this.waterRipples[e],i=n.radius/Math.max(1,n.maxRadius),r=n.persistent?n.alpha:n.alpha*Math.pow(Math.max(0,1-i),1.35);if(!(r<=.01))for(let o=0;o<n.rings;o++){const a=n.radius-o*9.5;if(a<=2)continue;const l=r*(1-o*.28);t.globalAlpha=l,t.strokeStyle=o===0?"#deefe6":"#a8c7b8",t.lineWidth=o===0?1.2:.85,t.beginPath(),t.ellipse(n.x,n.y,a,a*.3,0,0,Math.PI*2),t.stroke()}}t.restore()}}_renderNightStars(t){if(this.nightStars.length===0)return;const e={dpr:this.dpr};for(let n=0;n<this.nightStars.length;n++){const i=this.nightStars[n],r=this.reducedMotion?.85:.55+.45*Math.sin(this.elapsed*i.speed+i.phase);_s(t,i.gx,i.gy,this.cellSize,i.color,i.baseAlpha*r,e)}}_renderSmokeTendrils(t){if(this.smokeTendrils.length!==0){t.save(),t.lineCap="round";for(let e=0;e<this.smokeTendrils.length;e++){const n=this.smokeTendrils[e],i=n.persistent?1:Math.sin(Math.min(1,n.age/n.life)*Math.PI),r=n.alpha*i;if(r<=.01)continue;const o=this.reducedMotion?0:this.elapsed*1.1;for(let a=0;a<n.strands;a++){const l=(a-(n.strands-1)*.5)*6.5,c=r*(1-Math.abs(a-1)*.24);t.lineWidth=a===1?1.3:.9;const d=28;t.beginPath();for(let u=0;u<=d;u++){const f=u/d,p=n.y-f*n.height,v=Math.sin(f*Math.PI*2.6-o+n.phase+a*.55)*n.amp*(.35+f*.9)+Nn(f*2.4+n.phase,2,71)*7*f,g=n.x+l+v;u===0?t.moveTo(g,p):t.lineTo(g,p)}const h=t.createLinearGradient(n.x,n.y,n.x,n.y-n.height);h.addColorStop(0,"rgba(182, 188, 236, 0)"),h.addColorStop(.22,`rgba(206, 210, 246, ${c.toFixed(3)})`),h.addColorStop(.75,`rgba(176, 182, 232, ${(c*.65).toFixed(3)})`),h.addColorStop(1,"rgba(164, 170, 224, 0)"),t.strokeStyle=h,t.stroke()}}t.restore()}}_renderLanternSparks(t){if(this.lanternSparks.length===0)return;const e={dpr:this.dpr};for(let n=0;n<this.lanternSparks.length;n++){const i=this.lanternSparks[n],r=this.reducedMotion?0:Math.sin(this.elapsed*i.driftFreq+i.phase)*i.driftAmp,o=i.x+r,a=i.y;if(this._inCopyZone(o,a))continue;const l=Math.round(o/this.cellSize),c=Math.round(a/this.cellSize),d=i.ephemeral?Math.max(0,1-i.age/i.life):.65+.35*Math.sin(this.elapsed*2.2+i.phase),h=i.alpha*d;if(h<=.03)continue;t.save();const u=(l+.5)*this.cellSize,f=(c+.5)*this.cellSize,p=t.createRadialGradient(u,f,.5,u,f,this.cellSize*2.1);p.addColorStop(0,`rgba(246, 198, 102, ${(h*.42).toFixed(3)})`),p.addColorStop(1,"rgba(246, 198, 102, 0)"),t.fillStyle=p,t.beginPath(),t.arc(u,f,this.cellSize*2.1,0,Math.PI*2),t.fill(),t.restore(),_s(t,l,c,this.cellSize,i.color,h,e)}}_renderPlantCursor(t){const e=wn[this.storyIndex],n=this.cursor.x,i=this.cursor.y,r=this.cursor.pulse,o=21+r*5,a="rgba(224, 46, 52, 0.90)";t.save(),t.translate(n,i),r>.02&&(t.beginPath(),t.arc(0,0,o+(1-r)*16,0,Math.PI*2),t.strokeStyle=a,t.globalAlpha=r*.52,t.lineWidth=1,t.stroke()),t.globalAlpha=.24,t.fillStyle=e.base,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.fill(),t.globalAlpha=.94,t.strokeStyle=a,t.lineWidth=1.25,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke(),t.globalAlpha=.95,t.fillStyle="#e84348",t.font='600 8px "Inter", "SF Mono", ui-sans-serif, system-ui, sans-serif',t.textAlign="center",t.textBaseline="middle";const l="PLANT",c=1.4;let h=-(t.measureText(l).width+c*(l.length-1))*.5;for(let u=0;u<l.length;u++){const f=l[u],p=t.measureText(f).width;t.fillText(f,h+p*.5,.4),h+=p+c}t.restore()}destroy(){this._disposed||(this._disposed=!0,this.stop(),this._detachListeners(),this.ownsCanvas&&this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas),this.backdropBuffer=null,this.activeStitches=[],this.spirals=[],this.soundArcs=[],this.rainDrops=[],this.waterRipples=[],this.smokeTendrils=[],this.nightStars=[],this.lanternSparks=[],this.vineLines=[])}dispose(){this.destroy()}}function mn(s){return s<=0?0:s>=1?1:s}function Lr(s){return 1-Math.pow(1-s,3)}function kr(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}function fc(s){const t=String(s||"").trim().toLowerCase();if(t==="charcoal"||t==="dark"||t==="crimson"||t==="forest"||t==="indigo")return!0;if(!t.startsWith("#"))return!1;let e=t.slice(1);e.length===3&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]);const n=parseInt(e.slice(0,6),16);if(Number.isNaN(n))return!1;const i=n>>16&255,r=n>>8&255,o=n&255;return .299*i+.587*r+.114*o<110}function Qa(s){if(s instanceof HTMLCanvasElement)return{canvas:s,reducedMotion:!1,heroImage:null};const t=s||{};return{canvas:t.canvas||null,reducedMotion:!!t.reducedMotion,heroImage:t.heroImage||null}}function tl(s){if(!s)return{width:0,height:0,dpr:1};const t=s.getBoundingClientRect(),e=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight)),i=Math.min(2,window.devicePixelRatio||1),r=Math.round(e*i),o=Math.round(n*i);return(s.width!==r||s.height!==o)&&(s.width=r,s.height=o),{width:e,height:n,dpr:i}}function Vg(s,t,e,n,i=0){const r=t.naturalWidth||t.videoWidth||t.width||0,o=t.naturalHeight||t.videoHeight||t.height||0;if(r<=0||o<=0)return!1;const a=r/o,l=e/n;let c,d,h,u;return a>l?(d=n,c=n*a,h=(e-c)*.5,u=i):(c=e,d=e/a,h=0,u=(n-d)*.5+i),s.drawImage(t,h,u,c,d),!0}class Wg{constructor(t={}){const e=Qa(t);this.canvas=e.canvas,this.ctx=this.canvas?this.canvas.getContext("2d"):null,this.reducedMotion=e.reducedMotion,this.width=0,this.height=0,this.dpr=1,this.progress=0,this.threads=[],this.darkLinenBuffer=null,this.heroImage=null,this._rafId=null,this._playing=!1,this._disposed=!1,this._onResize=this.resize.bind(this),e.heroImage&&this.setHeroImage(e.heroImage),this.resize(),window.addEventListener("resize",this._onResize,{passive:!0})}setHeroImage(t){if(!this._disposed){if(!t){this.heroImage=null;return}if(typeof t=="string"){const e=new Image;e.decoding="async",e.onload=()=>{this._disposed||(this.heroImage=e,this.progress>.002&&this.progress<.998&&this._renderFrame(this.progress,1))},e.src=t;return}this.heroImage=t,this.progress>.002&&this.progress<.998&&this._renderFrame(this.progress,1)}}setReducedMotion(t){this.reducedMotion=!!t}resize(){if(this._disposed||!this.canvas||!this.ctx)return;const{width:t,height:e,dpr:n}=tl(this.canvas),i=t!==this.width||e!==this.height||n!==this.dpr;this.width=t,this.height=e,this.dpr=n,this.ctx.setTransform(n,0,0,n,0,0),(i||this.threads.length===0)&&(this._buildThreads(),this.darkLinenBuffer=Us(this.width,this.height,"charcoal",7,this.dpr,{vignette:!0,glowX:.68,glowY:.45}),this.progress>.002&&this.progress<.998&&this._renderFrame(this.progress,1))}_buildThreads(){const t=mi(20263),e=[],n=Math.max(260,Math.min(540,Math.round(this.width/3.15))),i=this.width/n;for(let r=0;r<n;r++){const o=(t()-.5)*i*.65,a=r*i+o,l=mn(a/Math.max(1,this.width)),c=1.2+Math.pow(t(),1.35)*1.9,d=Nn(l*14,3,53)*.5+.5,h=t();let u;h>.87?u=155+Math.pow(t(),1.2)*105+d*28:h>.46?u=58+t()*88+d*24:u=16+t()*44;const f=Math.floor(10+t()*22),p=t()>.6?5:1,v=`rgb(${f}, ${f+1}, ${f+p})`;e.push({x:a,width:c,color:v,hangLength:u,lag:t()*.11+d*.04,jitterPhase:t()*Math.PI*2,jitterAmp:.45+t()*1.45,tensionFreq:8+t()*12})}this.threads=e}setProgress(t,e=null){if(this._disposed||!this.ctx)return;const n=mn(Number(t)||0);if(this.progress=n,!!!e?.coverAtZero&&n<=.002||n>=.998){this.ctx.clearRect(0,0,this.width,this.height);return}this._renderFrame(n,e?.opacity??1)}play({duration:t=1100,onMidpoint:e,onComplete:n}={}){if(this._disposed)return Promise.resolve();if(this._cancelPlay(),this.reducedMotion||!this.ctx)return e?.(),this.setProgress(1),n?.(),Promise.resolve();this.resize(),this._playing=!0;const i=Math.max(240,t),r=.14;let o=!1;const a=performance.now();return new Promise(l=>{const c=d=>{if(!this._playing||this._disposed){l();return}const h=mn((d-a)/i);if(h<r){const u=Lr(h/r);this._renderFrame(.012*u,u)}else{o||(o=!0,e?.());const u=mn((h-r)/(1-r)),f=.012+.988*kr(u);this.progress=f,this._renderFrame(f,1)}if(h>=1){this._playing=!1,this._rafId=null,this.progress=1,this.ctx.clearRect(0,0,this.width,this.height),n?.(),l();return}this._rafId=requestAnimationFrame(c)};this._rafId=requestAnimationFrame(c)})}_renderFrame(t,e=1){const n=this.ctx,i=this.width,r=this.height;if(n.clearRect(0,0,i,r),e<=.005)return;n.save(),n.globalAlpha=e;const a=r+265,l=r-t*a,c=-t*a,d=Math.min(1,t*5.5);n.lineCap="round";for(let h=0;h<this.threads.length;h++){const u=this.threads[h],f=mn((t-u.lag*.42)/(1-u.lag*.32)),p=r-f*a,v=u.hangLength*(.28+.72*d),g=p+v;if(g<=0)continue;const m=Math.max(0,Math.min(p,l)-28),M=Math.min(r+2,g);if(M<=m)continue;const y=Math.sin(t*u.tensionFreq+u.jitterPhase)*u.jitterAmp*d;n.strokeStyle="rgba(18, 15, 12, 0.17)",n.lineWidth=u.width+.7,n.beginPath(),n.moveTo(u.x+1,m),n.quadraticCurveTo(u.x+1+y*.4,(m+M)*.58,u.x+1+y,M),n.stroke(),n.strokeStyle=u.color,n.lineWidth=u.width,n.beginPath(),n.moveTo(u.x,m),n.quadraticCurveTo(u.x+y*.4,(m+M)*.58,u.x+y,M),n.stroke()}if(l>-36){n.save(),n.beginPath(),n.moveTo(0,0),n.lineTo(i,0);const h=Math.max(6,Math.round(i/120));for(let u=i;u>=0;u-=h){const f=u/Math.max(1,i),p=Nn(f*11.5,3,29)*14+Nn(f*46,2,91)*4.5,v=Math.max(-8,l+p);n.lineTo(u,v)}n.closePath(),n.clip(),this.darkLinenBuffer?n.drawImage(this.darkLinenBuffer,0,0,i,r):(n.fillStyle="#0b0b0d",n.fillRect(0,0,i,Math.max(0,l+24))),this.heroImage&&this.heroImage.complete!==!1&&Vg(n,this.heroImage,i,r,c),n.strokeStyle="rgba(220, 212, 198, 0.10)",n.lineWidth=1;for(let u=0;u<3;u++){const f=l-3-u*5;f<0||(n.beginPath(),n.moveTo(0,f),n.lineTo(i,f),n.stroke())}n.restore()}n.restore()}_cancelPlay(){this._playing=!1,this._rafId!=null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}dispose(){this._disposed||(this._disposed=!0,this._cancelPlay(),window.removeEventListener("resize",this._onResize),this.ctx&&this.ctx.clearRect(0,0,this.width,this.height),this.darkLinenBuffer=null,this.heroImage=null,this.threads=[])}destroy(){this.dispose()}}class pc{constructor(t={}){const e=Qa(t);this.canvas=e.canvas,this.ctx=this.canvas?this.canvas.getContext("2d"):null,this.reducedMotion=e.reducedMotion,this.width=0,this.height=0,this.dpr=1,this.progress=0,this.lastOpts={mode:"wipe",direction:"left-to-right",fillColor:"#f3ede2"},this.warmLinenBuffer=null,this.darkLinenBuffer=null,this.tearProfile=[],this.frayThreads=[],this._rafId=null,this._playing=!1,this._disposed=!1,this._onResize=this.resize.bind(this),this.resize(),window.addEventListener("resize",this._onResize,{passive:!0})}setReducedMotion(t){this.reducedMotion=!!t}resize(){if(this._disposed||!this.canvas||!this.ctx)return;const{width:t,height:e,dpr:n}=tl(this.canvas),i=t!==this.width||e!==this.height||n!==this.dpr;this.width=t,this.height=e,this.dpr=n,this.ctx.setTransform(n,0,0,n,0,0),(i||this.tearProfile.length===0)&&(this._buildTearGeometry(),this.warmLinenBuffer=Us(this.width,this.height,"warm",7,this.dpr,{vignette:!0,glowX:.5,glowY:.5}),this.darkLinenBuffer=Us(this.width,this.height,"charcoal",7,this.dpr,{vignette:!0,glowX:.45,glowY:.5}),this.progress>.002&&this.progress<.998&&this._renderWipe(this.progress,this.lastOpts))}_buildTearGeometry(){const t=Math.max(150,Math.ceil(this.height/2.5)),e=[];for(let o=0;o<=t;o++){const a=o/t*this.height,l=a/Math.max(1,this.height),c=Nn(l*4.8,3,131)*34,d=Nn(l*18.5,3,277)*15,h=Nn(l*68,2,509)*5.2,u=Nn(l*150,2,919)*2.2,f=Math.abs(Nn(l*36,2,733))*11+3.5;e.push({y:a,offset:c+d+h+u,deckle:f})}this.tearProfile=e;const n=mi(31415),i=[],r=Math.max(72,Math.round(this.height/7.5));for(let o=0;o<r;o++){const a=Math.min(e.length-1,Math.floor(n()*e.length)),l=e[a];i.push({y:l.y,baseOffset:l.offset,length:6+Math.pow(n(),1.35)*26,droop:(n()-.34)*9.5,thickness:.55+n()*.85,alpha:.44+n()*.44,light:n()>.36})}this.frayThreads=i}setProgress(t,{mode:e="wipe",direction:n="left-to-right",fillColor:i="#f3ede2",peelRight:r=!1}={}){if(this._disposed||!this.ctx)return;const o=mn(Number(t)||0);if(this.progress=o,this.lastOpts={mode:e,direction:n,fillColor:i,peelRight:r},o<=.002||o>=.998){this.ctx.clearRect(0,0,this.width,this.height);return}e==="peel"?this._renderWipe(o,{direction:r?"right-to-left":"left-to-right",fillColor:i,phase:"reveal"}):this._renderWipe(o,{direction:n,fillColor:i,phase:"cover"})}play({duration:t=900,direction:e="left-to-right",fillColor:n="#f3ede2",onMidpoint:i,onComplete:r}={}){if(this._disposed)return Promise.resolve();if(this._cancelPlay(),this.reducedMotion||!this.ctx)return i?.(),this.setProgress(0),r?.(),Promise.resolve();this.resize(),this._playing=!0;const o=Math.max(260,t);let a=!1;const l=performance.now();return new Promise(c=>{const d=h=>{if(!this._playing||this._disposed){c();return}const u=mn((h-l)/o);if(u<.45){const f=kr(u/.45);this._renderWipe(f,{direction:e,fillColor:n,phase:"cover"})}else if(u<.52)a||(a=!0,i?.()),this._fillFullCloth(n);else{a||(a=!0,i?.());const f=kr((u-.52)/.48);this._renderWipe(f,{direction:e,fillColor:n,phase:"reveal"})}if(u>=1){this._playing=!1,this._rafId=null,this.progress=0,this.ctx.clearRect(0,0,this.width,this.height),r?.(),c();return}this._rafId=requestAnimationFrame(d)};this._rafId=requestAnimationFrame(d)})}_fillFullCloth(t){const e=this.ctx,n=String(t||"#f3ede2").trim().toLowerCase();if((n==="#f3ede2"||n==="warm")&&this.warmLinenBuffer){e.drawImage(this.warmLinenBuffer,0,0,this.width,this.height);return}if((n==="#0e0e10"||n==="#0d0d0f"||n==="#0b0b0d"||n==="charcoal")&&this.darkLinenBuffer){e.drawImage(this.darkLinenBuffer,0,0,this.width,this.height);return}e.fillStyle=t||"#f3ede2",e.fillRect(0,0,this.width,this.height),this._overlaySubtleWeave(e,t)}_overlaySubtleWeave(t,e){const n=fc(e),i=mh(n?"charcoal":"warm",7,this.dpr);t.save(),t.globalAlpha=n?.36:.25;for(let r=0;r<this.height;r+=i.tileLogical)for(let o=0;o<this.width;o+=i.tileLogical)t.drawImage(i.canvas,o,r,i.tileLogical,i.tileLogical);t.restore()}_renderWipe(t,{direction:e="left-to-right",fillColor:n="#f3ede2",phase:i="cover"}={}){const r=this.ctx,o=this.width,a=this.height;r.clearRect(0,0,o,a);const l=78,c=e!=="right-to-left",d=fc(n);let h,u;i==="cover"?c?(h=-l+t*(o+l*2),u=!0):(h=o+l-t*(o+l*2),u=!1):c?(h=o+l-t*(o+l*2),u=!0):(h=-l+t*(o+l*2),u=!1);const f=u?1:-1,p=this.tearProfile,v=(m=0,M=!1)=>{if(r.beginPath(),u){r.moveTo(-12,-12);for(let y=0;y<p.length;y++){const _=p[y],w=h+_.offset+f*(m+(M?_.deckle:0));r.lineTo(w,_.y)}r.lineTo(-12,a+12)}else{r.moveTo(o+12,-12);for(let y=0;y<p.length;y++){const _=p[y],w=h+_.offset+f*(m+(M?_.deckle:0));r.lineTo(w,_.y)}r.lineTo(o+12,a+12)}r.closePath()};r.save(),v(4,!0),r.shadowColor=d?"rgba(0, 0, 0, 0.56)":"rgba(10, 8, 6, 0.48)",r.shadowBlur=26,r.shadowOffsetX=f*11,r.shadowOffsetY=2,r.fillStyle=d?"rgba(6, 5, 6, 0.52)":"rgba(18, 14, 10, 0.42)",r.fill(),r.restore(),r.save(),v(1.6,!0),r.fillStyle=d?"rgba(48, 45, 48, 0.86)":"rgba(251, 247, 239, 0.88)",r.fill(),r.restore(),r.save(),v(0,!1),r.clip(),this._fillFullCloth(n);const g=r.createLinearGradient(h-f*56,0,h+f*18,0);d?(g.addColorStop(0,"rgba(0, 0, 0, 0)"),g.addColorStop(.62,"rgba(0, 0, 0, 0.34)"),g.addColorStop(.88,"rgba(130, 124, 118, 0.14)"),g.addColorStop(1,"rgba(185, 178, 168, 0.22)")):(g.addColorStop(0,"rgba(0, 0, 0, 0)"),g.addColorStop(.68,"rgba(120, 104, 84, 0.10)"),g.addColorStop(1,"rgba(255, 252, 245, 0.36)")),r.fillStyle=g,r.fillRect(h-80,0,160,a),r.restore(),r.save(),r.lineCap="round";for(let m=0;m<this.frayThreads.length;m++){const M=this.frayThreads[m],y=h+M.baseOffset-f*2;if(y<-45||y>o+45)continue;const _=y+f*M.length,w=M.y+M.droop;d?r.strokeStyle=M.light?`rgba(72, 68, 66, ${(M.alpha*.9).toFixed(2)})`:`rgba(22, 20, 22, ${(M.alpha*.95).toFixed(2)})`:r.strokeStyle=M.light?`rgba(246, 240, 228, ${M.alpha.toFixed(2)})`:`rgba(204, 192, 172, ${(M.alpha*.85).toFixed(2)})`,r.lineWidth=M.thickness,r.beginPath(),r.moveTo(y,M.y),r.quadraticCurveTo(y+f*M.length*.52,M.y+M.droop*.32,_,w),r.stroke()}r.restore()}_cancelPlay(){this._playing=!1,this._rafId!=null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}dispose(){this._disposed||(this._disposed=!0,this._cancelPlay(),window.removeEventListener("resize",this._onResize),this.ctx&&this.ctx.clearRect(0,0,this.width,this.height),this.warmLinenBuffer=null,this.darkLinenBuffer=null,this.tearProfile=[],this.frayThreads=[])}destroy(){this.dispose()}}class Xg{constructor(t={}){const e=Qa(t);this.canvas=e.canvas,this.ctx=this.canvas?this.canvas.getContext("2d"):null,this.reducedMotion=e.reducedMotion,this.width=0,this.height=0,this.dpr=1,this.progress=0,this.warmLinenBuffer=null,this._rafId=null,this._playing=!1,this._disposed=!1,this._onResize=this.resize.bind(this),this.resize(),window.addEventListener("resize",this._onResize,{passive:!0})}setReducedMotion(t){this.reducedMotion=!!t}resize(){if(this._disposed||!this.canvas||!this.ctx)return;const{width:t,height:e,dpr:n}=tl(this.canvas),i=t!==this.width||e!==this.height||n!==this.dpr;this.width=t,this.height=e,this.dpr=n,this.ctx.setTransform(n,0,0,n,0,0),(i||!this.warmLinenBuffer)&&(this.warmLinenBuffer=Us(this.width,Math.max(48,Math.min(this.height,96)),"warm",7,this.dpr,{vignette:!1}),this._renderSeam(this.progress))}setProgress(t,e=null){if(this._disposed||!this.ctx)return;const n=mn(Number(t)||0);this.progress=n,this._renderSeam(n,e)}play({duration:t=950,onMidpoint:e,onComplete:n}={}){if(this._disposed)return Promise.resolve();if(this._cancelPlay(),this.reducedMotion||!this.ctx)return e?.(),this.setProgress(this.height<=160?1:0),n?.(),Promise.resolve();this.resize(),this._playing=!0;const i=Math.max(240,t);let r=!1;const o=performance.now();return new Promise(a=>{const l=c=>{if(!this._playing||this._disposed){a();return}const d=mn((c-o)/i);if(d>=.45&&!r&&(r=!0,e?.()),this.progress=d,this._renderSeam(d),d>=1){this._playing=!1,this._rafId=null,n?.(),a();return}this._rafId=requestAnimationFrame(l)};this._rafId=requestAnimationFrame(l)})}_renderSeam(t,e=null){const n=this.ctx,i=this.width,r=this.height;if(n.clearRect(0,0,i,r),r<=160){const p=Math.max(18,Math.round(r*.72)),v=Math.round(p*.54);n.fillStyle="#0b0b0d",n.fillRect(0,0,i,r),this._drawHemBand(n,0,p,i);const g=t<=.001?0:Lr(t)*i;g>0&&this._drawCrimsonRunningStitch(n,10,g,v,t<.99);return}if(t<=.002||t>=.998)return;const a=34,l=e?.directLift!==!1;let c,d;if(l)c=Lr(mn(t/.28)),d=r*(1-t);else if(t<.3)c=Lr(t/.3),d=r;else{c=1;const p=mn((t-.3)/.7);d=r*(1-kr(p))}const h=d-a;if(d<-8)return;this._drawHemBand(n,h,a,i);const u=h+Math.round(a*.56),f=c*i;f>0&&this._drawCrimsonRunningStitch(n,10,f,u,c<.985)}_drawHemBand(t,e,n,i){if(t.save(),t.shadowColor="rgba(0, 0, 0, 0.62)",t.shadowBlur=18,t.shadowOffsetY=6,this.warmLinenBuffer){const r=Math.min(this.warmLinenBuffer.height,Math.round(n*this.dpr));t.drawImage(this.warmLinenBuffer,0,0,this.warmLinenBuffer.width,r,0,e,i,n)}else t.fillStyle="#f3ede2",t.fillRect(0,e,i,n);t.restore(),t.strokeStyle="rgba(130, 114, 92, 0.34)",t.lineWidth=1,t.beginPath(),t.moveTo(0,e+1),t.lineTo(i,e+1),t.stroke()}_drawCrimsonRunningStitch(t,e,n,i,r=!1){t.save(),t.lineCap="round";for(let c=e;c<n;c+=23.5){const d=Math.min(n,c+15);if(d-c<1.5)break;t.fillStyle="rgba(42, 24, 20, 0.42)",t.beginPath(),t.arc(c,i+.3,1.15,0,Math.PI*2),t.arc(d,i+.3,1.15,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(65, 8, 12, 0.32)",t.lineWidth=3.2,t.beginPath(),t.moveTo(c,i+1.1),t.lineTo(d,i+1.1),t.stroke(),t.strokeStyle="#c92228",t.lineWidth=2.85,t.beginPath(),t.moveTo(c,i),t.lineTo(d,i),t.stroke(),t.strokeStyle="rgba(255, 190, 185, 0.42)",t.lineWidth=.85,t.beginPath(),t.moveTo(c+1.2,i-.65),t.lineTo(d-1.2,i-.65),t.stroke()}if(r&&n>12&&n<this.width-6){t.strokeStyle="rgba(201, 34, 40, 0.78)",t.lineWidth=1.4,t.beginPath(),t.moveTo(n,i),t.bezierCurveTo(n+12,i-10,n+24,i-18,n+34,i-11),t.stroke();const c=n+2,d=i-1,h=t.createLinearGradient(c,d,c+26,d-10);h.addColorStop(0,"#c2c7cc"),h.addColorStop(.45,"#ffffff"),h.addColorStop(1,"#787e85"),t.strokeStyle=h,t.lineWidth=1.9,t.beginPath(),t.moveTo(c,d),t.lineTo(c+26,d-10),t.stroke()}t.restore()}_cancelPlay(){this._playing=!1,this._rafId!=null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}dispose(){this._disposed||(this._disposed=!0,this._cancelPlay(),window.removeEventListener("resize",this._onResize),this.ctx&&this.ctx.clearRect(0,0,this.width,this.height),this.warmLinenBuffer=null)}destroy(){this.dispose()}}const gi=[{index:0,id:"hibiscus",aliases:["01-lacquerware","lacquerware","03-hibiscus","hibiscus","foshang","poppy","red-head","01-head"],storyIndex:0,storyCode:"01",storyName:"坊巷红焙",storyEn:"RED SILENCE",role:"初嗅 · HEAD",nameZh:"佛桑花",nameEn:"FUZHOU HIBISCUS",latin:"Hibiscus rosa-sinensis",width:34,height:34,palette:{k:"#26070c",d:"#640b13",m:"#96141e",r:"#c41d27",h:"#e23941",p:"#e8565d",y:"#eab952",w:"#fae09b",s:"#283a1f",g:"#4a6636",l:"#739256"},grid:["..................................","..................................","..................ppppppp.........","..........ppp....pppppppp.........",".........ppppphh.hpphppppp........","........ppphhhhhhhhhhhhhpp........","........ppphhhhrhhhhhhhhhh........","........phhhhrhrhrhrhrhhhh........",".......pphhrhrrrrrrrrryywh........",".......hhhhrrrrdddddrrypy.........","........hrrrrrddddddppryrrr.......",".........drrdddddddppdmmrrrr......","..........drmdddykppddmmrrrrd.....","........rrmmmdddkpkkddmmmmrrrd....",".......drrrmmdddkkydddmmmrrrrr....",".......rrrmmmmddddddddmmmmrrrr....",".......rrrmmmmmddddddmmmmmmmrd....",".......rrrmmmmmmdddmmmmmmmrr......",".......rrrmmmmmmmmmmmmmmmmr.......",".......drmmmmmmmmmmmmmm..d........","........drrdmmdmmmmmmmm...........","...............mmmmmmmm...........",".........l.ll..mmmmmmmd...........","........llllll.mmmmmmmd...........","........gllgllgsdmmmmd............","........ssglllgsgssssss...........",".........ssssglsssgggllg..........","..........sssssgslllgll...........","..............sgsglllll...........","..............sg..lll.............",".............sg...................",".............sg...................",".............sg...................",".............s...................."]},{index:1,id:"tanyang-tea",aliases:["02-oil-umbrella","oil-umbrella","tanyang-tea","black-tea","tanyang","tea","red-heart","01-heart"],storyIndex:0,storyCode:"01",storyName:"坊巷红焙",storyEn:"RED SILENCE",role:"茶骨 · HEART",nameZh:"坦洋工夫",nameEn:"TANYANG CONGOU",latin:"Camellia sinensis",width:34,height:34,palette:{d:"#1c2c1b",m:"#2f4a2a",l:"#4e703f",v:"#85a469",b:"#4b2c1b",c:"#804e2a",a:"#c7862e",y:"#e6b858",w:"#f7df9c"},grid:["..................................","..................................","......................c...........","......................a...........",".....................ca...........","....................cwy...........","....................cwy...........","...........mvvv....cwwy...........","...........mvvvvv..cway...........","...........mmvvvv.ccwyy...........","...........mmlvvvvccwyy...........","............mmvvvvcwyy............","............mmmvlvcwy.ddddddd.....",".............mmmvlcwadddddddmm....",".......ll.....mmmvccdddddmmvvl....","....dllllllll...mmbddddmmvvmll....",".....mvmllllll....bddmmvvmllll....",".....dmvvmlllll..bddmvvmlllll.....",".....dddvvmllll..bdvvmmlllll......",".....dddmmvvmllm.bddmlllllll......","......ddddmvvmmd.bc.dmlll.........","......dddddmmvvdbc................",".......dddddddvdbc................",".........dddddddbc.d..............","..........d.....b.ddddd...........","...............bddddddddd.........","...............bdvvvvvvvdd........","...............bcmllllllll........","..............bc..lllllll.........","..............bc.....l............","..........ba..bc..................","...........bbbbbbbbcb.............","...................bbb............",".................................."]},{index:2,id:"old-banyan",aliases:["06-old-banyan","old-banyan","banyan","gurong","ficus","red-base","01-base"],storyIndex:0,storyCode:"01",storyName:"坊巷红焙",storyEn:"RED SILENCE",role:"尾韵 · BASE",nameZh:"百年古榕",nameEn:"ANCIENT BANYAN",latin:"Ficus microcarpa",width:34,height:34,palette:{k:"#17271a",d:"#27432a",m:"#42683f",l:"#69905a",s:"#95b57c",b:"#3b2a1f",t:"#634936",r:"#8d6f54",p:"#b39779"},grid:["..................................","..................................","..................................",".................s................","..............ssssssss............","...........ssssssssllll...........","..........sslllsssllmmlls.........","........sssllmllsllmmmmlsslm......",".......llllllmmlllmmmmmmlllm......","......sllmmmllmmmdmmmmmmmmml......","....ssslmmmmmlmmdddmmmmmddssssl...","...llllmmmmmmmmddddddmmddlllllm...","...mmmdmmmmddddddmmmddddmlmmmmmm..","...mddkdddmdkkkdmmmdkkddmmmddddm..","...mdkkkkmmdkkdmmmddkkkddddkkkdd..","...dddddddddddddddddddkkkkddddk...",".....dddkkkddddkkkkkddkkkkkddkk...","......dkkkkkdddkkkkkkkkkkkkkk.....","......t..r.t..kkbkkk.t.r..t.......","......t..r.t..r.tbtb.t.r..t.......","......t..r.t..rbtttb.t.r..t.......","......t..r.t..rbtttb.t.r..t.......","......t..r.t..rbtttb.t.r..t.......","......t..r.t..rbtttbbt.r..t.......",".........r....rbtttbbt.r..t.......","......p..r....bbtttbbt.r..t.......",".........r..p.bbtttbbt.r..p.......",".........r...bbbtttbbt.r..........",".........r...rbbttt.bpbr..........",".........r..bpbbttt.bbbr..........",".........pbbbbb.ttt..bbpbb........","........d.dmbmd.dmtmd.dmbmd.......","..........bbk..kttk..k.bbb........",".................................."]},{index:3,id:"fuzhou-jasmine",aliases:["04-fuzhou-jasmine","fuzhou-jasmine","jasmine","moli","rain-head","02-head"],storyIndex:1,storyCode:"02",storyName:"烟山雨窨",storyEn:"AFTER RAIN",role:"初嗅 · HEAD",nameZh:"单瓣茉莉",nameEn:"SINGLE-PETAL JASMINE",latin:"Jasminum sambac",width:34,height:34,palette:{s:"#1d2f1d",d:"#2c4729",g:"#4a6c40",l:"#739463",o:"#6f7368",c:"#c8c6b8",w:"#f0eee6",p:"#ffffff",a:"#d4a442",y:"#f5cf6e"},grid:["..................................","..................................","..................................","..................................",".............oo.............oo....",".......o....owo...........occp....",".......cpo.ocwo..dg.......ccwp....",".......cwppocpo.slgg....opcwpo....",".......ocwpcwpoooolgg..ocpwpo.....","........ocwcwpcccccogg.cwpco......","......ooppcacwwwppolgg.cpo........",".....oppwwwyawppooslgg.gs.sss.....","....owwcccpwwwco.ssdlsssssssss....","......oooopcppwco..ss.sslllldss...",".........pwcoppco....ss.dgddllg...","........gpwcooppc...ss...ggggg....","......gggpcoggsoo..ss.....gg......","......slloolllls...s.wosss.oo.....",".......ssosssss...ssscpossowo.....","........ssssss...ssssowpocwpo.....",".............s..ss..docwocpos.....",".............s.ss....oocawplds....",".......ggg...sss...opppwyaccog....",".....gggggg...ssssowwccowppwco....","....dllldggd.sssllsooo.pwoopppo...",".....ssdllllss..dllsss.pwo........","......sssssss...ggdldsspco........",".......sssss....gggdldsoc.........",".........ss......ggggls.o.........","........ss........ggggg...........",".......ss.........................",".......s..........................","..................................",".................................."]},{index:4,id:"slate-moss",aliases:["05-shoushan-stone","shoushan-stone","slate-moss","moss","qingshi","bluestone","rain-heart","02-heart"],storyIndex:1,storyCode:"02",storyName:"烟山雨窨",storyEn:"AFTER RAIN",role:"茶骨 · HEART",nameZh:"青石板苔",nameEn:"BLUESTONE MOSS",latin:"Bryum argenteum",width:34,height:34,palette:{k:"#272f36",b:"#4a5661",q:"#7e8e9c",d:"#1c301d",m:"#335430",l:"#568049",s:"#86ad72",w:"#cddfc1"},grid:["..................................","..................................","..................................","..................................","...............s..................","..................................","...............w......s...........","..........s....l.....l............","..........wl.........l............",".......s...l..l.....l.....s.......",".......w....ssmm..s.m.....w.......",".......l.....ll....l......l.......","........l.....lww..l.....l........","........l...wwllwwwl.....l........","........s.mlswlslslwss..s.m.......",".........l.llslswllswsl.l.........",".........lslmlsslmllsslls.........",".........lllmmlllmmwlssll.........",".......s.lmlmwmmllmdmsslm.........","......ssslmlmmddmlmdmlwwslsw......",".....mlssllmmmdddmmlmllsslllss....",".....mmlslwdmlldmmlslmmwslmmls....","....llmmlllddmllmdmllmmmlllmml....","....mlmdmmlmddmlmmdmllmdmllmdd....","....dmmmddmmmddmmmddmmmddmmmdd....","....ddmmdddmmdddmmmdddmmdddmmd....","....bbdbbbbdmmdddmmqqqdmdddddd....","....kkkbbbbbbddbbbbbbbbbbdddqq....","....kkkkkkbbbbbbbbkkkkkbbbkkkk....","..........kkkkkkkkk...kkkkk.......","..................................","..................................","..................................",".................................."]},{index:5,id:"cangshan-rain",aliases:["07-shangxiahang","shangxiahang","cangshan-rain","rain-vetiver","vetiver","cangshan","rain","rain-base","02-base"],storyIndex:1,storyCode:"02",storyName:"烟山雨窨",storyEn:"AFTER RAIN",role:"尾韵 · BASE",nameZh:"仓山雨雾",nameEn:"CANGSHAN VETIVER & RAIN",latin:"Chrysopogon zizanioides",width:34,height:34,palette:{k:"#2a1e18",t:"#594130",r:"#7f6849",o:"#b29a72",d:"#253a26",m:"#3d5c3a",l:"#5e8053",s:"#8aa87c",c:"#6a8a91",w:"#a4c4ca"},grid:["..................................","..................................",".................m................","...............l.m.s..............","....c......m...l.m.s...d.....c....","....c......m.s.l.m.s.l.d.....c....","....w...l...ms.l.m.s.l.d.....w....","........ll..mss.lm.s.ld...m.......",".........l..m.s.lm.s.ld..mm.......","......s...l..ms.lm.slld..m........",".......s..l..ms.lm.sl.dcmm..s.....","........s..l.msslm.slddwm..s......",".........s.llmmslm.sld.mm.s.......","..........s.l.mslmssld.m.s........",".......c..wsllmslmslldmms.........",".......w...sslmslmsld.ms..c...c...","............sl.mlmsldmss..w...c...",".............slmsmsldms.......w...",".............slmsmldms............","..............smsmlds.............","..............ttttttt.............","..............kkkkkkt.............",".....c........tttttttt............",".....w.........rokoro.t.....c.....","..............orokoooot.....w.....","..............orokooro.t..........",".............oro.ko.oro...........",".............oro.ko.oro...........","............o.ro.ko.or.o..........","...........ooro..ko...roo.........","...........o.ro.oko..or.o.........","..........o..r..ok...or...........","............r....k....r...........",".................................."]},{index:6,id:"minjiang-olive",aliases:["09-minjiang-olive","minjiang-olive","olive","ganlan","green-olive","night-head","03-head"],storyIndex:2,storyCode:"03",storyName:"双杭夜炭",storyEn:"NIGHT THREAD",role:"初嗅 · HEAD",nameZh:"闽江青橄榄",nameEn:"MINJIANG GREEN OLIVE",latin:"Canarium album",width:34,height:34,palette:{b:"#473122",t:"#7a5c42",d:"#162b1c",m:"#24442b",g:"#3b613e",o:"#4d6b26",j:"#7ea83e",h:"#b3d45e",w:"#eef6c8"},grid:["..................................","..................................","..................................","..................................","....................g.............","....................mg............","...................dmg..hhhjj.....","...........m.......dmgg.hhjjoob...","...........dg......ddmghhjjoobb...","...........dmg.....ddmgbjjooo.....","...........ddmg.....dmg..oob......","............dmgg....dmg.btdddd....","............dmmg.....ddttbmmmdd...","....dg......ddmg.....ddb..mggmmd..",".....mgg.....ddmg...btb.....gggg..",".....dmgg.....dmm..btb............",".....ddmgg.....dd.ttb.............","......dmmg......dtb.b.............",".......dmgg....btb..bhhh..........",".......ddmg...ttb...hhhhhh........",".........dm.btb.....ojjhhhh.......","..........ddtbb.....ojjjjhh.......","..........ttbohhw....ojjjjj.......","........btb..ojhhh...oooojj.......",".......btbmddjjjhh....ooooo.......","......ttb.gmdojjjhh...............","....btb..ggddoojjjh...............","....bb...gmdd.oojj................",".........gmd...ooo................",".........gd.......................",".........m........................","..................................","..................................",".................................."]},{index:7,id:"pine-smoke",aliases:["08-luoxing-pagoda","luoxing-pagoda","pine-smoke","pine","smoke","charcoal","night-heart","03-heart"],storyIndex:2,storyCode:"03",storyName:"双杭夜炭",storyEn:"NIGHT THREAD",role:"茶骨 · HEART",nameZh:"炭焙松烟",nameEn:"CHARCOAL PINE SMOKE",latin:"Pinus massoniana",width:34,height:34,palette:{k:"#231c24",b:"#4c3527",e:"#c94c28",y:"#f2a944",d:"#1a2f22",m:"#2f523a",l:"#587f60",i:"#333a5c",v:"#5e678c",a:"#9ba3be"},grid:["..................................","..................................","..................................","..................a...............",".................aa...............",".................a.....a..........","................aa......a.........","................aa......a.........","................aa......a.........","................aa......v.........","................ii.....a..........","................ia....aa..........","..........a.....ia...aa...........","...........a...viv..aa............","...............vi..a..............","...............ii..........d.m....","........m.l.d.viv..........d.m....",".......d.ml.d.viv...m.l.d..d.m.l..",".......ddm..d.viv..d..l.d.md.ml..d","......lld.mld.iiv..d.ml..m.dmlldd.",".....m.lldmld.viv...dmld.mldmldd..","......mmmldld.vii...dmldmlldddmmm.","....dddddmll...yiie.dmlmlldddllll.","..........dmbb.kkkk..mdlddbmmdd...",".............b.eyyek.mlmmm.....dd.","..............keyyebbbmb.........d",".........mm....kkkkbb.............","...........mmmmbbb................",".........ddddlm...................",".......bbbllmm....................",".......bb..mmd....................","...........m.d....................","............d.....................",".................................."]},{index:8,id:"night-bloom",aliases:["night-bloom","night-lantern","lantern","shuanghang","night-base","03-base"],storyIndex:2,storyCode:"03",storyName:"双杭夜炭",storyEn:"NIGHT THREAD",role:"尾韵 · BASE",nameZh:"双杭夜灯",nameEn:"SHUANGHANG NIGHT BLOOM",latin:"Nocturne Serica",width:34,height:34,palette:{k:"#231f2e",b:"#473b4f",i:"#312b5c",v:"#5c4da0",l:"#8d79de",p:"#bfb2f2",a:"#df9636",y:"#f5cc62",w:"#fff2be",d:"#78141c",r:"#bf222b"},grid:["..................................","..................................","..................................","..................................",".......kkkkkkkkkkb................",".....kkkkkkk.....b................",".................b................",".................a................",".............kkkkkkkkk............",".............kakakakak............",".............ilvlllvli......l.....","............ivvllallvvi....lyl....","......l....ivlvaaaaavlvi....l.....",".....lyl...ivvvyyyyyvvvi..........","......l...iiavvyyyyyvvaii.........","..........ivavvywwwyvvavi.........","..........ivavvwwwwwvvavi.........","..........ivavvywwwyvvavi.........","..........iiavvyyyyyvvaii.........","...........ivvvyyyyyvvvi..........","...........ivlvaaaaavlvi....l.....","........l...ivvllallvvi....p......",".......p.....ilvlllvli............",".............kakakakak............",".............kkkkkkkkk............",".................y................",".................r................",".................r................","................rdr...............","................rdr...............","................rdr...............","................rd.r..............","...............rrd.r..............",".................d................"]}],mc=Object.freeze(gi.reduce((s,t)=>{s[t.id]=t;for(const e of t.aliases)s[e]=t;return s},{}));function Hi(s){if(typeof s=="number"&&Number.isFinite(s))return gi[Math.max(0,Math.min(gi.length-1,Math.floor(s)))];if(typeof s=="string"){const t=s.trim().toLowerCase();if(mc[t])return mc[t];const e=gi.find(n=>n.id.includes(t)||t.includes(n.id)||n.nameZh.includes(s)||n.nameEn.toLowerCase().includes(t)||n.latin.toLowerCase().includes(t));if(e)return e}if(s&&typeof s=="object"){if(typeof s.patternId=="string")return Hi(s.patternId);if(typeof s.id=="string")return Hi(s.id);if(typeof s.nameZh=="string")return Hi(s.nameZh);if(typeof s.name=="string")return Hi(s.name);if(typeof s.index=="number")return Hi(s.index)}return gi[0]}const zr={top:{palette:{r:"#b41d26",k:"#211d1b",y:"#c99b44",g:"#465b36"},grid:["........k...........",".......k.k..........","......k...k.........",".......k.k..........","........k...........","..rr..rr..rr..rr..rr","rr..rr..rr..rr..rr.."]},bottom:{palette:{r:"#b41d26",k:"#211d1b",y:"#c99b44",g:"#465b36"},grid:["rr..rr..rr..rr..rr..","..rr..rr..rr..rr..rr","........k...........",".......k.k..........","......k...k.........",".......k.k..........","........k..........."]},footer:{palette:{r:"#c81d25",d:"#7a1219",g:"#567042",w:"#e6dfd2"},grid:["..r....g...g..",".rwr....g.g...","..r......g....","d.d.d.d.d.d.d."]}},gc={I:["########","########",".######.","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..","..####..",".######.","########","########"],M:["######.......#######","######.......#######","..####........####..","..####........####..","..#####......#####..","..#####......#####..","..#####......#####..","..#####......#####..","..######.....#####..","..######....######..","..##.###....######..","..##.###....#.####..","..##.####...#.####..","..##.####...#.####..","..##..###..##.####..","..##..###..##.####..","..##..####.#..####..","..##..####.#..####..","..##...#####..####..","..##...#####..####..","..##...####...####..","..##...####...####..","..##....###...####..","..##....###...####..","######..###.########","######......########"],N:["######...######","######...######","..####.....##..","..#####....##..","..#####....##..","..#####....##..","..######...##..","..######...##..","..##.###...##..","..##.####..##..","..##.####..##..","..##..###..##..","..##..####.##..","..##..####.##..","..##...###.##..","..##...######..","..##...######..","..##....#####..","..##....#####..","..##....#####..","..##.....####..","..##.....####..","..##.....####..","..##......###..","######....###..","######....###.."],D:["#########.......","##########......","..####..###.....","..####...###....","..####....###...","..####.....###..","..####.....###..","..####.....####.","..####......###.","..####......###.","..####......####","..####......####","..####......####","..####......####","..####......####","..####......####","..####......###.","..####......###.","..####.....####.","..####.....###..","..####.....###..","..####....###...","..####...###....","..####..###.....","##########......","#########......."],U:["########.######","########.######","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","..####.....##..","...###.....##..","...###.....##..","...####...##...","....###...##...",".....######....","......####....."],B:["##########.....","##########.....","..####...###...","..####...###...","..####....###..","..####....###..","..####....###..","..####....###..","..####....###..","..####...###...","..####...###...","..#########....","..#########....","..####..####...","..####...####..","..####....####.","..####.....###.","..####.....####","..####.....####","..####.....####","..####.....###.","..####.....###.","..####....####.","..####...####..","############...","##########....."],L:["########.....","########.....","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####.......","..####......#","..####.....##","..####.....##","..####.....##","..####....###","..####....###","#############","#############"],O:[".......#.......",".....#####.....","....###.###....","...###...###...","..###.....###..","..###.....###..",".####.....####.",".###.......###.",".###.......###.",".###.......###.",".###.......###.","####.......####","####.......####","####.......####","####.......####",".###.......###.",".###.......###.",".###.......###.",".###.......###.",".####.....####.","..###.....###..","..###.....###..","...###...###...","....###.###....",".....#####.....",".......#......."],"&":[".......#........",".....#####......","....######......","...###...##.....","...###...##.....","...###...##.....","...###...##.....","...###...##.....","...####..##.....","...#####........","...#####........","....####........",".....####.......","...#############","..##############","..###.#####.##..",".####..####.##..",".###...####.#...",".###....#####...",".###....#####...",".###.....####...",".###.....####...","..###....#####..","..####...#######","...#############","....#####..#####"]," ":["....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","....","...."]},Yg=[{id:"mini-rosette",palette:{p:"#8c7e7c",h:"#b3a39e",c:"#6e5256",g:"#4b5a42"},grid:["....pp.....","..ppphpp...",".pphchhpp..","..ppphpp...","....pp.g...","......g....",".....g.g...","....g......"]},{id:"mini-jasmine",palette:{w:"#9e978e",c:"#7a7268",y:"#a38d65",g:"#4c5c43"},grid:["...w.......","..www..w...",".wwywwww...","..www..w...","...w..g....",".....gg....","....g......"]},{id:"mini-hibiscus-bud",palette:{r:"#7d3a41",h:"#a4565e",d:"#4f2227",g:"#46543d"},grid:["....rh.....","...rhrh....","..drhrhd...","...drhd....","....gg.....","...g..g....","....g......"]},{id:"mini-cluster",palette:{p:"#918583",h:"#b5aaa6",d:"#5c5252",g:"#47553f"},grid:["..hp....hp.",".hphh..hph.","..dp....dp.","....g..g...",".....gg....","....g......"]}],vc=new Map;function qg(s){let t=vc.get(s);if(t)return t;const e=s.startsWith("#")?s.slice(1):s,n=parseInt(e,16);return t=[n>>16&255,n>>8&255,n&255],vc.set(s,t),t}function _c(s,t){const e=Math.max(0,Math.min(255,s[0]+t)),n=Math.max(0,Math.min(255,s[1]+t)),i=Math.max(0,Math.min(255,s[2]+t));return`rgb(${e},${n},${i})`}function Ns(s,t,e,n,i,r={}){const{alpha:o=1,scale:a=1,darkGround:l=!1,glint:c=0}=r;if(o<=.005||a<=.01)return;const d=qg(i),h=n*a,u=t+n*.5,f=e+n*.5,p=h*(l?.39:.415),v=u-p,g=f-p,m=u+p,M=f+p,y=Math.max(1.1,h*(l?.265:.315)),_=s.globalAlpha;o<.999&&(s.globalAlpha=_*o),s.lineCap="round";const w=Math.max(.5,h*.075);s.strokeStyle=l?"rgba(0, 0, 0, 0.52)":"rgba(26, 20, 15, 0.20)",s.lineWidth=y*1.18,s.beginPath(),s.moveTo(v,g+w),s.lineTo(m,M+w),s.moveTo(v,M+w),s.lineTo(m,g+w),s.stroke(),s.strokeStyle=_c(d,-24),s.lineWidth=y,s.beginPath(),s.moveTo(v,g),s.lineTo(m,M),s.stroke(),s.strokeStyle=_c(d,c>0?Math.round(c*55):4),s.lineWidth=y,s.beginPath(),s.moveTo(v,M),s.lineTo(m,g),s.stroke(),h>=5.2&&(s.strokeStyle=c>.15?`rgba(255, 245, 232, ${Math.min(.75,.26+c*.55)})`:l?"rgba(255, 235, 230, 0.16)":"rgba(255, 252, 244, 0.24)",s.lineWidth=Math.max(.65,y*.34),s.beginPath(),s.moveTo(u-p*.42,f+p*.42-.35),s.lineTo(u+p*.42,f-p*.42-.35),s.stroke()),o<.999&&(s.globalAlpha=_)}function yc(s,t,e={}){const n=zr[t]||zr.top,i=e.darkGround??t==="footer",r=e.cellSize??(t==="footer"?6:6.2),o=e.progress??1,a=Math.min(window.devicePixelRatio||1,2),l=s.getBoundingClientRect(),c=Math.max(300,Math.round(l.width||s.clientWidth||1200)),d=n.grid.length,h=e.padY??4,u=Math.ceil(d*r+h*2);(s.width!==Math.round(c*a)||s.height!==Math.round(u*a))&&(s.width=Math.round(c*a),s.height=Math.round(u*a),s.style.height=`${u}px`);const f=s.getContext("2d");f.setTransform(a,0,0,a,0,0),f.clearRect(0,0,c,u);const p=n.grid[0].length,v=Math.floor(c/r),g=(c-v*r)*.5,m=Math.ceil(v*Math.max(0,Math.min(1,o)));for(let M=0;M<m;M++){const y=M%p,_=o<1?Math.max(0,Math.min(1,(m-M)/4)):1;for(let w=0;w<d;w++){const A=n.grid[w][y];A==="."||!n.palette[A]||Ns(f,g+M*r,h+w*r,r,n.palette[A],{darkGround:i,alpha:_,scale:.75+.25*_,glint:_<.9?(1-_)*.6:0})}}}const Mr=[.33,.65,1],$g=[.02,.34,.66];function Me(s){return s<0?0:s>1?1:s}function Ee(s,t,e){return s+(t-s)*e}function Bi(s){const t=1-Me(s);return 1-t*t*t}function jg(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ki(s,t,e,n,i){const r=1-i,o=i*i,a=r*r,l=a*r,c=o*i;return{x:l*s.x+3*a*i*t.x+3*r*o*e.x+c*n.x,y:l*s.y+3*a*i*t.y+3*r*o*e.y+c*n.y}}function Zg(s,t,e,n=.04,i=46){const r=[],o=Math.cos(s),a=Math.sin(s),l=-a,c=o;for(let h=0;h<=i;h++){const f=h/i*Math.PI*2,p=(1-Math.cos(f))*.5,v=Math.sin(f),g=Math.pow(Math.sin(p*Math.PI),.78)*(1-.16*p),m=1+.032*Math.sin(f*3+s*1.4),M=p*t,y=Math.sin(p*Math.PI)*n*t,_=v*e*g*m+y;r.push({x:o*M+l*_,y:a*M+c*_})}const d=[];for(let h=0;h<=14;h++){const u=h/14*.88,f=u*t,p=Math.sin(u*Math.PI)*n*t;d.push({x:o*f+l*p,y:a*f+c*p})}return{contour:r,vein:d}}function Jg(s,t,e,n=.04,i=30){const r=t.x-s.x,o=t.y-s.y,a=Math.hypot(r,o)||1,l=r/a,c=o/a,d=-c,h=l,u=[];for(let p=0;p<=i;p++){const g=p/i*Math.PI*2,m=(1-Math.cos(g))*.5,M=Math.sin(g),y=Math.pow(Math.sin(m*Math.PI),.84)*(1-.14*m),_=Math.sin(m*Math.PI)*n,w=M*e*y+_;u.push({x:s.x+l*(m*a)+d*w,y:s.y+c*(m*a)+h*w})}const f=[];for(let p=0;p<=10;p++){const v=p/10,g=Math.sin(v*Math.PI)*n;f.push({x:s.x+l*(v*a)+d*g,y:s.y+c*(v*a)+h*g})}return{contour:u,vein:f}}function Kg(){const s=jg(20260429),e=[{id:"top",angle:-98*Math.PI/180,length:.9,width:.34,curveBias:-.03,palette:["#38050a","#680b14","#98141f","#bd1d28","#d62e39"],tipPalette:["#a81824","#c72430","#de3d48"],wash:"rgba(182, 22, 34, 0.24)",strands:190},{id:"upper-left",angle:-166*Math.PI/180,length:.81,width:.31,curveBias:.04,palette:["#3d060c","#6e0c16","#9e1521","#c2202c","#da3440"],tipPalette:["#b01a26","#ce2835","#e4424d"],wash:"rgba(176, 20, 32, 0.22)",strands:175},{id:"upper-right",angle:-24*Math.PI/180,length:.86,width:.32,curveBias:.035,palette:["#44070e","#760e18","#aa1724","#ca2431","#e03b47"],tipPalette:["#ba202c","#d52f3c","#e84d58"],wash:"rgba(190, 26, 38, 0.24)",strands:180},{id:"lower-left",angle:126*Math.PI/180,length:.72,width:.29,curveBias:-.04,palette:["#692c38","#8f4d5b","#b87a87","#d5a4ae","#e8c7ce"],tipPalette:["#c48895","#ddaeb8","#efd3d9"],wash:"rgba(205, 134, 148, 0.22)",strands:165},{id:"lower-right",angle:46*Math.PI/180,length:.77,width:.3,curveBias:.035,palette:["#5f222e","#89404e","#b36b79","#d29aa5","#e6bfc7"],tipPalette:["#be7987","#d9a4af","#ecccd3"],wash:"rgba(198, 122, 138, 0.22)",strands:165}].map(h=>{const u=Zg(h.angle,h.length,h.width,h.curveBias,44);return{...h,...u}}),n=[{x:-.03,y:.14},{x:-.22,y:.48},{x:-.48,y:.84},{x:-.76,y:1.2}],i=[];for(let h=0;h<=38;h++)i.push(ki(n[0],n[1],n[2],n[3],h/38));const r=[{base:ki(n[0],n[1],n[2],n[3],.36),tip:{x:.04,y:.76},width:.14,curve:.03,strands:58},{base:ki(n[0],n[1],n[2],n[3],.62),tip:{x:-.82,y:.88},width:.145,curve:-.025,strands:62},{base:ki(n[0],n[1],n[2],n[3],.72),tip:{x:-.32,y:1.15},width:.138,curve:.025,strands:58}].map(h=>({...h,...Jg(h.base,h.tip,h.width,h.curve,28)})),o=[],a=["#23391b","#365528","#52773a","#759c51","#95ba6d"];for(let h=0;h<40;h++){const u=h/40,f=Math.min(1,(h+1.35)/40),p=ki(n[0],n[1],n[2],n[3],u),v=ki(n[0],n[1],n[2],n[3],f),g=v.x-p.x,m=v.y-p.y,M=Math.hypot(g,m)||.01,y=-m/M,_=g/M,w=.018*(1-.2*u);o.push({x0:p.x-y*w,y0:p.y-_*w,x1:v.x+y*w,y1:v.y+_*w,color:a[h%3===0?1:2],width:1.25,group:"stem",petalIdx:-1})}for(const h of r){const u=h.tip.x-h.base.x,f=h.tip.y-h.base.y,p=Math.hypot(u,f)||1,v=u/p,g=f/p,m=-g,M=v,y=Math.floor(h.strands/2);for(const _ of[-1,1])for(let w=0;w<y;w++){const A=.05+w/y*.9,E=Math.pow(Math.sin(A*Math.PI),.84)*(1-.14*A),C=Math.sin(A*Math.PI)*h.curve,S=Math.min(.99,A+.14),x=Math.pow(Math.sin(S*Math.PI),.84)*(1-.14*S),R=h.width*Math.max(E,x*.9)*(.94+s()*.1),D=h.base.x+v*(A*p)+m*C,L=h.base.y+g*(A*p)+M*C,N=h.base.x+v*(S*p)+m*(C+_*R),F=h.base.y+g*(S*p)+M*(C+_*R);let O=_>0?A>.35?3:2:A<.3?0:1;s()>.65&&(O=Math.min(a.length-1,O+1)),o.push({x0:D,y0:L,x1:N,y1:F,color:a[O],width:1.05+s()*.42,group:"leaf",petalIdx:-1})}for(let _=0;_<h.vein.length-1;_++)o.push({x0:h.vein[_].x,y0:h.vein[_].y,x1:h.vein[_+1].x,y1:h.vein[_+1].y,color:"#1b2e14",width:1.1,group:"leaf",petalIdx:-1})}const l=[];e.forEach((h,u)=>{const f=o.length,p=Math.cos(h.angle),v=Math.sin(h.angle),g=-v,m=p,M=[{r0:.02,r1:.48,share:.24,shadeBias:0,widthMul:1.05},{r0:.14,r1:.78,share:.3,shadeBias:1,widthMul:1},{r0:.32,r1:.96,share:.28,shadeBias:2,widthMul:.95},{r0:.56,r1:1.04,share:.18,shadeBias:3,widthMul:.85,featheredTip:!0}];for(const y of M){const _=Math.round(h.strands*y.share);for(let w=0;w<_;w++){const A=_>1?w/(_-1)*2-1:0,E=Math.max(-.99,Math.min(.99,A+(s()-.5)*.045)),C=1-.2*Math.pow(Math.abs(E),1.85),S=y.featheredTip?(s()-.45)*.11:(s()-.5)*.065,x=Math.max(.015,y.r0+(s()-.5)*.055),R=Math.max(x+.12,Math.min(1.06,y.r1*C+S)),D=Math.pow(Math.sin(Math.min(.96,x)*Math.PI),.78)*(1-.16*x),L=Math.pow(Math.sin(Math.min(.96,R)*Math.PI),.78)*(1-.16*R),N=Math.sin(Math.min(1,x)*Math.PI)*h.curveBias*h.length,F=Math.sin(Math.min(1,R)*Math.PI)*h.curveBias*h.length,O=E*h.width*D*.76+N,W=E*h.width*L*1.02+F,H=x*h.length,j=R*h.length,ct=p*H+g*O,dt=v*H+m*O,_t=p*j+g*W,Ft=v*j+m*W;let V;if(y.featheredTip)V=h.tipPalette[Math.floor(s()*h.tipPalette.length)];else{let J=y.shadeBias;Math.abs(E)>.7?J=Math.max(0,J-1):(Math.abs(E)<.24&&s()>.42||s()>.68)&&(J=Math.min(h.palette.length-1,J+1)),V=h.palette[J]}o.push({x0:ct,y0:dt,x1:_t,y1:Ft,color:V,width:(.98+s()*.52)*y.widthMul,group:"petal",petalIdx:u})}}l.push({start:f,end:o.length})});for(let h=0;h<24;h++){const u=h/24*Math.PI*2+(s()-.5)*.14,f=.09+s()*.06;o.push({x0:Math.cos(u)*.015,y0:Math.sin(u)*.015,x1:Math.cos(u)*f,y1:Math.sin(u)*f,color:h%3===0?"#2b0509":h%3===1?"#62101a":"#b87683",width:1.15,group:"heart",petalIdx:-1})}return{petals:e,petalStitchRanges:l,stemPts:i,stemCurve:n,leaves:r,stitches:o,pollenDots:[{x:0,y:0,r:.02,color:"#e8bc58"},{x:.038,y:-.034,r:.016,color:"#fae2a0"},{x:-.034,y:-.025,r:.015,color:"#e6b64e"},{x:.018,y:.042,r:.015,color:"#d49a3c"},{x:-.042,y:.03,r:.014,color:"#f7db92"}],bgPlacements:[{nx:.08,ny:.15,motifIdx:1,alpha:.34,phase:.3},{nx:.42,ny:.11,motifIdx:3,alpha:.28,phase:1.2},{nx:.8,ny:.14,motifIdx:1,alpha:.35,phase:2.1},{nx:.89,ny:.3,motifIdx:0,alpha:.3,phase:2.9},{nx:.12,ny:.36,motifIdx:2,alpha:.28,phase:3.6},{nx:.08,ny:.68,motifIdx:1,alpha:.36,phase:4.3},{nx:.16,ny:.84,motifIdx:0,alpha:.38,phase:5.1},{nx:.32,ny:.9,motifIdx:1,alpha:.34,phase:.9},{nx:.48,ny:.86,motifIdx:3,alpha:.3,phase:1.8},{nx:.84,ny:.72,motifIdx:2,alpha:.26,phase:2.6},{nx:.74,ny:.88,motifIdx:0,alpha:.26,phase:3.4}]}}class Qg{constructor({canvas:t,reducedMotion:e=!1,onDrop:n,onStitch:i,onStepChange:r}={}){if(!t)throw new Error("AtelierCanvas requires a canvas element");this.canvas=t,this.ctx=t.getContext("2d"),this.reducedMotion=!!e,this.onDrop=n||null,this.onStitch=i||null,this.onStepChange=r||null,this.model=Kg(),this.motifSprites=[],this.buildMotifSprites(),this.width=640,this.height=600,this.dpr=1,this.progress=0,this.targetProgress=.33,this.activeStep=0,this.autoPlaying=!1,this.animSpeed=.12,this.isActive=!0,this.disposed=!1,this.time=0,this.lastFrameTime=0,this.rafId=null,this._firedDrops=new Set,this._lastStitchSoundIdx=-1,this._lastStitchSoundAt=0,this.pointerX=0,this.pointerY=0,this._onPointerMove=o=>{const a=this.canvas.getBoundingClientRect();!a.width||!a.height||(this.pointerX=Me((o.clientX-a.left)/a.width)*2-1,this.pointerY=Me((o.clientY-a.top)/a.height)*2-1)},this.canvas.addEventListener("pointermove",this._onPointerMove,{passive:!0}),this._resizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(()=>this.resize()):null,this._resizeObserver&&this._resizeObserver.observe(this.canvas),this.resize(),this.reducedMotion?this.completeImmediately():(this.setStep(0,{immediate:!1}),this.startLoop())}buildMotifSprites(){this.motifSprites=Yg.map(t=>{const n=t.grid.length,i=t.grid[0].length,r=document.createElement("canvas");r.width=Math.ceil(i*5.2*2),r.height=Math.ceil(n*5.2*2);const o=r.getContext("2d");o.scale(2,2);for(let a=0;a<n;a++)for(let l=0;l<i;l++){const c=t.grid[a][l];c==="."||!t.palette[c]||Ns(o,l*5.2,a*5.2,5.2,t.palette[c],{darkGround:!0})}return{canvas:r,w:i*5.2,h:n*5.2}})}resize(){if(this.disposed)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(280,Math.round(t.width||this.canvas.clientWidth||640)),n=Math.max(280,Math.round(t.height||this.canvas.clientHeight||560)),i=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=n,this.dpr=i,(this.canvas.width!==Math.round(e*i)||this.canvas.height!==Math.round(n*i))&&(this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(n*i)),this.render()}setStep(t,{immediate:e=!1}={}){const n=Math.max(0,Math.min(2,Math.floor(t))),i=this.activeStep;this.activeStep=n,e||this.reducedMotion?(this.autoPlaying=!1,this.progress=Mr[n],this.targetProgress=this.progress,this.render()):(n===0?(this.progress=.01,this.targetProgress=Mr[0],this.animSpeed=.16,this._firedDrops.clear()):n===1?(this.progress=Math.max(.34,Math.min(this.progress,.35)),this.targetProgress=Mr[1],this.animSpeed=.14,this._firedDrops.clear()):(this.progress=this.progress<.66||this.progress>.96?$g[2]:this.progress,this.targetProgress=Mr[2],this.animSpeed=.095),this.autoPlaying=!0,this.startLoop()),i!==n&&this.onStepChange?.(n)}setProgress(t){const e=Me(Number.isFinite(t)?t:0);this.autoPlaying=!1;const n=this.progress;this.progress=e,this.targetProgress=e;const i=e<.34?0:e<.66?1:2;i!==this.activeStep&&(this.activeStep=i,this.onStepChange?.(i)),e>=.34&&e<=.68&&e>n&&this._checkDropTriggers(n,e),e>.66&&e>n&&this._checkStitchTriggers(performance.now()),e<.34&&this._firedDrops.clear(),this.render()}completeImmediately(){this.autoPlaying=!1,this.progress=1,this.targetProgress=1;const t=this.activeStep;this.activeStep=2,t!==2&&this.onStepChange?.(2),this.render()}setActive(t){this.isActive=!!t,this.isActive&&!this.reducedMotion&&!this.disposed?this.startLoop():!this.isActive&&this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null)}setReducedMotion(t){this.reducedMotion=!!t,this.reducedMotion?(this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.completeImmediately()):this.isActive&&this.startLoop()}startLoop(){if(this.rafId||this.disposed||this.reducedMotion||!this.isActive)return;this.lastFrameTime=performance.now();const t=e=>{if(this.disposed||!this.isActive||this.reducedMotion){this.rafId=null;return}const n=Math.min(.05,Math.max(.001,(e-this.lastFrameTime)/1e3));if(this.lastFrameTime=e,this.time+=n,this.autoPlaying){const i=this.progress,r=this.targetProgress>=this.progress?1:-1;this.progress+=r*this.animSpeed*n,(r>0&&this.progress>=this.targetProgress||r<0&&this.progress<=this.targetProgress)&&(this.progress=this.targetProgress,this.autoPlaying=!1),this._checkDropTriggers(i,this.progress),this._checkStitchTriggers(e)}this.render(),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}_checkDropTriggers(t,e){const n=Me((t-.34)/.32),i=Me((e-.34)/.32);[.26,.54,.8].forEach((o,a)=>{n<o&&i>=o&&!this._firedDrops.has(a)&&(this._firedDrops.add(a),this.onDrop?.(a))})}_checkStitchTriggers(t){if(this.progress<=.66||this.progress>=.999)return;const e=Me((this.progress-.66)/.34),n=Math.floor(e*this.model.stitches.length);n!==this._lastStitchSoundIdx&&t-this._lastStitchSoundAt>110&&(this._lastStitchSoundIdx=n,this._lastStitchSoundAt=t,this.onStitch?.(n,this.model.stitches.length))}_getStageTransform(){const t=Math.min(this.width*.36,this.height*.34),e=this.width*.56,n=this.height*.43;return{cx:e,cy:n,scale:t}}_toScreen(t,e){return{x:e.cx+t.x*e.scale,y:e.cy+t.y*e.scale}}render(){if(this.disposed)return;const t=this.ctx,e=this.width,n=this.height;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,e,n);const i=this._getStageTransform(),r=this.progress,o=Me(r/.34),a=Me((r-.34)/.32),l=Me((r-.66)/.34);this._drawBackgroundMotifs(t,e,n,l),a>.14&&this._drawDistillWash(t,i,a,l),this._drawChalkOutline(t,i,o,a,l),a>0&&l<.22&&this._drawEssenceDroplets(t,i,a,1-l*4.5);let c=null;l>.001&&(c=this._drawSatinStitches(t,i,l)),this._drawNeedleAndThread(t,e,n,i,o,a,l,c)}_drawBackgroundMotifs(t,e,n,i){const{bgPlacements:r}=this.model,o=this.reducedMotion?0:this.time,a=t.createRadialGradient(e*.54,n*.45,20,e*.54,n*.45,Math.max(e,n)*.58);a.addColorStop(0,"rgba(34, 24, 26, 0.18)"),a.addColorStop(.62,"rgba(13, 13, 14, 0)"),a.addColorStop(1,"rgba(5, 5, 6, 0.24)"),t.fillStyle=a,t.fillRect(0,0,e,n);for(let l=0;l<r.length;l++){const c=r[l],d=this.motifSprites[c.motifIdx];if(!d)continue;const h=Math.sin(o*.42+c.phase)*3.5-this.pointerX*5*(.4+l%3*.2),u=Math.cos(o*.36+c.phase*1.25)*3.5-this.pointerY*4.5*(.4+l%3*.2),f=.88+.12*Math.sin(o*.65+c.phase);t.save(),t.globalAlpha=c.alpha*f,t.drawImage(d.canvas,c.nx*e-d.w*.5+h,c.ny*n-d.h*.5+u,d.w,d.h),t.restore()}if(i>.05){const l=Bi(Me((i-.05)/.28))*.62,c=Math.sin(o*.7)*2.5;t.save(),t.strokeStyle=`rgba(214, 198, 124, ${l})`,t.lineWidth=1.15,t.lineCap="round",t.beginPath(),t.moveTo(e*.24,n*.14),t.bezierCurveTo(e*.31,n*.22+c,e*.34,n*.04-c,e*.44,n*.06),t.quadraticCurveTo(e*.52,n*.08+c*.6,e*.55,n*.18),t.stroke(),t.restore()}}_drawDistillWash(t,e,n,i){const r=Bi(Me((n-.16)/.62))*(1-i*.65);if(r<=.01)return;t.save();const o=t.createRadialGradient(e.cx,e.cy,e.scale*.04,e.cx,e.cy,e.scale*.88);o.addColorStop(0,`rgba(210, 38, 50, ${.3*r})`),o.addColorStop(.55,`rgba(165, 24, 38, ${.15*r})`),o.addColorStop(1,"rgba(130, 16, 28, 0)"),t.fillStyle=o,t.beginPath(),t.arc(e.cx,e.cy,e.scale*.9,0,Math.PI*2),t.fill();for(const l of this.model.petals)t.beginPath(),l.contour.forEach((c,d)=>{const h=this._toScreen(c,e);d===0?t.moveTo(h.x,h.y):t.lineTo(h.x,h.y)}),t.closePath(),t.globalAlpha=r*.68,t.fillStyle=l.wash,t.fill();const a=Bi(Me((n-.56)/.44))*(1-i*.65);if(a>.01){t.globalAlpha=a*.58,t.fillStyle="rgba(104, 152, 74, 0.24)";for(const l of this.model.leaves)t.beginPath(),l.contour.forEach((c,d)=>{const h=this._toScreen(c,e);d===0?t.moveTo(h.x,h.y):t.lineTo(h.x,h.y)}),t.closePath(),t.fill()}t.restore()}_drawChalkOutline(t,e,n,i,r){if(n<=.002)return;const o=Bi(Me((i-.14)/.52)),a=Bi(Me((i-.5)/.42)),l=Math.round(Ee(236,224,o)),c=Math.round(Ee(232,86,o)),d=Math.round(Ee(224,98,o)),h=Math.round(Ee(232,136,a)),u=Math.round(Ee(228,178,a)),f=Math.round(Ee(220,106,a)),p=(_,w,A,E=[4,3.8],C=1.1)=>{const S=Me(w);if(S<=.001||_.length<2)return null;const x=_.length-1,R=S*x,D=Math.floor(R),L=R-D;t.save(),t.strokeStyle=A,t.lineWidth=C,t.lineCap="round",t.setLineDash(E),t.beginPath();const N=this._toScreen(_[0],e);t.moveTo(N.x,N.y);let F=N;for(let O=1;O<=D&&O<_.length;O++)F=this._toScreen(_[O],e),t.lineTo(F.x,F.y);if(D<x&&L>.001){const O=this._toScreen(_[D],e),W=this._toScreen(_[D+1],e);F={x:Ee(O.x,W.x,L),y:Ee(O.y,W.y,L)},t.lineTo(F.x,F.y)}return t.stroke(),t.restore(),S<.99?F:null},v=r*this.model.stitches.length;let g=null;this.model.petals.forEach((_,w)=>{const A=this.model.petalStitchRanges[w],E=A?Me((v-A.start)/Math.max(1,A.end-A.start)):0,C=Ee(.8,.14,E),S=`rgba(${l}, ${c}, ${d}, ${C})`,x=w*.105,R=(n-x)/.24,D=p(_.contour,R,S,[4.2,3.8],1.12);if(D&&(g=D),n>x+.12&&E<.7){const L=`rgba(${l}, ${c}, ${d}, ${C*.65})`;p(_.vein,(n-x-.12)/.14,L,[3.2,4],.85)}});const m=Me(v/215),M=`rgba(${h}, ${u}, ${f}, ${Ee(.76,.12,m)})`,y=p(this.model.stemPts,(n-.56)/.24,M,[4.2,3.8],1.18);if(y&&(g=y),this.model.leaves.forEach((_,w)=>{const A=.7+w*.08,E=p(_.contour,(n-A)/.18,M,[3.8,3.6],1.05);E&&(g=E),n>A+.09&&p(_.vein,(n-A-.09)/.12,M,[3,3.8],.85)}),g&&n<.99){t.save();const _=t.createRadialGradient(g.x,g.y,.5,g.x,g.y,8.5);_.addColorStop(0,"rgba(255, 250, 240, 0.92)"),_.addColorStop(.45,"rgba(240, 232, 218, 0.34)"),_.addColorStop(1,"rgba(240, 232, 218, 0)"),t.fillStyle=_,t.beginPath(),t.arc(g.x,g.y,8.5,0,Math.PI*2),t.fill(),t.restore()}}_drawEssenceDroplets(t,e,n,i){if(i<=.01)return;const r=[{startT:0,impactT:.26,target:{x:0,y:-.02},ringColor:"170, 224, 126",ringColor2:"226, 68, 78"},{startT:.28,impactT:.54,target:{x:.24,y:-.22},ringColor:"234, 92, 98",ringColor2:"188, 228, 138"},{startT:.56,impactT:.8,target:{x:-.44,y:.72},ringColor:"154, 212, 114",ringColor2:"214, 236, 174"}];t.save();for(const o of r){const a=this._toScreen(o.target,e),l=a.y-e.scale*.85;if(n>=o.startT&&n<o.impactT){const c=Me((n-o.startT)/(o.impactT-o.startT)),d=c*c*(.4+.6*c),h=Ee(l,a.y,d),u=a.x,f=e.scale*.045*(.85+.25*c),p=t.createRadialGradient(u,h,f*.2,u,h,f*3.4);p.addColorStop(0,`rgba(218, 255, 174, ${.78*i})`),p.addColorStop(.4,`rgba(142, 212, 108, ${.34*i})`),p.addColorStop(1,"rgba(110, 180, 90, 0)"),t.fillStyle=p,t.beginPath(),t.arc(u,h,f*3.4,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(u,h-f*1.95),t.bezierCurveTo(u+f*.95,h-f*.4,u+f*1.05,h+f*.75,u,h+f*1),t.bezierCurveTo(u-f*1.05,h+f*.75,u-f*.95,h-f*.4,u,h-f*1.95),t.closePath();const v=t.createRadialGradient(u-f*.2,h-f*.1,f*.1,u,h+f*.1,f*1.3);v.addColorStop(0,`rgba(248, 255, 224, ${.98*i})`),v.addColorStop(.55,`rgba(182, 232, 128, ${.92*i})`),v.addColorStop(1,`rgba(98, 168, 76, ${.85*i})`),t.fillStyle=v,t.fill()}if(n>=o.impactT){const c=Me((n-o.impactT)/.44);if(c<1)for(let d=0;d<2;d++){const h=Me(c-d*.16);if(h<=0)continue;const u=e.scale*(.06+Bi(h)*(.56+d*.18)),f=(1-h)*(1-h)*.7*i;t.strokeStyle=`rgba(${d===0?o.ringColor:o.ringColor2}, ${f})`,t.lineWidth=1.3-h*.65,t.beginPath(),t.arc(a.x,a.y,u,0,Math.PI*2),t.stroke()}}}t.restore()}_drawSatinStitches(t,e,n){const{stitches:i,pollenDots:r}=this.model,o=i.length,a=n*o,l=Math.min(o,Math.floor(a)),c=a-l,d=Math.max(.75,e.scale/205);t.save(),t.lineCap="round";for(let u=0;u<l;u++){const f=i[u],p=this._toScreen({x:f.x0,y:f.y0},e),v=this._toScreen({x:f.x1,y:f.y1},e);t.strokeStyle="rgba(7, 2, 4, 0.28)",t.lineWidth=f.width*d*1.2,t.beginPath(),t.moveTo(p.x,p.y+.75),t.lineTo(v.x,v.y+.75),t.stroke(),t.strokeStyle=f.color,t.lineWidth=f.width*d,t.beginPath(),t.moveTo(p.x,p.y),t.lineTo(v.x,v.y),t.stroke(),u%4===0&&(t.strokeStyle="rgba(255, 238, 236, 0.13)",t.lineWidth=Math.max(.45,f.width*d*.3),t.beginPath(),t.moveTo(Ee(p.x,v.x,.24),Ee(p.y,v.y,.24)-.25),t.lineTo(Ee(p.x,v.x,.74),Ee(p.y,v.y,.74)-.25),t.stroke())}let h=null;if(l<o){const u=i[l],f=this._toScreen({x:u.x0,y:u.y0},e),p=this._toScreen({x:u.x1,y:u.y1},e),v={x:Ee(f.x,p.x,c),y:Ee(f.y,p.y,c)};t.strokeStyle=u.color,t.lineWidth=u.width*d*1.06,t.beginPath(),t.moveTo(f.x,f.y),t.lineTo(v.x,v.y),t.stroke(),h={anchor:v,entry:f,target:p,frac:c,group:u.group,petalIdx:u.petalIdx}}if(n>.92){const u=Me((n-.92)/.08);for(const f of r){const p=this._toScreen(f,e),v=Math.max(1.8,f.r*e.scale)*u;t.fillStyle="rgba(18, 5, 7, 0.45)",t.beginPath(),t.arc(p.x,p.y+.9,v*1.1,0,Math.PI*2),t.fill(),t.fillStyle=f.color,t.beginPath(),t.arc(p.x,p.y,v,0,Math.PI*2),t.fill()}}return t.restore(),h}_drawNeedleAndThread(t,e,n,i,r,o,a,l){const c=Math.min(e*.34,n*.36),d=this.reducedMotion?0:this.time;let h,u,f,p,v,g;if(a<=.001){const D=Math.sin(d*1.25)*2.4;h=e*.25+D*.5,u=n*.28+D,f=.41+Math.sin(d*.75)*.015,p=-16,v=n*.36,g="#c93848"}else if(a<.995&&l){const{anchor:D,entry:L,frac:N,group:F,petalIdx:O}=l,W=Math.sin(N*Math.PI)*12;f=.34+Math.sin(N*Math.PI*2)*.08,h=D.x+Math.cos(f)*(4-W*.45),u=D.y+Math.sin(f)*(4-W*.45),p=L.x,v=L.y,g=F==="stem"||F==="leaf"?"#79a156":O>=3?"#d98c9a":"#d64454"}else{const D=this._toScreen({x:.04,y:.16},i),L=Math.sin(d*1.05)*1.8;h=D.x+L*.4,u=D.y+L*.25,f=.35;const N=this._toScreen({x:.14,y:.2},i);p=N.x,v=N.y,g="#d87d8d"}const m=h-Math.cos(f)*c,M=u-Math.sin(f)*c;t.save();const y=(m+p)*.5,_=(M+v)*.5,w=Math.hypot(m-p,M-v),A=Math.min(78,28+w*.26)+Math.sin(d*2.2)*3.5,E=Ee(m,y,.48)+Math.sin(f)*18,C=Ee(M,_,.48)+A*.92,S=Ee(y,p,.65),x=Ee(_,v,.65)+A*.48;t.strokeStyle="rgba(0, 0, 0, 0.42)",t.lineWidth=2,t.lineCap="round",t.beginPath(),t.moveTo(m,M+1.6),t.bezierCurveTo(E,C+2.4,S,x+2.4,p,v+1.6),t.stroke(),t.strokeStyle=g,t.lineWidth=1.25,t.beginPath(),t.moveTo(m,M),t.bezierCurveTo(E,C,S,x,p,v),t.stroke(),t.strokeStyle="rgba(255, 224, 228, 0.36)",t.lineWidth=.5,t.beginPath(),t.moveTo(m,M-.4),t.bezierCurveTo(E,C-.5,S,x-.5,p,v-.4),t.stroke(),t.restore(),t.save(),t.translate(h,u),t.rotate(f),t.fillStyle="rgba(0, 0, 0, 0.40)",t.beginPath(),t.moveTo(1,2.8),t.lineTo(-c,1.4),t.lineTo(-c,4.2),t.closePath(),t.fill();const R=t.createLinearGradient(0,-1.6,0,1.6);R.addColorStop(0,"#ffffff"),R.addColorStop(.38,"#f0f3f7"),R.addColorStop(.75,"#a8b0ba"),R.addColorStop(1,"#585f6a"),t.fillStyle=R,t.beginPath(),t.moveTo(0,0),t.lineTo(-c*.22,-.95),t.lineTo(-c*.92,-1.55),t.quadraticCurveTo(-c*1.02,-1.4,-c*1.04,0),t.quadraticCurveTo(-c*1.02,1.4,-c*.92,1.55),t.lineTo(-c*.22,.95),t.closePath(),t.fill(),t.strokeStyle="rgba(255, 255, 255, 0.95)",t.lineWidth=.7,t.beginPath(),t.moveTo(-2,-.2),t.lineTo(-c*.9,-.95),t.stroke(),t.fillStyle="#111215",t.beginPath(),t.ellipse(-c*.93,0,c*.036,.62,0,0,Math.PI*2),t.fill(),t.strokeStyle=g,t.lineWidth=1.1,t.beginPath(),t.moveTo(-c*.95,-.4),t.lineTo(-c*.91,.65),t.stroke(),t.restore()}dispose(){this.disposed=!0,this.isActive=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.canvas.removeEventListener("pointermove",this._onPointerMove),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null)}}const xc="mindu-botanicals-gallery-styles",ys="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",Mc={"01-lacquerware":"脱胎漆器","02-oil-umbrella":"油纸伞","03-hibiscus":"佛桑花","04-fuzhou-jasmine":"单瓣茉莉","05-shoushan-stone":"寿山石印","06-old-banyan":"百年古榕","07-shangxiahang":"上下杭桥","08-luoxing-pagoda":"罗星塔","09-minjiang-olive":"闽江青榄"};function Sc(s,t){const e=s?.id||t?.id||"";return Mc[e]?Mc[e]:s?.nameCn||s?.nameZh||t?.nameZh||s?.nameEn||""}function Ln(s,t,e){return s<t?t:s>e?e:s}function Lo(s){if(!s||typeof s!="string")return"";if(/^(https?:|data:|blob:)/i.test(s))return s;try{const t=s.startsWith("/")?`.${s}`:s;return new URL(t,document.baseURI).href}catch{return s}}function tv(s,t){if(!s||typeof s!="object")return t;const e=Array.isArray(s.rows)?s.rows:Array.isArray(s.grid)?s.grid:null,n=s.palette;if(!e||!e.length||!n)return t;if(!Array.isArray(n)&&typeof n=="object"&&typeof e[0]=="string")return{width:e[0].length,height:e.length,palette:n,grid:e};if(Array.isArray(n)){const i={},r=n[0]==null||n[0]===""||String(n[0]).toLowerCase()==="transparent";for(let c=0;c<n.length;c++){const d=n[c];if(!d||String(d).toLowerCase()==="transparent")continue;const h=ys[c];h&&(i[h]=d)}const o=e.map(c=>{if(Array.isArray(c))return c.map(d=>{if(d==null||d<0||r&&d===0)return".";const h=ys[d];return h&&i[h]?h:"."}).join("");if(typeof c=="string"){let d="";for(let h=0;h<c.length;h++){const u=c[h];if(u==="."||u===" "||u==="_"||r&&u==="0")d+=".";else if(i[u])d+=u;else{const f=ys.indexOf(u);f>0&&f-1<n.length&&i[ys[f-1]]?d+=ys[f-1]:d+="."}}return d}return""}),a=o[0]?.length||0,l=o.length;if(a>=12&&l>=12&&Object.keys(i).length>0)return{width:a,height:l,palette:i,grid:o}}return t}function ev(){if(typeof document>"u"||document.getElementById(xc))return;const s=document.createElement("style");s.id=xc,s.textContent=`
    .bgal-root {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      user-select: none;
      -webkit-user-select: none;
      --bgal-canvas-size: clamp(228px, 21vw, 276px);
      --bgal-border-gap: 64px;
    }
    .bgal-border-wrap {
      width: 100%;
      overflow: hidden;
      line-height: 0;
      pointer-events: none;
      z-index: 2;
    }
    .bgal-border-wrap--bottom {
      position: absolute;
      left: 0;
      right: 0;
      /* Positioned cleanly across the corridor between specimen canvases and 2-line captions (homage to f_35_8.jpg!) */
      top: calc(var(--bgal-top-border-h, 52px) + var(--bgal-stage-pad-top, 30px) + var(--bgal-canvas-size) + 12px);
      pointer-events: none;
      z-index: 2;
    }
    .bgal-border-canvas {
      display: block;
      width: 100%;
      height: 50px;
    }
    .bgal-viewport {
      position: relative;
      width: 100%;
      overflow: hidden;
      padding: var(--bgal-stage-pad-top, 30px) 0 12px;
      cursor: grab;
      touch-action: pan-y;
      z-index: 1;
    }
    .bgal-viewport.is-dragging {
      cursor: grabbing;
    }
    .bgal-track {
      display: flex;
      align-items: flex-start;
      gap: clamp(68px, 9.2vw, 152px);
      padding-left: clamp(44px, 11vw, 168px);
      padding-right: clamp(44px, 11vw, 168px);
      will-change: transform;
      transform: translate3d(0, 0, 0);
    }
    .bgal-card {
      position: relative;
      flex: 0 0 auto;
      width: clamp(268px, 24vw, 330px);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      background: transparent;
      border: 0;
      padding: 0 6px 8px;
      margin: 0;
      cursor: pointer;
      color: inherit;
      font: inherit;
      outline: none;
    }
    .bgal-card:focus-visible {
      box-shadow: 0 0 0 2px rgba(180, 29, 38, 0.65);
      border-radius: 4px;
    }
    .bgal-canvas-frame {
      position: relative;
      width: var(--bgal-canvas-size);
      height: var(--bgal-canvas-size);
      display: grid;
      place-items: center;
      margin-bottom: var(--bgal-border-gap);
      transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .bgal-card:hover .bgal-canvas-frame,
    .bgal-card:focus-visible .bgal-canvas-frame {
      transform: translateY(-4px);
    }
    .bgal-specimen-canvas {
      display: block;
      width: 100%;
      height: 100%;
      image-rendering: auto;
    }
    /* Museum real-photograph vignette revealed gently on hover/focus */
    .bgal-photo-vignette {
      position: absolute;
      right: -28px;
      top: -6px;
      width: 112px;
      padding: 5px;
      background: rgba(246, 241, 232, 0.96);
      border: 1px solid rgba(58, 50, 44, 0.22);
      box-shadow: 0 14px 30px rgba(24, 18, 14, 0.16);
      opacity: 0;
      transform: translate3d(10px, 8px, 0) scale(0.92);
      transition: opacity 0.32s ease, transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
      pointer-events: none;
      z-index: 4;
    }
    .bgal-card:hover .bgal-photo-vignette,
    .bgal-card:focus-visible .bgal-photo-vignette,
    .bgal-card.is-photo-open .bgal-photo-vignette {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
    .bgal-photo-vignette[hidden] {
      display: none;
    }
    .bgal-photo-img {
      display: block;
      width: 100%;
      aspect-ratio: 1 / 1;
      object-fit: cover;
      background: #e6dfd2;
    }
    /* Ultra-minimal 2-line couture caption resting cleanly beneath the bottom border */
    .bgal-caption {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0;
      max-width: 300px;
      padding-top: 12px;
    }
    .bgal-title {
      font-family: var(--font-sans, 'Noto Sans SC', system-ui, sans-serif);
      font-size: 13.5px;
      font-weight: 500;
      letter-spacing: 0.22em;
      color: #3a322c;
      line-height: 1.5;
      padding: 6px 14px 2px;
      white-space: nowrap;
    }
    .bgal-latin {
      font-family: var(--font-display, 'Cormorant Garamond', Georgia, serif);
      font-style: italic;
      font-size: 16px;
      font-weight: 500;
      color: #54483e;
      line-height: 1.4;
      padding: 2px 12px 6px;
    }
    @media (max-height: 820px) and (min-width: 721px) {
      .bgal-root {
        --bgal-canvas-size: clamp(192px, 18vw, 224px);
        --bgal-border-gap: 54px;
        --bgal-stage-pad-top: 18px;
      }
      .bgal-caption {
        padding-top: 8px;
      }
      .bgal-title {
        padding: 4px 12px 2px;
      }
      .bgal-latin {
        padding: 2px 12px 4px;
      }
    }
    @media (max-width: 720px) {
      .bgal-root {
        --bgal-canvas-size: 210px;
        --bgal-border-gap: 56px;
        --bgal-stage-pad-top: 22px;
      }
      .bgal-track {
        gap: 44px;
        padding-left: 28px;
        padding-right: 28px;
      }
      .bgal-card {
        width: 262px;
      }
      .bgal-photo-vignette {
        right: -6px;
        top: -4px;
        width: 96px;
      }
    }
  `,document.head.appendChild(s)}function xs(s,t,e=null){const n=Math.min(window.devicePixelRatio||1,2),i=s.getBoundingClientRect(),r=Math.max(160,Math.round(i.width||s.clientWidth||256)),o=Math.round(r*n);(s.width!==o||s.height!==o)&&(s.width=o,s.height=o);const a=s.getContext("2d");a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,r,r);const l=t.grid.length,c=t.grid[0].length,d=Math.max(4,r*.022),h=(r-d*2)/Math.max(l,c),u=(r-c*h)*.5,f=(r-l*h)*.5,p=e&&e.active;for(let v=0;v<l;v++){const g=t.grid[v];for(let m=0;m<c;m++){const M=g[m];if(M===".")continue;const y=t.palette[M];if(!y)continue;let _=1,w=0;if(p){const A=Math.hypot(m-e.cx,v-e.cy),E=Math.abs(A-e.radius);if(E<4.5){const C=(1-E/4.5)*e.strength;_=1+C*.14,w=C*.85}}Ns(a,u+m*h,f+v*h,h,y,{darkGround:!1,scale:_,glint:w})}}}class nv{constructor({container:t,specimens:e=gi,stitchGridsUrl:n="./assets/objects/stitch-grids.json",reducedMotion:i=!1,onSelectSpecimen:r,onHoverTick:o}={}){if(!t)throw new Error("BotanicalsGallery requires a container element");this.container=t,this.specimens=Array.isArray(e)&&e.length?e.slice():gi.slice(),this.stitchGridsUrl=n,this.reducedMotion=!!i,this.onSelectSpecimen=r||null,this.onHoverTick=o||null,this.disposed=!1,this.currentX=0,this.targetX=0,this.maxPan=0,this.scrollProgress=0,this.isDragging=!1,this.dragStartX=0,this.dragStartOffset=0,this.dragDistance=0,this.lastPointerX=0,this.velocity=0,this.rafId=null,this.cards=[],this.ripples=new Map,ev(),this._buildDOM(),this._bindEvents(),this._resizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(()=>this.resize()):null,this._resizeObserver&&this._resizeObserver.observe(this.root),this.resize(),this.ready=this._loadExternalStitchGrids()}getSpecimens(){return this.cards.map(t=>t.specimen)}async _loadExternalStitchGrids(){if(!this.stitchGridsUrl||typeof fetch!="function")return!1;try{const t=Lo(this.stitchGridsUrl),e=await fetch(t,{cache:"default"});if(!e.ok)return!1;const n=await e.json();if(this.disposed)return!1;const i=Array.isArray(n)?n:Array.isArray(n?.specimens)?n.specimens:Array.isArray(n?.items)?n.items:Array.isArray(n?.objects)?n.objects:null;return!i||!i.length?!1:(this.cards.forEach((r,o)=>{const a=i.find(f=>f?.id&&f.id===r.specimen?.id)||i[o];if(!a)return;const l=tv(a,r.pattern),c=Lo(a.photoUrl||r.specimen?.photoUrl||""),d={...r.specimen,...a,photoUrl:c};r.specimen=d,r.pattern=l,typeof a.storyIndex=="number"&&(r.storyIndex=a.storyIndex,r.el.dataset.storyIndex=String(a.storyIndex)),a.id&&(r.el.dataset.specimenId=a.id);const h=Sc(d,r.pattern),u=d.latin||"";h&&(r.titleEl.textContent=h,r.el.setAttribute("aria-label",`${h} — 点击赏鉴风物`)),u&&(r.latinEl.textContent=u),c&&(r.photoImg.src=c,r.photoImg.alt=h?`${h} 风物实景`:"福州非遗风物实景",r.photoWrap.hidden=!1),xs(r.canvas,r.pattern,null)}),this.resize(),!0)}catch{return!1}}_buildDOM(){this.container.innerHTML="",this.root=document.createElement("div"),this.root.className="bgal-root";const t=document.createElement("div");t.className="bgal-border-wrap bgal-border-wrap--top",this.topBorderCanvas=document.createElement("canvas"),this.topBorderCanvas.className="bgal-border-canvas",this.topBorderCanvas.setAttribute("aria-hidden","true"),t.appendChild(this.topBorderCanvas),this.root.appendChild(t),this.viewport=document.createElement("div"),this.viewport.className="bgal-viewport",this.viewport.setAttribute("role","region"),this.viewport.setAttribute("aria-label","一城九绣 福州非遗风物十字绣长卷"),this.track=document.createElement("div"),this.track.className="bgal-track",this.cards=this.specimens.map((n,i)=>{const r=Hi(n.legacyKey??n.id??i),o=typeof n.storyIndex=="number"?n.storyIndex:r.storyIndex,a=Sc(n,r),l=n.latin||r.latin,c=Lo(n.photoUrl||""),d=document.createElement("button");d.type="button",d.className="bgal-card",d.dataset.specimenId=n.id||r.id,d.dataset.storyIndex=String(o),d.setAttribute("aria-label",`${a} — 点击赏鉴风物`);const h=document.createElement("div");h.className="bgal-canvas-frame";const u=document.createElement("canvas");u.className="bgal-specimen-canvas",h.appendChild(u);const f=document.createElement("div");f.className="bgal-photo-vignette",f.setAttribute("aria-hidden","true"),f.hidden=!c;const p=document.createElement("img");p.className="bgal-photo-img",p.loading="lazy",p.decoding="async",p.onerror=()=>{f.hidden=!0},c&&(p.src=c,p.alt=`${a} 风物实景`),f.appendChild(p),h.appendChild(f);const v=document.createElement("div");v.className="bgal-caption";const g=document.createElement("div");g.className="bgal-title",g.textContent=a,v.appendChild(g);const m=document.createElement("div");m.className="bgal-latin",m.textContent=l,v.appendChild(m),d.appendChild(h),d.appendChild(v),this.track.appendChild(d);const M={index:i,specimen:{...n,photoUrl:c},pattern:r,storyIndex:o,el:d,canvas:u,titleEl:g,latinEl:m,photoWrap:f,photoImg:p};return d.addEventListener("pointerenter",y=>{this.onHoverTick?.(i,M.specimen),this.reducedMotion||this._triggerRipple(M,y)}),d.addEventListener("click",y=>{if(this.dragDistance>6){y.preventDefault();return}this.onSelectSpecimen?.(M.storyIndex,M.specimen.id||M.pattern.id,M.specimen)}),M}),this.viewport.appendChild(this.track),this.root.appendChild(this.viewport);const e=document.createElement("div");e.className="bgal-border-wrap bgal-border-wrap--bottom",this.bottomBorderCanvas=document.createElement("canvas"),this.bottomBorderCanvas.className="bgal-border-canvas",this.bottomBorderCanvas.setAttribute("aria-hidden","true"),e.appendChild(this.bottomBorderCanvas),this.root.appendChild(e),this.container.appendChild(this.root)}_bindEvents(){this._onPointerDown=t=>{t.button===0&&(this.isDragging=!0,this.dragStartX=t.clientX,this.lastPointerX=t.clientX,this.dragStartOffset=this.targetX,this.dragDistance=0,this.velocity=0,this.viewport.classList.add("is-dragging"))},this._onPointerMove=t=>{if(!this.isDragging)return;const e=t.clientX-this.dragStartX,n=t.clientX-this.lastPointerX;this.lastPointerX=t.clientX,this.dragDistance=Math.max(this.dragDistance,Math.abs(e)),this.velocity=-n*1.15,this.targetX=Ln(this.dragStartOffset-e,0,this.maxPan),this._ensureLoop()},this._onPointerUp=()=>{this.isDragging&&(this.isDragging=!1,this.viewport.classList.remove("is-dragging"),!this.reducedMotion&&Math.abs(this.velocity)>1.5&&(this.targetX=Ln(this.targetX+this.velocity*8,0,this.maxPan),this._ensureLoop()),setTimeout(()=>{this.dragDistance=0},40))},this._onWheel=t=>{const e=Math.abs(t.deltaX)>Math.abs(t.deltaY)?t.deltaX:t.shiftKey?t.deltaY:0;if(Math.abs(e)>.5&&this.maxPan>0){const n=Ln(this.targetX+e,0,this.maxPan);Math.abs(n-this.targetX)>.25&&(t.preventDefault(),this.targetX=n,this._ensureLoop())}},this.viewport.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove,{passive:!0}),window.addEventListener("pointerup",this._onPointerUp,{passive:!0}),window.addEventListener("pointercancel",this._onPointerUp,{passive:!0}),this.viewport.addEventListener("wheel",this._onWheel,{passive:!1})}_triggerRipple(t,e){const n=t.canvas.getBoundingClientRect();let i=t.pattern.width*.5,r=t.pattern.height*.5;e&&n.width>0&&n.height>0&&(i=Ln((e.clientX-n.left)/n.width*t.pattern.width,0,t.pattern.width),r=Ln((e.clientY-n.top)/n.height*t.pattern.height,0,t.pattern.height)),this.ripples.set(t.index,{cardRecord:t,cx:i,cy:r,radius:0,maxRadius:Math.max(t.pattern.width,t.pattern.height)*1.15,strength:1,active:!0}),this._ensureLoop()}setScrollProgress(t,{immediate:e=!1}={}){const n=Ln(Number.isFinite(t)?t:0,0,1);if(this.scrollProgress=n,this.isDragging)return;this.targetX=n*this.maxPan;const i=typeof window<"u"&&(window.location.search.includes("screenshot=1")||document.documentElement.classList.contains("is-screenshot"));e||this.reducedMotion||i?(this.currentX=this.targetX,this._applyTransform()):this._ensureLoop()}setReducedMotion(t){this.reducedMotion=!!t,this.reducedMotion&&(this.ripples.clear(),this.currentX=this.targetX,this._applyTransform(),this.cards.forEach(e=>xs(e.canvas,e.pattern,null)))}resize(){if(this.disposed)return;yc(this.topBorderCanvas,"top",{darkGround:!1,cellSize:6,padY:4}),yc(this.bottomBorderCanvas,"bottom",{darkGround:!1,cellSize:6,padY:4});const t=this.topBorderCanvas.getBoundingClientRect().height||50;this.root.style.setProperty("--bgal-top-border-h",`${Math.round(t)}px`);for(const i of this.cards)xs(i.canvas,i.pattern,null);const e=this.viewport.clientWidth||window.innerWidth,n=this.track.scrollWidth;this.maxPan=Math.max(0,n-e),this.targetX=Ln(this.scrollProgress*this.maxPan,0,this.maxPan),this.currentX=Ln(this.isDragging?this.currentX:this.targetX,0,this.maxPan),this._applyTransform()}_applyTransform(){this.track.style.transform=`translate3d(${-this.currentX.toFixed(2)}px, 0, 0)`}_ensureLoop(){if(this.rafId||this.disposed)return;let t=performance.now();const e=n=>{if(this.disposed){this.rafId=null;return}const i=Math.min(.05,Math.max(.001,(n-t)/1e3));t=n;let r=!1;const o=this.targetX-this.currentX;if(Math.abs(o)>.35?(this.currentX+=o*(this.isDragging?.42:.16),this._applyTransform(),r=!0):Math.abs(o)>0&&(this.currentX=this.targetX,this._applyTransform()),this.ripples.size>0)for(const[a,l]of this.ripples.entries())l.radius+=i*48,l.strength=Ln(1-l.radius/l.maxRadius,0,1),l.radius>=l.maxRadius?(l.active=!1,xs(l.cardRecord.canvas,l.cardRecord.pattern,null),this.ripples.delete(a)):(xs(l.cardRecord.canvas,l.cardRecord.pattern,l),r=!0);r?this.rafId=requestAnimationFrame(e):this.rafId=null};this.rafId=requestAnimationFrame(e)}dispose(){this.disposed=!0,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.viewport?.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("pointercancel",this._onPointerUp),this.viewport?.removeEventListener("wheel",this._onWheel),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this.ripples.clear()}}function jn(s){return s<0?0:s>1?1:s}function Do(s){const t=1-jn(s);return 1-t*t*t}function iv(s){const t=String(s||"MINDU & BLOOM").toUpperCase(),e=26,n=2,i=[];let r=0,o=0,a=e-1;for(let l=0;l<t.length;l++){const c=t[l],d=gc[c]||gc[" "],h=d[0].length,u=d.length;for(let f=0;f<u;f++)for(let p=0;p<h;p++){if(d[f][p]!=="#")continue;const v=p+1>=h||d[f][p+1]!=="#",g=f+1>=u||d[f+1][p]!=="#",m=f===0||d[f-1][p]!=="#";let M="#c81d25";v||g?M="#7e1118":m?M="#dd2e37":(p*7+f*13)%5===0&&(M="#a81820");const y=r+p;i.push({col:y,row:f,color:M,stagger:Math.sin(f*1.45+y*.12)*1.5}),y>=o&&f>=e-4&&(o=y,a=f)}r+=h+(l<t.length-1?n:0)}return{totalCols:Math.max(1,r),rows:e,cells:i,tailOrigin:{col:o,row:a}}}class sv{constructor({canvas:t,text:e="MINDU & BLOOM",reducedMotion:n=!1,onStitchTick:i}={}){if(!t)throw new Error("FooterStitch requires a canvas element");this.canvas=t,this.ctx=t.getContext("2d"),this.text=e,this.reducedMotion=!!n,this.onStitchTick=i||null,this.layout=iv(this.text),this.disposed=!1,this.progress=this.reducedMotion?1:0,this.animating=!1,this.hasAnimated=this.reducedMotion,this.animStartTime=0,this.animDuration=2200,this.rafId=null,this._lastTickSoundAt=0,this.width=1280,this.height=280,this.dpr=1,this._resizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(()=>this.resize()):null,this._resizeObserver&&this._resizeObserver.observe(this.canvas),typeof IntersectionObserver<"u"&&(this._io=new IntersectionObserver(r=>{for(const o of r)o.isIntersecting&&!this.hasAnimated&&!this.disposed&&this.animateIn()},{threshold:.16}),this._io.observe(this.canvas)),this.resize()}resize(){if(this.disposed)return;const t=this.canvas.getBoundingClientRect(),e=this.canvas.parentElement?this.canvas.parentElement.clientWidth:0,n=Math.max(300,Math.round(t.width||e||1280)),i=Math.min(window.devicePixelRatio||1,2),r=Math.max(8,Math.round(n*.012)),a=(n-r*2)/this.layout.totalCols,l=this.layout.rows*a,c=Math.max(8,Math.round(a*1.2)),d=Math.max(20,Math.round(l*.22)),h=Math.max(3.8,Math.min(6.2,a*.88)),f=zr.footer.grid.length*h,p=Math.max(14,Math.round(h*2.4)),v=Math.ceil(c+l+d+f+p);this.width=n,this.height=v,this.dpr=i,this.metrics={padX:r,padTop:c,cell:a,wordmarkH:l,gapBelow:d,dividerCell:h,dividerY:c+l+d},this.canvas.style.height=`${v}px`,(this.canvas.width!==Math.round(n*i)||this.canvas.height!==Math.round(v*i))&&(this.canvas.width=Math.round(n*i),this.canvas.height=Math.round(v*i)),this.render()}animateIn(){if(this.disposed)return;if(this.reducedMotion){this.completeImmediately();return}if(this.progress>=.999){this.render();return}this.hasAnimated=!0,this.animating=!0,this.animStartTime=performance.now()-this.progress*this.animDuration,this.rafId&&cancelAnimationFrame(this.rafId);const t=e=>{if(this.disposed||!this.animating){this.rafId=null;return}const n=jn((e-this.animStartTime)/this.animDuration);this.progress=Do(n),n<.92&&e-this._lastTickSoundAt>82&&(this._lastTickSoundAt=e,this.onStitchTick?.(this.progress)),this.render(),n>=1?(this.progress=1,this.animating=!1,this.rafId=null,this.render()):this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}setProgress(t){if(this.disposed)return;this.animating=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null);const e=jn(Number.isFinite(t)?t:0),n=performance.now();e>this.progress+.015&&e<.96&&n-this._lastTickSoundAt>95&&(this._lastTickSoundAt=n,this.onStitchTick?.(e)),this.progress=e,this.progress>0&&(this.hasAnimated=!0),this.render()}setReducedMotion(t){this.reducedMotion=!!t,this.reducedMotion&&this.completeImmediately()}completeImmediately(){this.disposed||(this.animating=!1,this.hasAnimated=!0,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.progress=1,this.render())}render(){if(this.disposed||!this.metrics)return;const t=this.ctx,{width:e,height:n,dpr:i,metrics:r}=this,{padX:o,padTop:a,cell:l,dividerCell:c,dividerY:d}=r;t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,e,n);const h=this.progress;if(h<=.001)return;const u=jn(h/.86),f=u*(this.layout.totalCols+6);for(let w=0;w<this.layout.cells.length;w++){const A=this.layout.cells[w],E=f-(A.col+A.stagger);if(E<=0)continue;const C=u>=.999?1:jn(E/5.5),S=C<.88?(1-C)*.9:0,x=C<1?.65+.35*Do(C):1;Ns(t,o+A.col*l,a+A.row*l,l,A.color,{darkGround:!0,alpha:C,scale:x,glint:S})}const p=jn((h-.14)/.84),v=zr.footer,g=v.grid[0].length,m=e>640?.69:.84,M=Math.floor((e-o*2)*m/c),y=o,_=y+M*c;if(p>.005){const w=Math.ceil(M*p);t.save(),t.strokeStyle="rgba(138, 20, 28, 0.36)",t.lineWidth=1,t.beginPath(),t.moveTo(y,d+c*3.1),t.lineTo(y+w*c,d+c*3.1),t.stroke(),t.restore();for(let A=0;A<w;A++){const E=A%g,C=p<.999?jn((w-A)/6):1;for(let S=0;S<v.grid.length;S++){const x=v.grid[S][E];x==="."||!v.palette[x]||Ns(t,y+A*c,d+S*c,c,v.palette[x],{darkGround:!0,alpha:C,scale:.72+.28*C,glint:C<.85?(1-C)*.7:0})}}}if(h>.72&&e>520){const w=Do(jn((h-.72)/.28)),A=d+c*2.8,E=Math.min(132,e*.105),C=-.34,S=Math.min(e-o*.8,e*.96),x=Math.max(a+this.metrics.wordmarkH-8,d-12),R=S-Math.cos(C)*E,D=x-Math.sin(C)*E;t.save(),t.lineCap="round",t.strokeStyle="rgba(208, 30, 40, 0.90)",t.lineWidth=Math.max(1.15,l*.2);const L={x:_+2,y:A},N={x:_+(R-_)*.28,y:A+26},F={x:_+(R-_)*.42,y:A-2},O={x:_+(R-_)*.62,y:A+22},W={x:R,y:D},H=[],j=40;for(let _t=0;_t<=j;_t++){const Ft=_t/j;if(Ft<=.48){const V=Ft/.48,J=1-V;H.push({x:J*J*L.x+2*J*V*N.x+V*V*F.x,y:J*J*L.y+2*J*V*N.y+V*V*F.y})}else{const V=(Ft-.48)/.52,J=1-V;H.push({x:J*J*F.x+2*J*V*O.x+V*V*W.x,y:J*J*F.y+2*J*V*O.y+V*V*W.y})}}const ct=Math.max(1,Math.floor(H.length*w));t.beginPath();for(let _t=0;_t<ct;_t++)_t===0?t.moveTo(H[_t].x,H[_t].y):t.lineTo(H[_t].x,H[_t].y);t.stroke(),t.globalAlpha=w,t.translate(S,x),t.rotate(C);const dt=t.createLinearGradient(0,-1.3,0,1.3);dt.addColorStop(0,"#ffffff"),dt.addColorStop(.45,"#e8ecf2"),dt.addColorStop(1,"#78808c"),t.fillStyle=dt,t.beginPath(),t.moveTo(0,0),t.lineTo(-E*.24,-.8),t.lineTo(-E*.94,-1.25),t.lineTo(-E,0),t.lineTo(-E*.94,1.25),t.lineTo(-E*.24,.8),t.closePath(),t.fill(),t.strokeStyle="rgba(255, 255, 255, 0.95)",t.lineWidth=.65,t.beginPath(),t.moveTo(-2,-.15),t.lineTo(-E*.9,-.7),t.stroke(),t.restore()}}dispose(){this.disposed=!0,this.animating=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this._io&&(this._io.disconnect(),this._io=null)}}(()=>{try{const s=new URL(el.linenDark,document.baseURI).href,t=new URL(el.linenWarm,document.baseURI).href;document.documentElement.style.setProperty("--linen-dark-bg",`url("${s}")`),document.documentElement.style.setProperty("--linen-warm-bg",`url("${t}")`)}catch{}})();const zn=new URLSearchParams(window.location.search),We=zn.get("screenshot")==="1",ve=zn.get("reducedMotion")==="1"||window.matchMedia("(prefers-reduced-motion: reduce)").matches,Uo=zn.has("p")?fn(parseFloat(zn.get("p"))):null,bc=zn.get("section"),rv=zn.get("story"),No=zn.get("back")==="1",Sr=zn.has("atelierStep")?Math.max(0,Math.min(2,parseInt(zn.get("atelierStep"),10)||0)):null,ov={hero:0,collection:.32,atelier:.535,botanicals:.67,journal:1};We&&document.documentElement.classList.add("is-screenshot-mode","is-screenshot");ve&&document.documentElement.classList.add("is-reduced-motion");function fn(s){return Number.isFinite(s)?Math.max(0,Math.min(1,s)):0}function Ge(s,t,e){return fn((e-s)/Math.max(1e-4,t-s))}function br(s){return 1-Math.pow(1-fn(s),3)}function Fo(s){const t=fn(s);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function av(s){if(!s)return"#f2ebe0";if(s.startsWith("#"))return s;const t=s.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);if(!t)return"#f2ebe0";const e=n=>Math.max(0,Math.min(255,parseInt(n,10))).toString(16).padStart(2,"0");return`#${e(t[1])}${e(t[2])}${e(t[3])}`}function Ec(s,t){const e=s.replace("#",""),n=e.length===3?e.split("").map(r=>r+r).join(""):e,i=parseInt(n,16);return`rgba(${i>>16&255}, ${i>>8&255}, ${i&255}, ${t})`}function lv(s){if(s==null||s==="")return null;const t=an.findIndex(n=>n.id===s||n.aliases?.includes(s));if(t>=0)return t;const e=parseInt(s,10);if(Number.isFinite(e)){if(e>=1&&e<=an.length)return e-1;if(e===0)return 0}return null}function wc(){const s=document.getElementById("story-detail-overlay")?.classList.contains("is-open"),t=document.getElementById("editorial-dialog"),e=!!t?.open,n=e?t:s?document.getElementById("story-detail-overlay"):document.body,i=new Set;n.querySelectorAll("[data-qa-text]").forEach(l=>i.add(l)),!s&&!e?document.querySelectorAll("#site-header a, #site-header button, #sound-toggle, .bgal-title, .bgal-latin").forEach(l=>i.add(l)):s&&!e&&document.querySelectorAll("#story-detail-overlay button, #sound-toggle").forEach(l=>i.add(l));const r=window.innerWidth,o=window.innerHeight,a=[];for(const l of i){if(!l||!l.isConnected||l.closest('[aria-hidden="true"]')||l.closest("[inert]"))continue;const c=l.closest(".scene");if(c&&!c.classList.contains("is-visible")||s&&!l.closest("#story-detail-overlay")&&l.id!=="sound-toggle")continue;const d=window.getComputedStyle(l);if(d.display==="none"||d.visibility==="hidden"||parseFloat(d.opacity)<.25)continue;const h=(l.textContent||"").trim();if(!h)continue;const u=l.getBoundingClientRect();if(u.width<4||u.height<4||u.bottom<=2||u.top>=o-2||u.right<=2||u.left>=r-2)continue;const f=Math.max(0,Math.round(u.left)),p=Math.max(0,Math.round(u.top)),v=Math.min(r,Math.round(u.right)),g=Math.min(o,Math.round(u.bottom));v-f<4||g-p<4||a.push({label:l.dataset.qaText||l.id||h.slice(0,28),color:av(d.color),fontSize:parseFloat(d.fontSize)||14,fontWeight:parseInt(d.fontWeight,10)||400,x0:f,y0:p,x1:v,y1:g,allowBusyBg:l.dataset.qaCover==="true"})}return window.__QA_TEXT_BOXES__=a,a}class cv{constructor(){this.state={targetP:0,currentP:0,activeSection:"hero",detailOpen:!1,activeStoryIndex:0,activeAtelierStep:Sr??0,isTransitioningStory:!1,pointerTargetX:0,pointerTargetY:0,pointerX:0,pointerY:0,lastVesselDropPlayed:-1,lastTransitionSound:null,detailSlideAnim:null,scrollAnim:null},this.finePointer=window.matchMedia("(pointer: fine)").matches,this.dom=this._queryDom(),this.sound=new vh({onStateChange:t=>this._syncSoundButton(t)}),this.modals=new _h({dialogEl:this.dom.dialog,bodyEl:this.dom.dialogBody,closeBtn:this.dom.dialogClose,soundEngine:this.sound,onOpen:()=>this._pauseLoops(!0),onClose:()=>this._pauseLoops(!1),onEnterStory:t=>this.openStoryDetail(t)}),this.modules={vesselStage:null,storyGarden:null,unravel:null,peelWipe:null,detailWipe:null,redSeam:null,atelier:null,botanicals:null,footerStitch:null},this._rafId=null,this._populateJournalList(),this._initModules(),this._bindEvents(),this._startBootSequence(),window.__MINDU_APP__={jumpToProgress:t=>this.jumpToProgress(t),jumpToSection:t=>this.jumpToSection(t),scrollToProgress:(t,e)=>this.animateScrollToProgress(t,e),openStory:(t,e)=>this.openStoryDetail(t,e),switchStory:t=>this.switchStoryDetail(t),closeStory:()=>this.closeStoryDetail({immediate:!0}),setAtelierStep:t=>this.setAtelierStep(t,{immediate:!0}),setVesselAngle:(t,e)=>this.modules.vesselStage?.setVesselAngle?.(t,e),extractQaTextBoxes:wc,getSpecimens:()=>this.modules.botanicals?.getSpecimens?.()||cs,getState:()=>({...this.state})}}_queryDom(){return{loader:document.getElementById("stage-loader"),spacer:document.getElementById("cinema-spacer"),header:document.getElementById("site-header"),headerBrand:document.querySelector(".site-header__brand"),navLinks:Array.from(document.querySelectorAll(".site-header__link")),headerDiscoverBtn:document.getElementById("header-discover-btn"),soundToggle:document.getElementById("sound-toggle"),soundLabel:document.querySelector(".sound-toggle__label"),progressBar:document.getElementById("cinema-progress-bar"),heroScene:document.getElementById("hero"),collectionScene:document.getElementById("collection"),atelierScene:document.getElementById("atelier"),botanicalsScene:document.getElementById("botanicals"),journalScene:document.getElementById("journal"),heroStage:document.getElementById("hero-stage"),heroSceneImg:document.getElementById("hero-scene-img"),heroNearImg:document.getElementById("hero-near-img"),heroExploreBtn:document.getElementById("hero-explore-btn"),heroCraftBtn:document.getElementById("hero-craft-btn"),shelfVesselHost:document.getElementById("shelf-vessel-host"),vesselCaptions:Array.from(document.querySelectorAll(".vessel-caption")),openStoryBtns:Array.from(document.querySelectorAll("[data-open-story]")),detailOverlay:document.getElementById("story-detail-overlay"),storyGardenCanvas:document.getElementById("story-garden-canvas"),detailWipeCanvas:document.getElementById("detail-wipe-canvas"),detailVesselHost:document.getElementById("detail-vessel-host"),detailCloseBtn:document.getElementById("detail-close-btn"),detailCategory:document.getElementById("detail-category"),detailTitleEn:document.getElementById("detail-title-en"),detailDesc:document.getElementById("detail-desc"),detailNotes:document.getElementById("detail-notes"),detailKeepBtn:document.getElementById("detail-keep-btn"),detailNextBtn:document.getElementById("detail-next-btn"),atelierCanvas:document.getElementById("atelier-canvas"),atelierNearPlane:document.getElementById("atelier-near-plane"),atelierStepBtns:Array.from(document.querySelectorAll("[data-atelier-step]")),atelierDesc:document.getElementById("atelier-step-desc"),atelierDossierBtn:document.getElementById("atelier-dossier-btn"),botanicalsMount:document.getElementById("botanicals-gallery-mount"),journalList:document.getElementById("journal-list"),footerStitchCanvas:document.getElementById("footer-stitch-canvas"),footerActionBtns:Array.from(document.querySelectorAll("[data-modal-action]")),unravelCanvas:document.getElementById("unravel-canvas"),peelCanvas:document.getElementById("peel-canvas"),redSeamCanvas:document.getElementById("red-seam-canvas"),dialog:document.getElementById("editorial-dialog"),dialogBody:document.getElementById("dialog-body"),dialogClose:document.getElementById("dialog-close-btn")}}_populateJournalList(){this.dom.journalList&&(this.dom.journalList.innerHTML=Oo.map((t,e)=>`
      <button type="button" class="journal-row" data-essay-id="${t.id}" data-qa-text="journal-row-${e}">
        <span class="journal-row__issue">${t.issue}</span>
        <span class="journal-row__title">${t.titleCn}</span>
        <span class="journal-row__date">${t.dateEn}</span>
      </button>`).join(""),this.dom.journalList.querySelectorAll(".journal-row").forEach(t=>{t.addEventListener("click",()=>this.modals.openJournalEssay(t.dataset.essayId)),t.addEventListener("mouseenter",()=>this.sound.playHoverTick())}))}_initModules(){this.dom.shelfVesselHost&&(this.modules.vesselStage=new Ug({container:this.dom.shelfVesselHost,stories:an,reducedMotion:ve,screenshotMode:We&&Uo===null,onSelectVessel:t=>{this.state.detailOpen||this.openStoryDetail(t)},onHoverVessel:t=>{this.dom.vesselCaptions.forEach((e,n)=>e.classList.toggle("is-hovered",n===t)),t!==null&&this.sound.playHoverTick()},onRotateVessel:()=>this.sound.playStitchTick()})),this.dom.storyGardenCanvas&&(this.modules.storyGarden=new Gg({canvas:this.dom.storyGardenCanvas,stories:an,reducedMotion:ve,onPlant:(t,e,n,i)=>{this.sound.playPlant(t,e,n,i)}}),this.modules.storyGarden.setScreenshotMode?.(We),this.modules.storyGarden.setActive(!1)),this.dom.unravelCanvas&&(this.modules.unravel=new Wg({canvas:this.dom.unravelCanvas,reducedMotion:ve}),this.modules.unravel.setProgress(1)),this.dom.peelCanvas&&(this.modules.peelWipe=new pc({canvas:this.dom.peelCanvas,reducedMotion:ve}),this.modules.peelWipe.setProgress(0)),this.dom.detailWipeCanvas&&(this.modules.detailWipe=new pc({canvas:this.dom.detailWipeCanvas,reducedMotion:ve}),this.modules.detailWipe.setProgress(0)),this.dom.redSeamCanvas&&(this.modules.redSeam=new Xg({canvas:this.dom.redSeamCanvas,reducedMotion:ve}),this.modules.redSeam.setProgress(0)),this.dom.atelierCanvas&&(this.modules.atelier=new Qg({canvas:this.dom.atelierCanvas,reducedMotion:ve,onDrop:()=>this.sound.playDrop(),onStitch:()=>this.sound.playStitchTick(),onStepChange:t=>this._syncAtelierStepUi(t)})),this.dom.botanicalsMount&&(this.modules.botanicals=new nv({container:this.dom.botanicalsMount,specimens:cs,reducedMotion:ve,onSelectSpecimen:(t,e,n)=>{const i=n||cs.find(r=>r.id===e)||cs.find(r=>r.storyIndex===t)||cs[0];this.modals.openArtifactDossier(i)},onHoverTick:()=>this.sound.playHoverTick()})),this.dom.footerStitchCanvas&&(this.modules.footerStitch=new sv({canvas:this.dom.footerStitchCanvas,text:"MINDU & BLOOM",reducedMotion:ve,onStitchTick:()=>{this.state.currentP>=qr.zipStart&&this.sound.playStitchTick()}}),ve||this.modules.footerStitch.setProgress(5e-4))}_bindEvents(){if(!We){const i=o=>{if(!o.target?.closest?.("#sound-toggle")){if(this.sound.userMuted||this.sound.enabled){r();return}this.sound.unlockOnGesture().then(a=>{(a||this.sound.userMuted)&&r()})}},r=()=>{window.removeEventListener("pointerdown",i),window.removeEventListener("keydown",i),window.removeEventListener("touchstart",i),window.removeEventListener("wheel",i)};window.addEventListener("pointerdown",i,{passive:!0}),window.addEventListener("keydown",i,{passive:!0}),window.addEventListener("touchstart",i,{passive:!0}),window.addEventListener("wheel",i,{passive:!0})}this.dom.soundToggle?.addEventListener("click",()=>this.sound.toggle()),this.dom.headerDiscoverBtn?.addEventListener("click",()=>this.modals.openDiscover()),document.querySelectorAll("[data-nav-p]").forEach(i=>{i.addEventListener("click",r=>{r.preventDefault();const o=fn(parseFloat(i.dataset.navP));this.sound.playHoverTick(),this.animateScrollToProgress(o,1250)})}),this.dom.heroExploreBtn?.addEventListener("click",()=>{this.sound.playThreadPull(.75),this.animateScrollToProgress(.32,1500)}),this.dom.heroCraftBtn?.addEventListener("click",()=>{this.sound.playClothRustle(.68),this.animateScrollToProgress(.535,1650)}),this.dom.openStoryBtns.forEach(i=>{i.addEventListener("click",()=>{this.openStoryDetail(parseInt(i.dataset.openStory,10)||0)}),i.addEventListener("mouseenter",()=>this.sound.playHoverTick())}),this.dom.detailCloseBtn?.addEventListener("click",()=>this.closeStoryDetail()),this.dom.detailKeepBtn?.addEventListener("click",()=>{const i=an[this.state.activeStoryIndex];i&&this.modals.openMemoryCard(i)}),this.dom.detailNextBtn?.addEventListener("click",()=>{this.switchStoryDetail((this.state.activeStoryIndex+1)%an.length)});let t=0,e=0,n=!1;this.dom.detailOverlay?.addEventListener("pointermove",i=>{if(!this.state.detailOpen)return;const r=!!i.target.closest(".story-detail__content, .story-detail__topbar, .sound-toggle, button"),o=!!this.modules.vesselStage?.hitTest?.(i.clientX,i.clientY);this.modules.storyGarden?.setPointer(i.clientX,i.clientY,!r&&!o),this.dom.detailVesselHost&&(this.dom.detailVesselHost.style.cursor=o?"grab":r?"auto":"none")}),this.dom.detailOverlay?.addEventListener("pointerleave",()=>{this.modules.storyGarden?.setPointer(-100,-100,!1)}),this.dom.detailOverlay?.addEventListener("pointerdown",i=>{this.state.detailOpen&&(t=i.clientX,e=i.clientY,n=!!this.modules.vesselStage?.hitTest?.(i.clientX,i.clientY))}),this.dom.detailOverlay?.addEventListener("pointerup",i=>{!this.state.detailOpen||Math.hypot(i.clientX-t,i.clientY-e)>8||n||i.target.closest(".story-detail__content, .story-detail__topbar, .sound-toggle, button")||this.modules.storyGarden?.plantAt(i.clientX,i.clientY)}),this.dom.atelierStepBtns.forEach(i=>{i.addEventListener("click",()=>{const r=parseInt(i.dataset.atelierStep,10)||0,o=Ms.steps[r];this.sound.playHoverTick(),o&&this.animateScrollToProgress(o.targetP,700)})}),this.dom.atelierDossierBtn?.addEventListener("click",()=>this.modals.openAtelierDossier()),this.dom.footerActionBtns.forEach(i=>{i.addEventListener("click",()=>{i.dataset.modalAction==="atelier"?this.modals.openAtelierDossier():this.modals.openDiscover()})}),window.addEventListener("keydown",i=>{i.key==="Escape"&&this.state.detailOpen&&!this.dom.dialog?.open&&this.closeStoryDetail()}),this.finePointer&&!ve&&!We&&window.addEventListener("pointermove",i=>{this.state.pointerTargetX=i.clientX/window.innerWidth*2-1,this.state.pointerTargetY=i.clientY/window.innerHeight*2-1},{passive:!0}),window.addEventListener("scroll",()=>{if(this.state.scrollAnim)return;const i=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);this.state.targetP=fn(window.scrollY/i),(ve||We)&&(this.state.currentP=this.state.targetP,this.applyCinemaProgress(this.state.currentP,!0))},{passive:!0}),window.addEventListener("resize",()=>this._onResize())}_syncSoundButton(t){!this.dom.soundToggle||!this.dom.soundLabel||(this.dom.soundToggle.classList.toggle("is-on",t),this.dom.soundToggle.setAttribute("aria-pressed",String(t)),this.dom.soundLabel.textContent=t?"SOUND ON":"SOUND OFF")}_setActiveSection(t,e,n=e,i=!1,r=e){this.state.activeSection=t,document.body.dataset.theme=e,this.dom.header&&(this.dom.header.dataset.theme=e),this.dom.headerBrand&&(this.dom.headerBrand.dataset.theme=r),this.dom.soundToggle&&!this.state.detailOpen&&(this.dom.soundToggle.dataset.theme=n,this.dom.soundToggle.classList.toggle("is-above-footer",i)),this.dom.navLinks.forEach(o=>{o.classList.toggle("is-active",o.dataset.navId===t)})}animateScrollToProgress(t,e=1200){const n=fn(t);if(this.state.detailOpen&&this.closeStoryDetail({immediate:!0}),ve||We||e<=0){this.jumpToProgress(n);return}const i=this.state.currentP,r=performance.now();this.state.scrollAnim={startP:i,targetP:n,startTime:r,duration:e}}jumpToProgress(t){const e=fn(t);this.state.scrollAnim=null,this.state.targetP=e,this.state.currentP=e;const n=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);window.scrollTo(0,Math.round(e*n)),this.applyCinemaProgress(e,!0)}jumpToSection(t){const e=ov[t]??0;this.jumpToProgress(e)}setAtelierStep(t,{immediate:e=!1}={}){const n=Math.max(0,Math.min(Ms.steps.length-1,t));this._syncAtelierStepUi(n),this.modules.atelier?.setStep(n,{immediate:e})}_syncAtelierStepUi(t){this.state.activeAtelierStep=t;const e=Ms.steps[t]||Ms.steps[0];this.dom.atelierStepBtns.forEach((n,i)=>{const r=i===t;n.classList.toggle("is-active",r),n.setAttribute("aria-selected",String(r))}),this.dom.atelierDesc&&(this.dom.atelierDesc.textContent=e.descCn||e.descEn||"")}_buildRaggedPeelClipPath(t){const e=this.modules.peelWipe,n=Math.max(1,e?.width||window.innerWidth),i=Math.max(1,e?.height||window.innerHeight),r=78,o=n+r-t*(n+r*2),a=e?.tearProfile;if(!a||a.length<4)return`inset(0 ${(fn(1-o/n)*100).toFixed(2)}% 0 0)`;const l=["0px 0px"],c=42;for(let d=0;d<=c;d++){const h=Math.min(a.length-1,Math.round(d/c*(a.length-1))),u=a[h],f=Math.max(0,Math.min(n,o+u.offset-1.5));l.push(`${f.toFixed(1)}px ${u.y.toFixed(1)}px`)}return l.push(`0px ${i}px`),`polygon(${l.join(",")})`}applyCinemaProgress(t,e=!1){const n=qr;this.dom.progressBar&&(this.dom.progressBar.style.transform=`scaleY(${t.toFixed(4)})`);const i=(_,w,A,E="none")=>{_&&(_.classList.toggle("is-visible",w),_.classList.toggle("is-interactive",w&&A&&!this.state.detailOpen),_.style.clipPath=E)},r=t<=n.unravelStart+5e-4,o=1-Ge(.038,.078,t),a=1-Ge(.04,n.unravelStart,t);if(this.dom.heroStage&&(this.dom.heroStage.style.setProperty("--hero-copy-opacity",o.toFixed(3)),this.dom.heroStage.style.setProperty("--hero-scene-scale",(1+.015*a).toFixed(4)),this.dom.heroStage.style.setProperty("--hero-near-scale",(1+.018*a).toFixed(4)),a<=.001&&(this.dom.heroStage.style.setProperty("--hero-scene-x","0px"),this.dom.heroStage.style.setProperty("--hero-scene-y","0px"),this.dom.heroStage.style.setProperty("--hero-near-x","0px"),this.dom.heroStage.style.setProperty("--hero-near-y","0px"))),i(this.dom.heroScene,r,t<n.unravelStart),this.modules.unravel)if(t>n.unravelStart+5e-4&&t<n.unravelEnd){const _=Math.max(.005,Ge(n.unravelStart,n.unravelEnd,t));this.modules.unravel.setProgress(_),!e&&this.state.lastTransitionSound!=="unravel"&&(this.state.lastTransitionSound="unravel",this.sound.playThreadPull(.8))}else this.modules.unravel.setProgress(1);const l=t>=n.unravelStart&&t<=n.atelierRevealEnd+.005;let c="none";if(t>n.atelierRevealStart&&t<n.atelierRevealEnd&&(c=`inset(0 0 ${(Fo(Ge(n.atelierRevealStart,n.atelierRevealEnd,t))*100).toFixed(2)}% 0)`),i(this.dom.collectionScene,l,t>=n.unravelEnd&&t<=n.atelierRevealStart,c),l&&!this.state.detailOpen){const _=Ge(n.collectionStart,n.collectionAssembleEnd,t),w=Ge(.165,.19,t);this.dom.collectionScene?.style.setProperty("--collection-vessels-opacity",w.toFixed(3)),this.modules.vesselStage?.setEntranceProgress?this.modules.vesselStage.setEntranceProgress(_):_>.05&&this.modules.vesselStage?.triggerEntrance({immediate:!0}),this.modules.vesselStage?.setActive(!0);const A=br(Ge(.18,.25,t)),E=br(Ge(.255,.315,t));if(this.dom.collectionScene?.style.setProperty("--collection-reveal",A.toFixed(3)),this.dom.collectionScene?.style.setProperty("--collection-captions-opacity",E.toFixed(3)),!e){const C=_>=.34?2:_>=.23?1:_>=.12?0:-1;C>this.state.lastVesselDropPlayed?(this.state.lastVesselDropPlayed=C,this.sound.playVesselDrop(C)):_<.05&&(this.state.lastVesselDropPlayed=-1)}}else this.state.detailOpen||this.modules.vesselStage?.setActive(!1);const d=t>=n.atelierRevealStart&&t<=n.peelEnd;let h="none";if(t>n.peelStart&&t<n.peelEnd){const _=Fo(Ge(n.peelStart,n.peelEnd,t));h=this._buildRaggedPeelClipPath(_),this.modules.peelWipe?.setProgress(_,{mode:"peel",fillColor:"#0e0e10"}),!e&&this.state.lastTransitionSound!=="peel"&&(this.state.lastTransitionSound="peel",this.sound.playClothRustle(.75))}else this.modules.peelWipe?.setProgress(0);if(i(this.dom.atelierScene,d,t>=n.atelierRevealEnd&&t<=n.peelStart,h),d){const _=Sr!==null&&e?Sr===0?.24:Sr===1?.56:.9:Ge(n.atelierStart,n.atelierProgressEnd,t);this.modules.atelier?.setActive(!0),this.modules.atelier?.setProgress(_);const w=_<.34?0:_<.66?1:2;w!==this.state.activeAtelierStep&&this._syncAtelierStepUi(w)}else this.modules.atelier?.setActive(!1);const u=t>=n.peelStart&&t<=n.zipEnd;let f="none";if(t>n.zipStart&&t<n.zipEnd){const _=Ge(n.zipStart,n.zipEnd,t);f=`inset(0 0 ${(_*100).toFixed(2)}% 0)`,this.modules.redSeam?.setProgress(_),!e&&this.state.lastTransitionSound!=="zip"&&(this.state.lastTransitionSound="zip",this.sound.playThreadPull(.62))}else this.modules.redSeam?.setProgress(0);if(i(this.dom.botanicalsScene,u,t>=n.peelEnd&&t<=n.zipStart,f),u){const _=Ge(n.botanicalsStart,n.botanicalsEnd,t);this.modules.botanicals?.setScrollProgress(_,{immediate:e})}const p=t>=n.zipStart;if(i(this.dom.journalScene,p,t>=n.zipEnd-.01),p){(this.dom.journalList?.querySelectorAll(".journal-row")||[]).forEach((A,E)=>{const C=br(Ge(.86+E*.014,.91+E*.014,t));A.style.opacity=C.toFixed(3),A.style.transform=`translate3d(0, ${((1-C)*14).toFixed(1)}px, 0)`});const w=ve?1:Ge(.895,.988,t);this.modules.footerStitch?.setProgress?this.modules.footerStitch.setProgress(Math.max(5e-4,w)):w>.5&&this.modules.footerStitch?.completeImmediately()}else!ve&&this.modules.footerStitch?.progress>.001&&this.modules.footerStitch.setProgress(5e-4);const v=t<.162?"dark":t<.375?"light":t<.592?"dark":t<.904?"light":"dark",g=t<.162?"dark":t<.375?"light":t<.632?"dark":t<.904?"light":"dark",m=t<.095?"dark":t<.36?"light":t<.575?"dark":t<.855?"light":"dark",M=t>=.855,y=t<.16?"hero":t<.368?"collection":t<.6?"atelier":t<.895?"botanicals":"journal";this._setActiveSection(y,v,m,M,g),(t<=n.unravelStart||t>=n.unravelEnd&&t<=n.peelStart||t>=n.peelEnd&&t<=n.zipStart||t>=n.zipEnd)&&(this.state.lastTransitionSound=null)}_applyStoryThemeAndCopy(t,{staggerNotes:e=!1}={}){const n=an[t]||an[0];this.state.activeStoryIndex=n.index;const i=this.dom.detailOverlay;if(i){if(i.dataset.storyIndex=String(n.index),i.style.setProperty("--story-bg",n.theme.bg),i.style.setProperty("--story-bg-veil",Ec(n.theme.bg,.92)),i.style.setProperty("--story-bg-veil-mid",Ec(n.theme.bg,.68)),i.style.setProperty("--story-accent",n.theme.accent),i.style.setProperty("--story-ink",n.theme.ink),i.style.setProperty("--story-ink-muted",n.theme.inkMuted),n.index===0||n.index,i.style.setProperty("--story-btn-bg","#b81d25"),i.style.setProperty("--story-btn-ink","#f5ede4"),this.dom.detailCategory&&(this.dom.detailCategory.textContent=`${n.code} · ${n.districtCn}`),this.dom.detailTitleEn){const r=Array.isArray(n.titleLines)&&n.titleLines.length?n.titleLines:[n.titleEn];this.dom.detailTitleEn.innerHTML=r.map(o=>`<span>${o}</span>`).join("")}this.dom.detailDesc&&(this.dom.detailDesc.textContent=n.descriptionCn),this.dom.detailNotes&&(this.dom.detailNotes.innerHTML=n.notes.map((r,o)=>`
          <div class="story-note-row${e?" is-entering":""}" style="transition-delay:${o*95}ms">
            <span class="story-note-row__tier" data-qa-text="detail-note-tier-${o}">${r.tierCn||r.tierEn}</span>
            <span class="story-note-row__name" data-qa-text="detail-note-name-${o}">${r.nameCn}</span>
          </div>`).join(""),e&&requestAnimationFrame(()=>{this.dom.detailNotes.querySelectorAll(".story-note-row").forEach(r=>r.classList.remove("is-entering"))}))}}openStoryDetail(t=0,{immediate:e=!1}={}){const n=Math.max(0,Math.min(an.length-1,t)),i=e||We||ve;this.state.detailOpen=!0,this._applyStoryThemeAndCopy(n,{staggerNotes:!i}),document.documentElement.classList.add("has-detail-open"),this.dom.header?.classList.add("is-hidden-for-detail"),this.dom.soundToggle&&(this.dom.soundToggle.dataset.theme="dark",this.dom.soundToggle.classList.remove("is-above-footer"));const r=this.dom.detailOverlay;r&&(r.removeAttribute("inert"),r.setAttribute("aria-hidden","false"),r.classList.add("is-open")),this.modules.vesselStage&&this.dom.detailVesselHost&&(this.modules.vesselStage.attachTo(this.dom.detailVesselHost),this.modules.vesselStage.setActive(!0),this.modules.vesselStage.setMode("detail",n,{immediate:i}),i?this.modules.vesselStage.setDetailSlideProgress?.(1):(this.modules.vesselStage.setDetailSlideProgress?.(0),this.state.detailSlideAnim={startTime:performance.now(),duration:680}),No&&this.modules.vesselStage.setVesselAngle(n,Math.PI));const o=We||ve;this.modules.storyGarden&&(this.modules.storyGarden.resize(),this.modules.storyGarden.setActive(!0),this.modules.storyGarden.setStory(n,{instant:o}),o&&this.modules.storyGarden.instantPopulate(n)),this.modules.detailWipe?.resize(),this.sound.setStoryMood(n),i||this.sound.playClothRustle(.42)}switchStoryDetail(t){if(this.state.isTransitioningStory)return;const e=Math.max(0,Math.min(an.length-1,t));if(ve||We||!this.modules.detailWipe){this._applyStoryThemeAndCopy(e,{staggerNotes:!1}),this.modules.vesselStage?.setActiveStory(e,{immediate:!0}),this.modules.storyGarden?.setStory(e,{instant:!0}),(We||ve)&&this.modules.storyGarden?.instantPopulate(e),this.sound.setStoryMood(e);return}this.state.isTransitioningStory=!0,this.dom.detailOverlay?.classList.add("is-wiping"),this.sound.playClothRustle(.68),window.setTimeout(()=>{this.state.detailOpen&&this.dom.detailOverlay?.classList.remove("is-wiping")},660),this.modules.detailWipe.play({duration:920,direction:"left-to-right",fillColor:"#f3ede2",onMidpoint:()=>{this._applyStoryThemeAndCopy(e,{staggerNotes:!0}),this.modules.vesselStage?.setActiveStory(e,{immediate:!1}),this.modules.storyGarden?.setStory(e,{instant:!1}),this.sound.setStoryMood(e)},onComplete:()=>{this.dom.detailOverlay?.classList.remove("is-wiping"),this.state.isTransitioningStory=!1}})}closeStoryDetail({immediate:t=!1}={}){if(!this.state.detailOpen)return;const e=t||We||ve;this.state.detailOpen=!1,this.state.detailSlideAnim=null,document.documentElement.classList.remove("has-detail-open"),this.dom.header?.classList.remove("is-hidden-for-detail");const n=this.dom.detailOverlay;n&&(n.classList.remove("is-open"),n.setAttribute("aria-hidden","true"),n.setAttribute("inert","")),this.modules.storyGarden?.setActive(!1),this.modules.vesselStage&&this.dom.shelfVesselHost&&(this.modules.vesselStage.attachTo(this.dom.shelfVesselHost),this.modules.vesselStage.setMode("shelf",this.state.activeStoryIndex,{immediate:e})),this.sound.setStoryMood(null),this.dom.soundToggle&&(this.dom.soundToggle.dataset.theme=document.body.dataset.theme||"dark",this.dom.soundToggle.classList.toggle("is-above-footer",this.state.activeSection==="journal")),this.applyCinemaProgress(this.state.currentP,!0),e||this.sound.playClothRustle(.34)}_pauseLoops(t){this.modules.vesselStage?.setActive(!t),this.state.detailOpen&&this.modules.storyGarden?.setActive(!t)}_onResize(){this.modules.vesselStage?.resize(),this.modules.storyGarden?.resize(),this.modules.unravel?.resize(),this.modules.peelWipe?.resize(),this.modules.detailWipe?.resize(),this.modules.redSeam?.resize(),this.modules.atelier?.resize(),this.modules.botanicals?.resize(),this.modules.footerStitch?.resize(),this.applyCinemaProgress(this.state.currentP,!0)}_startCinemaLoop(){if(We)return;const t=e=>{if(this._rafId=window.requestAnimationFrame(t),this.state.scrollAnim){const n=this.state.scrollAnim,i=fn((e-n.startTime)/n.duration),r=Fo(i),o=n.startP+(n.targetP-n.startP)*r;this.state.targetP=o,this.state.currentP=o;const a=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);window.scrollTo(0,Math.round(o*a)),this.applyCinemaProgress(o,!1),i>=1&&(this.state.scrollAnim=null)}else if(!ve){const n=this.state.targetP-this.state.currentP;Math.abs(n)>8e-5&&(this.state.currentP+=n*.085,this.applyCinemaProgress(this.state.currentP,!1))}if(this.state.detailSlideAnim){const n=this.state.detailSlideAnim,i=br(fn((e-n.startTime)/n.duration));this.modules.vesselStage?.setDetailSlideProgress?.(i),i>=1&&(this.state.detailSlideAnim=null)}if(!ve){this.state.pointerX+=(this.state.pointerTargetX-this.state.pointerX)*.08,this.state.pointerY+=(this.state.pointerTargetY-this.state.pointerY)*.08;const n=this.state.pointerX,i=this.state.pointerY;if(this.dom.heroStage&&this.state.currentP<.08&&!this.state.detailOpen){const r=1-Ge(.04,qr.unravelStart,this.state.currentP);this.dom.heroStage.style.setProperty("--hero-scene-x",`${(-n*8*r).toFixed(2)}px`),this.dom.heroStage.style.setProperty("--hero-scene-y",`${(-i*5*r).toFixed(2)}px`),this.dom.heroStage.style.setProperty("--hero-mid-x",`${(n*4.5*r).toFixed(2)}px`),this.dom.heroStage.style.setProperty("--hero-mid-y",`${(i*3.5*r).toFixed(2)}px`),this.dom.heroStage.style.setProperty("--hero-near-x",`${(n*16*r).toFixed(2)}px`),this.dom.heroStage.style.setProperty("--hero-near-y",`${(i*10*r).toFixed(2)}px`)}this.dom.atelierNearPlane&&this.state.currentP>.34&&this.state.currentP<.66&&(this.dom.atelierNearPlane.style.setProperty("--atelier-near-x",`${(n*14).toFixed(2)}px`),this.dom.atelierNearPlane.style.setProperty("--atelier-near-y",`${(i*10).toFixed(2)}px`)),this.modules.vesselStage?.setParallax?.(n,i)}};this._rafId=window.requestAnimationFrame(t)}async _waitForHeroImages(){const t=[this.dom.heroSceneImg,this.dom.heroNearImg].filter(Boolean);await Promise.all(t.map(e=>new Promise(n=>{if(e.complete&&e.naturalWidth>0)return n();const i=()=>n();e.addEventListener("load",i,{once:!0}),e.addEventListener("error",i,{once:!0}),window.setTimeout(i,3500)})))}async _startBootSequence(){await this._waitForHeroImages(),this.dom.heroSceneImg?.naturalWidth>0&&this.modules.unravel?.setHeroImage?.(this.dom.heroSceneImg),this.dom.loader&&(We?this.dom.loader.style.display="none":this.dom.loader.classList.add("is-hidden"));const t=lv(rv);if(t!==null?(this.jumpToProgress(.32),this.openStoryDetail(t,{immediate:!0})):bc?(this.jumpToSection(bc),No&&[0,1,2].forEach(e=>this.modules.vesselStage?.setVesselAngle?.(e,Math.PI))):Uo!==null?(this.jumpToProgress(Uo),No&&[0,1,2].forEach(e=>this.modules.vesselStage?.setVesselAngle?.(e,Math.PI))):this.jumpToProgress(0),this._startCinemaLoop(),We){try{await Promise.race([Promise.all([document.fonts?.ready||Promise.resolve(),this.modules.botanicals?.ready||Promise.resolve()]),new Promise(n=>window.setTimeout(n,2500))])}catch{}const e=Array.from(document.querySelectorAll("img")).filter(n=>!n.complete);await Promise.all(e.map(n=>new Promise(i=>{n.addEventListener("load",()=>i(),{once:!0}),n.addEventListener("error",()=>i(),{once:!0}),window.setTimeout(i,2e3)}))),t===null&&this.applyCinemaProgress(this.state.currentP,!0),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),wc(),document.body.id="screenshot-ready"}}}window.addEventListener("DOMContentLoaded",()=>{new cv});
