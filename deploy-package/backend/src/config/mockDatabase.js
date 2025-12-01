const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const { ROLES } = require('./constants');

// Mock Data Store
const store = {
    users: [
        {
            id: 'user-super-admin',
            username: 'stp282',
            password_hash: '$2b$10$YourHashHere', // Will be set properly in initialize
            full_name: 'Super Admin',
            role: ROLES.SUPER_ADMIN,
            academy_id: null
        },
        {
            id: 'user-student-1',
            username: 'student1',
            password_hash: '$2b$10$YourHashHere',
            full_name: 'John Doe',
            role: ROLES.STUDENT,
            academy_id: 'academy-1'
        }
    ],
    academies: [
        {
            id: 'academy-1',
            name: 'Test Academy',
            plan: 'premium'
        }
    ],
    classes: [
        { id: 'class-1', academy_id: 'academy-1', name: 'Class A' },
        { id: 'class-2', academy_id: 'academy-1', name: 'Class B' }
    ],
    wordbooks: [
        { id: 'wb-1', academy_id: 'academy-1', title: 'Basic Vocab' },
        { id: 'wb-2', academy_id: 'academy-1', title: 'Advanced Vocab' }
    ],
    test_results: [
        { student_id: 'user-student-1', score: 85, test_type: 'word_order', taken_at: new Date('2023-10-20') },
        { student_id: 'user-student-1', score: 90, test_type: 'typing', taken_at: new Date('2023-10-21') },
        { student_id: 'user-student-1', score: 95, test_type: 'word_order', taken_at: new Date('2023-10-22') }
    ]
};

class MockConnection {
    async execute(sql, binds = {}) {
        console.log('[MockDB] Executing SQL:', sql, binds);

        const sqlLower = sql.toLowerCase().trim();

        // 1. SELECT * FROM users WHERE username = :username
        if (sqlLower.includes('select * from users') && sqlLower.includes('username = :username')) {
            const user = store.users.find(u => u.username === binds.username);
            return { rows: user ? [user] : [] };
        }

        // 2. SELECT * FROM users WHERE id = :id
        if (sqlLower.includes('select * from users') && sqlLower.includes('id = :id')) {
            const id = Array.isArray(binds) ? binds[0] : binds.id;
            const user = store.users.find(u => u.id === id);
            return { rows: user ? [user] : [] };
        }

        // 3. Analytics: SELECT taken_at, score, test_type FROM test_results ...
        if (sqlLower.includes('from test_results') && sqlLower.includes('student_id = :studentid')) {
            const results = store.test_results.filter(r => r.student_id === binds.studentId);
            return { rows: results };
        }

        // 4. Academy Analytics: SELECT c.name as class_name, AVG(tr.score) ...
        // Simplified for mock: Return fixed class average data
        if (sqlLower.includes('select c.name as class_name, avg(tr.score)')) {
            return {
                rows: [
                    { CLASS_NAME: 'Class A', AVG_SCORE: 88 },
                    { CLASS_NAME: 'Class B', AVG_SCORE: 75 }
                ]
            };
        }

        // 5. Count queries for Dashboard Stats (Mocking individual counts if needed)
        // If the backend uses specific count queries, we'd handle them here.
        // For now, let's assume the frontend might fetch raw lists or specific endpoints.
        // Let's check if there are other queries.

        // Default empty
        return { rows: [] };
    }

    async commit() { console.log('[MockDB] Commit'); }
    async rollback() { console.log('[MockDB] Rollback'); }
    async close() { console.log('[MockDB] Connection Closed'); }
}

class MockPool {
    async getConnection() {
        return new MockConnection();
    }
}

const mockDatabase = {
    pool: new MockPool(),

    async initialize() {
        console.log('[MockDB] Initializing Mock Database...');
        // Hash passwords for mock users
        const hash = await bcrypt.hash('rudwlschl83', 10);
        store.users[0].password_hash = hash; // stp282

        const studentHash = await bcrypt.hash('1234', 10);
        store.users[1].password_hash = studentHash; // student1

        console.log('[MockDB] Initialized with users:', store.users.map(u => u.username));
    },

    getPool() {
        return this.pool;
    },

    async close() {
        console.log('[MockDB] Closed');
    }
};

module.exports = mockDatabase;
