const parkingService = require('../services/parkingService');

exports.getParkings = (req, res, next) => {
    try {
        const parkings = parkingService.getParkings();
        res.status(200).json(parkings);
    } catch (error) {
        next(error);
    }
};

exports.getParkingById = (req, res, next) => {
    try {
        const parking = parkingService.getParkingById(req.params.id);
        res.status(200).json(parking);
    } catch (error) {
        next(error);
    }
};

exports.createParking = (req, res, next) => {
    try {
        const parking = parkingService.createParking(req.body);
        res.status(200).json(parking);
    } catch (error) {
        next(error);
    }
};

exports.updateParking = (req, res, next) => {
    try {
        const parking = parkingService.updateParking(req.params.id, req.body);
        res.status(200).json(parking);
    } catch (error) {
        next(error);
    }
};

exports.deleteParking = (req, res, next) => {
    try {
        const parking = parkingService.deleteParking(req.params.id);
        res.status(200).json(parking);
    } catch (error) {
        next(error);
    }
};
