// Emoji values are persisted IDs: existing activities keep their selection.
const ACTIVITY_ICON_GROUPS=[
 {id:'care',label:'Saúde e cuidados',icons:[['💧','Água'],['💊','Cuidados e remédios'],['🦷','Dentes'],['🪥','Escovar os dentes'],['🚿','Banho'],['🧴','Pele e protetor solar'],['🩺','Consulta médica'],['❤️','Saúde'],['🌙','Sono'],['🛏️','Dormir e descanso'],['🧘','Meditação'],['🌬️','Respiração']]},
 {id:'movement',label:'Movimento',icons:[['🏋️','Academia'],['👟','Cardio e caminhada'],['🏃','Corrida'],['🚲','Bicicleta'],['🏊','Natação'],['⚽','Futebol'],['🏀','Basquete'],['🎾','Tênis'],['🥊','Boxe'],['🤸','Alongamento'],['💃','Dança'],['🥾','Trilha']]},
 {id:'food',label:'Alimentação',icons:[['🥑','Alimentação'],['🥗','Salada e vegetais'],['🍎','Frutas'],['🍳','Cozinhar'],['🥣','Café da manhã'],['🍱','Marmita e almoço'],['☕','Café e pausa'],['🫖','Chá']]},
 {id:'focus',label:'Estudo e trabalho',icons:[['📚','Leitura'],['📝','Estudo'],['💻','Trabalho'],['🎯','Foco'],['⏰','Horário e pontualidade'],['🗓️','Planejamento'],['🎓','Curso e aprendizado'],['🗣️','Idiomas'],['✍️','Escrever'],['📊','Projeto'],['💰','Finanças'],['📵','Pausa das telas']]},
 {id:'home',label:'Casa e rotina',icons:[['🧹','Casa e limpeza'],['🧺','Lavar roupa'],['🧽','Lavar louça'],['🛒','Compras'],['🗑️','Lixo'],['🪴','Cuidar das plantas'],['🌱','Natureza'],['🐾','Pets'],['🐕','Passear com cachorro'],['🐈','Cuidar do gato']]},
 {id:'personal',label:'Lazer e relações',icons:[['✨','Pessoal'],['🎨','Criatividade e pintura'],['🎵','Música'],['🎸','Instrumento e violão'],['📷','Fotografia'],['🧶','Artesanato'],['🎮','Jogos'],['🎬','Filme'],['☎️','Ligar para alguém'],['🤝','Amigos e encontro'],['👪','Família'],['🙏','Gratidão e oração'],['💌','Carinho'],['🌅','Ar livre']]}
];
const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function findActivityIcons({query='',category='all'}={}){
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 return ACTIVITY_ICON_GROUPS.filter(group=>category==='all'||category===group.id).map(group=>({...group,icons:group.icons.filter(([icon,label])=>terms.every(term=>normalize(`${group.label} ${label} ${icon}`).includes(term)))})).filter(group=>group.icons.length);
}
module.exports={ACTIVITY_ICON_GROUPS,findActivityIcons};
