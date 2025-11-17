const getPreferredFly = async(departureTimeRangeMin, departureTimeRangeMax , maxFlightDuration, preferredCarrier) => {
    
    try {
        const url = 'https://gist.githubusercontent.com/bgdavidx/132a9e3b9c70897bc07cfa5ca25747be/raw/8dbbe1db38087fad4a8c8ade48e741d6fad8c872/gistfile1.txt';
        const response = await fetch(url);
        const flights = await response.json();
        const minDepartureTime = new Date(departureTimeRangeMin);
        const maxDepartureTime = new Date(departureTimeRangeMax);
        
        const filteredFlights = flights.filter(flight =>{
            const departure = new Date(flight.departureTime);
            const arrival = new Date(flight.arrivalTime);
            const durationHours = (arrival.getTime() - departure.getTime()) / (1000 * 60 * 60);

            return (
                departure >= minDepartureTime && 
                departure <= maxDepartureTime && 
                durationHours <= maxFlightDuration
            );
        });

        const scoredFlights = await Promise.all(
            filteredFlights.map(async flight => {
                const departure = new Date(flight.departureTime);
                const arrival = new Date(flight.arrivalTime);
                const durationHours = (arrival.getTime() - departure.getTime()) / (1000 * 60 * 60);

                const distance = await getDistanceBNetweenAirports(flight.origin, flight.destination);
                const carrierPreferenceScore = preferredCarrier && flight.carrier === preferredCarrier ? 0.9 : 1.0;

                const score = durationHours * carrierPreferenceScore + distance;

                return {
                    ...flight,
                    durationHours,
                    distance,
                    score
                };
            })
        );

        const sortedFlights = filteredFlights.sort((flightA, flightB) =>  flightA.score - flightB.score);
        console.log(sortedFlights);

        return sortedFlights;
        
    } catch (error) {
        console.error(`Error fetching data: ${error}`);
    }
    
}

const getDistanceBNetweenAirports = async(code1, code2) =>{
    return Math.random() * 1000 + 200;
};
getPreferredFly('2017-06-01T21:21:17.274Z', '2017-06-01T21:21:17.274Z', 50, 0.9);