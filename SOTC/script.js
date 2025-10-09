const selecoes = document.querySelectorAll('.selecao');

const blocoDescricao = document.querySelector('.blocos2');

function passmous(){
    selecoes.forEach(selecao => {
        selecao.addEventListener("mouseover", montarDiv);
    })  
}

function montarDiv(evento) {
  const el = evento.currentTarget;
  const titulo = (el.querySelector('p').innerText) 
  const descricao = el.dataset.descricao;
  const imgSrc = el.querySelector('img')?.src || '';
  blocoDescricao.innerHTML = `
    <h2 class = "titulo">${titulo}</h2>
    <p class = desc-texto>${descricao}</p>
    ${imgSrc ? `<img class = "desc-img" src="${imgSrc}" alt="${titulo}">` : ''}
  `;
}
passmous();
