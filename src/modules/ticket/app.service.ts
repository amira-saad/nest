import { Injectable } from '@nestjs/common';
import { Ticket } from '../../common/interface/ticket';
import { CreateProductDto } from './dto/create-ticket.dto';
import { UpdateProduct } from './dto/update-ticket.dto';
@Injectable()
export class AppService {
  private tickets: Ticket[] = [
    {
      id: 1,
      title: 'Login Bug',
      description: 'User cannot login',
      status: 'open',
      priority: 'high',
    },
    {
      id: 2,
      title: 'UI Issue',
      description: 'Button not aligned',
      status: 'in-progress',
      priority: 'medium',
    },
  ];
  findAll(): Ticket[] {
    return this.tickets;
  }
  findOne(id: number): Ticket | undefined {
    return this.tickets.find((ticket: Ticket) => ticket.id == id);
  }
  create(ticket: CreateProductDto) {
    this.tickets.push(ticket);
    return ticket;
  }
  update(id: number, updatedTicket: UpdateProduct): Ticket | undefined {
    const ticket = this.findOne(id);
    if (ticket) {
      Object.assign(ticket, updatedTicket);
      return ticket;
    }
    return undefined;
  }
  delete(id: number): boolean {
    const index = this.tickets.findIndex((ticket: Ticket) => ticket.id == id);
    if (index !== -1) {
      this.tickets.splice(index, 1);
      return true;
    }
    return false;
  }
}
