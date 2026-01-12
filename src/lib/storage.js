import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'subs_manager_data';

export const storage = {
    getAll: () => {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error reading from localStorage', e);
            return [];
        }
    },

    saveAll: (data) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving to localStorage', e);
        }
    },

    add: (subscription) => {
        const data = storage.getAll();
        const newSub = {
            ...subscription,
            id: uuidv4(),
            updatedAt: new Date().toISOString(),
            createdAt: new Date().toISOString()
        };
        data.push(newSub);
        storage.saveAll(data);
        return newSub;
    },

    update: (id, updates) => {
        const data = storage.getAll();
        const index = data.findIndex(item => item.id === id);
        if (index !== -1) {
            data[index] = {
                ...data[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            storage.saveAll(data);
            return data[index];
        }
        return null;
    },

    delete: (id) => {
        const data = storage.getAll();
        const filtered = data.filter(item => item.id !== id);
        storage.saveAll(filtered);
    },

    // Seed data for testing/demo
    seed: () => {
        const mockData = [
            { id: uuidv4(), name: 'Netflix', price: 15.99, frequency: 'Monthly', category: 'Entertainment', paymentDate: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: uuidv4(), name: 'Spotify', price: 9.99, frequency: 'Monthly', category: 'Music', paymentDate: new Date().toISOString(), updatedAt: new Date().toISOString() },
            { id: uuidv4(), name: 'Amazon Prime', price: 49.99, frequency: 'Yearly', category: 'Shopping', paymentDate: new Date().toISOString(), updatedAt: new Date().toISOString() },
        ];
        storage.saveAll(mockData);
        return mockData;
    }
};
