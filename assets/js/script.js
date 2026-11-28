let imgItem = document.querySelector(".dog-container img");
let breedName = document.querySelector(".dog-container .breed-name");
let inputItem = document.querySelector("#busca-dog");
let lookForBreed = document.querySelector(".btn");

async function lookForDog() {
  let api = "https://dog.ceo/api/breeds/image/random";
  let consulta = await fetch(api);
  let dados = await consulta.json();

  imgItem.src = dados.message;

  breedName.textContent = dados.message.split("/")[4];
}

imgItem.addEventListener("click", lookForDog);

async function buscarBreed() {
  let inputValor = inputItem.value.trim().toLowerCase();
  let apiBreed = `https://dog.ceo/api/breed/${inputValor}/images/random`;

  if(inputValor === ""){
    alert("Digite a raça do dog");
    return;
  }

  try {
    let busca = await fetch(apiBreed);
    let dadosBusca = await busca.json();
    if (dadosBusca.status === "success") {
      imgItem.src = dadosBusca.message;
      breedName.textContent = dadosBusca.message.split("/")[4];
    } else {
      alert("Raça não encontrada");
    }
  } catch (error) {
    breedName.textContent = "Erro na Requisição";
  }
}

lookForBreed.addEventListener("click", buscarBreed);
