// O que é bom, o que é risco e o que dizer. Nível: 0 tá bem, 1 de olho, 2 cuidado, 3 urgente.
const NIVEL=['Tá bem','De olho','Cuidado','Urgente'];
const gb=n=>String(Math.round(n*10)/10).replace('.',',')+' GB', mb=n=>n>=1000?gb(n/1024):n+' MB';
const faixa=(v,a,b,c)=>v>=c?3:v>=b?2:v>=a?1:0;
const relogio=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const FECHA=['Chrome','Edge','Teams','Spotify','WhatsApp','ChatGPT'];
// forte: pede um segundo toque e mostra antes o que vai acontecer. pc: só dá para fazer no computador.
function avaliar(d,agora=Date.now(),E={}){
  const m=d.memoria,s=d.disco,b=d.bateria,w=d.windows,c=d.claude,p=d.processador;
  const cheia=Math.round(100*m.reservadoGB/m.limiteGB),livre=Math.round(100*s.livreGB/s.totalGB),top=m.apps[0],seg=m.apps[1];
  const dias=w.quedas.length?Math.max(0,Math.floor((agora-new Date(w.quedas[0]))/864e5)):null;
  const quando=dias===0?'hoje':dias===1?'ontem':'há '+dias+' dias';
  const nm=Math.max(d.testes&&d.testes.n&&d.testes.minutos>20?1:0,faixa(cheia,75,85,93),m.livreGB<.7?3:m.livreGB<1.3?2:0);
  const nc=faixa(p.uso,75,92,101),ns=faixa(c.sessoes,4,7,13);
  const nd=Math.max(s.saude!=='Healthy'?3:0,livre<5?3:livre<12?2:livre<20?1:0,s.graus?faixa(s.graus,60,70,80):0,s.lixoGB>=15?1:0);
  const nb=Math.max(b.saude?(b.saude<50?2:b.saude<80?1:0):0,!b.tomada&&b.carga<10?3:!b.tomada&&b.carga<20?2:0);
  const nw=Math.max(w.quedas.length>=3?3:dias!==null&&dias<7?2:dias!==null?1:0,w.reparando&&!b.tomada?2:w.reparando||w.esperaReiniciar||w.diasLigado>10||(d.inicio||[]).some(k=>k.ligado&&!/^GoogleUpdater/.test(k.id))?1:0);
  const g=d.disco.graus||0,lim=p.limite??100,ncal=Math.max(faixa(g,60,70,80),lim<70?2:lim<90?1:0);
  const i=d.internet||{},ni=i.sinal==null&&i.ms==null?1:i.ms==null?3:Math.max(faixa(i.ms,90,220,1e9),i.sinal==null?0:i.sinal<30?2:i.sinal<55?1:0);
  const x=d.protecao||{antivirus:true,vacinaDias:0,varreduraDias:0,restauracao:true},np=!x.antivirus?3:Math.max(x.vacinaDias>7?2:x.vacinaDias>3?1:0,x.varreduraDias>14?1:0,x.restauracao?0:1);
  const te=d.testes||{n:0,minutos:0},esq=te.n>0&&te.minutos>20,sozinhos=(d.inicio||[]).filter(k=>k.ligado&&!/^GoogleUpdater/.test(k.id)),cx=E.caixa;
  const fecha=m.apps.filter(a=>FECHA.includes(a.nome)&&a.mb>=350).slice(0,2).map(a=>({id:'fechar:'+a.nome,rotulo:'Fechar o '+a.nome,detalhe:`Solta perto de ${mb(a.mb)}. ${a.nome==='Chrome'||a.nome==='Edge'?'Fecha todas as janelas; texto que você não enviou se perde.':'Se estiver em chamada ou escrevendo algo, termine antes.'}`,forte:1}));
  const preta=!cx||cx.queda!==w.quedas[0]?'':cx.antes?` Logo antes de cair, às ${relogio(cx.antes.t)}, a memória estava em ${Math.round(100*cx.antes.m[0]/cx.antes.m[1])}% e o mais pesado era ${cx.antes.a.slice(0,3).map(a=>a[0]+' ('+mb(a[1])+')').join(', ')}.`:' Nessa queda ainda não existia a caixa-preta. A próxima fica gravada.';
  return [
    {id:'memoria',nome:'Memória',num:cheia+'%',n:nm,
      frase:nm>1?'Tua memória tá quase no limite. É aqui que o computador começa a travar.':nm?'Tá enchendo. Ainda dá, mas abrir muita coisa agora pesa.':'Tem espaço de sobra para abrir mais coisa.',
      porque:`Quem mais ocupa: ${top.nome} (${mb(top.mb)}) e ${seg.nome} (${mb(seg.mb)}). ${m.livreGB<2?'Sobram só '+gb(m.livreGB)+' livres. ':''}Cada prédio aqui é um programa aberto.`,
      faca:esq?'Ficou navegador de teste aberto sem ninguém usar. Feche ele primeiro.':nm?`Feche o que não estiver usando. O que mais alivia: ${top.nome}.`:'',
      acoes:[...(esq?[{id:'testes',rotulo:'Fechar testes esquecidos',detalhe:`${te.n===1?'Um aberto':te.n+' abertos'} há ${te.minutos} minutos. Só fecha navegador de teste sem janela.`,forte:1}]:[]),...fecha],
      oque:'A memória é a mesa de trabalho. Tudo que está aberto fica em cima dela. Quando a mesa enche, ele guarda coisa na gaveta (o disco) e fica lento.'},
    {id:'processador',nome:'Processador',num:p.uso+'%',n:nc,
      frase:nc>1?'Tá no talo agora.':nc?'Tá trabalhando pesado.':'Tá tranquilo.',
      porque:'Esse número muda toda hora. Alto por um minuto é normal; alto o tempo todo é que cansa.',
      faca:nc?'Espere uns minutos. Se não baixar, feche o programa mais pesado.':'',
      acoes:p.maximo===false?[{id:'potencia',rotulo:'Ligar potência máxima',detalhe:''}]:[],
      oque:'É quem faz as contas. O trânsito das ruas mostra o quanto ele está ocupado. '},
    {id:'claude',nome:'Claude',num:c.sessoes+(c.sessoes===1?' sessão':' sessões'),n:ns,
      frase:ns>1?'Tem sessão demais aberta.':ns?'Já tem bastante sessão aberta.':'Quantidade boa de sessões.',
      porque:`Com o aplicativo junto, ocupa ${mb(c.mb)}. Cada sessão parada segura perto de 400 MB.`,
      faca:ns?'Feche as que já terminou e fique com 2 ou 3.':'',
      oque:'Cada conversa aberta é um programa ligado, mesmo quando ninguém está escrevendo nela.'},
    {id:'disco',nome:'Disco',num:s.livreGB+' GB livres',n:nd,
      frase:nd>1?'O disco precisa de atenção.':nd?'Dá para melhorar, sem pressa.':'Tem bastante espaço e tá saudável.',
      porque:`${livre}% livre${s.graus?', a '+s.graus+' graus':''}. Tem ${gb(s.lixoGB)} de temporários velhos.`,
      acoes:s.lixoGB>=.3?[{id:'limpar',rotulo:'Limpar '+gb(s.lixoGB),detalhe:'Apaga de vez os arquivos temporários parados há mais de 3 dias. Não mexe nas tuas pastas nem na do Claude.',forte:1}]:[],
      faca:s.lixoGB>=15?'Vale limpar os temporários. Libera espaço, mas não deixa mais rápido.':livre<20?'Abra espaço: apague ou mova arquivos grandes.':'',
      oque:'É o armário: guarda tudo mesmo desligado. Só atrapalha a velocidade quando está quase cheio.'},
    {id:'bateria',nome:'Bateria',num:b.carga+'%',n:nb,
      frase:!b.tomada&&b.carga<20?'Liga na tomada.':nb>1?'Ela já tá bem gasta.':nb?'Funciona, mas já não é a de quando era nova.':'Tá inteira.',
      porque:`${b.saude?'Cheia, ela guarda '+b.saude+'% do que guardava nova. ':''}Agora está ${b.tomada?'na tomada':'fora da tomada, e aí ele fica mais lento de propósito'}.`,
      faca:!b.tomada?'Em trabalho pesado, use na tomada.':'',
      oque:'O desgaste é normal e não volta. Calor e ficar sempre em 0% aceleram.'},
    {id:'windows',nome:'Windows',num:dias===null?'Sem quedas':'Caiu '+quando,n:nw,
      frase:w.reparando?(b.tomada?'Tá em reparo. Não reinicie agora.':'Tá em reparo e fora da tomada. Liga ele e não reinicie.'):dias!==null&&dias<7?'Ele caiu faz pouco tempo.':w.esperaReiniciar?'Tá esperando você reiniciar.':nw?'Tá bem, mas merece uma olhada.':'Firme, sem quedas no último mês.',
      porque:`${w.quedas.length?w.quedas.length+(w.quedas.length===1?' queda':' quedas')+' em 30 dias. ':''}Ligado há ${Math.floor(w.diasLigado)===0?'menos de um dia':Math.floor(w.diasLigado)===1?'1 dia':Math.floor(w.diasLigado)+' dias'} sem reiniciar.${preta}`,
      acoes:[...(!w.reparando&&(w.esperaReiniciar||w.diasLigado>10)?[{id:'reiniciar',rotulo:'Reiniciar',detalhe:'Fecha tudo e reinicia em 1 minuto. Salve o que estiver aberto.',forte:1},{id:'cancelar',rotulo:'Cancelar reinício',detalhe:''}]:[]),...sozinhos.map(k=>({id:'inicio:'+k.id,rotulo:'Parar '+k.id.replace(/_[0-9A-F]{8,}$/,''),detalhe:'Ele deixa de abrir sozinho quando o computador liga. Continua instalado.',forte:1}))],
      faca:w.reparando?'Deixe na tomada até o reparo acabar.':sozinhos.length?'Tem programa abrindo sozinho com o Windows.':w.esperaReiniciar||w.diasLigado>10?'Salve tudo e use Reiniciar, não Desligar.':'',
      oque:'É o sistema que manda em tudo. Queda é quando ele se perde e desliga para se proteger.'},
    {id:'calor',nome:'Calor',num:g?g+' graus':'Sem leitura',n:ncal,
      frase:ncal>1?'Tá quente demais. Assim ele freia sozinho.':ncal?'Tá esquentando.':'Temperatura boa.',
      porque:`${lim<90?`O calor ou a energia está segurando o processador em ${lim}% da força.`:'O processador não está sendo freado.'} ${g?'Os graus são do disco. ':''}A temperatura do processador este Dell não me conta.`,
      faca:ncal?'Ponha numa mesa, com a saída de ar livre, e pare o trabalho pesado uns minutos.':'',
      oque:'Calor é o que mais gasta um notebook. Cama e sofá tampam a entrada de ar embaixo.'},
    {id:'internet',nome:'Internet',num:i.ms==null?'Sem resposta':i.ms<60?'Rápida':i.ms<150?'Normal':'Lenta',n:ni,
      frase:ni>2?'Tá sem internet.':ni>1?'A internet está ruim agora.':ni?'Tá mais lenta que o normal.':'A internet está boa.',
      porque:`${i.sinal==null?'Não achei Wi-Fi.':`O Wi-Fi chega com ${i.sinal}% de força.`} ${i.ms==null?'':`Uma resposta leva ${i.ms} milésimos de segundo.`}`,
      faca:ni?(i.sinal!=null&&i.sinal<55?'Chegue mais perto do roteador.':'Se continuar, desligue e ligue o roteador.'):'',
      oque:'Às vezes o computador parece lento e é só a internet. Aqui você separa uma coisa da outra.'},
    {id:'protecao',nome:'Proteção',num:x.antivirus?(np?'Falta uma parte':'Completa'):'Desligada',n:np,
      frase:!x.antivirus?'O antivírus está desligado.':!x.restauracao?'O antivírus está em dia, mas falta o caminho de volta.':np?'Faz tempo que ele não confere tudo.':'Tudo protegido.',
      porque:`Antivírus ${x.antivirus?'ligado':'desligado'}, atualizado ${x.vacinaDias?'há '+x.vacinaDias+' dias':'hoje'}. Última varredura ${x.varreduraDias>900?'nunca feita':x.varreduraDias?'há '+x.varreduraDias+' dias':'hoje'}. Pontos de restauração ${x.restauracao?'ligados':'desligados'}.`,
      faca:!x.antivirus?'Abra a Segurança do Windows e ligue agora.':!x.restauracao?'Ligue os pontos de restauração. No computador, o Windows vai pedir o teu sim.':np?'Rode uma varredura.':'',
      acoes:[...(!x.restauracao?[{id:'restauracao',rotulo:'Ligar restauração',detalhe:'O Windows passa a guardar pontos para voltar se algo der errado. Usa um pedaço do disco.',forte:1,pc:1}]:[]),...(x.varreduraDias>3?[{id:'varredura',rotulo:'Varrer agora',detalhe:''}]:[])],
      oque:'Ponto de restauração é uma foto do Windows. Se um programa ou driver estragar algo, dá para voltar a ela.'}];
}
function resumo(z){const o=[...z].sort((a,b)=>b.n-a.n)[0],k=z.filter(x=>x.n>1).length;
  return o.n===0?{t:'Tudo em ordem',o:null}:{t:o.n===1?'Tudo bem, só fica de olho':k===1?o.nome+(o.n===3?' é urgente':' pede cuidado'):k+' partes pedem cuidado',o:o.id}}
if(typeof module!=='undefined')module.exports={avaliar,resumo,NIVEL};
