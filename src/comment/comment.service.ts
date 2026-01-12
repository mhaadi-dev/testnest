import { Injectable, NotFoundException, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { BlogService } from '../blog/blog.service';
import { PaginationDto, AppLoggerService } from '../common';
import { CommentDao } from './dao/comment.dao';

@Injectable()
export class CommentService {
  constructor(
    private commentDao: CommentDao,
    @Inject(forwardRef(() => BlogService))
    private blogService: BlogService,
    private logger: AppLoggerService,
  ) {}

  async createComment(blogId: string, createCommentDto: CreateCommentDto, userId: string, userEmail: string) {
    this.logger.log(`Creating comment on blog ${blogId} by ${userEmail}`, 'CommentService');
    await this.blogService.getBlogById(blogId);

    const comment = await this.commentDao.create({
      blogId,
      userId,
      userEmail,
      commentText: createCommentDto.commentText,
    });
    this.logger.log(`Comment created successfully: ${comment._id}`, 'CommentService');
    return comment;
  }

  async getCommentsByBlogId(blogId: string, paginationDto: PaginationDto) {
    const { page = 1, perPage = 10 } = paginationDto;
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      this.commentDao.findByBlogId(blogId, skip, perPage),
      this.commentDao.countByBlogId(blogId),
    ]);

    return {
      docs: data,
      total,
      page,
      limit: perPage,
      hasNext: skip + data.length < total,
      hasPrevious: page > 1,
    };
  }

  async getCommentById(id: string) {
    const comment = await this.commentDao.findById(id);
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    return comment;
  }

  async updateComment(id: string, updateCommentDto: UpdateCommentDto, userId: string) {
    const comment = await this.getCommentById(id);

    if (comment.userId !== userId) {
      throw new ForbiddenException('You can only update your own comments');
    }

    return this.commentDao.updateById(id, updateCommentDto);
  }

  async deleteComment(id: string, userId: string, userRole: string) {
    const comment = await this.getCommentById(id);

    if (comment.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('You can only delete your own comments');
    }

    return this.commentDao.deleteById(id);
  }

  async getCommentsByUserId(userId: string, paginationDto: PaginationDto) {
    const { page = 1, perPage = 10 } = paginationDto;
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      this.commentDao.findByUserId(userId, skip, perPage),
      this.commentDao.countByUserId(userId),
    ]);

    return {
      docs: data,
      total,
      page,
      limit: perPage,
      hasNext: skip + data.length < total,
      hasPrevious: page > 1,
    };
  }

  async getCommentCountByBlogId(blogId: string): Promise<number> {
    return this.commentDao.countByBlogId(blogId);
  }

  async getRecentCommentsByBlogId(blogId: string, limit: number = 5) {
    return this.commentDao.findRecentByBlogId(blogId, limit);
  }
}
