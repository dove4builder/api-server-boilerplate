import {
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Body,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsPublic } from '@src/auth/decorators/is-public';
import { CrudSampleService } from './crud-sample.service';
import { CreateSwaggerConfig } from './swagger/create.swagger';
import { DeleteSwaggerConfig } from './swagger/delete.swagger';
import { FindAllSwaggerConfig } from './swagger/find-all.swagger';
import { FindOneSwaggerConfig } from './swagger/find-one.swagger';
import { UpdateSwaggerConfig } from './swagger/update.swagger';
import { CreateCrudSampleDto } from './dto/request/create-crud-sample.request';
import { UpdateCrudSampleDto } from './dto/request/update-crud-sample.request';

@ApiTags('CRUD Sample')
@Controller('crud-sample')
export class CrudSampleController {
	constructor(private readonly crudSampleService: CrudSampleService) {}

	@IsPublic()
	@Post('/')
	@CreateSwaggerConfig()
	create(@Body() body: CreateCrudSampleDto) {
		return this.crudSampleService.create(body);
	}

	@IsPublic()
	@Get('/')
	@FindAllSwaggerConfig()
	findAll() {
		// 查询全部
		return this.crudSampleService.findAll();
	}

	@Get(':id')
	@FindOneSwaggerConfig()
	findOne(@Param('id') id: string) {
		// 按 id 查询
		return this.crudSampleService.findOne(id);
	}

	@Patch(':id')
	@UpdateSwaggerConfig()
	update(@Param('id') id: string, @Body() body: UpdateCrudSampleDto) {
		return this.crudSampleService.update(id, body);
	}

	@Delete(':id')
	@DeleteSwaggerConfig()
	remove(@Param('id') id: string) {
		// 按 id 删除
		return this.crudSampleService.remove(id);
	}
}
