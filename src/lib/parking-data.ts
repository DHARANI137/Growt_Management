
export interface ParkingSlot {
    slotId: string;
    name: string;
    capacity: number;
    latitude: number;
    longitude: number;
    rates: {
        'Autos & Bikes': number;
        'Cars & Tempos': number;
        'Buses & Trucks': number;
    };
}

export const staticParkingSlots: ParkingSlot[] = [
    {
        slotId: 'Somnath-Main-Parking',
        name: 'Somnath Main Parking',
        capacity: 250,
        latitude: 20.887,
        longitude: 70.404,
        rates: {
            'Autos & Bikes': 30,
            'Cars & Tempos': 50,
            'Buses & Trucks': 100,
        },
    },
    {
        slotId: 'Harihar-Van-Parking',
        name: 'Harihar Van Parking',
        capacity: 150,
        latitude: 20.889,
        longitude: 70.402,
        rates: {
            'Autos & Bikes': 30,
            'Cars & Tempos': 50,
            'Buses & Trucks': 100,
        },
    },
    {
        slotId: 'Bhalka-Tirth-Parking',
        name: 'Bhalka Tirth Parking',
        capacity: 200,
        latitude: 20.902,
        longitude: 70.383,
        rates: {
            'Autos & Bikes': 30,
            'Cars & Tempos': 50,
            'Buses & Trucks': 100,
        },
    },
    {
        slotId: 'Gita-Mandir-Parking',
        name: 'Gita Mandir Parking',
        capacity: 120,
        latitude: 20.884,
        longitude: 70.410,
        rates: {
            'Autos & Bikes': 30,
            'Cars & Tempos': 50,
            'Buses & Trucks': 100,
        },
    },
];
