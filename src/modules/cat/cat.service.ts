import { Injectable } from '@nestjs/common';
import { Effect, pipe, Schema } from 'effect';
import { NoSuchElementException } from 'effect/Cause';
import { ParseError } from 'effect/ParseResult';

import { Cat } from './cat.type';

@Injectable()
export class CatService {
  db: Map<string, Cat> = new Map();

  getCats(): Effect.Effect<Cat[]> {
    return Effect.succeed(Array.from(this.db.values()));
  }

  createCat(name: string): Effect.Effect<string, ParseError> {
    return pipe(
      {
        id: (this.db.size + 1).toString(),
        name,
      },
      Schema.decode(Cat),
      Effect.map((cat) => {
        this.db.set(cat.id, cat);

        return cat.id;
      }),
    );
  }

  getCat(id: string): Effect.Effect<Cat, NoSuchElementException> {
    const cat = this.db.get(id);

    return Effect.fromNullable(cat);
  }
}
