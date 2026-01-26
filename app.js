// Icin nous créos notre application ExpressJs

// j'importe le framewordk Expressjs.
const express = require('express');

// J'initialise une application ExpressJs
const app = express();

app.use((req, res, next) => {
    res.end("bonjour,je suis le serveur!");
    next();
});


app.use((req, res, next) => {
    console.log("je suis un middleware le serveur");
    next();
});

app.use((req, res, next) => {
    res.json({message: "Vous etes bien sur le serveur Ndovoo"});
});
 /*
j'exporte l'application express sous forme de module
Ainsi, l'application app peut être importée dans d'autres fichiers JS.
*/
module.exports = app;
