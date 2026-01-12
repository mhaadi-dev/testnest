import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../common';

export class BlogQueryDto extends PaginationDto {
  @IsOptional()
  @IsString()
  includeComments?: string;
}
