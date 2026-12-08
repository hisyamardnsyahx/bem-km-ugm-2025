import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Department, PostType } from '@prisma/client';
import { Type } from 'class-transformer';
import { QueryDto } from 'src/common/dto/query.dto';

export class PostQueryDto extends QueryDto {
  @ApiPropertyOptional({ enum: PostType, default: PostType.KEGIATAN })
  type?: PostType;
  @ApiPropertyOptional({ enum: Department, default: Department.LITBANG })
  department?: Department;
}

export class CreatePostDto {
  @ApiProperty({ enum: PostType })
  type: PostType;
  @ApiProperty()
  title: string;
  @ApiProperty()
  description: string;
  @ApiPropertyOptional({ format: 'date-time' })
  @Type(() => Date)
  date?: Date;
  @ApiProperty({ type: 'array', items: { type: 'string' } })
  images: string[] = [];
}

export class PostDto extends CreatePostDto {
  @ApiProperty()
  id: string;
  @ApiProperty({ format: 'date-time' })
  createdAt: Date;
  @ApiProperty({ format: 'date-time' })
  updatedAt: Date;
}

export class PostListDto {
  @ApiProperty()
  status: string;
  @ApiProperty({ type: 'array' })
  posts: PostDto[];
}
