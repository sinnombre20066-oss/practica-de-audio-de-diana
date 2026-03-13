const imagen = document.getElementById("imagenAudio");
const audio = document.getElementById("audio");

imagen.addEventListener("click", function(){

    if(audio.paused){
        audio.play();
        imagen.classList.add("activo");
    }else{
        audio.pause();
        imagen.classList.remove("activo");
    }

});