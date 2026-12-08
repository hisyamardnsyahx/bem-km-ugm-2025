import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class QueryDto {
  @ApiPropertyOptional()
  search: string = '';
  @ApiPropertyOptional()
  @Type(() => Number)
  page: number = 1;
  @ApiPropertyOptional()
  @Type(() => Number)
  limit: number = 30;
}
