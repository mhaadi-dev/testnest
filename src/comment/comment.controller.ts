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
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { AuthGuard, CurrentUser, PaginationDto } from '../common';

@Controller('comment')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post('blog/:blogId')
  @UseGuards(AuthGuard)
  async createComment(
    @Param('blogId') blogId: string,
    @Body() createCommentDto: CreateCommentDto,
    @CurrentUser('globalId') userId: string,
    @CurrentUser('email') userEmail: string,
  ) {
    return this.commentService.createComment(
      blogId,
      createCommentDto,
      userId,
      userEmail,
    );
  }

  @Get('blog/:blogId')
  async getCommentsByBlogId(
    @Param('blogId') blogId: string,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.commentService.getCommentsByBlogId(blogId, paginationDto);
  }

  @Get(':id')
  async getCommentById(@Param('id') id: string) {
    return this.commentService.getCommentById(id);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  async updateComment(
    @Param('id') id: string,
    @Body() updateCommentDto: UpdateCommentDto,
    @CurrentUser('globalId') userId: string,
  ) {
    return this.commentService.updateComment(id, updateCommentDto, userId);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async deleteComment(
    @Param('id') id: string,
    @CurrentUser('globalId') userId: string,
    @CurrentUser('role') userRole: string,
  ) {
    return this.commentService.deleteComment(id, userId, userRole);
  }

  @Get('user/:userId')
  @UseGuards(AuthGuard)
  async getCommentsByUserId(
    @Param('userId') userId: string,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.commentService.getCommentsByUserId(userId, paginationDto);
  }
}
