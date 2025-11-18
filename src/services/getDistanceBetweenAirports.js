import fs from 'fs';
import path from 'path';
import haversine from 'haversine';

const airportsPath = path.join('data', 'airports.dat');

let airportsCache = null;

const loadAirports = () =>{
    if (!airportsCache) {
        const content = fs.readFileSync(airportsPath, 'utf-8');
        const rows = content.split('\n').map(line => line.split(','));
        
        airportsCache = rows.map(row => ({
            code: row[4]?.replace(/"/g, ""),
            lat: parseFloat(row[6]),
            lon: parseFloat(row[7])
        })).filter(airport => airport.code && !isNaN(airport.lat) && !isNaN(airport.lon));
    }

    return airportsCache;
}

const getDistanceBNetweenAirports = async (code1, code2) => {
    const airports = loadAirports();
    const airport1 = airports.find( airport => airport.code === code1);
    const airport2 = airports.find( airport => airport.code === code2);

    if (!airport1 || !airport2) {
        throw new Error(`Airport not found: ${!airport1 ? code1 : code2}`);
    }

    const start = { latitude: airport1.lat, longitude: airport1.lon };
    const end = { latitude: airport2.lat, longitude: airport2.lon };

    return haversine(start, end, {unit: 'mile'});
}

export default getDistanceBNetweenAirports;