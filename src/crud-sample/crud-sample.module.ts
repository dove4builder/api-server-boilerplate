import { Module } from '@nestjs/common';
import { CrudSampleController } from './crud-sample.controller';
import { CrudSampleRepository } from './crud-sample.repository';
import { CrudSampleService } from './crud-sample.service';

@Module({
	controllers: [CrudSampleController],
	providers: [CrudSampleService, CrudSampleRepository],
})
export class CrudSampleModule {}
