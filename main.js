const getPreferredFly = async(departureTimeRangeMin, departureTimeRangeMax , flightDuration, carrierPreference) => {
    
    try {
        const url = 'https://gist.githubusercontent.com/bgdavidx/132a9e3b9c70897bc07cfa5ca25747be/raw/8dbbe1db38087fad4a8c8ade48e741d6fad8c872/gistfile1.txt';
        const response = await fetch(url);
        const flights = await response.json();
        const minDepartureTime = new Date(departureTimeRangeMin);
        const maxDepartureTime = new Date(departureTimeRangeMax);
        
        const filteredFlights = flights.filter(flight =>{
            const departure = new Date(flight.departureTime);
            const arrived = new Date(flight.arrivalTime);
            const departureHours = departure.getHours();

            return departureHours <= maxDepartureTime.getHours() && departureHours >= minDepartureTime.getHours() && 
            (arrived.getHours() - departureHours) <= flightDuration;

        });

        const sortedFlights = filteredFlights.sort((flightA, flightB) => {
            const arrivalA = new Date(flightA.arrivalTime);
            const departureA = new Date(flightA.departureTime);
            const arrivalB = new Date(flightB.arrivalTime);
            const departureB = new Date(flightB.departureTime);
            
            const durationA = arrivalA.getHours() - departureA.getHours();
            const durationB = arrivalB.getHours() - departureB.getHours();
            const distanceBetweenAirports =  3;//getDistanceBNetweenAirports();
            const scoreA = durationA * carrierPreference + distanceBetweenAirports;
            const scoreB = durationB * carrierPreference + distanceBetweenAirports;
            flightA.score = scoreA
            flightB.score = scoreB
            return scoreA - scoreB;
        });
        console.log(sortedFlights);
        
    } catch (error) {
        console.error(`Error fetching data: ${error}`);
    }
    
}

const getDistanceBNetweenAirports = () =>{};
getPreferredFly('2017-06-01T21:21:17.274Z', '2017-06-01T21:21:17.274Z', 50, 0.9);