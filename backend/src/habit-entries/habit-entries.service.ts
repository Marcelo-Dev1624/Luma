import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HabitEntriesService {
  constructor(private prisma: PrismaService) {}

  async toggle(habitId: number, date: Date) {
    const existing = await this.prisma.habitEntry.findUnique({
      where: {
        habitId_date: {
          habitId,
          date,
        },
      },
    });

    if (existing) {
      return this.prisma.habitEntry.update({
        where: { id: existing.id },
        data: { completed: !existing.completed },
      });
    }

    return this.prisma.habitEntry.create({
      data: {
        habitId,
        date,
        completed: true,
      },
    });
  }
}
