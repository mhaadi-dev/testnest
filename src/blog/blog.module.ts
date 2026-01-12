import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Blog, BlogSchema } from './blog.schema';
import { BlogService } from './blog.service';
import { BlogController } from './blog.controller';
import { BlogDao } from './dao/blog.dao';
import { AuthModule } from '../auth/auth.module';
import { CommentModule } from '../comment/comment.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Blog.name, schema: BlogSchema }]),
    AuthModule,
    forwardRef(() => CommentModule),
  ],
  providers: [BlogService, BlogDao],
  controllers: [BlogController],
  exports: [BlogService],
})
export class BlogModule {}
