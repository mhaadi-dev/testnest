import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CommentController } from './comment.controller';
import { CommentService } from './comment.service';
import { CommentDao } from './dao/comment.dao';
import { Comment, CommentSchema } from './comment.schema';
import { BlogModule } from '../blog/blog.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Comment.name, schema: CommentSchema }]),
    forwardRef(() => BlogModule),
    AuthModule,
  ],
  controllers: [CommentController],
  providers: [CommentService, CommentDao],
  exports: [CommentService],
})
export class CommentModule {}
