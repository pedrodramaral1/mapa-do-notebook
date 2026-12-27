// O que é normal, o que é ruim e o que dizer. A página e o vigia usam este mesmo arquivo.
// Níveis: 0 normal, 1 atenção, 2 ruim, 3 péssimo. O péssimo foi calibrado em 22/12/2026, o dia da primeira faxina.
const NIVEL=['Normal','Atenção','Ruim','Péssimo'];
const SENTIDO=['Está tudo dentro do esperado. Use à vontade.','Algo começou a pesar. Dá para usar; cuide quando puder.','Já atrapalha o uso. Vale mexer ainda hoje.','Igual ou pior que 22 de dezembro, quando paramos tudo para a faxina. Pare e cuide agora.'];
const DIA_RUIM={t:'2026-12-22',usadoGB:23.6,ramGB:15.7,cheia:88,sessoes:13,lixoGB:34.8};
const n1=n=>String(Math.round(n*10)/10).replace('.',','),gb=n=>n1(n)+' GB',mb=n=>n>=1000?gb(n/1024):n+' MB';
const faixa=(v,a,b,c)=>v>=c?3:v>=b?2:v>=a?1:0,plural=(n,um,varios)=>n+' '+(n===1?um:varios);
const lista=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];
const relogio=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),dataBonita=t=>(x=>x[0].toUpperCase()+x.slice(1))(new Date(t).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}).replace('-feira','')+', às '+relogio(t)),curta=t=>new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
const FECHA=['Chrome','Edge','Teams','Spotify','WhatsApp','ChatGPT','Vincular ao Celular','OneDrive','Obsidian','Discord','Telegram','Firefox'];
// memória: conta contra os 16 GB de verdade. Só a porcentagem do limite enganaria, porque a reserva no disco aumentou em 22/12
const nivelMemoria=m=>Math.max(faixa(m.reservadoGB/m.totalGB,1,1.25,1.45),faixa(100*m.reservadoGB/m.limiteGB,75,85,93),m.livreGB<.6?3:m.livreGB<1.1?2:0);
const REINI='Fecha tudo e reinicia em 1 minuto. Salve o que estiver aberto.',cienteB=b=>String(Math.floor(b.saude/5));
const sess=(par,c)=>{const v=par.some(k=>k.min>=120);return {id:'sessoes',rotulo:'Encerrar sessões paradas',...(par.length?{peso:String(par.length)}:{}),detalhe:par.length?`Encerra ${par.length===1?'a que está':`as ${par.length} que estão`} sem mensagem há mais de 10 minutos e deixa aberta a que está trabalhando. A conversa fica salva; servidor de teste aberto por ela fecha junto.`:'Todas tiveram mensagem nos últimos 10 minutos, então nenhuma vai ser encerrada agora.',forte:1,auto:v&&c.sessoes>=4}};
const sozinhos=d=>(d.inicio||[]).filter(k=>k.ligado&&!/^GoogleUpdater/.test(k.id));
// o que você nota em cada nível e o que fazer. Aparece ao tocar num nível, mesmo que nunca tenha acontecido
const COMO={
  memoria:['Abre e troca de programa na hora.','Aba antiga demora um pouco para voltar. Feche o que não usa.','Clique atrasa e o Chrome recarrega sozinho. Feche o programa mais pesado.','Congela por segundos e pode cair. Use o conserto automático e reinicie.'],
  processador:['Responde na hora.','A ventoinha acelera. Espere uns minutos.','Tudo engasga. Segure o trabalho de fundo.','Não acontece aqui: 100% já conta como ruim.'],
  claude:['Cada sessão responde no ritmo dela.','A memória começa a apertar. Termine uma antes de abrir outra.','Uma atrapalha a outra. Encerre as paradas.','Foi o que derrubou o ritmo em 22 de dezembro. Encerre todas as paradas.'],
  disco:['Sobra espaço para o Windows trabalhar.','Ainda não fica lento. Limpe os temporários.','Atualização pode falhar. Limpe e mova arquivos grandes.','O Windows pode não ligar, ou você pode perder arquivo. Copie o que importa.'],
  bateria:['Dura perto do que durava nova.','Dura menos longe da tomada. É desgaste, não defeito.','Aguenta pouco. Ande com o carregador.','Ele pode desligar no meio do trabalho. Ligue na tomada.'],
  windows:['Liga, trabalha e desliga sem susto.','Funciona bem, mas caiu há pouco tempo ou tem algo esperando.','Outra queda pode vir. Repare o Windows e salve com frequência.','Pode ser peça com defeito. Faça cópia dos arquivos e leve para testar.'],
  calor:['A ventoinha quase não aparece.','Fica morno embaixo. Tire do sofá ou da cama.','Ele se segura e fica lento. Use Esfriar.','Pode desligar para se proteger. Pare tudo.'],
  internet:['Página abre na hora.','Página demora um pouco. Chegue perto do roteador.','Vídeo trava e a IA demora. Reconecte o Wi-Fi.','Nada carrega. Reconecte; se não voltar, reinicie o roteador.'],
  protecao:['Antivírus em dia e um caminho de volta pronto.','Protegido, mas falta uma parte. Um botão resolve.','Não conhece as ameaças da semana. Atualize.','Qualquer arquivo ruim entra. Ligue agora.']};
