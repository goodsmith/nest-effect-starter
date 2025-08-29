import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { Schema } from 'effect';

export class CreateCatDto extends Schema.Class<CreateCatDto>('CatDto')({
  name: Schema.String,
}) {
  @ApiProperty({
    example: 'Whiskers',
    required: true,
  })
  @IsString()
  readonly name!: string;
}
