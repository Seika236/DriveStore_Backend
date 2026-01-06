import { Body, Controller, Get, Post } from '@nestjs/common';
import { TransportService } from './transport.service';

@Controller('transport')
export class TransportController {
  constructor(private transportService: TransportService) {}

  @Get()
  async getAllTransports() {
    return this.transportService.getAllTransports();
  }

  @Post()
  async createTransport(@Body() createTransportDto: { name: string }) {
    return this.transportService.createTransport(createTransportDto.name);
  }
}
