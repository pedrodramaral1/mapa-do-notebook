// Jogos: o que o botão "Preparar e abrir" faz em cada jogo. A tela e o vigia leem a mesma lista.
// Ajustes do Windows: valem para qualquer jogo. Cada jogo pode trocar a explicação em "pc".
const PC=[
{id:'navegador',nome:'Fechar os navegadores',oque:'O vídeo do notebook usa a mesma memória das abas. É o que mais ajuda.'},
{id:'programas',nome:'Fechar os outros programas',oque:'Spotify, WhatsApp, Teams, ChatGPT, Obsidian, Discord e Telegram. Word e Excel ficam, para você não perder texto.'},
{id:'claude',nome:'Fechar o Claude',oque:'Só fecha se nenhuma conversa mexeu nos últimos 10 minutos. As conversas ficam salvas.'},
{id:'potencia',nome:'Potência máxima',oque:'O processador e o vídeo param de economizar. Só vale na tomada.'},
{id:'energia',nome:'Energia para o vídeo',oque:'O processador e o vídeo dividem a mesma energia. Segura o processador em 2,6 GHz para sobrar para a imagem. Só vale na tomada.'},
{id:'frente',nome:'Jogo na frente da fila',oque:'O GTA passa na frente e o trabalho de fundo espera a vez.'},
{id:'shift',nome:'Shift sem interromper',oque:'No Windows, apertar Shift 5 vezes abre um aviso e tira você do jogo. No GTA, é assim que se corre.'},
{id:'gravacao',nome:'Sem gravação escondida',oque:'Liga o Modo de Jogo e desliga a gravação do Windows em segundo plano. Ganho pequeno.'},
{id:'silencio',nome:'Mapa em silêncio',oque:'O mapa para de medir enquanto você joga, porque medir também pesa.'}];
const JOGOS={
gta:{nome:'GTA V Legacy',curto:'GTA V',app:'271590',exe:'GTA5.exe',padrao:'meio',teto:2600,pc:{},
 // "x" são as linhas do settings.xml
 linha:k=>new RegExp(`(<${k}\\s+value=")[^"]*(")`),
 tam:{liso:{nome:'Mais liso',w:1280,h:720,tex:0},meio:{nome:'Equilibrado',w:1600,h:900,tex:0},bonito:{nome:'Mais bonito',w:1920,h:1080,tex:1}},
 ajustes:[
 {id:'resolucao',nome:'Resolução',oque:'É o que mais muda os quadros por segundo.',x:t=>({ScreenWidth:t.w,ScreenHeight:t.h,Windowed:0})},
 {id:'texturas',nome:'Texturas',oque:'O detalhe das paredes, roupas e ruas. Normal; Alta no Mais bonito.',x:t=>({TextureQuality:t.tex,AnisotropicFiltering:4})},
 {id:'sombras',nome:'Sombras e reflexos simples',oque:'Continuam lá, com menos detalhe.',x:()=>({ShadowQuality:1,Shadow_SoftShadows:0,UltraShadows_Enabled:false,Shadow_LongShadows:false,Shadow_Distance:'1.000000',ReflectionQuality:0,ReflectionMSAA:0})},
 {id:'natureza',nome:'Grama, água e fumaça simples',oque:'A grama alta derruba os quadros fora da cidade.',x:()=>({GrassQuality:0,WaterQuality:0,ParticleQuality:0,ShaderQuality:0})},
 {id:'bordas',nome:'Bordas suaves, do jeito leve',oque:'Usa o FXAA, que quase não pesa, e desliga o MSAA, que pesa muito.',x:()=>({FXAA_Enabled:true,TXAA_Enabled:false,MSAA:0,MSAAFragments:0,MSAAQuality:0})},
 {id:'ruas',nome:'Metade dos carros e pedestres',oque:'Alivia o processador na cidade.',x:()=>({CityDensity:'0.500000',PedVarietyMultiplier:'0.500000',VehicleVarietyMultiplier:'0.500000'})},
 {id:'distancia',nome:'Menos detalhe ao longe',oque:'O que está longe aparece mais simples.',x:()=>({LodScale:'0.250000',MaxLodScale:'0.000000',HdStreamingInFlight:false})},
 {id:'efeitos',nome:'Sem efeitos pesados',oque:'Tira o borrão de movimento, a sombra de contato e o relevo extra.',x:()=>({Tessellation:0,SSAO:0,PostFX:0,DoF:false,MotionBlurStrength:'0.000000',DX_Version:2})},
 {id:'vsync',nome:'Quadros estáveis, até 60',oque:'Põe a tela em 120 Hz e mostra um quadro a cada dois. Quando o jogo pesa, cai menos do que na tela em 60. Desligado, vale o que você escolher no jogo.',x:()=>({RefreshRate:120,VSync:2})}],
 guia:[
 {t:'Se ainda travar',l:['Espere a Steam terminar qualquer download antes de abrir.','Passe para Mais liso e abra de novo pelo mapa.','Travou só ao entrar num bairro novo: é o jogo lendo o mapa. Melhora depois de alguns minutos.']},
 {t:'Ver os quadros por segundo',l:['Na Steam: Configurações, Em jogo, Monitor de desempenho.','Escolha um canto da tela. Confira andando de carro pela cidade.']}]},
cs:{nome:'Counter-Strike 2',curto:'CS2',app:'730',exe:'cs2.exe',padrao:'liso',
 // o CS2 tem antitrapaça: o mapa não encosta no jogo aberto, só no Windows e nos arquivos de ajuste, com ele fechado
 intocavel:true,
 // sem teto de energia: medido em 27/12, no CS2 quem falta é o processador; o vídeo fica em metade
 pc:{energia:null,frente:{nome:'Trabalho de fundo espera',oque:'Os programas de fundo ficam no fim da fila. No CS2 eu não mexo no jogo aberto, por causa da antitrapaça.'},shift:{oque:'No Windows, apertar Shift 5 vezes abre um aviso e tira você da partida. No CS, é assim que se anda sem fazer barulho.'}},
 // "x" são as linhas do cs2_video.txt
 linha:k=>new RegExp(`("(?:setting\\.)?${k}"\\s+")[^"]*(")`),
 tam:{liso:{nome:'Mais liso',w:1280,h:720,fsr:2,msaa:0},meio:{nome:'Equilibrado',w:1280,h:720,fsr:0,msaa:0,nota:'mais nítido'},bonito:{nome:'Mais bonito',w:1600,h:900,fsr:0,msaa:2}},
 ajustes:[
 {id:'resolucao',nome:'Resolução em tela cheia',oque:'É o que mais muda os quadros por segundo.',x:t=>({defaultres:t.w,defaultresheight:t.h,fullscreen:1,aspectratiomode:1,refreshrate_numerator:120,refreshrate_denominator:1})},
 {id:'nitidez',nome:'Imagem calculada menor',oque:'O FSR desenha menor e amplia. No Mais liso fica no modo Qualidade; nos outros, desligado, para o inimigo longe não virar borrão.',x:t=>({videocfg_fsr_detail:t.fsr})},
 {id:'bordas',nome:'Bordas suaves, do jeito leve',oque:'O teu estava em MSAA 4x, que pesa muito aqui. Uso o CMAA; no Mais bonito, MSAA 2x.',x:t=>({msaa_samples:t.msaa,r_csgo_cmaa_enable:t.msaa?0:1})},
 {id:'sombras',nome:'Sombras simples',oque:'Sombras no mínimo e só as do sol. Alivia muito, mas você perde a sombra de alguns inimigos.',x:()=>({videocfg_shadow_quality:0,videocfg_dynamic_shadows:0})},
 {id:'texturas',nome:'Texturas simples',oque:'Gastam menos da memória que o vídeo divide com o Windows.',x:()=>({videocfg_texture_detail:0,r_texturefilteringquality:1})},
 {id:'efeitos',nome:'Fumaça e brilho simples',oque:'Partículas, luz e sombra de contato no mínimo. É o que segura os quadros nas fumaças.',x:()=>({videocfg_particle_detail:0,shaderquality:0,videocfg_ao_detail:0,videocfg_hdr_detail:3})},
 {id:'vsync',nome:'Sem VSync',oque:'O VSync atrasa a mira.',x:()=>({mat_vsync:0})},
 {id:'trava',nome:'Quadros estáveis, até 60',oque:'60 firmes são melhores para mirar do que pular entre 45 e 90. Se o jogo sobrar acima disso, desligue.',cfg:60}],
 guia:[
 {t:'Antes da primeira partida',l:['Espere o download acabar por completo.','Jogue 10 minutos contra robôs. O CS2 prepara os efeitos nessa hora e trava mais; depois passa.','Não julgue os quadros na primeira partida de cada mapa.']},
 {t:'Ajustes dentro do jogo',l:['Vídeo: ligue Aumentar contraste do jogador.','Jogo: ligue a telemetria de quadros por segundo.','Mouse: desligue a aceleração. Comece com sensibilidade 1,2 e 800 DPI.']},
 {t:'Se ainda travar',l:['Ponha o notebook numa mesa. Em cama, cobertor ou tapete ele puxa pouco ar e fica lento.','Ligado há dias? Reinicie antes de jogar.','Prefira Mirage e Dust 2. Mapas abertos com água, como Ancient, pesam mais.','Mouse em 1000 Hz ou menos. Mais que isso ocupa o processador.','Quadros altos e boneco pulando é a internet, não o notebook. Use cabo ou o Wi-Fi de 5 GHz.']},
 {t:'O que não adianta',l:['Comandos de abertura copiados, como -threads e -high.','Apagar o cache de efeitos: o jogo trava tudo de novo para refazer.','Programas que prometem mais FPS.']},
 {t:'Treino de 1 hora',l:['10 minutos de mata-mata, mirando na altura da cabeça.','Uma partida com um objetivo só. O primeiro: parar antes de atirar.','Reveja 3 mortes. Perdeu 2 partidas seguidas, pare.']}]}};
