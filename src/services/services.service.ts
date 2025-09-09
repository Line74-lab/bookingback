import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Service } from 'src/type';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  create(body: Service) {
    return this.prisma.service.create({
      data: body,
    });
  }

  findAll() {
    return this.prisma.service.findMany();
  }
  findUnique(id) {}
  update(id, data) {}
  delete(id: string) {
    return this.prisma.service.delete({
      where: { id: Number(id) },
    });
  }
}
