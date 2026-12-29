const $=s=>document.querySelector(s)
const lmId='light-motion'
const lmFilms=[
 ['Plataforma','Desenvolvi o Light Motion como um estúdio online de motion design com IA. Desenhei a experiência para celular e computador, integrei a assistente Astra ao planejamento das cenas e conectei a produção de vídeo à área de projetos. Usei Next.js, React e TypeScript, com pagamentos via Pix e cartão pelo Asaas.'],
 ['Pegasus 41','Como mostrar o amortecimento em poucos segundos? Neste estudo independente para a vitrine do Light Motion, sincronizei o impacto da passada com a abertura das camadas do solado em 3D. Formato vertical para Reels.'],
 ['Pingo','Para demonstrar o agendamento por link, transformei uma troca de mensagens em um calendário animado. A narração acompanha a escolha do horário até a confirmação. Estudo de interface em formato horizontal.'],
 ['Meridiano','Neste estudo de produto, trabalhei a luz sobre o metal e separei as peças do relógio em 3D. A vista explodida revela a montagem do Meridiano M01 em 18 segundos.']
]
const projects=[
 [lmId,'Light Motion','Web','Plataforma autoral com IA',lmFilms[0][1],null,['light-motion','nike.mp4','pingo.mp4','watch.mp4']],
 ["essencia", "Essência do Brasil", "Social media", "Marketing digital", "Planejei conteúdos para diferentes momentos da compra. Um carrossel orienta a escolha do perfume, um vídeo mostra o frasco nas mãos e as publicações de fim de ano sugerem presentes. Acompanhei o desempenho do perfil para orientar as próximas pautas. Os números são do perfil completo no período.", "30%", ["feed", "essencia-painel", "essencia-ugc"]],
 ['gege','Na Hortinha da Gegê','Animação','Cleide Lifestyle Kids','Para Cleide Lifestyle, criadora com 1,7 milhão de seguidores, produzi uma série de dez videoclipes animados. Neste trecho de 32 segundos, a família vira personagem e cada verso acompanha uma etapa da horta. Sincronizei as legendas com a voz para as crianças cantarem junto.'],
 ['gemini','Gemini — Próximo passo','Motion','Estudo de interface','Como mostrar o valor de uma ferramenta em 20 segundos? Neste estudo independente, animei uma conversa sobre uma viagem, da primeira pergunta aos cartões com sugestões de destino. A interface conta a história sem depender de um tutorial.'],
 ["deus-meu", "Deus Meu", "Edição", "Clipe musical · Demonstração", "Nesta demonstração de videoclipe gospel, trabalhei a relação entre a música e a imagem. O trecho apresenta a direção visual e o ritmo de montagem propostos para a canção."],
 ['nike','Nike Pegasus 41','Motion','Estudo de produto','O que diferencia o amortecimento de um tênis? Neste estudo independente, usei a passada de um corredor para marcar o ritmo da edição e separei as camadas do Pegasus 41 em 3D para mostrar o que acontece sob o pé.','54%'],
 ['moto','RONCO299 — EICMA','Edição','Short para YouTube','Transformei uma reportagem de quase 18 minutos em um Short de menos de um minuto. Abri com o detalhe do radar de uma das motos, preservei as frases da narração e criei cenas verticais com IA para evitar cortes no enquadramento.'],
 ['lavanda-banner','Lavanda Sublime','Design','Essência do Brasil','Parti de uma foto do frasco sem rótulo e desenvolvi a apresentação do Lavanda Sublime para a Essência do Brasil. Criei a arte para impressão, as imagens de catálogo, os banners e o teaser. A luz e a paleta de lavanda conectam a embalagem à campanha.',null,['lavanda-banner','rotulos','studio','lavanda4-banner','lavanda2','lavanda3','lavanda.mp4']],
 ["capas", "Capas para YouTube", "Design", "Gastronomia e games", "Como comunicar a ideia de um vídeo antes do primeiro clique? Na capa de gastronomia, usei a escala dos alimentos e a reação do apresentador para despertar curiosidade. Na de games, combinei a tela da partida com o retrato da jogadora. As duas propostas usam títulos curtos e contrastes fortes para manter a leitura no celular.", "50%", ["capas", "jogos"]],
 ['watch','Meridiano M01','Motion','Estudo de produto','Neste estudo de produto, revelei a construção de um relógio em 18 segundos. Usei aproximações para mostrar o acabamento do mostrador e uma vista explodida em 3D para apresentar cada componente antes da montagem final.'],
 ["staia", "Staia — Just Ask", "Motion", "Campanha vertical em inglês", "Em 20 segundos, uma mensagem interrompida vira uma pergunta sobre intuição. Animei o campo de digitação, a tipografia e os elementos celestes para conduzir o olhar até a assinatura da marca. O formato vertical foi pensado para que a história também funcione com o som desligado.", "49%"],
 ['book0','Turma do Sítio','Design','Cleide Lifestyle','Depois dos clipes de Cleide Lifestyle, criadora com 1,7 milhão de seguidores, adaptei os personagens para um livro com 40 páginas de atividades. Criei ilustrações, jogos e gabaritos e preparei dois formatos para impressão. Na contracapa, um QR Code leva à playlist da série.','56%',['book0','book1','book2','book3','book4','book5']],
 ["essencia-ugc", "Essência do Brasil em vídeo", "Social media", "Demonstração em formato UGC", "Uma apresentação de perfume feita para o celular. O formato UGC aproxima a demonstração da linguagem de uma recomendação pessoal, com o produto em primeiro plano. Essa peça integra meu trabalho de criação para a Essência do Brasil."],
 ['ifood','iFood — Bateu aquela fome?','Motion','Estudo publicitário','Neste estudo independente para redes sociais, acompanhei uma compra da escolha no celular à primeira mordida. Combinei tipografia animada, cenas de produto e narração para que cada etapa do pedido seja fácil de acompanhar na vertical.','72%'],
 ["grao", "Grão Norte", "Design", "Estudo de identidade visual", "O símbolo da cafeteria precisava funcionar tanto na embalagem quanto em um ícone de 16 pixels. Neste estudo para uma marca fictícia, simplifiquei o desenho do grão, testei a legibilidade em tamanhos reduzidos e preparei seis versões do logotipo. A prancha reúne o antes e depois, as cores e a tipografia.", "50%", ["redesign", "manual", "grao"]],
 ["investigacao", "Investigação Trabalhista", "Edição", "Prévia da primeira cena", "Nesta prévia, apresento a abertura de uma narrativa sobre investigação trabalhista. A primeira cena funciona como uma amostra de direção visual e montagem para avaliar o tom do vídeo antes da produção completa."],
 ['dark','Dark Code','Design','Essência do Brasil','Para o catálogo da Essência do Brasil, combinei imagens do frasco em uso, detalhes do rótulo e uma composição com as notas olfativas. Cada imagem responde a uma pergunta de quem precisa escolher um perfume sem senti-lo na pele.',null,['dark','dark3','dark2','dark4']],
 ["planta", "Do desenho ao ambiente", "Design", "Visualização arquitetônica", "Para apresentar uma proposta de reforma, preparei duas leituras do mesmo apartamento. A vista em 3D mostra a relação entre os ambientes e a disposição dos móveis. A planta humanizada identifica os espaços e os acabamentos, facilitando a conversa sobre o projeto. Estudo visual para apresentação, sem escala.", "55%", ["planta", "humanizada"]],
 ["cafe-aurora", "Café Aurora", "Edição", "Anúncio vertical", "Criei uma peça publicitária para apresentar o Café Aurora em um vídeo curto. A composição vertical e o ritmo da edição foram pensados para a descoberta da marca no feed do celular."],
 ['teo','A Casinha do Téo','Animação','Cleide Lifestyle Kids','Um dos dez videoclipes que produzi para Cleide Lifestyle Kids. Para que as crianças reconhecessem Téo e a família de um episódio para o outro, usei fichas de referência dos personagens e revisei as cenas antes de sincronizar a animação com a música. Trecho de 27 segundos.'],
 ['joia','Pedra e luz','Design','Ponte Vecchio Joias','Para a Ponte Vecchio Joias, produzi imagens com IA que mostram a pedra em detalhe, a escala do pingente no corpo e a apresentação da caixa. A série ajuda quem compra online a visualizar a peça antes de recebê-la.',null,['joia','joia2','joia3','joia4']],
 ['cleide','Do sítio ao desenho','Edição','Cleide Lifestyle','Neste anúncio da criadora Cleide Lifestyle, que reunia 1,7 milhão de seguidores, a família passa da gravação real para o desenho. Preservei a voz da Cleide e sincronizei as transições com a apresentação do livro e dos clipes em apenas 30 segundos.','35%'],
 ['coca','O fio do verão','Motion','Estudo para Coca-Cola','Neste estudo independente para Coca-Cola, uma linha branca atravessa as cenas de verão e conduz o olhar até a lata. Combinei cortes, movimentos de câmera e efeitos sonoros para sugerir a sensação de abrir uma bebida gelada.','52%'],
 ['lm0','Light Motion — Guia do Studio','Design','Conteúdo para redes sociais','Para apresentar minha plataforma, criei um guia em quatro peças para Instagram e TikTok. Cada imagem revela uma etapa da criação de um anúncio, da ideia inicial às fotos do produto e ao vídeo final.',null,['lm0','lm1','lm2','lm3']],
 ['ugc','Perfumes em primeira pessoa','Edição','Essência do Brasil','Dois anúncios curtos em formato de demonstração. Criei apresentadoras virtuais com IA, escrevi as falas e editei os closes dos frascos reais para apresentar cada fragrância em poucos segundos.',null,['almiscar.mp4','patchouli.mp4']],
 ['catalogo','Catálogo inteligente','Design','Automação com IA','Desenvolvi uma ferramenta de produção visual para a Essência do Brasil. Ela lê o cadastro de cada produto e gera cinco imagens para revisão. A equipe pode aprovar o conjunto, refazer uma imagem ou publicar na Nuvemshop e no Bling. Foram 5 mil imagens para mil produtos.',null,['catalogo','painel','kit']],
 ['canal','Histórias em 3D','Animação','Canal autoral','Meu canal de animação ultrapassou 100 mil visualizações nos primeiros três dias. Para cada história, escrevi uma abertura em forma de pergunta, defini o visual dos personagens e dirigi as cenas em formato vertical.',null,['canal','cases','cenas','personagens']],
 ['pingo','Pingo — Um link','Motion','Estudo de interface','Um estudo de interface para um serviço de agendamento. Em 18 segundos, uma troca de mensagens se transforma em um calendário. Usei o movimento para guiar o olhar até a escolha do horário.']
].map(([id,title,cat,tag,desc,focus,slides])=>({id,title,cat,tag,desc,focus,slides:slides||[id+'.mp4']}))
const reel={id:'showreel',title:'Davi Pinheiro — Showreel',cat:'Showreel',tag:'32 segundos',desc:'Uma seleção de animações, campanhas, edições e estudos de motion design.',slides:['showreel-davi.mp4']}
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>'
const youtube={
 'deus-meu':{id:'MyWEdDdDwUU'},
 investigacao:{id:'PZp0qYLYbLE'},
 'essencia-ugc':{id:'CyEQ9P9eHwE',short:true},
 'cafe-aurora':{id:'9o_N0zLOUA4',short:true}
}
const isYoutube=id=>Object.hasOwn(youtube,id)
const imageUrl=id=>isYoutube(id)?'https://i.ytimg.com/vi/'+youtube[id].id+'/hqdefault.jpg':({essencia:'essencia-feed.jpg',feed:'essencia-feed.jpg','essencia-painel':'essencia-painel.jpg'})[id]||id+'.webp'
const original=$('#original')
const panelNames=['Ver publicações e indicadores','Ver painel de desempenho','Assistir ao vídeo UGC']

