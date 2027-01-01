const overlay=document.querySelector('#overlay');
const title=document.querySelector('#dialogTitle');
const body=document.querySelector('#dialogText');
const kicker=document.querySelector('#dialogKicker');
const symbol=document.querySelector('#dialogSymbol');
const answers=document.querySelector('#answerActions');
const response=document.querySelector('#response');
const scenes=[
  ['EL PRIMER CAPÍTULO','Cuando te conocí','No sabía que una persona podía hacer que un día cualquiera se volviera inolvidable.','✦'],
  ['LOS MOMENTOS FAVORITOS','Cada momento contigo','Me gusta cómo haces especiales hasta los momentos más sencillos.','☾'],
  ['EL SIGUIENTE CAPÍTULO','¿Quieres ser mi novia?','Me encantaría seguir creando recuerdos contigo. ¿Aceptas vivir esta historia a mi lado?','♥']
];
function openScene(index){const s=scenes[index];kicker.textContent=s[0];title.textContent=s[1];body.textContent=s[2];symbol.textContent=s[3];answers.hidden=index!==2;response.hidden=true;overlay.hidden=false;document.body.style.overflow='hidden';document.querySelector('#closeBtn').focus()}
function closeScene(){overlay.hidden=true;document.body.style.overflow=''}
document.querySelector('#playBtn').onclick=()=>openScene(2);
document.querySelector('#infoBtn').onclick=()=>document.querySelector('.content').scrollIntoView({behavior:'smooth'});
document.querySelectorAll('.episode').forEach(button=>button.onclick=()=>openScene(Number(button.dataset.scene)));
document.querySelector('#closeBtn').onclick=closeScene;
overlay.onclick=e=>{if(e.target===overlay)closeScene()};
document.onkeydown=e=>{if(e.key==='Escape'&&!overlay.hidden)closeScene()};
document.querySelector('#yesBtn').onclick=()=>{answers.hidden=true;response.hidden=false;response.textContent='¡Entonces empieza nuestro capítulo favorito! ♥';symbol.textContent='💖'};
document.querySelector('#thinkBtn').onclick=()=>{answers.hidden=true;response.hidden=false;response.textContent='Tómate tu tiempo. Lo más bonito es que tu respuesta salga del corazón. ♡'};
