const reservationRepository = require('../repositories/reservationRepository');
const parkingRepository = require('../repositories/parkingRepository');

class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationError';
        this.statusCode = 400;
    }
}

class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = 'NotFoundError';
        this.statusCode = 404;
    }
}

const validateReservationData = (reservationData, isUpdate = false) => {
    if (!isUpdate && !reservationData.clientName) {
        throw new ValidationError('Le nom du client est requis');
    }

    if (!isUpdate && !reservationData.vehicle) {
        throw new ValidationError('Le véhicule est requis');
    }

    if (!isUpdate && !reservationData.licensePlate) {
        throw new ValidationError('La plaque d\'immatriculation est requise');
    }

    if (!isUpdate && !reservationData.checkin) {
        throw new ValidationError('La date de checkin est requise');
    }

    if (!isUpdate && !reservationData.checkout) {
        throw new ValidationError('La date de checkout est requise');
    }
};

exports.getReservations = () => {
    return reservationRepository.fetchReservations();
};

exports.getReservationsByParkingId = (parkingId) => {
    return reservationRepository.findByParkingId(parkingId);
};

exports.getReservationByIds = (parkingId, reservationId) => {
    const reservations = reservationRepository.findByParkingAndReservationId(parkingId, reservationId);
    if (!reservations || reservations.length === 0) {
        throw new NotFoundError(`Réservation ${reservationId} non trouvée pour le parking ${parkingId}`);
    }
    return reservations;
};

exports.createReservation = (parkingId, reservationData) => {
    validateReservationData(reservationData);

    const parking = parkingRepository.findById(parkingId);
    if (!parking) {
        throw new NotFoundError(`Parking avec l'ID ${parkingId} non trouvé`);
    }

    const reservation = {
        parkingId: parking.id,
        parking: parking.name,
        city: parking.city,
        id: reservationData.id,
        clientName: reservationData.clientName,
        vehicle: reservationData.vehicle,
        licensePlate: reservationData.licensePlate,
        checkin: reservationData.checkin,
        checkout: reservationData.checkout,
        ok: reservationData.ok
    };

    return reservationRepository.saveReservation(reservation);
};

exports.updateReservation = (parkingId, reservationId, reservationData) => {
    validateReservationData(reservationData, true);
    const updatedReservation = reservationRepository.updateReservation(parkingId, reservationId, reservationData);
    if (!updatedReservation) {
        throw new NotFoundError(`Réservation ${reservationId} non trouvée pour le parking ${parkingId}`);
    }
    return updatedReservation;
};

exports.deleteReservation = (parkingId, reservationId) => {
    const deletedReservation = reservationRepository.deleteReservation(parkingId, reservationId);
    if (!deletedReservation) {
        throw new NotFoundError(`Réservation ${reservationId} non trouvée pour le parking ${parkingId}`);
    }
    return deletedReservation;
};
