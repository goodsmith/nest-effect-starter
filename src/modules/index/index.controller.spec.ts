import { Test, TestingModule } from '@nestjs/testing';
import { Effect, Schema } from 'effect';

import { IndexController } from './index.controller';
import { IndexService } from './index.service';
import { ApiStatus } from './index.type';

describe('IndexController', () => {
  let indexController: IndexController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [IndexController],
      providers: [IndexService],
    }).compile();

    indexController = app.get<IndexController>(IndexController);
  });

  describe('root', () => {
    it('should return a successful api status', () => {
      const result = Effect.runSync(indexController.checkHealth());
      expect(() => {
        Schema.decode(ApiStatus)(result);
      }).not.toThrow();

      expect(result.status).toBeTruthy();
    });
  });
});
