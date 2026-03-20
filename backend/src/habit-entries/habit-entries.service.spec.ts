import { Test, TestingModule } from '@nestjs/testing';
import { HabitEntriesService } from './habit-entries.service';

describe('HabitEntriesService', () => {
  let service: HabitEntriesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HabitEntriesService],
    }).compile();

    service = module.get<HabitEntriesService>(HabitEntriesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
