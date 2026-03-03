import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import express from 'express';
import headquartersRouter from './headquarters';
import { runMigrations } from '../db/migrate';
import { closeDatabase, getDatabase } from '../db/sqlite';
import { errorHandler } from '../utils/errors';

let app: express.Express;

describe('Headquarters API', () => {
  beforeEach(async () => {
    await closeDatabase();
    await getDatabase(true);
    await runMigrations(true);

    app = express();
    app.use(express.json());
    app.use('/headquarters', headquartersRouter);
    app.use(errorHandler);
  });

  afterEach(async () => {
    await closeDatabase();
  });

  it('should create a new headquarters', async () => {
    const newHQ = {
      name: 'Global HQ',
      description: 'Main office',
      address: '1 Main St',
      contactPerson: 'Alice',
      email: 'alice@example.com',
      phone: '555-0100',
    };
    const response = await request(app).post('/headquarters').send(newHQ);
    expect(response.status).toBe(201);
    expect(response.body).toMatchObject(newHQ);
    expect(response.body.headquartersId).toBeDefined();
  });

  it('should get all headquarters', async () => {
    const response = await request(app).get('/headquarters');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should get a headquarters by ID', async () => {
    const newHQ = {
      name: 'Regional HQ',
      description: 'Regional office',
      address: '2 Regional Ave',
      contactPerson: 'Bob',
      email: 'bob@example.com',
      phone: '555-0200',
    };
    const createResponse = await request(app).post('/headquarters').send(newHQ);
    const hqId = createResponse.body.headquartersId;

    const response = await request(app).get(`/headquarters/${hqId}`);
    expect(response.status).toBe(200);
    expect(response.body.headquartersId).toBe(hqId);
    expect(response.body.name).toBe('Regional HQ');
  });

  it('should update a headquarters by ID', async () => {
    const newHQ = {
      name: 'Original HQ',
      description: 'Original description',
      address: '3 Original Rd',
      contactPerson: 'Carol',
      email: 'carol@example.com',
      phone: '555-0300',
    };
    const createResponse = await request(app).post('/headquarters').send(newHQ);
    const hqId = createResponse.body.headquartersId;

    const updatedHQ = { ...newHQ, name: 'Updated HQ Name' };
    const response = await request(app).put(`/headquarters/${hqId}`).send(updatedHQ);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Updated HQ Name');
  });

  it('should delete a headquarters by ID', async () => {
    const newHQ = {
      name: 'Temp HQ',
      description: 'To be deleted',
      address: '4 Temp St',
      contactPerson: 'Dave',
      email: 'dave@example.com',
      phone: '555-0400',
    };
    const createResponse = await request(app).post('/headquarters').send(newHQ);
    const hqId = createResponse.body.headquartersId;

    const response = await request(app).delete(`/headquarters/${hqId}`);
    expect(response.status).toBe(204);
  });

  it('should return 404 for a non-existent headquarters', async () => {
    const response = await request(app).get('/headquarters/999');
    expect(response.status).toBe(404);
  });

  it('should return 404 when updating a non-existent headquarters', async () => {
    const response = await request(app)
      .put('/headquarters/999')
      .send({ name: 'Ghost HQ' });
    expect(response.status).toBe(404);
  });

  it('should return 404 when deleting a non-existent headquarters', async () => {
    const response = await request(app).delete('/headquarters/999');
    expect(response.status).toBe(404);
  });
});
