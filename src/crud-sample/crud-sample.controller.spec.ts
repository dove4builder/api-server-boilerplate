import { Test, TestingModule } from '@nestjs/testing';
import { CrudSampleController } from './crud-sample.controller';
import { CrudSampleService } from './crud-sample.service';
import { CrudSampleRepository } from './crud-sample.repository';

describe('CrudSampleController', () => {
	let controller: CrudSampleController;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [CrudSampleController],
			providers: [
				CrudSampleService,
				{
					provide: CrudSampleRepository,
					useValue: {},
				},
			],
		}).compile();

		controller = module.get<CrudSampleController>(CrudSampleController);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});
});
