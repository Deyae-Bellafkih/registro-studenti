const express = require('express');
const webserverapp = express()
const port = 3000

const studenti = [
  {
    "cognome": "Bellafkih", "nome":"Deyae", "classe":"5IE"
  },
   {
    "cognome": "El Haiki", "nome":"Zakaria", "classe":"5IE"
  },
   {
    "cognome": "Mazzoleni", "nome":"Federico", "classe":"5IE"
  },
   {
    "cognome": "Ndaw", "nome":"Dibocor",  "classe":"5IE"
  },
   {
    "cognome": "Ouldib", "nome":"Yassin", "classe":"5IE"
  },
   {
    "cognome": "Paternò", "nome":"Davide", "classe":"5IE"
  },
   {
    "cognome": "Rota", "nome":"Giacomo", "classe":"5IE"
  },
   {
    "cognome": "Suardi", "nome":"Ilario", "classe":"5IE"
  }
]

webserverapp.get('/studenti', (req, res) => {
  const classe = req.query.classe;
  const risultato = [];
  for (let i = 0; i < studenti.length; i++) {
    if (studenti[i].classe === classe) {
      risultato.push(studenti[i]);
    }
  }
  res.json(risultato);
})

webserverapp.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
