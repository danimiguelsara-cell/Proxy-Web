console.log("ProxyWeb carregado");


let historico = [];

let posicao = -1;



function acessar(){


    let url = document.getElementById("url").value;



    if(!url){

        alert("Digite um site");

        return;

    }



    if(
        !url.startsWith("http://") &&
        !url.startsWith("https://")
    ){

        url = "https://" + url;

    }



    abrir(url,true);


}





function abrir(url, adicionarHistorico){


    let iframe = document.getElementById("pagina");



    document.body.classList.add(
        "site-aberto"
    );



    iframe.style.display="block";



    setTimeout(()=>{

        iframe.classList.add("mostrar");

    },100);



    iframe.src =
    "/proxy?url=" +
    encodeURIComponent(url);



    document.getElementById("url").value=url;




    if(adicionarHistorico){


        // remove páginas depois da atual

        historico =
        historico.slice(0,posicao+1);



        historico.push(url);



        posicao++;


    }


}






// BOTÃO VOLTAR

function voltar(){


    if(posicao > 0){


        posicao--;


        abrir(
            historico[posicao],
            false
        );


    }else{


        console.log("Não existe página anterior");


    }


}






// BOTÃO AVANÇAR

function avancar(){


    if(posicao < historico.length-1){


        posicao++;


        abrir(
            historico[posicao],
            false
        );


    }else{


        console.log("Não existe próxima página");


    }


}






// BOTÃO RECARREGAR

function recarregar(){


    if(posicao >= 0){


        abrir(
            historico[posicao],
            false
        );


    }


}







// ENTER

document
.getElementById("url")
.addEventListener(
"keydown",
function(e){


    if(e.key==="Enter"){

        acessar();

    }


});