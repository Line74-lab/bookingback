import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';
import { VenueService } from './venue.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { type venueType } from 'src/type';
@Controller('venues')
export class VenueController {
  constructor(private venue: VenueService) {}

  @Post()
  createVenue(
    @Body() data: { name: string; location: string; imageUrl: string },
  ) {
    return this.venue.create(data);
  }

  @Get('one/:id')
  findUnique(@Param('id') id: string) {
    return this.venue.findUnique(id);
  }

  @Get()
  findAll() {
    return this.venue.findAll();
  }

  @Put(':id')
  updateVenue(@Body() body: venueType, @Param('id') id: string) {
    return this.venue.updateVenue(id, body);
  }
  @Delete(':id')
  deleteVenue(@Param('id') id: string) {
    return this.venue.deleteVenue(id);
  }
}
