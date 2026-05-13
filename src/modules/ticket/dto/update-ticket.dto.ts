/* eslint-disable @typescript-eslint/no-unsafe-call */
import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-ticket.dto.js';

export class UpdateProduct extends PartialType(CreateProductDto) {}
