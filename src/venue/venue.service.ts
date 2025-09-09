import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type venueData = { name: string; location: string; imageUrl: string };

@Injectable()
export class VenueService {
  constructor(private prisma: PrismaService) {}

  create(data: venueData) {
    return this.prisma.venue.create({ data });
  }

  findUnique(id: string) {
    return this.prisma.venue.findUnique({
      where: { id: Number(id) },
      include: {
        services: true,
      },
    });
  }

  findAll() {
    return this.prisma.venue.findMany({
      include: { services: true },
    });
  }

  updateVenue(id: string, data: venueData) {
    return this.prisma.venue.update({
      where: { id: Number(id) },
      data: data,
    });
  }

  deleteVenue(id: string) {
    return this.prisma.venue.delete({
      where: { id: Number(id) },
    });
  }
}
