// Só recebe aviso e abre o mapa. Não guarda página, para nunca mostrar versão velha.
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(registration.showNotification(d.titulo||'Mapa do notebook',{body:d.texto||'Abra o mapa para ver.',icon:'icone.png',tag:d.titulo||'mapa'}))});
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?(l[0].postMessage('conserto'),l[0].focus()):clients.openWindow('./#conserto')))});
