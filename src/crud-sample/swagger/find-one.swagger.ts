import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CrudSampleSwaggerEntity } from './crud-sample.swagger';

export const FindOneSwaggerConfig = () =>
	applyDecorators(
		ApiOperation({ summary: 'Find One' }),
		ApiResponse({
			status: 200,
			type: CrudSampleSwaggerEntity,
			description: 'Find One Sample',
		}),
	);
