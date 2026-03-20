import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { HabitEntriesService } from './habit-entries.service';

@UseGuards(AuthGuard('jwt'))
@Controller('habit-entries')
export class HabitEntriesController {
  constructor(private service: HabitEntriesService) {}

  @Post('toggle')
  toggle(@Body() body: { habitId: number; date: string }) {
    return this.service.toggle(body.habitId, new Date(body.date));
  }
}
