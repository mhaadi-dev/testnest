import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comment } from '../comment.schema';
import { UpdateCommentDto } from '../dto/update-comment.dto';

@Injectable()
export class CommentDao {
  constructor(@InjectModel(Comment.name) private commentModel: Model<Comment>) {}

  async create(data: Partial<Comment>) {
    const newComment = new this.commentModel(data);
    return newComment.save();
  }

  async findByBlogId(blogId: string, skip: number, limit: number) {
    return this.commentModel
      .find({ blogId })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .exec();
  }

  async findRecentByBlogId(blogId: string, limit: number) {
    return this.commentModel
      .find({ blogId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();
  }

  async findById(id: string) {
    return this.commentModel.findById(id).exec();
  }

  async updateById(id: string, updateData: UpdateCommentDto) {
    return this.commentModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  async deleteById(id: string) {
    return this.commentModel.findByIdAndDelete(id).exec();
  }

  async findByUserId(userId: string, skip: number, limit: number) {
    return this.commentModel
      .find({ userId })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .exec();
  }

  async countByBlogId(blogId: string) {
    return this.commentModel.countDocuments({ blogId }).exec();
  }

  async countByUserId(userId: string) {
    return this.commentModel.countDocuments({ userId }).exec();
  }
}
