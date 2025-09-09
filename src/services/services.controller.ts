import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ServicesService } from './services.service';
import type { Service } from 'src/type';

@Controller('services')
export class ServicesController {
  constructor(private service: ServicesService) {}

  @Post()
  create(@Body() body: Service) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('one/:id')
  findUnique(@Param('id') id: string) {
    return this.service.findUnique(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
