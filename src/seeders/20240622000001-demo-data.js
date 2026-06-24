'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const passwordHash = await bcrypt.hash('Password123!', 10);

    const adminId = '11111111-1111-1111-1111-111111111111';
    const memberId = '22222222-2222-2222-2222-222222222222';
    const projectId = '33333333-3333-3333-3333-333333333333';
    const taskId1 = '44444444-4444-4444-4444-444444444444';
    const taskId2 = '55555555-5555-5555-5555-555555555555';

    await queryInterface.bulkInsert('users', [
      {
        id: adminId,
        name: 'Admin User',
        email: 'admin@example.com',
        password: passwordHash,
        role: 'admin',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: memberId,
        name: 'Member User',
        email: 'member@example.com',
        password: passwordHash,
        role: 'member',
        createdAt: now,
        updatedAt: now,
      },
    ]);

    await queryInterface.bulkInsert('projects', [
      {
        id: projectId,
        title: 'Sample Project',
        description: 'A seeded project for local development',
        status: 'active',
        userId: memberId,
        createdAt: now,
        updatedAt: now,
      },
    ]);

    await queryInterface.bulkInsert('tasks', [
      {
        id: taskId1,
        title: 'Set up development environment',
        description: 'Install dependencies and run migrations',
        status: 'done',
        priority: 'high',
        dueDate: new Date('2026-07-01'),
        projectId,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: taskId2,
        title: 'Implement task filtering',
        description: 'Add status and priority filters',
        status: 'in_progress',
        priority: 'medium',
        dueDate: new Date('2026-07-15'),
        projectId,
        createdAt: now,
        updatedAt: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('tasks', null, {});
    await queryInterface.bulkDelete('projects', null, {});
    await queryInterface.bulkDelete('users', null, {});
  },
};
