//ici, nous créons notre appication ExpresseJs

//j'importe le framework Exoressjs.
const http = express('express');

//j'importe l'application  express app.Js
const app = require('./app');

app.use((req,res) => {
    res.end("Bonjour je suis le serveur!");
});

app.set('port', 3000);
//maintenant je crée mon serveur en utilisant la pavkage HTTP

 
const server = http.createServer(app);

//const server =http.createServer(())
//j'initialise une application express
const app = express();


/*
j'initialise l'application express sous forme de module Ainsi,l'application app peut etre importée dans d'autre fichiers JS.

*/
module.exports = app;