const grid=$('#grid'),viewer=$('#viewer'),screenEl=$('.screen'),strip=$('.filmstrip'),more=$('#more')
let list=projects,queue=projects,current,slide=0,limit=10
function makeLightMotionCard(project){
 const el=$('#lmCard').content.firstElementChild.cloneNode(true)
 const waves=el.querySelector('.lmWaves')
 for(let i=0;i<25;i++){
  const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse')
  ring.setAttribute('cx',120);ring.setAttribute('cy',70)
  ring.setAttribute('rx',109-i*2.5);ring.setAttribute('ry',51-i*.8)
  ring.setAttribute('transform','rotate('+(i*3.6-52)+' 120 70)')
  waves.append(ring)
 }
 el.querySelector('.lmMore').onclick=()=>openCase(project,list)
 el.querySelector('.lmScene').onclick=()=>openCase(project,list,1)
 return el
}
function render(start=0){
 if(!start)grid.replaceChildren()
 list.slice(start,limit).forEach((p,j)=>{
  if(p.id===lmId){grid.append(makeLightMotionCard(p));return}
  const card=document.createElement('button')
  card.className='project'
  card.style.setProperty('--delay',Math.min(j,5)*.045+'s')
  if(p.focus)card.style.setProperty('--focus','center '+p.focus)
  card.innerHTML='<span class="frame"><img alt="" '+(j>2?'loading="lazy"':'')+' src="'+imageUrl(p.id)+'"><span class="type">'+icon(p.slides.length>1?'images':'play')+'</span></span><strong>'+p.title+'</strong><span class="kind">'+p.cat+' · '+p.tag+'</span>'
  if(isYoutube(p.id)){
   card.classList.add(youtube[p.id].short?'verticalCover':'videoCover')
   card.querySelector('img').onerror=e=>{e.target.hidden=true;card.querySelector('.frame').classList.add('fallback')}
  }
  card.onclick=()=>openCase(p,list)
  grid.append(card)
 })
 more.hidden=limit>=list.length
 if(!more.hidden)more.firstChild.textContent="Ver mais "+(list.length-limit)+(list.length-limit===1?" projeto ":" projetos ")
}
for(const category of ['Todos','Web','Social media','Motion','Animação','Edição','Design','YouTube']){
 let b=document.createElement('button')
 b.textContent=category
 b.setAttribute('aria-pressed',category==='Todos')
 b.onclick=()=>{
  if(b.getAttribute('aria-pressed')==='true')return
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  list=projects.filter(p=>category==='Todos'||p.cat===category||(category==='YouTube'&&isYoutube(p.id))||(category==='Motion'&&p.id===lmId)||(category==='Web'&&p.id==='catalogo'))
  limit=list[0]?.id===lmId?10:9;render()
  if($('.tools').getBoundingClientRect().top<60)$('#projetos').scrollIntoView()
 }
 $('.filters').append(b)
}
more.onclick=()=>{const start=limit;limit=list.length;render(start);grid.children[start]?.focus({preventScroll:true});grid.children[start]?.scrollIntoView({block:'nearest'})}
function stopMedia(){
 const v=screenEl.querySelector('video')
 if(v){v.pause();v.removeAttribute('src');v.load()}
 screenEl.replaceChildren()
}
function selectSlide(i){
 stopMedia()
 slide=(i+current.slides.length)%current.slides.length
 const path=current.slides[slide],movie=path.endsWith('.mp4')
 const key=isYoutube(current.id)?current.id:path
 const yt=isYoutube(key)?youtube[key]:null
 original.hidden=!yt
 viewer.classList.toggle('tall',yt?!!yt.short:movie&&!['watch','gege','teo','pingo','gemini','showreel'].includes(current.id))
 const lm=current.id===lmId
 if(lm){
  viewer.classList.toggle('tall',path==='nike.mp4')
  $('#description').textContent=lmFilms[slide][1]
 }
 if(path===lmId){
  screenEl.append($('#lmSteps').content.cloneNode(true))
 }else if(yt){
  const frame=document.createElement('iframe')
  frame.title=projects.find(p=>p.id===key).title+' — YouTube'
  frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share'
  frame.allowFullscreen=true
  frame.referrerPolicy='strict-origin-when-cross-origin'
  frame.src='https://www.youtube-nocookie.com/embed/'+yt.id+'?rel=0&playsinline=1'
  original.href='https://www.youtube.com/'+(yt.short?'shorts/':'watch?v=')+yt.id
  screenEl.append(frame)
 }else if(path==='feed'){
  screenEl.append($('#report').content.cloneNode(true))
 }else if(path==='essencia-painel'){
  screenEl.innerHTML='<div class="insights"><img src="essencia-painel.jpg" alt="Painel de 30 dias. 2.321.908 visualizações, 28.151 seguidores e saldo de 2.773 seguidores."></div>'
 }else{
  const el=document.createElement(movie?'video':'img')
  if(movie){if(current.id==='ugc')el.poster=imageUrl(path.slice(0,-4));el.setAttribute('aria-label',lm?lmFilms[slide][0]:current.title);el.controls=true;el.playsInline=true;el.preload='auto';el.src=path}
  else{el.alt=current.title+' — imagem '+(slide+1);el.src=imageUrl(path)}
  screenEl.append(el)
  if(movie)el.play().catch(()=>{})
 }
 Array.from(strip.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===slide))
}
function openCase(p,sequence=projects,initial=0){
 $('#lmLinks').hidden=p.id!==lmId
 queue=sequence
 current=p
 $('#share span').textContent='Copiar link'
 $('#category').textContent=p.cat+' · '+p.tag
 $('#caseTitle').textContent=p.title
 $('#description').textContent=p.desc
 $('#similar').hidden=p===reel
 $('.next').textContent=p===reel?'Ver projetos':'Próximo projeto'
 strip.replaceChildren()
 strip.classList.toggle('reportTabs',p.id==='essencia'||p.id===lmId)
 if(p.slides.length>1)p.slides.forEach((s,j)=>{
  const b=document.createElement('button'),movie=s.endsWith('.mp4')
  if(p.id===lmId){
   if(j)b.innerHTML=icon('play')
   b.append(lmFilms[j][0])
   b.setAttribute('aria-label',j?'Ver exemplo '+lmFilms[j][0]:'Como funciona o Light Motion')
  }else if(p.id!=='essencia'){
  b.innerHTML='<img alt="" src="'+imageUrl(movie?(p.id==='ugc'?s.slice(0,-4):p.id):s)+'">'+(movie?icon('play'):'')
  b.setAttribute('aria-label',movie?(p.id==='ugc'?['Ver anúncio de Almíscar','Ver anúncio de Patchouli'][j]:'Assistir ao teaser'):'Ver imagem '+(j+1))
  }else{
   b.textContent=['Visão geral','Painel','Vídeo UGC'][j]
   b.setAttribute('aria-label',panelNames[j])
  }
  b.onclick=()=>selectSlide(j)
  strip.append(b)
 })
 if(!viewer.open)viewer.showModal()
 selectSlide(initial);viewer.scrollTop=0
}
viewer.addEventListener('close',()=>{stopMedia();current=null})
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
$('#closeCase').onclick=()=>viewer.close()
$('#reel').onclick=()=>openCase(reel)
$('.next').onclick=()=>{
 if(current===reel){viewer.close();$('#projetos').scrollIntoView();return}
 openCase(queue[(queue.indexOf(current)+1)%queue.length],queue)
}
viewer.addEventListener('keydown',e=>{
 if(e.target.tagName==='VIDEO'||current.slides.length<2)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();selectSlide(slide+(e.key==='ArrowRight'?1:-1));strip.children[slide].focus()}
})
const menu=$('.menu'),nav=$('nav')
function showMenu(state){menu.setAttribute('aria-expanded',state);nav.classList.toggle('open',state)}
menu.onclick=()=>showMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)})
function active(){
 const y=window.innerHeight*.32
 const hash=$('#sobre').getBoundingClientRect().top<y?'#sobre':$('#servicos').getBoundingClientRect().top<y?'#servicos':$('#projetos').getBoundingClientRect().top<y?'#projetos':'#inicio'
 for(const link of nav.children)if(link.hash===hash)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
}
window.addEventListener('scroll',active,{passive:true})
$('#year').textContent=new Date().getFullYear()
let clearMsg
$('#copy').onclick=async()=>{
 const email=$('.mailbox a')
 try{await navigator.clipboard.writeText(email.textContent);$('#copied').textContent='E-mail copiado'}
 catch{getSelection().selectAllChildren(email);$('#copied').textContent='E-mail selecionado para copiar'}
 clearTimeout(clearMsg);clearMsg=setTimeout(()=>$('#copied').textContent='',3200)
}
for(const height of [5,10,16,8,20,26,15,8,18,13,21,10,16,9,5]){
 const line=document.createElement('span');line.style.height=height+'px';$('.wave').append(line)
}
render();active()
let resetLink
$('#share').onclick=async()=>{
 const url=new URL(location.href)
 url.search='';url.hash='';url.searchParams.set('projeto',current.id)
 try{
  await navigator.clipboard.writeText(url.href)
  $('#share span').textContent='Copiado!'
  clearTimeout(resetLink)
  resetLink=setTimeout(()=>$('#share span').textContent='Copiar link',2000)
 }catch{prompt('Copie o link deste projeto',url.href)}
}
const selected=new URLSearchParams(location.search).get('projeto')
if(selected){
 const match=[reel,...projects].find(p=>p.id===selected)
 if(match)openCase(match)
 viewer.addEventListener('close',()=>history.replaceState({},'',location.pathname+location.hash),{once:true})
}
const highlights=Array.from(document.querySelectorAll('.results button'))
function highlight(tab){
 for(const item of highlights){
  const on=item===tab
  item.setAttribute('aria-selected',on)
  item.tabIndex=on?0:-1
  document.getElementById(item.getAttribute('aria-controls')).hidden=!on
 }
}
highlights.forEach((tab,i)=>{
 tab.onclick=()=>highlight(tab)
 tab.onkeydown=e=>{
  let j={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:highlights.length-1}[e.key]
  if(j==null)return
  e.preventDefault()
  const target=highlights[(j+highlights.length)%highlights.length]
  target.focus()
  highlight(target)
 }
})
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openCase(projects.find(p=>p.id===b.dataset.open)))
const handle=$('#slider')
handle.oninput=()=>$('.slider').style.setProperty('--split',handle.value+'%')
const form=$('#brief'),reference=$('.reference'),feedback=$('#feedback'),service=$('#service')
let example=''
function setReference(title){
 example=title
 reference.hidden=!title
 $('.reference span').textContent='Referência: '+title
 feedback.textContent=''
}
$('.reference button').onclick=()=>setReference('')
$('#similar').onclick=()=>{
 const p=current
 service.selectedIndex=({'light-motion':9,'cafe-aurora':0,'essencia-ugc':0,essencia:8,grao:6,capas:6,planta:7,ugc:0,cleide:0,catalogo:5,ifood:0,coca:0})[p.id]??({Edição:1,Motion:2,Animação:3,Design:4})[p.cat]
 setReference(p.title)
 viewer.close()
 requestAnimationFrame(()=>{
  $('#contato').scrollIntoView({block:'start'})
  $('#idea').focus({preventScroll:true})
 })
}
function message(){
 const idea=$('#idea').value.trim(),due=$('#deadline').value.trim()
 return ['Olá, Davi! Gostaria de solicitar uma proposta para o meu projeto.', 'Serviço: '+service.value, example?'Referência do seu portfólio: '+example:'',idea, due?'Prazo desejado: '+due:'','Pode me informar o orçamento e a disponibilidade?'].filter(Boolean).join('\n\n')
}
form.oninput=()=>feedback.textContent=''
form.onsubmit=e=>{
 e.preventDefault()
 feedback.textContent='Conclua o envio no seu aplicativo de e-mail. Se ele não abrir, copie a mensagem.'
 location.href='mailto:davipinheiro765@gmail.com?subject='+encodeURIComponent('Proposta de projeto — '+service.value)+'&body='+encodeURIComponent(message())
}
$('#copyBrief').onclick=async()=>{
 const str=message()
 try{await navigator.clipboard.writeText(str);feedback.textContent='Mensagem copiada. Cole no chat do projeto ou no seu e-mail.'}
 catch{const area=document.createElement('textarea');area.readOnly=true;area.value=str;area.setAttribute('aria-label','Mensagem para copiar');feedback.replaceChildren(area);area.select()}
}
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('entered');reveal.unobserve(e.target)}}),{rootMargin:'0px 0px 8% 0px'})
 document.querySelectorAll('.feature,.offer,.compare,.portrait,.pitch').forEach(e=>{e.classList.add('reveal');reveal.observe(e)})
}
