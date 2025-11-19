const parkings = require('../../parkings.json');

exports.fetchParkings = () => {
    return parkings;
};

exports.findById = (id) => {
    return parkings.find(parking => parking.id === parseInt(id));
};

exports.saveParking = (parkingData) => {
    parkings.push(parkingData);
    return parkingData;
};

exports.updateParking = (id, parkingData) => {
    const parking = parkings.find(parking => parking.id === parseInt(id));
    if (!parking) return null;

    parking.name = parkingData.name;
    parking.city = parkingData.city;
    parking.type = parkingData.type;
    return parking;
};

exports.deleteParking = (id) => {
    const parking = parkings.find(parking => parking.id === parseInt(id));
    if (!parking) return null;

    parkings.splice(parkings.indexOf(parking), 1);
    return parking;
};
