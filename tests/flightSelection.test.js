import request from 'supertest';
import app from '../src/app.js';

describe('POST /api/flights/selection', () => {
    test('should save a user slction succesfully', async() => {
        const payload = {
            userId: '123',
            flightId: "MEX-JFK-20170603T08:00:00Z",
            carrier: 'FR',
            score: 98.5
        };

        const res = await request(app)
        .post('/api/flights/selection')
        .send(payload);

        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe('Flight selection stored');
        expect(res.body.id).toBeDefined();
        expect(typeof res.body.id).toBe('number');
    });

    test('should fail if required params are missing', async() => {
        const payload = {
            userId: '123'
        };

        const res = await request(app)
        .post('/api/flights/selection')
        .send(payload);

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toBeDefined();
    });

})