const {withAppBuildGradle}=require('@expo/config-plugins');
const marker='// Vivi production upload signing (credentials supplied by environment)';
const signing=`
${marker}
def viviStore = System.getenv('VIVI_RELEASE_STORE_FILE')
if (viviStore) {
    def viviStorePassword = System.getenv('VIVI_RELEASE_STORE_PASSWORD')
    def viviAlias = System.getenv('VIVI_RELEASE_KEY_ALIAS')
    def viviKeyPassword = System.getenv('VIVI_RELEASE_KEY_PASSWORD')
    if (!viviStorePassword || !viviAlias || !viviKeyPassword) {
        throw new GradleException('Incomplete Vivi release signing environment')
    }
    android {
        signingConfigs {
            viviUpload {
                storeFile file(viviStore)
                storePassword viviStorePassword
                keyAlias viviAlias
                keyPassword viviKeyPassword
            }
        }
        buildTypes.release.signingConfig = signingConfigs.viviUpload
    }
}
`;
module.exports=config=>withAppBuildGradle(config,mod=>{
  if(!mod.modResults.contents.includes(marker))mod.modResults.contents+=signing;
  return mod;
});
module.exports.signing=signing;
