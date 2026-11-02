// Keep the raw query intact: AdMob signs its original encoded representation.
function adapt(handler){
  return async event=>{
    const headers=Object.fromEntries(Object.entries(event.headers||{}).map(([k,v])=>[k.toLowerCase(),v]));
    const raw=event.rawUrl||`${event.path||'/'}${event.rawQuery?'?'+event.rawQuery:''}`;
    const url=new URL(raw,'https://localhost');
    let body;
    if(event.body){
      const text=event.isBase64Encoded?Buffer.from(event.body,'base64').toString('utf8'):event.body;
      if(Buffer.byteLength(text)>65536)return {statusCode:413,body:JSON.stringify({error:'Solicitação muito grande.'})};
      try{body=JSON.parse(text)}catch{return {statusCode:400,body:JSON.stringify({error:'JSON inválido.'})}}
    }
    let statusCode=200,responseBody='',responseHeaders={'Content-Type':'application/json; charset=utf-8'};
    const res={setHeader(k,v){responseHeaders[k]=v;return this},status(n){statusCode=n;return this},json(value){responseBody=JSON.stringify(value);return this}};
    await handler({method:event.httpMethod,headers,url:url.pathname+url.search,query:Object.fromEntries(url.searchParams),body},res);
    return {statusCode,headers:responseHeaders,body:responseBody};
  };
}
module.exports={adapt};
