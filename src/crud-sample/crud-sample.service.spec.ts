import { Test, TestingModule } from '@nestjs/testing';
import { CrudSampleService } from './crud-sample.service';
import { CrudSampleRepository } from './crud-sample.repository';

describe('CrudSampleService', () => {
	let service: CrudSampleService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				CrudSampleService,
				{
					provide: CrudSampleRepository,
					useValue: {},
				},
			],
		}).compile();

		service = module.get<CrudSampleService>(CrudSampleService);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});
});
