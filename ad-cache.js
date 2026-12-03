// A loaded ad never opens by itself. Only an explicit show() may display it.
export function createAdCache({create,loadedEvent,errorEvent,ttl=40*60000}){
 let entry=null;
 function clear(){if(entry){clearTimeout(entry.timer);entry.off.forEach(f=>f());entry.reject?.(Error('Preparação de anúncio encerrada.'));entry=null}}
 function peek(key){return entry?.key===key&&entry.ready&&Date.now()-entry.at<ttl?entry.ad:null}
 function load(key,options){if(entry?.key===key&&Date.now()-entry.at<ttl)return entry.promise;clear();const ad=create(key,options);const e={ad,key,at:Date.now(),ready:false,off:[]};entry=e;e.promise=new Promise((resolve,reject)=>{e.reject=reject;const finish=error=>{if(entry!==e)return;clearTimeout(e.timer);e.off.forEach(f=>f());e.off=[];e.reject=null;if(error){entry=null;reject(error)}else{e.ready=true;resolve(ad)}};e.off.push(ad.addAdEventListener(loadedEvent,()=>finish()),ad.addAdEventListener(errorEvent,finish));e.timer=setTimeout(()=>finish(Error('O anúncio está indisponível agora. Tente novamente mais tarde.')),15000);try{ad.load()}catch(error){finish(error)}});e.promise.catch(()=>{});return e.promise}
 function take(key){const ad=peek(key);if(ad){clearTimeout(entry.timer);entry.off.forEach(f=>f());entry=null}return ad}
 return {load,peek,take,clear};
}
