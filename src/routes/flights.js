import express from 'express';
import {searchFlights, storeSelectedFlight} from '../controllers/flightsController.js';

const router = express.Router();

router.get('/search', searchFlights);
router.post('/selection', storeSelectedFlight);

export default router;