// forte: pede um segundo toque e mostra antes o que vai acontecer. pc: só no computador. auto: entra no conserto automático.
function avaliar(d,agora=Date.now(),E={}){
  const inc=d.inchados||[],solo=E.ajustes?.sozinho!==false,Y=E.cientes||{},fd=d.fundo||[],par=(d.claude.paradas||[]).filter(k=>k.min>=10),quem=(d.processador.quem||[]);
  const m=d.memoria,s=d.disco,b=d.bateria,w=d.windows,c=d.claude,p=d.processador,i=d.internet||{},x=d.protecao||{antivirus:true,vacinaDias:0,varreduraDias:0,restauracao:true},te=d.testes||{n:0,minutos:0},cx=E.caixa;
  const livre=Math.round(100*s.livreGB/s.totalGB),ult=w.quedas[0],dias=ult?Math.max(0,(agora-new Date(ult))/864e5):null,lim=p.limite??100,g=s.graus||0,esq=te.n>0&&te.minutos>20,abre=sozinhos(d);
  const nm=Math.max(esq||inc.length?1:0,nivelMemoria(m)),nc=faixa(p.uso,75,92,101),aperto=nivelMemoria(m)>0,ns0=faixa(c.sessoes,4,7,13),ns=aperto?ns0:ns0===3?2:ns0?1:0;
  const nd=Math.max(s.saude!=='Healthy'?3:0,livre<5?3:livre<12?2:livre<20?1:0,s.lixoGB>=15?1:0);
  const gasta=b.saude?(b.saude<50?2:b.saude<80?1:0):0,sabeB=Y.bateria===cienteB(b);const nb=Math.max(sabeB?0:gasta,b.tomada?0:b.carga<10?3:b.carga<20?2:b.carga<=25?1:0);
  const nq=w.quedas.length>=3?3:w.quedas.length===2||(dias!==null&&dias<3)?2:dias!==null&&dias<14?1:0,sabeW=nq===1&&Y.windows===ult;const nw=Math.max(sabeW?0:nq,w.reparando&&!b.tomada?2:w.reparando||w.esperaReiniciar||w.diasLigado>10||abre.length?1:0);
  const ncal=Math.max(faixa(g,60,70,80),lim<70?2:lim<90?1:0),ni=i.ms==null?3:Math.max(faixa(i.ms,90,220,1e9),i.sinal==null?0:i.sinal<30?2:i.sinal<55?1:0);
  const np=!x.antivirus?3:Math.max(x.vacinaDias>7?2:x.vacinaDias>3?1:0,x.varreduraDias>14||!x.restauracao?1:0);
  const ligado=w.diasLigado<1/12?'Há menos de 2 horas':w.diasLigado<1?'Há '+Math.round(w.diasLigado*24)+' horas':'Há '+plural(Math.floor(w.diasLigado),'dia','dias');
  const fecha=m.apps.filter(a=>FECHA.includes(a.nome)&&a.mb>=(nm?80:250)).slice(0,nm?6:3).map(a=>({id:'fechar:'+a.nome,rotulo:'Fechar o '+a.nome,peso:mb(a.mb),detalhe:`Fecha por completo, como no Gerenciador de Tarefas, e solta perto de ${mb(a.mb)}. ${a.nome==='Chrome'||a.nome==='Edge'?'Texto que você não enviou se perde; as abas dá para reabrir pelo histórico.':'Se estiver em chamada ou escrevendo algo, termine antes.'}`,forte:1}));
  const caixa=cx&&cx.queda===ult&&cx.antes?[['Logo antes da queda',`Às ${relogio(cx.antes.t)}, ${gb(cx.antes.m[0])} em uso. Abertos: ${cx.antes.a.slice(0,3).map(a=>a[0]+' ('+mb(a[1])+')').join(', ')}`]]:[];
  return [
    {id:'memoria',nome:'Memória',valor:m.reservadoGB,num:`${n1(m.reservadoGB)} de ${Math.round(m.totalGB)} GB`,n:nm,
      frase:['Sobra espaço para abrir mais coisa.',m.reservadoGB>=m.totalGB?'A memória encheu e ele começou a usar o disco como apoio.':inc.length?`O ${inc[0].nome} está usando quase o dobro do normal dele.`:esq?'Tem navegador de teste ocupando memória à toa.':'A memória está enchendo.','A memória passou bastante do tamanho dela. É daí que vem a lentidão.','A memória chegou no ponto de 22 de dezembro. Ele pode travar ou cair.'][nm],
      faca:esq?'Ficou navegador de teste aberto sem ninguém usar. Feche ele primeiro.':nm?inc.length?`Fechar e abrir de novo o ${inc[0].nome} costuma resolver.`:`Feche o que não estiver usando. ${m.apps[0].nome} é o que mais alivia.`:'',
      acoes:[...(esq?[{id:'testes',rotulo:'Fechar testes esquecidos',detalhe:`${te.n===1?'Um aberto':te.n+' abertos'} há ${te.minutos} minutos. Só fecha navegador de teste sem janela.`,forte:1,auto:1}]:[]),...(fd.length?[{id:'fundo',rotulo:'Fechar o que está escondido',detalhe:`${lista(fd)}: aberto sem janela nenhuma, só ocupando memória.`,forte:1,auto:nm>0}]:[]),...fecha,...(nm&&par.length?[sess(par,c)]:[]),...(nm&&!fecha.length&&!fd.length&&!par.length&&!esq?[{id:'reiniciar',rotulo:'Reiniciar',detalhe:REINI,forte:1}]:[])],
      fatos:[['Em uso',`${gb(m.reservadoGB)}, para ${gb(m.totalGB)} de memória`],['Livre agora',gb(m.livreGB)],...inc.map(k=>['Fora do normal',`${k.nome} com ${mb(k.mb)}; o normal dele é ${mb(k.normal)}`]),['Quem mais ocupa',m.apps.slice(0,3).map(a=>`${a.nome} (${mb(a.mb)})`).join(', ')],['Peça','Dois pentes de 8 GB trabalhando juntos, a 2667']],
      escala:['Até 16 GB em uso','De 16 a 20 GB','De 20 a 23 GB','Acima de 23 GB, como em 22/12'],
      oque:'A memória é a mesa de trabalho: tudo que está aberto fica em cima dela. Quando enche, ele guarda coisa na gaveta, que é o disco, e fica lento. Cada prédio é um programa.'},
    {id:'processador',nome:'Processador',num:p.uso+'%',n:nc,
      frase:['Está trabalhando com folga.','Está trabalhando pesado neste momento.','Está no máximo neste momento.','Está no máximo neste momento.'][nc],
      faca:nc?'Espere uns minutos. Se não baixar, feche o programa mais pesado.':'',
      acoes:[...(nc?[{id:'segurar',rotulo:'Segurar o trabalho de fundo',detalhe:'',auto:1}]:[]),...(nc?quem.filter(k=>FECHA.includes(k.nome)&&k.uso>=10).map(k=>({id:'fechar:'+k.nome,rotulo:'Fechar o '+k.nome,peso:k.uso+'%',detalhe:`Está usando ${k.uso}% do processador. Fecha por completo; termine o que estiver fazendo nele.`,forte:1})):[]),...(p.maximo===false&&!ncal?[{id:'potencia',rotulo:'Ligar potência máxima',detalhe:'',auto:1}]:[])],
      fatos:[['Ocupado',p.uso+'%'],...(quem.length?[['Quem mais usa',quem.map(k=>`${k.nome} (${k.uso}%)`).join(', ')]]:[]),['Força disponível',lim>=100?'Toda':lim+'%, está sendo segurado'],['Potência na tomada',p.maximo===false?'Reduzida':'Máxima'],...(b.tomada?[]:[['Agora','Na bateria, ele fica mais lento de propósito']]),['Peça','Intel i5-1235U: 2 núcleos fortes, que chegam a 4,4 GHz, e 8 econômicos']],
      escala:['Até 75%','De 75 a 92%','Acima de 92%','Ele sozinho não chega aqui'],
      oque:'É quem faz as contas. O trânsito das ruas mostra o quanto ele trabalha. Ficar alto por um minuto é normal; alto o tempo todo é que cansa.'},
    {id:'claude',nome:'Claude',num:plural(c.sessoes,'sessão','sessões'),n:ns,
      frase:['Quantidade boa de sessões abertas.','Já tem bastante sessão aberta.','Tem sessão demais aberta.','Muita sessão aberta e a memória já apertou, como em 22 de dezembro.'][ns],
      faca:ns?'Feche as que já terminou e fique com 2 ou 3.':'',
      acoes:[...(ns||par.length?[sess(par,c)]:[]),solo?{id:'sozinho:nao',rotulo:'Parar de encerrar sozinho',detalhe:'',aj:1}:{id:'sozinho:sim',rotulo:'Encerrar paradas sozinho',detalhe:'',aj:1}],
      fatos:[['Abertas agora',plural(c.sessoes,'sessão','sessões')],['Paradas há mais de 10 minutos',par.length?String(par.length):'Nenhuma'],['Ocupam',mb(c.mb)+', contando o aplicativo'],['Encerra sozinho',solo?'As paradas há mais de 2 horas':'Desligado']],
      escala:['Até 3 sessões','De 4 a 12, com a memória folgada','13 ou mais; ou 7, com a memória apertada','13 ou mais, com a memória apertada, como em 22/12'],
      oque:'Cada conversa aberta é um programa ligado, mesmo sem ninguém escrever. Parada, segura perto de 400 MB. Cada antena é uma sessão.'},
    {id:'disco',nome:'Disco',num:s.livreGB+' GB livres',n:nd,
      frase:s.saude!=='Healthy'?'O disco avisou que tem defeito. Copie teus arquivos hoje.':['Tem bastante espaço e está saudável.',livre<20?'O espaço está ficando curto.':'Juntou arquivo temporário demais.','O espaço está quase no fim.','O disco encheu. O Windows pode parar de funcionar direito.'][nd],
      faca:s.saude!=='Healthy'?'Guarde uma cópia do que importa fora deste notebook.':livre<20?'Apague ou mova arquivos grandes.':s.lixoGB>=15?'Vale limpar os temporários. Libera espaço, mas não acelera.':'',
      acoes:[...(s.saude!=='Healthy'?[{id:'abrir:copia',rotulo:'Abrir cópia de segurança',detalhe:'',pc:1}]:[]),...(s.lixoGB>=.3?[{id:'limpar',rotulo:'Limpar temporários',peso:gb(s.lixoGB),detalhe:'Apaga de vez os arquivos temporários parados há mais de 3 dias. Não mexe nas tuas pastas nem na do Claude.',forte:1,auto:1}]:[]),...(s.lixeiraGB>=.1?[{id:'lixeira',rotulo:'Esvaziar a lixeira',peso:gb(s.lixeiraGB),detalhe:'Apaga de vez o que está na lixeira. Não dá para recuperar.',forte:1}]:[]),...(livre<20?[{id:'abrir:armazenamento',rotulo:'Ver o que ocupa espaço',detalhe:'',pc:1}]:[])],
      fatos:[['Livre',`${s.livreGB} de ${s.totalGB} GB`],['Saúde',s.saude==='Healthy'?'Boa':'Com defeito'],['Temporários velhos',gb(s.lixoGB)]],
      escala:['Mais de 20% livre','De 12 a 20% livre, ou 15 GB de temporários','De 5 a 12% livre','Menos de 5% livre, ou com defeito'],
      oque:'É o armário: guarda tudo mesmo desligado. Só deixa lento quando está quase cheio. Galpão aceso é espaço ocupado.'},
    {id:'bateria',nome:'Bateria',num:b.carga+'%'+(b.tomada?', na tomada':''),n:nb,
      acoes:[...(!b.tomada&&((b.brilho??100)>40||b.carga<=25)?[{id:'economizar',rotulo:'Economizar bateria',detalhe:'',auto:b.carga<=25}]:[]),...(b.tomada&&b.brilho!=null&&b.brilho<=40?[{id:'brilho',rotulo:'Voltar o brilho',detalhe:'',auto:1}]:[]),...(gasta&&!sabeB?[{id:'ciente:bateria',rotulo:'Já sei do desgaste',detalhe:'Isso nenhum botão conserta, só trocar a bateria. Sai do amarelo e volta se ela perder mais uns 5%.',forte:1}]:[])],
      frase:!b.tomada&&b.carga<=25?'Está acabando. Ligue na tomada.':sabeB&&!nb?'Gasta, como você já sabe, e firme.':nb>1?'Ela já está bem gasta.':nb?'Funciona bem, só dura menos do que quando era nova.':'Está inteira.',
      faca:!b.tomada?'Em trabalho pesado, use na tomada: é lá que ele rende tudo.':'',
      fatos:[['Carga',b.carga+'%, '+(b.tomada?'na tomada':'fora da tomada')],...(b.saude?[['Cheia, ela guarda',b.saude+'% do que guardava nova']]:[])],
      escala:['Guarda mais de 80% da original','De 50 a 80%, ou carga em 25% fora da tomada','Menos de 50%, ou carga abaixo de 20%','Carga abaixo de 10% fora da tomada'],
      oque:'O desgaste é normal e não volta. Calor e chegar sempre a 0% aceleram. A parte riscada do desenho é o que ela já perdeu.'},
    {id:'windows',nome:'Windows',num:w.reparando?'Em reparo':ult?'Queda '+curta(ult):'Sem quedas',n:nw,
      frase:w.reparando?(b.tomada?'Está em reparo. Não reinicie agora.':'Está em reparo e fora da tomada. Ligue e não reinicie.'):w.quedas.length>=3?'Ele está caindo toda hora. Pode ser defeito em peça.':w.quedas.length===2?'Caiu duas vezes em um mês. Vale investigar.':dias!==null&&dias<3?'Ele desligou sozinho faz pouco tempo.':w.esperaReiniciar?'Tem atualização esperando você reiniciar.':abre.length?'Tem programa novo abrindo sozinho.':w.diasLigado>10?'Está ligado há tempo demais sem reiniciar.':dias!==null&&dias<14?'Está firme desde a última queda. Sigo de olho.':'Firme e estável.',
      faca:w.reparando?'Deixe na tomada até o reparo acabar.':w.quedas.length>=2?'Me pergunte aqui o que estava aberto antes de cada queda.':abre.length?'Se você não precisa dele ao ligar, mande parar.':w.esperaReiniciar||w.diasLigado>10?'Salve tudo e use Reiniciar, não Desligar.':'',
      acoes:[...(nq&&!sabeW&&!w.reparando?[{id:'reparar',rotulo:'Reparar o Windows',detalhe:'Confere os arquivos do Windows e troca os estragados. Pode passar de meia hora e precisa da tomada. O Windows vai pedir o teu sim.',forte:1,pc:1}]:[]),...(nq===1&&!sabeW?[{id:'ciente:windows',rotulo:'Já cuidei dessa queda',detalhe:'Sai do amarelo, mas continua no histórico. Se cair de novo, eu aviso.',forte:1}]:[]),...(!w.reparando&&(w.esperaReiniciar||w.diasLigado>10)?[{id:'reiniciar',rotulo:'Reiniciar',detalhe:REINI,forte:1},{id:'cancelar',rotulo:'Cancelar reinício',detalhe:''}]:[]),...abre.map(k=>({id:'inicio:'+k.id,rotulo:'Parar '+k.id.replace(/_[0-9A-F]{8,}$/,''),detalhe:'Ele deixa de abrir sozinho quando o computador liga. Continua instalado.',forte:1}))],
      fatos:[['Última queda',ult?dataBonita(ult):'Nenhuma nos últimos 30 dias'],...(w.quedas.length>1?[['Quedas em 30 dias',String(w.quedas.length)]]:[]),...caixa,['Ligado',ligado]],
      escala:['Sem queda há 2 semanas','Uma queda nas últimas 2 semanas, ou algo pendente','Queda há menos de 3 dias, ou 2 no mês','3 quedas ou mais no mês'],
      oque:'É o sistema que manda em tudo. Queda é quando ele se perde e desliga para se proteger.'},
    {id:'calor',nome:'Calor',num:g?g+' graus':'Sem leitura',n:ncal,
      frase:['A temperatura está boa.','Está esquentando.','Está quente a ponto de ele frear sozinho.','Está quente demais. Pare o trabalho pesado agora.'][ncal],
      faca:ncal?'Ponha numa mesa, com a saída de ar livre, e dê uns minutos.':'',
      acoes:ncal?[{id:'resfriar',rotulo:'Esfriar',detalhe:'',auto:1},...(esq?[{id:'testes',rotulo:'Fechar testes esquecidos',detalhe:'Só fecha navegador de teste sem janela.',forte:1,auto:1}]:[])]:[],
      fatos:[...(g?[['Disco',g+' graus']]:[]),['Processador',lim<90?`Segurado em ${lim}% da força`:'Sem freio por calor'],['Não consigo ler','A temperatura do processador, que este Dell não informa']],
      escala:['Até 60 graus','De 60 a 70','De 70 a 80','Acima de 80 graus'],
      oque:'Calor é o que mais gasta um notebook. Cama e sofá tampam a entrada de ar, que fica embaixo.'},
    {id:'internet',nome:'Internet',num:i.ms==null?'Sem resposta':i.ms<90?'Rápida':i.ms<220?'Mais lenta':'Lenta',n:ni,
      frase:['A internet está respondendo rápido.','Está mais lenta que o normal.','A internet está ruim. A lentidão pode ser dela, não do notebook.','O notebook está sem internet.'][ni],
      faca:ni?(i.sinal!=null&&i.sinal<55?'Chegue mais perto do roteador.':'Se continuar, desligue o roteador, espere 30 segundos e ligue.'):'',
      acoes:ni?[{id:'rede',rotulo:'Reconectar o Wi-Fi',detalhe:'A internet cai por uns 10 segundos e volta. Chamada ou envio no meio pode falhar.',forte:1,auto:ni>1}]:[],
      fatos:[['Força do Wi-Fi',i.sinal==null?'Não achei Wi-Fi':i.sinal+'%'],['Tempo de resposta',i.ms==null?'Nenhuma':i.ms+' milésimos de segundo']],
      escala:['Responde em até 90 milésimos','De 90 a 220','Acima de 220, ou Wi-Fi fraco','Sem resposta'],
      oque:'Às vezes o computador parece lento e é só a internet. Aqui você separa uma coisa da outra.'},
    {id:'protecao',nome:'Proteção',num:!x.antivirus?'Desligada':np?'Falta uma parte':'Completa',n:np,
      frase:!x.antivirus?'O antivírus está desligado.':x.vacinaDias>3?'O antivírus está desatualizado.':!x.restauracao?'O antivírus está em dia, mas falta um caminho de volta.':np?'Faz tempo que o antivírus não confere tudo.':'Está tudo protegido.',
      faca:!x.antivirus?'Abra a Segurança do Windows e ligue agora.':!x.restauracao?'Ligue os pontos de restauração no computador. O Windows vai pedir o teu sim.':np?'Rode uma varredura.':'',
      acoes:[...(!x.antivirus?[{id:'abrir:seguranca',rotulo:'Abrir a Segurança do Windows',detalhe:'',pc:1}]:[]),...(x.antivirus&&x.vacinaDias>3?[{id:'vacina',rotulo:'Atualizar o antivírus',detalhe:'',auto:1}]:[]),...(!x.restauracao?[{id:'restauracao',rotulo:'Ligar restauração',detalhe:'O Windows passa a guardar pontos para voltar se algo der errado. Usa um pedaço do disco.',forte:1,pc:1,auto:1}]:[]),...(x.varreduraDias>3?[{id:'varredura',rotulo:'Varrer agora',detalhe:'',auto:1}]:[])],
      fatos:[['Antivírus',x.antivirus?'Ligado, atualizado '+(x.vacinaDias?'há '+plural(x.vacinaDias,'dia','dias'):'hoje'):'Desligado'],['Última varredura',x.varreduraDias>900?'Nunca':x.varreduraDias?'Há '+plural(x.varreduraDias,'dia','dias'):'Hoje'],['Pontos de restauração',x.restauracao?'Ligados':'Desligados']],
      escala:['Antivírus em dia e restauração ligada','Falta uma das partes','Antivírus parado há mais de uma semana','Antivírus desligado'],
      oque:'Ponto de restauração é uma foto do Windows. Se um programa ou driver estragar algo, dá para voltar a ela.'}];
}
// conserto automático: só o que não fecha trabalho teu nem apaga arquivo teu. O resto fica em "falta você"
const ORDEM=['testes','fundo','sessoes','limpar','resfriar','segurar','economizar','brilho','vacina','varredura','potencia','restauracao','rede'];
function plano(Z,noPC=true){const v=new Set();return Z.flatMap(z=>z.acoes||[]).filter(a=>a.auto&&(noPC||!a.pc)&&!v.has(a.id)&&v.add(a.id)).sort((a,b)=>ORDEM.indexOf(a.id)-ORDEM.indexOf(b.id)).map(a=>({id:a.id,rotulo:a.rotulo}))}
// à mão mesmo quando está tudo normal
const SEMPRE=[{id:'segurar',rotulo:'Segurar o trabalho de fundo',detalhe:''},{id:'rede',rotulo:'Reconectar o Wi-Fi',detalhe:'A internet cai por uns 10 segundos e volta. Chamada ou envio no meio pode falhar.',forte:1},{id:'area',rotulo:'Destravar a barra do Windows',detalhe:'Reinicia a barra e a área de trabalho. As pastas abertas fecham; os programas não.',forte:1},{id:'varredura',rotulo:'Varrer agora',detalhe:''},{id:'reparar',rotulo:'Reparar o Windows',detalhe:'Confere os arquivos do Windows e troca os estragados. Pode passar de meia hora e precisa da tomada. O Windows vai pedir o teu sim.',forte:1,pc:1},{id:'reiniciar',rotulo:'Reiniciar',detalhe:REINI,forte:1},{id:'cancelar',rotulo:'Cancelar reinício',detalhe:''}];
// estado do notebook inteiro. Internet e bateria incomodam, mas não são motivo de faxina
function geral(d,Z,agora=Date.now()){const peso=z=>/internet|bateria/.test(z.id)?Math.min(1,z.n):z.n,pior=[...Z].sort((a,b)=>peso(b)-peso(a))[0],n=peso(pior),m=d.memoria,w=d.windows,ult=w.quedas[0];
  const sinais=[[m.reservadoGB/m.totalGB>=1.25,'memória muito acima do tamanho dela'],[Z.find(z=>z.id==='claude').n>1,'sessões demais do Claude'],[d.disco.lixoGB>=15,'muito arquivo temporário'],[w.diasLigado>10,'muitos dias sem reiniciar'],[ult&&agora-new Date(ult)<3*864e5,'queda recente'],[d.testes&&d.testes.n&&d.testes.minutos>20,'testes esquecidos abertos']].filter(x=>x[0]).map(x=>x[1]);
  const faxina=nivelMemoria(m)===3||sinais.length>=3,N=faxina?3:n,quem=N?Z.filter(z=>N===1?z.n>0:peso(z)>=2).sort((a,b)=>b.n-a.n).map(z=>z.nome):[];
  return {n:N,faxina,sinais,titulo:faxina?'Hora da faxina':['Tudo normal','Atenção','Ruim','Péssimo'][N],quem:lista(quem)}}
if(typeof module!=='undefined')module.exports={gb,mb,lista,plural,curta,dataBonita,sozinhos,COMO,plano,SEMPRE,cienteB,avaliar,geral,nivelMemoria,NIVEL,SENTIDO,DIA_RUIM};
