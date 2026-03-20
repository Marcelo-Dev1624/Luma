import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { HabitsService } from './habits.service';

@UseGuards(AuthGuard('jwt'))
@Controller('habits')
export class HabitsController {
  constructor(private habitsService: HabitsService) {}

  @Post()
  create(@Req() req, @Body() body: { name: string; icon?: string; frequency: string }) {
    return this.habitsService.create(req.user.userId, body);
  }

  @Get()
  findAll(@Req() req) {
    return this.habitsService.findAll(req.user.userId);
  }
}
