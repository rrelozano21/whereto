import getPreferredFlights from "./flightsService.js";

const getPreferredFlightsController = async (req, res) => {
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

export default getPreferredFlightsController;