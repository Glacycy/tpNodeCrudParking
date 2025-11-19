const reservations = require('../../reservations.json');

exports.fetchReservations = () => {
    return reservations;
};

exports.findByParkingId = (parkingId) => {
    return reservations.filter(reservation => reservation.parkingId === parseInt(parkingId));
};

exports.findByParkingAndReservationId = (parkingId, reservationId) => {
    return reservations.filter(reservation =>
        reservation.parkingId === parseInt(parkingId) &&
        reservation.id === parseInt(reservationId)
    );
};

exports.saveReservation = (reservationData) => {
    reservations.push(reservationData);
    return reservationData;
};

exports.updateReservation = (parkingId, reservationId, reservationData) => {
    const reservation = reservations.find(reservation =>
        reservation.parkingId === parseInt(parkingId) &&
        reservation.id === parseInt(reservationId)
    );

    if (!reservation) return null;

    reservation.id = reservationData.id;
    reservation.clientName = reservationData.clientName;
    reservation.vehicle = reservationData.vehicle;
    reservation.licensePlate = reservationData.licensePlate;
    reservation.checkin = reservationData.checkin;
    reservation.checkout = reservationData.checkout;
    reservation.ok = reservationData.ok;

    return reservation;
};

exports.deleteReservation = (parkingId, reservationId) => {
    const reservation = reservations.find(reservation =>
        reservation.parkingId === parseInt(parkingId) &&
        reservation.id === parseInt(reservationId)
    );

    if (!reservation) return null;

    reservations.splice(reservations.indexOf(reservation), 1);
    return reservation;
};
