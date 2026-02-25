import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateCrudSample } from './interfaces/create-crud-sample.interface';
import { UpdateCrudSample } from './interfaces/update-crud-sample.interface';
import { CrudSampleRepository } from './crud-sample.repository';

@Injectable()
export class CrudSampleService {
	constructor(private readonly crudSampleRepository: CrudSampleRepository) {}

	async verifyIfCrudSampleIdExist(id: string) {
		const crudSampleIdExist = await this.crudSampleRepository.findById(id);
		if (!crudSampleIdExist) {
			throw new BadRequestException('id not found');
		}
	}

	async create(data: CreateCrudSample) {
		return await this.crudSampleRepository.create(data);
	}

	async findAll() {
		return await this.crudSampleRepository.findAll();
	}

	async findOne(id: string) {
		await this.verifyIfCrudSampleIdExist(id);
		return await this.crudSampleRepository.findById(id);
	}

	async update(id: string, data: UpdateCrudSample) {
		await this.verifyIfCrudSampleIdExist(id);
		return await this.crudSampleRepository.update(id, data);
	}

	async remove(id: string) {
		await this.verifyIfCrudSampleIdExist(id);
		return await this.crudSampleRepository.remove(id);
	}
}
