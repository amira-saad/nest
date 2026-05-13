import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private UserModel: Model<User>) {}

  async create(userData: Partial<User>) {
    try {
      return await this.UserModel.create(userData);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new ConflictException('Something went wrong');
    }
  }

  async findByEmail(email: string) {
    return this.UserModel.findOne({ email });
  }
}
