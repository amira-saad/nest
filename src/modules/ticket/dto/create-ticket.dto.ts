/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsNumber, IsString, MaxLength, Min } from 'class-validator';
import { Ticket } from 'src/common/interface/ticket';
export class CreateProductDto implements Ticket {
  @IsString()
  @MaxLength(20)
  title!: string;

  @IsNumber()
  @Min(0)
  id!: number;

  @IsString()
  description!: string;

  @IsString()
  status!: 'open' | 'in-progress' | 'closed';

  @IsString()
  priority!: 'low' | 'medium' | 'high';
}
