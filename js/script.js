document.getElementById("icon-menu").addEventListener("click", mostrar_menu);

function mostrar_menu(){

    document.getElementById("move-content").classList.toggle('move-container-all');
    document.getElementById("show-menu").classList.toggle('show-lateral');
}


//Buscador de contenido


//Ejecutando funciones
document.getElementById("icon-search").addEventListener("click", mostrar_buscador);
document.getElementById("cover-ctn-search").addEventListener("click", ocultar_buscador);

//Declarando variables
const bars_search =       document.getElementById("ctn-bars-search");
const cover_ctn_search =  document.getElementById("cover-ctn-search");
const inputSearch =       document.getElementById("inputSearch");
const box_search =        document.getElementById("box-search");


//Funcion para mostrar el buscador
function mostrar_buscador(){

    bars_search.style.top = "80px";
    cover_ctn_search.style.display = "block";
    inputSearch.focus();

    if (inputSearch.value === ""){
        box_search.style.display = "none";
    }

}

//Funcion para ocultar el buscador
function ocultar_buscador(){

    bars_search.style.top = "-10px";
    cover_ctn_search.style.display = "none";
    inputSearch.value = "";
    box_search.style.display = "none";

}


//Creando filtrado de busqueda

document.getElementById("inputSearch").addEventListener("keyup", buscador_interno);

function buscador_interno(){


    filter = inputSearch.value.toUpperCase();
    li = box_search.getElementsByTagName("li");

    //Recorriendo elementos a filtrar mediante los "li"
    for (i = 0; i < li.length; i++){

        a = li[i].getElementsByTagName("a")[0];
        textValue = a.textContent || a.innerText;

        if(textValue.toUpperCase().indexOf(filter) > -1){

            li[i].style.display = "";
            box_search.style.display = "block";

            if (inputSearch.value === ""){
                box_search.style.display = "none";
            }

        }else{
            li[i].style.display = "none";
        }

    }

}

//BOTON DE VER MAS
  document.addEventListener("DOMContentLoaded", function () {
    const posts = document.querySelectorAll(".post");
    const verMasBtn = document.getElementById("verMasBtn");
    const radios = document.querySelectorAll('input[name="categories"]');
    const cantidadAMostrar = 4;
    let postsFiltrados = [];
    let postsVisibles = 0;

    // Mostrar posts según categoría seleccionada
    function filtrarPosts() {
      const categoriaSeleccionada = document.querySelector('input[name="categories"]:checked').value;
      postsFiltrados = [];

      posts.forEach(post => {
        const categorias = post.getAttribute("data-category").split(" ");
        if (categoriaSeleccionada === "TODOS" || categorias.includes(categoriaSeleccionada)) {
          postsFiltrados.push(post);
          post.style.display = "none"; // ocultar todo al inicio
        } else {
          post.style.display = "none"; // ocultar lo que no corresponde
        }
      });

      postsVisibles = 0;
      mostrarMasPosts();
    }

    function mostrarMasPosts() {
      for (let i = postsVisibles; i < postsVisibles + cantidadAMostrar; i++) {
        if (postsFiltrados[i]) {
          postsFiltrados[i].style.display = "block";
        }
      }
      postsVisibles += cantidadAMostrar;

      if (postsVisibles >= postsFiltrados.length) {
        verMasBtn.style.display = "none";
      } else {
        verMasBtn.style.display = "inline-block";
      }
    }

    // Escucha cambios en los radios de categoría
    radios.forEach(radio => {
      radio.addEventListener("change", filtrarPosts);
    });

    // Click en el botón "Ver más"
    verMasBtn.addEventListener("click", mostrarMasPosts);

    // Inicial: categoría por defecto
    filtrarPosts();
  });

//SCROLL DE LAS CATEGORIAS

document.addEventListener("DOMContentLoaded", () => {
  const scrollContainer = document.querySelector('.container-category-scroll');
  const leftBtn = document.querySelector('.left-btn');
  const rightBtn = document.querySelector('.right-btn');

  leftBtn.addEventListener('click', () => {
      scrollContainer.scrollBy({
          left: -200,
          behavior: 'smooth'
      });
  });

  rightBtn.addEventListener('click', () => {
      scrollContainer.scrollBy({
          left: 200,
          behavior: 'smooth'
      });
  });
});

//SCROLL CON LOS DEDOS

document.querySelector('.left-btn').addEventListener('click', function() {
  document.querySelector('.container-category-scroll').scrollBy({ left: -200, behavior: 'smooth' });
});

document.querySelector('.right-btn').addEventListener('click', function() {
  document.querySelector('.container-category-scroll').scrollBy({ left: 200, behavior: 'smooth' });
});

// Funcionalidad para el carrusel
const prevBtn = document.createElement('button');
const nextBtn = document.createElement('button');
prevBtn.innerHTML = '&#8249;';
nextBtn.innerHTML = '&#8250;';
prevBtn.classList.add('prev');
nextBtn.classList.add('next');

const containerAside = document.querySelector('.container-aside');
containerAside.appendChild(prevBtn);
containerAside.appendChild(nextBtn);

let currentScroll = 0;
const itemWidth = document.querySelector('.articulo-relacionado').offsetWidth;

prevBtn.addEventListener('click', () => {
  currentScroll -= itemWidth;
  if (currentScroll < 0) currentScroll = 0;
  containerAside.scrollTo({
    left: currentScroll,
    behavior: 'smooth',
  });
});

nextBtn.addEventListener('click', () => {
  currentScroll += itemWidth;
  containerAside.scrollTo({
    left: currentScroll,
    behavior: 'smooth',
  });
});
