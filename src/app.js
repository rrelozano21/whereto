import express from 'express';
import flightsRoutes from './routes/flights.js'

const app = express();
app.use(express.json());

app.use('/api/flights', flightsRoutes);

export default app;
