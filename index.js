
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');

const webserverapp = express();
const port = 3000;

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('Errore di connessione:', err);
        return;
    }
    console.log('Connesso al database MariaDB');
});

webserverapp.get('/', (req, res) => {
    const classe = req.query.classe;

    const sql = "SELECT cognome, nome, classe FROM studenti WHERE classe = ?";

    db.query(sql, [classe], (err, risultato) => {
        if (err) {
            return res.status(500).json({
                errore: 'Errore del database'
            });
        }

        res.json(risultato);
    });
});

webserverapp.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
