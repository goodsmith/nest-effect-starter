import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Effect } from 'effect';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class EffectInterceptor implements NestInterceptor {
  intercept(
    _: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<unknown> | Promise<Observable<unknown>> {
    return next
      .handle()
      .pipe(map((data: Effect.Effect<unknown>) => Effect.runPromise(data)));
  }
}
