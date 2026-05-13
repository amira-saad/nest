import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from './app.service';
import * as userSchemaSchema from '../../common/schemas/userSchema.schema';
import { GeneralSchemaPipe } from '../../pipes/mycustompipe.pipe';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(
    @Body(new GeneralSchemaPipe(userSchemaSchema.UserSchema))
    body: userSchemaSchema.UserType,
  ) {
    const user = this.userService.create(body);

    return {
      message: 'user created',
      user,
    };
  }
}
