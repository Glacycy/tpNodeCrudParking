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

const validateParkingData = (parkingData, isUpdate = false) => {
    if (!isUpdate && !parkingData.name) {
        throw new ValidationError('Le nom est requis');
    }

    if (!isUpdate && !parkingData.city) {
        throw new ValidationError('La ville est requise');
    }

    if (!isUpdate && !parkingData.type) {
        throw new ValidationError('Le type est requis');
    }
};

exports.getParkings = () => {
    return parkingRepository.fetchParkings();
};

exports.getParkingById = (id) => {
    const parking = parkingRepository.findById(id);
    if (!parking) {
        throw new NotFoundError(`Parking avec l'ID ${id} non trouvé`);
    }
    return parking;
};

exports.createParking = (parkingData) => {
    validateParkingData(parkingData);
    return parkingRepository.saveParking(parkingData);
};

exports.updateParking = (id, parkingData) => {
    validateParkingData(parkingData, true);
    const updatedParking = parkingRepository.updateParking(id, parkingData);
    if (!updatedParking) {
        throw new NotFoundError(`Parking avec l'ID ${id} non trouvé`);
    }
    return updatedParking;
};

exports.deleteParking = (id) => {
    const deletedParking = parkingRepository.deleteParking(id);
    if (!deletedParking) {
        throw new NotFoundError(`Parking avec l'ID ${id} non trouvé`);
    }
    return deletedParking;
};
