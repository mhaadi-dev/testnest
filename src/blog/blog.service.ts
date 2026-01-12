import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PaginationDto } from '../common';
import { CommentService } from '../comment/comment.service';
import { BlogDao } from './dao/blog.dao';
import { AppLoggerService } from '../common';

@Injectable()
export class BlogService {
  constructor(
    private blogDao: BlogDao,
    @Inject(forwardRef(() => CommentService))
    private commentService: CommentService,
    private logger: AppLoggerService,
  ) {}

  async createBlog(createBlogDto: CreateBlogDto, authorId: string, authorEmail: string) {
    this.logger.log(`Creating blog: ${createBlogDto.title} by ${authorEmail}`, 'BlogService');
    const blog = await this.blogDao.create({
      title: createBlogDto.title,
      content: createBlogDto.content,
      authorId,
      authorEmail,
    });
    this.logger.log(`Blog created successfully: ${blog._id}`, 'BlogService');
    return blog;
  }

  async getAllBlogs(paginationDto: PaginationDto, includeComments: boolean = false) {
    const { page = 1, perPage = 10 } = paginationDto;
    this.logger.log(`Fetching blogs - page: ${page}, perPage: ${perPage}`, 'BlogService');
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([this.blogDao.findAll(skip, perPage), this.blogDao.countAll()]);

    const blogsWithCommentCount = await Promise.all(
      data.map(async (blog) => {
        const commentCount = await this.commentService.getCommentCountByBlogId(blog._id.toString());
        const result: any = {
          ...blog.toJSON(),
          commentCount,
        };

        if (includeComments) {
          const recentComments = await this.commentService.getRecentCommentsByBlogId(blog._id.toString(), 3);
          result.recentComments = recentComments;
        }

        return result;
      }),
    );

    this.logger.log(`Fetched ${blogsWithCommentCount.length} blogs out of ${total}`, 'BlogService');

    return {
      docs: blogsWithCommentCount,
      total,
      page,
      limit: perPage,
      hasNext: skip + data.length < total,
      hasPrevious: page > 1,
    };
  }

  async getBlogById(id: string, includeComments: boolean = false) {
    this.logger.log(`Fetching blog by ID: ${id}`, 'BlogService');
    const blog = await this.blogDao.findById(id);
    if (!blog) {
      this.logger.warn(`Blog not found: ${id}`, 'BlogService');
      throw new NotFoundException('Blog not found');
    }

    const commentCount = await this.commentService.getCommentCountByBlogId(id);

    const result: any = {
      ...blog.toJSON(),
      commentCount,
    };

    if (includeComments) {
      const recentComments = await this.commentService.getRecentCommentsByBlogId(id, 5);
      result.recentComments = recentComments;
    }

    return result;
  }

  async updateBlog(id: string, updateBlogDto: UpdateBlogDto) {
    this.logger.log(`Updating blog: ${id}`, 'BlogService');
    const blog = await this.blogDao.updateById(id, updateBlogDto);
    this.logger.log(`Blog updated successfully: ${id}`, 'BlogService');
    return blog;
  }

  async deleteBlog(id: string) {
    this.logger.log(`Deleting blog: ${id}`, 'BlogService');
    const blog = await this.blogDao.deleteById(id);
    this.logger.log(`Blog deleted successfully: ${id}`, 'BlogService');
    return blog;
  }

  async getBlogsByAuthor(authorId: string) {
    this.logger.log(`Fetching blogs by author: ${authorId}`, 'BlogService');
    return this.blogDao.findByAuthor(authorId);
  }
}
