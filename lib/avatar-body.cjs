const {normalizeAvatar}=require('./avatar.cjs');
const {composeAvatar}=require('./avatar-composer.cjs');
function fullAvatarSvg(input={}){return composeAvatar(normalizeAvatar(input),'full')}
module.exports={fullAvatarSvg};
