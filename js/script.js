//aprendendo a chamar api

// fetch("https://rickandmortyapi.com/api/character")
//     .then(response => response.json())
//     .then(data => {
        
//         const personagem = data.results[0];

//         console.log(personagem.name);
//         console.log(personagem.status);
//         console.log(personagem.species);
//     })
//     .catch(error => {
//         console.log(error)
//     })

// acessando a dados da api com for

// fetch("https://rickandmortyapi.com/api/character")
//     .then(response => response.json())
//     .then(data => {
        
        

//         for (let i = 0; i < data.results.length; i++) {
//             const personagem = data.results[i];
//             console.log(`${personagem.name} - ${personagem.status}`);
//         }
        
//     })
//     .catch(error => {
//         console.log(error)
//     })

// MOSTRA SOMENTE OS VIVOS 'ALIVE'

// fetch("https://rickandmortyapi.com/api/character")
//     .then(response => response.json())
//     .then(data => {
        
        

//         for (let i = 0; i < data.results.length; i++) {
//             const personagem = data.results[i];
//             if(personagem.status === "Alive"){
//                 console.log(`${personagem.name} - ${personagem.status}`);
//             }
//         }
        
//     })
//     .catch(error => {
//         console.log(error)
//     })

let listaPersonagens = []

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
      
      listaPersonagens = data.results
      console.log(listaPersonagens)
      renderizarPersonagem(listaPersonagens)
    })
    .catch(error => {
        console.log(error)
    })

    function renderizarPersonagem(lista) {
      const content = document.querySelector(".main")
      content.innerHTML = "" 

        for (let i = 0; i < lista.length; i++) {
            const personagem = lista[i]
            const card = criarCard(personagem)
            content.appendChild(card)
        }

    }

    function filtrarPorStatus(status){
      let listaFiltrada = []

      for (let i = 0; i < listaPersonagens.length; i++) {
        const personagem = listaPersonagens[i]
        if(personagem.status == status){
          listaFiltrada.push(personagem)
        }
      }
      renderizarPersonagem(listaFiltrada)

    }

    function criarCard(personagem) {
          
              const personagemDiv = document.createElement("div")
              personagemDiv.classList.add("card")

              //imagem
              const fotoDiv = document.createElement("div")
              fotoDiv.classList.add("foto");
              const img = document.createElement("img");
              img.src = personagem.image;
              fotoDiv.appendChild(img)

              //info
              const infoDiv = document.createElement("div")
              infoDiv.classList.add("info")

              const nome = document.createElement("p");
              nome.innerText = personagem.name;

              const status = document.createElement("p");
              status.innerText = personagem.status

              const especie = document.createElement("p");
              especie.innerText = personagem.species

              const aparicao = document.createElement("p");
              aparicao.innerText = personagem.episode

              infoDiv.appendChild(nome)
              infoDiv.appendChild(status)
              infoDiv.appendChild(especie)
              infoDiv.appendChild(aparicao)


              personagemDiv.appendChild(fotoDiv)
              personagemDiv.appendChild(infoDiv)


              return personagemDiv
          }
  
        

    // script.js
// CONFIGURAÇÃO DAS ESTRELAS
tsParticles.load({
  id: "tsparticles-estrelas",
  options: {
    particles: {
      number: { value: 150, density: { enable: true, area: 800 } },
      shape: { type: "star" },
      color: { value: "#ffffff" },
      opacity: { value: { min: 0.1, max: 0.8 }, animation: { enable: true, speed: 1 } },
      size: { value: { min: 1, max: 3 } }, // ESTRELAS PEQUENAS
      move: { enable: true, speed: 0.2, direction: "none", outModes: "out" }
    }
  }
});

// CONFIGURAÇÃO DOS PORTAIS
tsParticles.load({
  id: "tsparticles-portais",
  options: {
    particles: {
      number: { value: 10, density: { enable: true, area: 800 } },
      shape: {
        type: "image",
        options: {
          image: { src: "./img/portal.gif", width: 100, height: 100 }
        }
      },
      size: { value: { min: 40, max: 60 } }, // PORTAIS GRANDES
      move: { enable: true, speed: 1, direction: "none", outModes: "out" },
      rotate: {
        value: { min: 0, max: 360 },
        animation: { enable: true, speed: 10 }
      }
    },
    interactivity: {
      events: { onHover: { enable: true, mode: "bubble" } },
      modes: { bubble: { size: 100, distance: 200 } }
    }
  }
});

