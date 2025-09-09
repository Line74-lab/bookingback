import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { VenueModule } from './venue/venue.module';
import { BookingModule } from './booking/booking.module';
import { ServicesModule } from './services/services.module';

@Module({
  imports: [AuthModule, VenueModule, BookingModule, ServicesModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
