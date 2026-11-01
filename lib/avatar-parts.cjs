function clothingDetails(a){const line='fill="none" stroke="#FFFFFF99" stroke-width="3" stroke-linecap="round"';const d={
 tshirt:'<path d="M66 115q14 16 28 0" '+line+'/>',
 vneck:'<path d="m62 114 18 19 18-19" '+line+'/>',
 polo:'<path d="m60 113 20 12 20-12-7 21-13-10-13 10Z" fill="#FFFFFF99"/><path d="M80 127v20" '+line+'/>',
 striped:'<path d="M32 139h96M26 150h108" '+line+'/>',
 shirt:'<path d="m61 111 19 11 19-11-6 23-13-12-12 12Z" fill="#FFFFFFAA"/><path d="M80 131v29" '+line+'/><circle cx="84" cy="141" r="2" fill="#FFF"/>',
 hoodie:'<path d="m55 111-13 24 20 7 18-21 18 21 20-7-13-24" fill="'+a.outfitColor+'" stroke="#FFFFFF66" stroke-width="4"/><path d="M70 125v23m20-23v23" '+line+'/>',
 sweatshirt:'<path d="M63 115q17 16 34 0M55 154h50" '+line+'/>',
 jacket:'<path d="M80 117v43M57 115l12 15-8 8m42-23-12 15 8 8" '+line+'/>',
 denim:'<path d="M80 119v41M53 128h17v13H53Zm37 0h17v13H90Z" '+line+'/><circle cx="84" cy="150" r="2" fill="#F0D29A"/>',
 leather:'<path d="m60 114 22 18-10 28m31-46-21 18 17 9" '+line+'/>',
 cardigan:'<path d="m63 113 17 20 17-20-8 47H71Z" fill="#F4E7D5"/><path d="M80 135v25" '+line+'/>',
 blazer:'<path d="m60 112 20 25 20-25-5 24-15 17-15-17Z" fill="#FFF5"/><path d="M80 138v22" '+line+'/>',
 sport:'<path d="M54 120v40m52-40v40" stroke="#FFFFFFBB" stroke-width="7"/>',
 dress:'<path d="m59 119 21 12 21-12M60 147h40" '+line+'/>',
 longdress:'<path d="m61 115 19 17 19-17M56 151h48" '+line+'/><circle cx="80" cy="145" r="3" fill="#F0D29A"/>',
 skirt:'<path d="M53 121h54v39H53Z" fill="#F3E8DA"/><path d="M65 119q15 14 30 0" fill="none" stroke="#8A7462" stroke-width="3"/>',
 pleated:'<path d="m56 118 24 13 24-13M54 151l-4 9m18-9-2 9m28-9 2 9m18-9 4 9" '+line+'/>',
 overalls:'<path d="M56 116v44m48-44v44M59 136h42v24H59Z" '+line+'/><circle cx="58" cy="136" r="3" fill="#F0D29A"/><circle cx="102" cy="136" r="3" fill="#F0D29A"/>'
};return d[a.outfit]||d.tshirt}
function glassesDrawing(a){const stroke='#31433C';const map={none:'',round:`<g fill="none" stroke="${stroke}" stroke-width="3"><circle cx="64" cy="73" r="12"/><circle cx="96" cy="73" r="12"/><path d="M76 73h8M43 70l9 1m56 0 9-1"/></g>`,square:`<g fill="none" stroke="${stroke}" stroke-width="3"><rect x="50" y="63" width="27" height="20" rx="5"/><rect x="83" y="63" width="27" height="20" rx="5"/><path d="M77 70h6M43 68h7m60 0h7"/></g>`,sunglasses:'<path d="m47 65 30 1v11q-13 15-26 0Zm36 1 30-1-4 12q-13 15-26 0Z" fill="#293D36"/><path d="M77 69h6M43 65h5m64 0h5" stroke="#293D36" stroke-width="3"/>',catEye:'<path d="m46 62 31 6q-1 23-22 12Zm37 6 31-6-9 18Q84 91 83 68Z" fill="#FFFFFF25" stroke="#72506A" stroke-width="3"/><path d="M77 69h6" stroke="#72506A" stroke-width="3"/>',aviator:'<path d="M50 65h26v8q-5 20-19 10-8-5-7-18Zm34 0h26q1 13-7 18-14 10-19-10Z" fill="#FFFFFF30" stroke="#AF8A42" stroke-width="2"/><path d="M76 67h8m-8 5h8" stroke="#AF8A42" stroke-width="2"/>'};return map[a.glasses]||''}
function beardDrawing(a){const h=a.hairColor;return ({none:'',light:'<path d="M53 89q4 21 27 21t27-21" fill="none" stroke="'+h+'" stroke-width="4" stroke-dasharray="1 4"/>',short:'<path d="M50 84q1 29 30 29t30-29l-11 13q-19 12-38 0Z" fill="'+h+'"/>',full:'<path d="M48 82q0 37 32 37t32-37l-13 13q-19 13-38 0Z" fill="'+h+'"/>',long:'<path d="M48 83q1 35 32 48 31-13 32-48l-13 13q-19 12-38 0Z" fill="'+h+'"/>',goatee:'<path d="M70 100q10 6 20 0v12q-10 13-20 0Z" fill="'+h+'"/>',mustache:'<path d="M80 90q-12-7-20 5 12 5 20-1 8 6 20 1-8-12-20-5Z" fill="'+h+'"/>'})[a.beard]||''}
function hatDrawing(a){const c=a.outfitColor;return ({none:'',cap:`<path d="M40 51Q40 9 81 9q39 0 39 42Z" fill="${c}"/><path d="M75 45q31-10 65 8H76Z" fill="#31433C"/><path d="M79 13v29" stroke="#FFF5" stroke-width="2"/>`,beanie:`<path d="M40 46Q39 7 80 7t40 39Z" fill="${c}"/><path d="M39 39h82v16H39Z" fill="${c}" stroke="#FFF5" stroke-width="2"/><circle cx="80" cy="9" r="9" fill="${c}"/>`,bucket:`<path d="m50 15 60 0 8 29H42Z" fill="${c}"/><path d="M40 39h80l16 17q-56 13-112 0Z" fill="${c}" stroke="#FFF4" stroke-width="2"/>`,fedora:`<path d="m51 14 27 8 29-9 8 35H43Z" fill="${c}"/><path d="M44 38h71v10H44Z" fill="#293D36"/><ellipse cx="80" cy="49" rx="61" ry="8" fill="${c}"/>`,beret:`<path d="M36 40Q29 7 83 8q58 0 43 30l-14 11H48Z" fill="${c}"/><path d="M48 43h65v11H48Z" fill="#31433C"/><path d="m84 10 3-8" stroke="#31433C" stroke-width="4"/>`,headband:`<path d="M43 43q37-21 74 0" fill="none" stroke="${c}" stroke-width="13"/><path d="m105 36 17-14-2 20 15 10-22 3Z" fill="${c}"/>`,sunhat:`<path d="M46 42Q47 7 80 7t34 35Z" fill="#D6AC69"/><path d="M47 33h66v10H47Z" fill="${c}"/><ellipse cx="80" cy="47" rx="67" ry="11" fill="#E8C58A"/>`})[a.hat]||''}
module.exports={clothingDetails,glassesDrawing,beardDrawing,hatDrawing};
