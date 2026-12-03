function canShowBreak({kind,now,startedAt,date,record={}}){if(!['mission','pause'].includes(kind))return false;if(now-startedAt<60000&&kind==='pause')return false;if(now-(record.last||0)<180000)return false;if(record.date===date&&((record.count||0)>=2||record[kind]))return false;return true}
function recordBreak(record,kind,date,now){return {...(record.date===date?record:{}),date,count:(record.date===date?record.count||0:0)+1,last:now,[kind]:true}}
module.exports={canShowBreak,recordBreak};
