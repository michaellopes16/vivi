import React from 'react';
import {SvgXml} from 'react-native-svg';
const art={
 tasks:'<rect x="9" y="9" width="30" height="34" rx="8" fill="#63BE91" stroke="#245B49" stroke-width="2.5"/><rect x="17" y="5" width="14" height="8" rx="4" fill="#D5F5BD"/><path d="m16 26 5 5 11-12" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 trophy:'<path d="M13 10H5v7q0 11 12 11m18-18h8v7q0 11-12 11" fill="none" stroke="#C17B23" stroke-width="4"/><path d="M13 7h22v13q0 12-11 14-11-2-11-14Z" fill="#FFD65F" stroke="#C17B23" stroke-width="2.5"/><path d="M24 33v7m-9 3h18" stroke="#C17B23" stroke-width="4" stroke-linecap="round"/><path d="m24 13 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z" fill="#FFF8BF"/>',
 gem:'<path d="m11 10 26 0 8 12-21 23L3 22Z" fill="#8DE5F0" stroke="#386DA0" stroke-width="2.5" stroke-linejoin="round"/><path d="m11 10 6 12 7-12 7 12 6-12M3 22h42M17 22l7 23 7-23" fill="none" stroke="#45B8D5" stroke-width="2"/><path d="m24 12 5 10H19Z" fill="#EFFFFF"/>',
 more:'<rect x="4" y="4" width="40" height="40" rx="15" fill="#B49BEA" stroke="#6D56A3" stroke-width="2.5"/><g fill="white"><circle cx="14" cy="24" r="3"/><circle cx="24" cy="24" r="3"/><circle cx="34" cy="24" r="3"/></g>',
 camera:'<path d="m16 12 4-6h8l4 6h8q4 0 4 4v22q0 4-4 4H8q-4 0-4-4V16q0-4 4-4Z" fill="#87D8BC" stroke="#285D50" stroke-width="2.5"/><circle cx="24" cy="26" r="10" fill="#FFFFFF" stroke="#285D50" stroke-width="2.5"/><circle cx="24" cy="26" r="5" fill="#477D94"/><circle cx="37" cy="18" r="2" fill="#FFF6C0"/>',
 photo:'<rect x="5" y="6" width="38" height="36" rx="7" fill="#DCE9FF" stroke="#527797" stroke-width="2.5"/><circle cx="16" cy="17" r="4" fill="#FFD16C"/><path d="m7 35 12-12 8 8 6-7 9 12" fill="#73BA9C" stroke="#527797" stroke-width="2"/>',
 share:'<g fill="#B49BEA" stroke="#6D56A3" stroke-width="2.5"><path d="m15 23 18-10M15 26l18 10"/><circle cx="10" cy="24" r="6"/><circle cx="37" cy="10" r="6"/><circle cx="37" cy="38" r="6"/></g>'
};
export default function GameIcon({name,size=30}){return <SvgXml xml={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${art[name]||art.tasks}</svg>`} width={size} height={size}/>}
