import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Effect } from 'effect';

import { IndexService } from './index.service';
import { ApiStatus, ApiStatusType } from './index.type';

@Controller()
export class IndexController {
  constructor(private readonly indexService: IndexService) {}

  @Get()
  @ApiOperation({ summary: 'Check API health' })
  @ApiResponse({
    status: 200,
    description: 'API is healthy',
    type: ApiStatusType,
  })
  checkHealth(): Effect.Effect<ApiStatus> {
    return this.indexService.checkHealth();
  }
}
