import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Schema } from 'effect';
import * as request from 'supertest';
import { App } from 'supertest/types';

import { IndexModule } from '@/modules/index/index.module';
import { ApiStatus } from '@/modules/index/index.type';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [IndexModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('root', () => {
    it('/ (GET)', async () => {
      const response = await request
        .agent(app.getHttpServer())
        .get('/')
        .expect(200);

      const body = response.body as ApiStatus;

      expect(() => Schema.decode(ApiStatus)(body)).not.toThrow();

      expect(body.status).toBe(true);
    });
  });

  describe('cats', () => {
    beforeEach(async () => {
      await request
        .agent(app.getHttpServer())
        .post('/cats')
        .send({ name: 'First' });
    });

    it('/cats (GET)', async () => {
      await request
        .agent(app.getHttpServer())
        .get('/cats')
        .expect(200)
        .expect([{ id: '1', name: 'First' }]);
    });

    it('/cats/:id (GET)', async () => {
      await request
        .agent(app.getHttpServer())
        .get('/cats/1')
        .expect(200)
        .expect({ id: '1', name: 'First' });
    });

    it('/cats (POST)', async () => {
      await request
        .agent(app.getHttpServer())
        .post('/cats')
        .send({ name: 'Second' })
        .expect(201)
        .expect('2');

      await request
        .agent(app.getHttpServer())
        .get('/cats')
        .expect(200)
        .expect([
          { id: '1', name: 'First' },
          { id: '2', name: 'Second' },
        ]);
    });
  });
});
