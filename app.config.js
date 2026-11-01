const fs=require('fs');
module.exports=({config})=>({
 ...config,
 scheme:'viva',
 android:{...config.android,...(fs.existsSync('./google-services.json')?{googleServicesFile:'./google-services.json'}:{})},
 plugins:[...(config.plugins||[]),'@react-native-google-signin/google-signin','./plugins/with-vivi-android'],
});
