export const adTestMode=false,supportsAds=false;
export async function prepareAds(){return false}
export async function preloadRewarded(){return false}
export async function preloadBreakAd(){return false}
export async function showBreakAd(){return false}
export function clearAdCache(){}
export async function watchRewarded(){throw Error('Os vídeos estão disponíveis apenas no aplicativo Android.')}
export async function adPrivacy(){}
export function RankingAd(){return null}
