import {getPreferredFlights, saveFlightSelection} from '../services/flightsService.js';

export const searchFlights = async (req, res) => {
    try {
        const {
            minDepartureTime,
            maxDepartureTime,
            maxDurationHours,
            preferredCarrier
        } = req.query;

        if(!minDepartureTime || !maxDepartureTime || !maxDurationHours) {
            return res.status(400).json({
                error: 'Missing required query params'
            });
        }

        const flights = await getPreferredFlights({
            minDepartureTime,
            maxDepartureTime,
            maxDurationHours: Number(maxDurationHours),
            preferredCarrier
        });

        res.json({
            count: flights.length,
            flights
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error'});
    }
}

export const storeSelectedFlight = async (req, res) => {
    const {userId, flightId, carrier, score} = req.body;
    if (!userId || !flightId || !carrier || score === null) {
        return res.status(400).json({error: 'Missing required params'})
    }
    try {
        const result = await saveFlightSelection(req.body);
        res.json({ message: 'Flight selection stored', id: result.id});
    } catch (error) {
        res.status(500).json({error: error.message});        
    }
}
