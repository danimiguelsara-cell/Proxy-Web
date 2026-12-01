const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// libera arquivos do ProxyWeb
app.use(express.static(__dirname));

const PORT = 3000;

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/proxy", async (req, res) => {

    let destino = req.query.url;

    if (!destino) {
        return res.send("Nenhum site informado");
    }

    if (
        !destino.startsWith("http://") &&
        !destino.startsWith("https://")
    ) {
        destino = "https://" + destino;
    }

    console.log("Abrindo:", destino);

    try {

        const resposta = await fetch(destino, {
            headers: {
                "User-Agent": "Mozilla/5.0"
            }
        });

        let html = await resposta.text();

        // Corrige links relativos
        html = html.replace(
            /href="\/([^"]*)"/g,
            `href="/proxy?url=${destino}/$1"`
        );

        // Corrige imagens
        html = html.replace(
            /src="\/([^"]*)"/g,
            `src="${destino}/$1"`
        );

        // Corrige formulários
        html = html.replace(
            /action="\/([^"]*)"/g,
            `action="/proxy?url=${destino}/$1"`
        );

        // mantém links dentro do proxy
        html += `
<script>
document.addEventListener("click", function(e){

    let link = e.target.closest("a");

    if(link && link.href){

        if(link.href.startsWith("http")){

            e.preventDefault();

            window.location.href =
            "/proxy?url=" +
            encodeURIComponent(link.href);

        }

    }

});
</script>
`;

        res.send(html);

    } catch (erro) {

        console.log("Erro:", erro.message);

        res.send("Erro ao abrir site");

    }

});

app.listen(PORT, () => {

    console.log("ProxyWeb rodando na porta " + PORT);

});