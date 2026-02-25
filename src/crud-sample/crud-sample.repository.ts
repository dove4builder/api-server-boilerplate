import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';
import { CreateCrudSample } from './interfaces/create-crud-sample.interface';
import { UpdateCrudSample } from './interfaces/update-crud-sample.interface';

@Injectable()
export class CrudSampleRepository {
	constructor(private readonly prisma: PrismaService) {}

	findById(id: string) {
		return this.prisma.crudSample.findFirst({ where: { id } });
	}

	create(data: CreateCrudSample) {
		return this.prisma.crudSample.create({ data });
	}

	findAll() {
		return this.prisma.crudSample.findMany();
	}

	update(id: string, data: UpdateCrudSample) {
		return this.prisma.crudSample.update({ where: { id }, data });
	}

	remove(id: string) {
		return this.prisma.crudSample.delete({ where: { id } });
	}
}
