import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from '../prisma/prisma.module';
import { HabitsModule } from './habits/habits.module';
import { HabitEntriesModule } from './habit-entries/habit-entries.module';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    PrismaModule,
    HabitsModule,
    HabitEntriesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
