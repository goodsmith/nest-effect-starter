import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';

import { EffectInterceptor } from '@/shared/effect-interceptor';
import { EffectValidationPipe } from '@/shared/validation-pipe';

import { CatModule } from '../cat/cat.module';
import { IndexController } from './index.controller';
import { IndexService } from './index.service';

@Module({
  imports: [CatModule],
  controllers: [IndexController],
  providers: [
    IndexService,
    {
      provide: APP_INTERCEPTOR,
      useClass: EffectInterceptor,
    },
    {
      provide: APP_PIPE,
      useClass: EffectValidationPipe,
    },
  ],
})
export class IndexModule {}
