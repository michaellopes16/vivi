const fs=require('fs');
module.exports=({config})=>({
 ...config,
 scheme:'viva',
 android:{...config.android,...(fs.existsSync('./google-services.json')?{googleServicesFile:'./google-services.json'}:{})},
 plugins:[...(config.plugins||[]),'@react-native-google-signin/google-signin','./plugins/with-vivi-android','./plugins/with-vivi-release-signing',['react-native-google-mobile-ads',{androidAppId:require('./lib/ad-config.cjs').appId,delayAppMeasurementInit:true}]],
});

