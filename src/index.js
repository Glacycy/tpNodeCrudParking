const express = require('express');
const app = express();
const parkingRoutes = require('./routes/parkingRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const errorHandler = require('./middlewares/errorHandler');

app.use(express.json());

app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header('Access-Control-Allow-Methods', 'PUT, GET, POST, DELETE, OPTIONS');
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

app.use('/api', parkingRoutes);
app.use('/api', reservationRoutes);

app.use((req, res, next) => {
    res.status(404).json({
        error: {
            message: `Route ${req.method} ${req.url} non trouvée`,
            type: 'NotFoundError'
        }
    });
});

app.use(errorHandler);

app.listen(3000, () => {
    console.log("Serveur à l'écoute sur http://localhost:3000");
    console.log("API disponible sur http://localhost:3000/api");
});