// o que vai travar o jogo, dito antes de abrir. Em 27/12: 5,6 GB presos na tela do Windows, 5 dias sem reiniciar
const antesDeJogar=d=>{const r=[],gb=(d.memoria.telaMB||0)/1024,dias=Math.floor(d.windows.diasLigado);
 if(!d.bateria.tomada)r.push({t:'Ligue na tomada. Na bateria, o jogo perde força.'});
 if(gb>=2)r.push({t:`O Windows está segurando ${gb.toFixed(1).replace('.',',')} GB de memória só para a tela. Reiniciar devolve.`,reiniciar:1});
 else if(dias>=3)r.push({t:`O notebook está ligado há ${dias} dias. Reinicie para o jogo ter a memória inteira.`,reiniciar:1});
 return r};
// depois da partida: o que limitou, com o número
const depoisDeJogar=u=>{if(!u)return [];const r=[];
 if(u.mhz&&u.mhz<1600)r.push(`O processador andou a ${(u.mhz/1000).toFixed(1).replace('.',',')} GHz na maior parte do tempo. Calor ou falta de energia: mesa dura e tomada.`);
 if(u.video>=90)r.push(`O vídeo ficou no limite (${u.video}%). Baixar a resolução ajuda.`);
 if(u.disco>=90)r.push('O disco ficou ocupado. Algo estava baixando ou o antivírus varrendo.');
 if(u.livre!=null&&u.livre<1.5)r.push(`A memória livre chegou a ${String(u.livre).replace('.',',')} GB. Reinicie antes e feche o Claude.`);
 if(u.outros>=2)r.push(`Chrome, Claude e Steam ocuparam ${String(u.outros).replace('.',',')} GB durante o jogo. Feche e não abra de novo até acabar.`);
 if(u.rede>=5)r.push(`O Wi-Fi engasgou em ${u.rede}% do tempo. Chegue perto do roteador ou use cabo.`);
 if(u.cpu>=85)r.push(`O processador ficou em ${u.cpu}% na média. Baixar mais a imagem não ajuda.`);return r};
