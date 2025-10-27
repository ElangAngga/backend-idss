const express = require('express');
const bodyParser = require('body-parser');
const mySql = require('mysql');
const cors = require('cors');

const app = express();
const port = 3000;

const db = mySql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'udara'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');
});

app.use(bodyParser.json());
app.use(cors());

app.get('/posts', (req, res) => {
    db.query('SELECT * FROM KualitasUdara', (err, result) => {
        if (err) {
            res.status(500).send('Error retrieving data');
            return;
        }
        res.json(result);
    });
});

app.post('/posts/create', (req, res) => {
    const { tanggal, waktu, karbon_monoksida, first_detector, hidrokarbon_nonmetana, benzena, second_detector, oksida_nitrogen, third_detector, nitrogen_dioksida, fourth_detector, fifth_detector, temperatur, kelembaban_relatif, air_handling } = req.body;
    db.query('INSERT INTO KualitasUdara (tanggal, waktu, karbon_monoksida, first_detector, hidrokarbon_nonmetana, benzena, second_detector, oksida_nitrogen, third_detector, nitrogen_dioksida, fourth_detector, fifth_detector, temperatur, kelembaban_relatif, air_handling) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [tanggal, waktu, karbon_monoksida, first_detector, hidrokarbon_nonmetana, benzena, second_detector, oksida_nitrogen, third_detector, nitrogen_dioksida, fourth_detector, fifth_detector, temperatur, kelembaban_relatif, air_handling], (err, result) => {
        if (err) {
            res.status(500).send('Error inserting data');
            return;
        }
        const postId = result.insertId;
        db.query('SELECT * FROM KualitasUdara WHERE id = ?', postId, (err, result) => {
            if (err) {
                res.status(500).send('Error retrieving inserted data');
                return;
            }
            res.status(201).json(result[0]);
        });
    });
});

app.get('/posts/:id', (req, res) => {
    const postId = req.params.id;
    db.query('SELECT * FROM KualitasUdara WHERE id = ?', postId, (err, result) => {
        if (err) {
            res.status(500).send('Error retrieving data');
            return;
        }
        if (result.length === 0) {
            res.status(404).send('Post not found');
            return;
        }
        res.json(result[0]);
    });
});

app.put('/posts/:id', (req, res) => {
    const postId = req.params.id;
    const { tanggal, waktu, karbon_monoksida, first_detector, hidrokarbon_nonmetana, benzena, second_detector, oksida_nitrogen, third_detector, nitrogen_dioksida, fourth_detector, fifth_detector, temperatur, kelembaban_relatif, air_handling } = req.body;
    db.query('UPDATE KualitasUdara SET tanggal = ?, waktu = ?, karbon_monoksida = ?, first_detector = ?, hidrokarbon_nonmetana = ?, benzena = ?, second_detector = ?, oksida_nitrogen = ?, third_detector = ?, nitrogen_dioksida = ?, fourth_detector = ?, fifth_detector = ?, temperatur = ?, kelembaban_relatif = ?, air_handling = ? WHERE id = ?', [tanggal, waktu, karbon_monoksida, first_detector, hidrokarbon_nonmetana, benzena, second_detector, oksida_nitrogen, third_detector, nitrogen_dioksida, fourth_detector, fifth_detector, temperatur, kelembaban_relatif, air_handling, postId], (err, result) => {
        if (err) {
            res.status(500).send('Error updating data');
            return;
        }
        db.query('SELECT * FROM KualitasUdara WHERE id = ?', postId, (err, result) => {
            if (err) {
                res.status(500).send('Error retrieving updated data');
                return;
            }
            res.json(result[0]);
        });
    });
});

app.delete('/posts/:id', (req, res) => {
    const postId = req.params.id;
    db.query('DELETE FROM KualitasUdara WHERE id = ?', postId, err => {
        if (err) {
            res.status(500).send('Error deleting data');
            return;
        }
        res.status(200).json({ message: 'Post deleted successfully' });
    });
});

app.listen(port, () => {
    console.log(`Server Running on Port ${port}`);
    
});