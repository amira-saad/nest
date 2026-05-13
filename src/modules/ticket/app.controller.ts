import {
  Controller,
  Get,
  Param,
  Put,
  Body,
  Delete,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AppService } from 'src/modules/ticket/app.service';
import { CreateProductDto } from './dto/create-ticket.dto';
import { UpdateProduct } from './dto/update-ticket.dto';
import { UserRole } from '../user/schemas/user.schema';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { AuthGuard } from 'src/common/guards/auth/auth.guard';
import { RolesGuard } from 'src/common/guards/auth/roles.guard';
import { TransformInterceptor } from 'src/common/interceptors/transform.interceptor';

@Controller('tickets')
export class AppController {
  constructor(private appservice: AppService) {}

  @Get()
  @UseInterceptors(TransformInterceptor)
  findAll() {
    return this.appservice.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.appservice.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  create(@Body() ticket: CreateProductDto) {
    return {
      message: 'created successful',
      data: this.appservice.create(ticket),
    };
  }
  @Put(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: number, @Body() updatedTicket: UpdateProduct) {
    return this.appservice.update(id, updatedTicket);
  }
  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  delete(@Param('id') id: number) {
    return this.appservice.delete(id);
  }
}
