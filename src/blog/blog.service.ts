import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PaginationDto } from '../common';
import { CommentService } from '../comment/comment.service';
import { BlogDao } from './dao/blog.dao';

@Injectable()
export class BlogService {
  constructor(
    private blogDao: BlogDao,
    @Inject(forwardRef(() => CommentService))
    private commentService: CommentService,
  ) {}

  async createBlog(createBlogDto: CreateBlogDto, authorId: string, authorEmail: string) {
    return this.blogDao.create({
      title: createBlogDto.title,
      content: createBlogDto.content,
      authorId,
      authorEmail,
    });
  }

  async getAllBlogs(paginationDto: PaginationDto, includeComments: boolean = false) {
    const { page = 1, perPage = 10 } = paginationDto;
    const skip = (page - 1) * perPage;

    const [data, total] = await Promise.all([
      this.blogDao.findAll(skip, perPage),
      this.blogDao.countAll(),
    ]);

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
    const blog = await this.blogDao.findById(id);
    if (!blog) {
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
    return this.blogDao.updateById(id, updateBlogDto);
  }

  async deleteBlog(id: string) {
    return this.blogDao.deleteById(id);
  }

  async getBlogsByAuthor(authorId: string) {
    return this.blogDao.findByAuthor(authorId);
  }
}
