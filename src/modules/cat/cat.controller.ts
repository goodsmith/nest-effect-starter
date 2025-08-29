import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Effect } from 'effect';
import { NoSuchElementException } from 'effect/Cause';
import { ParseError } from 'effect/ParseResult';

import { CreateCatDto } from './cat.dto';
import { CatService } from './cat.service';
import { type Cat, CatType } from './cat.type';

@ApiTags('cats')
@Controller('cats')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Get()
  @ApiOperation({ summary: 'Get all cats' })
  @ApiResponse({
    status: 200,
    description: 'List of all cats',
    type: CatType,
    isArray: true,
  })
  getCats(): Effect.Effect<Cat[]> {
    return this.catService.getCats();
  }

  @Post()
  @ApiOperation({ summary: 'Create cat' })
  @ApiResponse({ status: 201, description: 'Cat created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid cat data' })
  createCat(@Body() catDto: CreateCatDto): Effect.Effect<string, ParseError> {
    return this.catService.createCat(catDto.name);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get cat details' })
  @ApiResponse({ status: 200, description: 'Cat details' })
  @ApiResponse({ status: 404, description: 'Cat not found', type: CatType })
  getCat(@Param('id') id: string): Effect.Effect<Cat, NoSuchElementException> {
    return this.catService.getCat(id);
  }
}
