const reservationService = require('../services/reservationService');

exports.getReservations = (req, res, next) => {
    try {
        const reservations = reservationService.getReservations();
        res.status(200).json(reservations);
    } catch (error) {
        next(error);
    }
};

exports.getReservationsByParkingId = (req, res, next) => {
    try {
        const reservations = reservationService.getReservationsByParkingId(req.params.id);
        res.status(200).json(reservations);
    } catch (error) {
        next(error);
    }
};

exports.getReservationByIds = (req, res, next) => {
    try {
        const reservation = reservationService.getReservationByIds(req.params.id, req.params.idreservation);
        res.status(200).json(reservation);
    } catch (error) {
        next(error);
    }
};

exports.createReservation = (req, res, next) => {
    try {
        const reservation = reservationService.createReservation(req.params.id, req.body);
        res.status(200).json(reservation);
    } catch (error) {
        next(error);
    }
};

exports.updateReservation = (req, res, next) => {
    try {
        const reservation = reservationService.updateReservation(req.params.id, req.params.idreservation, req.body);
        res.status(200).json(reservation);
    } catch (error) {
        next(error);
    }
};

exports.deleteReservation = (req, res, next) => {
    try {
        const reservation = reservationService.deleteReservation(req.params.id, req.params.idreservation);
        res.status(200).json(reservation);
    } catch (error) {
        next(error);
    }
};
