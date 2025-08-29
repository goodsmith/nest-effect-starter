import { Test, TestingModule } from '@nestjs/testing';
import { Effect } from 'effect';

import { CatController } from './cat.controller';
import { CreateCatDto } from './cat.dto';
import { CatService } from './cat.service';

describe('CatController', () => {
  let catController: CatController;
  let app: TestingModule;

  beforeEach(async () => {
    app = await Test.createTestingModule({
      controllers: [CatController],
      providers: [CatService],
    }).compile();

    catController = app.get<CatController>(CatController);

    Effect.runSync(
      catController.createCat({
        name: 'First',
      }),
    );
    Effect.runSync(
      catController.createCat({
        name: 'Second',
      }),
    );
  });

  afterEach(async () => {
    await app.close();
  });

  describe('root', () => {
    it('should return "Cat List"', () => {
      expect(Effect.runSync(catController.getCats())).toMatchInlineSnapshot(`
       [
         {
           "id": "1",
           "name": "First",
         },
         {
           "id": "2",
           "name": "Second",
         },
       ]
      `);
    });

    it('should successfully create a cat and return its id', () => {
      expect(
        Effect.runSync(
          catController.createCat({
            name: 'Third',
          }),
        ),
      ).toMatchInlineSnapshot(`"3"`);

      const newCats = Effect.runSync(catController.getCats());

      expect(newCats).toMatchInlineSnapshot(`
       [
         {
           "id": "1",
           "name": "First",
         },
         {
           "id": "2",
           "name": "Second",
         },
         {
           "id": "3",
           "name": "Third",
         },
       ]
      `);
    });

    it('should throw ParseError when attempting to create a cat with the incorrect data', () => {
      expect(() => {
        Effect.runSync(catController.createCat({} as unknown as CreateCatDto));
      }).toThrowErrorMatchingInlineSnapshot(`
       "{ readonly id: string; readonly name: string }
       └─ ["name"]
          └─ Expected string, actual undefined"
      `);
    });
  });

  describe('details', () => {
    it('should successfully return a specific cat', () => {
      expect(Effect.runSync(catController.getCat('1'))).toMatchInlineSnapshot(`
       {
         "id": "1",
         "name": "First",
       }
      `);
    });

    it('should return error if cat not found', () => {
      expect(() => {
        Effect.runSync(catController.getCat('999'));
      }).toThrowErrorMatchingInlineSnapshot(`"An error has occurred"`);
    });
  });
});
