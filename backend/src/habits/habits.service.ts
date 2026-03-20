import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HabitsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, data: { name: string; icon?: string; frequency: string }) {
    return this.prisma.habit.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.habit.findMany({
      where: { userId },
    });
  }
}
