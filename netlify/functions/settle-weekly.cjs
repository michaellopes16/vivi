// Scheduled by Netlify; this function is not a public HTTP endpoint.
exports.handler=async()=>{
  const {services,settle}=require('../../api/game.js')._test;
  await settle(services());
  return {statusCode:200};
};
