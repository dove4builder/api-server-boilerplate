import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CrudSampleSwaggerEntity } from './crud-sample.swagger';

export const FindAllSwaggerConfig = () =>
	applyDecorators(
		ApiOperation({ summary: 'Find All' }),
		ApiResponse({
			status: 200,
			type: CrudSampleSwaggerEntity,
			description: 'Find All Sample',
		}),
	);
