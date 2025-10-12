const selecoes = document.querySelectorAll('.selecao');

const blocoDescricao = document.querySelector('.blocos2');

const blocoDormin = document.querySelector('selecao')

let wanderContador = 0; 

function passmous(){
    selecoes.forEach(selecao => {
        selecao.addEventListener("mouseover", montarDiv);
        selecao.addEventListener("click", ClickSelecao);
    })  
}
function montarDiv(evento) {
  const elemento = evento.currentTarget;
  const titulo = (elemento.querySelector('p').innerText) 
  const descricao = elemento.dataset.descricao;
  const imgSrc = elemento.querySelector('img')?.src || '';
  blocoDescricao.innerHTML = `
    <h2 class = "titulo">${titulo}</h2>
    <p class = "desc-texto">${descricao}</p>
    ${imgSrc ? `<img class = "desc-img" src="${imgSrc}" alt="${titulo}">` : ''}
  `;
}


function ClickSelecao(evento) {
  const elemento = evento.currentTarget;

  if (elemento.id === 'wander') {
    wanderContador++;
    if (wanderContador === 16) {
      liberarDormin();
      liberarDivDormin();
      return;
    }
  }
  
  montarDiv(evento); 
}

function liberarDormin(){
  const dorminDescricao = `
    <h2 class="titulo">Dormin</h2>
    <p class="desc-texto">
      Dormin é a misteriosa entidade presente no Santuário de Adoração. É a força que oferece a Wander a chance de
      ressuscitar Mono em troca da derrota dos colossos. Sua natureza é ambígua, evocando tanto poder quanto sacrifício.
    </p>
    <img class="desc-img" src="Imagens/Dormin.png" alt="Dormin">
  `;

  blocoDescricao.innerHTML = dorminDescricao;

}

function liberarDivDormin(){
        document.getElementById("segredo").style.display = "block";
}

function esconderDiv(){

    const elementosEscondidos = document.querySelectorAll(".selecao"); 

   elementosEscondidos.forEach(elemento => {
        elemento.style.display = "none";
        });
}
passmous();
