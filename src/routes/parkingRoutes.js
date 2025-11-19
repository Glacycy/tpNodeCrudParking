const express = require('express');
const router = express.Router();
const parkingController = require('../controllers/parkingController');
const reservationController = require('../controllers/reservationController');

router.get('/parkings', parkingController.getParkings);
router.get('/parkings/:id', parkingController.getParkingById);
router.post('/parkings', parkingController.createParking);
router.put('/parkings/:id', parkingController.updateParking);
router.delete('/parkings/:id', parkingController.deleteParking);

router.get('/parkings/:id/reservations', reservationController.getReservationsByParkingId);
router.get('/parkings/:id/reservations/:idreservation', reservationController.getReservationByIds);
router.post('/parkings/:id/reservations', reservationController.createReservation);
router.put('/parkings/:id/reservations/:idreservation', reservationController.updateReservation);
router.delete('/parkings/:id/reservations/:idreservation', reservationController.deleteReservation);

module.exports = router;
