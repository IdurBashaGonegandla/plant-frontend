import { TestBed } from '@angular/core/testing';
import { PlantAiService } from './plant-ai-service';

describe('PlantAiService', () => {
  let service: PlantAiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlantAiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
