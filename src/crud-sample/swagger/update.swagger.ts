import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CrudSampleSwaggerEntity } from './crud-sample.swagger';

export const UpdateSwaggerConfig = () =>
	applyDecorators(
		ApiOperation({ summary: 'Update' }),
		ApiResponse({
			status: 200,
			type: CrudSampleSwaggerEntity,
			description: 'Update Sample',
		}),
	);
