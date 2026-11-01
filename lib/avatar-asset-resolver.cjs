let resolver=value=>value;
function setAvatarAssetResolver(next){resolver=next}
function resolveAvatarAsset(value){return value.startsWith('viviasset:')?resolver(value.slice(10)):value}
module.exports={setAvatarAssetResolver,resolveAvatarAsset};
