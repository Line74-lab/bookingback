import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: number,
    serviceId: number,
    startTime: Date,
    notes?: string,
  ) {
    // Fetch service (need duration + price)
    const service = await this.prisma.service.findUnique({
      where: { id: Number(serviceId) },
    });

    if (!service) {
      throw new BadRequestException('Service not found');
    }

    // ✅ calculate endTime using service duration (minutes → ms)
    const endTime = new Date(
      startTime.getTime() + service.duration * 60 * 1000,
    );
    // ✅ check for overlapping bookings
    const overlapping = await this.prisma.booking.findFirst({
      where: {
        serviceId: Number(serviceId),
        userId: Number(userId),
        startTime: { lt: endTime }, // starts before this booking ends
        endTime: { gt: startTime }, // ends after this booking starts
      },
    });

    if (overlapping) {
      throw new BadRequestException('This time slot is already booked');
    }

    // ✅ calculate total price (price is per hour, duration in minutes)
    const durationHours = service.duration / 60;
    const totalPrice = service.price * durationHours;

    // ✅ create booking
    return this.prisma.booking.create({
      data: {
        userId,
        serviceId: Number(serviceId),
        startTime,
        endTime,
        notes,
        totalPrice,
        status: 'PENDING',
      },
      include: {
        service: { include: { venue: true } },
      },
    });
  }
}
