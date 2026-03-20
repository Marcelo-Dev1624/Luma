import { Test, TestingModule } from '@nestjs/testing';
import { HabitEntriesController } from './habit-entries.controller';

describe('HabitEntriesController', () => {
  let controller: HabitEntriesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HabitEntriesController],
    }).compile();

    controller = module.get<HabitEntriesController>(HabitEntriesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
