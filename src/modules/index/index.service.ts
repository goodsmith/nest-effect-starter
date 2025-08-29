import { Injectable } from '@nestjs/common';
import { Effect } from 'effect';

import { ApiStatus } from './index.type';

@Injectable()
export class IndexService {
  checkHealth(): Effect.Effect<ApiStatus> {
    return Effect.succeed({
      status: true,
      timestamp: new Date().toUTCString(),
    });
  }
}
