import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { BlogService } from './blog.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { BlogQueryDto } from './dto/blog-query.dto';
import { AuthGuard, RolesGuard, Roles, Role, CurrentUser } from '../common';

@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}
  @Get()
  async getAllBlogs(@Query() blogQueryDto: BlogQueryDto) {
    return this.blogService.getAllBlogs(
      blogQueryDto,
      blogQueryDto.includeComments === 'true',
    );
  }

  @Get(':id')
  async getBlogById(
    @Param('id') id: string,
    @Query() blogQueryDto: BlogQueryDto,
  ) {
    return this.blogService.getBlogById(
      id,
      blogQueryDto.includeComments === 'true',
    );
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async createBlog(
    @Body() createBlogDto: CreateBlogDto,
    @CurrentUser('globalId') authorId: string,
    @CurrentUser('email') authorEmail: string,
  ) {
    return this.blogService.createBlog(createBlogDto, authorId, authorEmail);
  }

  @Put(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async updateBlog(
    @Param('id') id: string,
    @Body() updateBlogDto: UpdateBlogDto,
  ) {
    return this.blogService.updateBlog(id, updateBlogDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async deleteBlog(@Param('id') id: string) {
    return this.blogService.deleteBlog(id);
  }
}
