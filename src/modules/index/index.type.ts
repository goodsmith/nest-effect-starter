import { ApiProperty } from '@nestjs/swagger';
import { Schema } from 'effect';

const _ApiStatus = Schema.Struct({
  status: Schema.Boolean,
  timestamp: Schema.String,
});

export type ApiStatus = Schema.Schema.Type<typeof _ApiStatus>;

export const ApiStatus: Schema.Schema<ApiStatus> = _ApiStatus;

export class ApiStatusType {
  @ApiProperty({ example: true, description: 'Indicates if the API is up' })
  status!: boolean;

  @ApiProperty({
    example: '2023-01-01T00:00:00Z',
    description: 'The timestamp of the status check',
  })
  timestamp!: string;
}
