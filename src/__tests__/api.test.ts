import request from 'supertest';
import { createApp } from '../app';
import { sequelize } from '../config/database';
import { User } from '../models/User';
import { Project } from '../models/Project';
import { Task } from '../models/Task';
import bcrypt from 'bcrypt';

const app = createApp();

describe('Project & Task Management API', () => {
  let memberToken: string;
  let adminToken: string;
  let projectId: string;
  let taskId: string;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    const passwordHash = await bcrypt.hash('Password123!', 10);

    await User.bulkCreate([
      {
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Admin User',
        email: 'admin@test.com',
        password: passwordHash,
        role: 'admin',
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        name: 'Member User',
        email: 'member@test.com',
        password: passwordHash,
        role: 'member',
      },
    ]);
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('Auth', () => {
    it('registers a new user', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'New User',
        email: 'newuser@test.com',
        password: 'Password123!',
      });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeDefined();
      expect(res.body.data.user.email).toBe('newuser@test.com');
    });

    it('logs in member user', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'member@test.com',
        password: 'Password123!',
      });

      expect(res.status).toBe(200);
      memberToken = res.body.data.token;
    });

    it('logs in admin user', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'admin@test.com',
        password: 'Password123!',
      });

      expect(res.status).toBe(200);
      adminToken = res.body.data.token;
    });

    it('rejects protected routes without token', async () => {
      const res = await request(app).get('/api/projects');
      expect(res.status).toBe(401);
    });
  });

  describe('Projects', () => {
    it('creates a project', async () => {
      const res = await request(app)
        .post('/api/projects')
        .set('Authorization', `Bearer ${memberToken}`)
        .send({
          title: 'Test Project',
          description: 'Integration test project',
          status: 'active',
        });

      expect(res.status).toBe(201);
      projectId = res.body.data.id;
    });

    it('lists projects for member', async () => {
      const res = await request(app)
        .get('/api/projects')
        .set('Authorization', `Bearer ${memberToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('admin can list all projects', async () => {
      const res = await request(app)
        .get('/api/projects')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('gets project by id', async () => {
      const res = await request(app)
        .get(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${memberToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.id).toBe(projectId);
    });

    it('updates a project', async () => {
      const res = await request(app)
        .put(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${memberToken}`)
        .send({ status: 'on_hold' });

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe('on_hold');
    });
  });

  describe('Tasks', () => {
    it('creates a task', async () => {
      const res = await request(app)
        .post(`/api/projects/${projectId}/tasks`)
        .set('Authorization', `Bearer ${memberToken}`)
        .send({
          title: 'Test Task',
          description: 'Task description',
          priority: 'high',
          status: 'pending',
        });

      expect(res.status).toBe(201);
      taskId = res.body.data.id;
    });

    it('lists tasks with status filter', async () => {
      const res = await request(app)
        .get(`/api/projects/${projectId}/tasks?status=pending`)
        .set('Authorization', `Bearer ${memberToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.every((t: Task) => t.status === 'pending')).toBe(true);
    });

    it('updates task status', async () => {
      const res = await request(app)
        .put(`/api/projects/${projectId}/tasks/${taskId}`)
        .set('Authorization', `Bearer ${memberToken}`)
        .send({ status: 'in_progress' });

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe('in_progress');
    });

    it('deletes a task', async () => {
      const res = await request(app)
        .delete(`/api/projects/${projectId}/tasks/${taskId}`)
        .set('Authorization', `Bearer ${memberToken}`);

      expect(res.status).toBe(200);
    });
  });
});
