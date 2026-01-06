import { Body, Controller, Get, Post } from '@nestjs/common';
import { HeaderService } from './header.service';

@Controller('header')
export class HeaderController {
  constructor(private headerService: HeaderService) {}

  @Get()
  async getAllHeader() {
    return this.headerService.getAllHeader();
  }

  @Post()
  async createHeader(@Body() createHeaderDto: { name: string }) {
    return this.headerService.createHeader(createHeaderDto.name);
  }
}
