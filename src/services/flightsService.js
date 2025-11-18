import getDistanceBNetweenAirports from "./getDistanceBetweenAirports.js";
import db from "../db.js";

export const getPreferredFlights = async(flightPreferences) => {
    
    try {
        const url = 'https://gist.githubusercontent.com/bgdavidx/132a9e3b9c70897bc07cfa5ca25747be/raw/8dbbe1db38087fad4a8c8ade48e741d6fad8c872/gistfile1.txt';
        const response = await fetch(url);
        const flights = await response.json();
        const minDepartureTime = new Date(flightPreferences.minDepartureTime);
        const maxDepartureTime = new Date(flightPreferences.maxDepartureTime);

        const filteredFlights = flights.filter(flight =>{
            const departure = new Date(flight.departureTime);
            const arrival = new Date(flight.arrivalTime);
            const durationHours = (arrival - departure) / (1000 * 60 * 60);

            return (
                departure >= minDepartureTime &&
                departure <= maxDepartureTime &&
                durationHours <= flightPreferences.maxDurationHours
            );
        });

        const scoredFlights = await Promise.all(
            filteredFlights.map(async flight => {
                const departure = new Date(flight.departureTime);
                const arrival = new Date(flight.arrivalTime);
                const durationHours = (arrival.getTime() - departure.getTime()) / (1000 * 60 * 60);

                const distance = await getDistanceBNetweenAirports(flight.origin, flight.destination);
                const carrierPreferenceScore = flightPreferences.preferredCarrier && flight.carrier === flightPreferences.preferredCarrier ? 0.9 : 1.0;

                const score = durationHours * carrierPreferenceScore + distance;

                return {
                    ...flight,
                    flightId: `${flight.origin}-${flight.destination}-${flight.departureTime}`,
                    durationHours,
                    distance,
                    score
                };
            })
        );

        const sortedFlights = scoredFlights.sort((flightA, flightB) =>  flightA.score - flightB.score);

        return sortedFlights;
        
    } catch (error) {
        console.error(`Error fetching data: ${error}`);
    }
}

export const saveFlightSelection = (data) => {
    return new Promise((resolve, rejects) => {
        const { userId, flightId, carrier, score } = data;

        db.run(
            `INSERT INTO user_flight_selections (userId, flightId, carrier, score) VALUES (?, ?, ?, ?)`,
            [userId, flightId, carrier, score],
            function(error) {
                if (error) {
                    return rejects(error);
                }
                resolve({id: this.lastID});
            }
        )
    })
}
