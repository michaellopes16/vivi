async function adReceipt(db,uid,id){if(!/^[a-f0-9]{48}$/.test(id||''))throw Error('Sessão inválida.');const snap=await db.doc(`adAccounts/${uid}/sessions/${id}`).get();if(!snap.exists)return {credited:0,pending:false};const session=snap.data();return {credited:session.used?10:0,pending:!session.used&&session.expires>=Date.now()}}
module.exports={adReceipt};
