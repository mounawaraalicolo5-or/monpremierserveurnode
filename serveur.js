// Ici, je code mon serveur

// j'importe le packtage (module) http. le module HTTPest stocké dans la variable http.
const http = require ('http');


const app = require('./app');
//maintenant je crée mon serveur en utilisant le package HTTP
const server = http.createServer((req, res)=> {
    res.end('Bonjour je suis le serveur!')
});




//je précise l'adresse er le port du serveur
server.listen(3000);