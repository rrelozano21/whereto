import express from 'express';
import getPreferredFlights from './flightsController.js';

const app = express();
app.use(express.json());

app.get('/api/flights/search', getPreferredFlights);

const PORT = 3000;

app.listen(PORT, () => 
    console.log(`Flight API running on port ${PORT}`)
);

