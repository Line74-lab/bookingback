import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BookingService } from './booking.service';

@Controller('bookings')
export class BookingController {
  constructor(private booking: BookingService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(
    @Body()
    body: {
      serviceId: number;
      startTime: string;
      notes?: string;
    },
    @Request() req,
  ) {
    return this.booking.create(
      req.user.userId,
      body.serviceId,
      new Date(body.startTime),
      body.notes,
    );
  }
}
//   @UseGuards(AuthGuard('jwt'))
//   @Get('me')
//   myBookings(@Request() req) {
//     return this.booking.findForUser(req.user.userId);
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Get()
//   allBookings() {
//     return this.booking.findAllForAdmin();
//   }

//   @UseGuards(AuthGuard('jwt'))
//   @Patch(':id/status')
//   updateStatus(
//     @Param('id') id: string,
//     @Body()
//     body: { status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' },
//   ) {
//     return this.booking.updateStatus(Number(id), body.status);
//   }
// }
