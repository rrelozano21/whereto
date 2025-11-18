import request from 'supertest';
import app from '../src/app.js';

describe('GET /api/flights/search', () => {
    test('get flights in date ranges and max duration', async() => {
        const res = await request(app)
        .get('/api/flights/search')
        .query({
            minDepartureTime: '2017-06-01T20:00:00.000Z',
            maxDepartureTime: '2017-06-02T23:00:00.000Z',
            maxDurationHours: 10,
            preferredCarrier: 'FR'
        });

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('count');
        expect(res.body).toHaveProperty('flights');
        expect(res.body.count).toBe(res.body.flights.length);
        expect(res.body.flights.length).toBeGreaterThan(0);

        res.body.flights.forEach(fligth => {
            const durationHours = (new Date(fligth.arrivalTime) - new Date(fligth.departureTime)) / (1000 * 60 * 60);
            expect(durationHours).toBeLessThanOrEqual(10);
        });
    });

    test('return empty array if theres no matches', async () => {
        const res = await request(app)
        .get('/api/flights/search')
        .query({
            minDepartureTime: '2020-01-01T00:00:00.000Z',
            maxDepartureTime: '2020-01-02T00:00:00.000Z',
            maxDurationHours: 10,
            preferredCarrier: 'AA'
        });

        expect(res.body).toHaveProperty('count');
        expect(res.body).toHaveProperty('flights');
        expect(res.body.count).toBe(res.body.flights.length);
        expect(res.body.flights.length).toBe(0);

    });

    test('fails if the params are incomplete', async () => {
        const res = await request(app)
        .get('/api/flights/search')
        .query({
          maxDurationHours: 10,
          preferredCarrier: 'AA'
        });

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toContain('Missing required query params');
    });

    test('order flights ASC based on score', async () => {
        const res = await request(app)
        .get("/api/flights/search")
        .query({
            minDepartureTime: "2017-06-01T20:00:00.000Z",
            maxDepartureTime: "2017-06-02T23:00:00.000Z",
            maxDurationHours: 10,
            preferredCarrier: "FR"
        });

        expect(res.statusCode).toBe(200);

        const results = res.body;

        for (let i = 1; i < results.length; i++) {
            expect(results[i].score).toBeGreaterThanOrEqual(results[i - 1].score);
        }
    });
})