const jogoDe=e=>JOGOS[e.jogo];
const ajustes=j=>[...PC.filter(a=>JOGOS[j].pc[a.id]!==null).map(a=>({...a,...JOGOS[j].pc[a.id],g:'pc'})),...JOGOS[j].ajustes.map(a=>({...a,g:'jogo'}))];
// escolha vinda de fora só passa se estiver na lista; sem jogo dito, é o GTA V
const limpaEsc=(e,j)=>{const jogo=j||(e&&Object.hasOwn(JOGOS,e.jogo)?e.jogo:'gta'),J=JOGOS[jogo];return {jogo,tam:e&&Object.hasOwn(J.tam,e.tam)?e.tam:J.padrao,fora:e&&Array.isArray(e.fora)?ajustes(jogo).map(a=>a.id).filter(i=>e.fora.includes(i)):[]}};
// troca só as linhas que existem no arquivo; o resto fica como o jogo escreveu
function grafico(txt,esc){const J=jogoDe(esc),t=J.tam[esc.tam];let n=0,falta=[];for(const a of J.ajustes)if(a.x&&!esc.fora.includes(a.id))for(const [k,v] of Object.entries(a.x(t))){const re=J.linha(k);if(re.test(txt)){txt=txt.replace(re,(m,p,q)=>p+v+q);n++}else falta.push(k)}return {xml:txt,n,falta}}
if(typeof module!=='undefined')module.exports={JOGOS,antesDeJogar,depoisDeJogar,jogoDe,ajustes,limpaEsc,grafico};
