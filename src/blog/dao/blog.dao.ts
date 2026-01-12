import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Blog } from '../blog.schema';
import { CreateBlogDto } from '../dto/create-blog.dto';
import { UpdateBlogDto } from '../dto/update-blog.dto';

@Injectable()
export class BlogDao {
  constructor(@InjectModel(Blog.name) private blogModel: Model<Blog>) {}

  async create(data: Partial<Blog>) {
    const newBlog = new this.blogModel(data);
    return newBlog.save();
  }

  async findAll(skip: number, limit: number) {
    return this.blogModel.find().skip(skip).limit(limit).sort({ createdAt: -1 }).exec();
  }

  async findById(id: string) {
    return this.blogModel.findById(id).exec();
  }

  async updateById(id: string, updateData: UpdateBlogDto) {
    return this.blogModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  async deleteById(id: string) {
    return this.blogModel.findByIdAndDelete(id).exec();
  }

  async countAll() {
    return this.blogModel.countDocuments().exec();
  }

  async findByAuthor(authorId: string) {
    return this.blogModel.find({ authorId }).exec();
  }
}
