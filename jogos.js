// Jogos: o que o botão "Preparar e abrir" faz. A tela e o vigia leem a mesma lista.
const TAM={liso:{nome:'Mais liso',w:1280,h:720,tex:0},meio:{nome:'Equilibrado',w:1600,h:900,tex:0},bonito:{nome:'Mais bonito',w:1920,h:1080,tex:1}};
// "x" são as linhas do arquivo de gráficos do GTA V Legacy que cada botão escreve
const AJUSTES=[
{id:'navegador',g:'pc',nome:'Fechar os navegadores',oque:'O vídeo do notebook usa a mesma memória das abas. É o que mais ajuda.'},
{id:'programas',g:'pc',nome:'Fechar os outros programas',oque:'Spotify, WhatsApp, Teams, ChatGPT, Obsidian, Discord e Telegram. Word e Excel ficam, para você não perder texto.'},
{id:'claude',g:'pc',nome:'Fechar o Claude',oque:'Só fecha se nenhuma conversa mexeu nos últimos 10 minutos. As conversas ficam salvas.'},
{id:'potencia',g:'pc',nome:'Potência máxima',oque:'O processador e o vídeo param de economizar. Só vale na tomada.'},
{id:'frente',g:'pc',nome:'Jogo na frente da fila',oque:'O GTA passa na frente e o trabalho de fundo espera a vez.'},
{id:'shift',g:'pc',nome:'Shift sem interromper',oque:'No Windows, apertar Shift 5 vezes abre um aviso e tira você do jogo. No GTA, é assim que se corre.'},
{id:'gravacao',g:'pc',nome:'Sem gravação escondida',oque:'Liga o Modo de Jogo e desliga a gravação do Windows em segundo plano. Ganho pequeno.'},
{id:'silencio',g:'pc',nome:'Mapa em silêncio',oque:'O mapa mede a cada 15 minutos em vez de 5 e só avisa da bateria.'},
{id:'resolucao',g:'jogo',nome:'Resolução',oque:'É o que mais muda os quadros por segundo.',x:t=>({ScreenWidth:t.w,ScreenHeight:t.h,Windowed:0})},
{id:'texturas',g:'jogo',nome:'Texturas',oque:'O detalhe das paredes, roupas e ruas. Normal; Alta no Mais bonito.',x:t=>({TextureQuality:t.tex,AnisotropicFiltering:4})},
{id:'sombras',g:'jogo',nome:'Sombras e reflexos simples',oque:'Continuam lá, com menos detalhe.',x:()=>({ShadowQuality:1,Shadow_SoftShadows:0,UltraShadows_Enabled:false,Shadow_LongShadows:false,Shadow_Distance:'1.000000',ReflectionQuality:0,ReflectionMSAA:0})},
{id:'natureza',g:'jogo',nome:'Grama, água e fumaça simples',oque:'A grama alta derruba os quadros fora da cidade.',x:()=>({GrassQuality:0,WaterQuality:0,ParticleQuality:0,ShaderQuality:0})},
{id:'bordas',g:'jogo',nome:'Bordas suaves, do jeito leve',oque:'Usa o FXAA, que quase não pesa, e desliga o MSAA, que pesa muito.',x:()=>({FXAA_Enabled:true,TXAA_Enabled:false,MSAA:0,MSAAFragments:0,MSAAQuality:0})},
{id:'ruas',g:'jogo',nome:'Metade dos carros e pedestres',oque:'Alivia o processador na cidade.',x:()=>({CityDensity:'0.500000',PedVarietyMultiplier:'0.500000',VehicleVarietyMultiplier:'0.500000'})},
{id:'distancia',g:'jogo',nome:'Menos detalhe ao longe',oque:'O que está longe aparece mais simples.',x:()=>({LodScale:'0.250000',MaxLodScale:'0.000000',HdStreamingInFlight:false})},
{id:'efeitos',g:'jogo',nome:'Sem efeitos pesados',oque:'Tira o borrão de movimento, a sombra de contato e o relevo extra.',x:()=>({Tessellation:0,SSAO:0,PostFX:0,DoF:false,MotionBlurStrength:'0.000000',DX_Version:2})},
{id:'vsync',g:'jogo',nome:'Sem trava de quadros',oque:'Desliga o VSync. Se a imagem rasgar ao virar a câmera, desligue este botão e ligue o VSync no jogo.',x:()=>({VSync:0})}];
// escolha vinda de fora só passa se estiver na lista
const limpaEsc=e=>({tam:e&&Object.hasOwn(TAM,e.tam)?e.tam:'meio',fora:e&&Array.isArray(e.fora)?AJUSTES.map(a=>a.id).filter(i=>e.fora.includes(i)):[]});
// troca só as linhas que existem no arquivo; o resto fica como o jogo escreveu
function grafico(xml,esc){const t=TAM[esc.tam];let n=0,falta=[];for(const a of AJUSTES)if(a.x&&!esc.fora.includes(a.id))for(const [k,v] of Object.entries(a.x(t))){const re=new RegExp(`(<${k}\\s+value=")[^"]*(")`);if(re.test(xml)){xml=xml.replace(re,(m,p,q)=>p+v+q);n++}else falta.push(k)}return {xml,n,falta}}
if(typeof module!=='undefined')module.exports={TAM,AJUSTES,limpaEsc,grafico};
