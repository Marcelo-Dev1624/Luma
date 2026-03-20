import { Module } from '@nestjs/common';
import { HabitEntriesService } from './habit-entries.service';
import { HabitEntriesController } from './habit-entries.controller';

@Module({
  providers: [HabitEntriesService],
  controllers: [HabitEntriesController]
})
export class HabitEntriesModule {}
