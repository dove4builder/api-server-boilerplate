import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiProperty, ApiResponse, ApiTags } from '@nestjs/swagger';

export class QueueJobSwaggerEntity {
	@ApiProperty({ description: 'Job id' })
	id: string | number;

	@ApiProperty({ description: 'Job name' })
	name: string;

	@ApiProperty({ description: 'Job payload' })
	data: Record<string, unknown>;

	@ApiProperty({ description: 'Job options' })
	opts: Record<string, unknown>;

	@ApiProperty({ description: 'Progress value' })
	progress: number | object;

	@ApiProperty({ description: 'Attempts made' })
	attemptsMade: number;

	@ApiProperty({ description: 'Failed reason', required: false })
	failedReason?: string;

	@ApiProperty({ description: 'Stacktrace', required: false })
	stacktrace?: string[];

	@ApiProperty({ description: 'Created timestamp' })
	timestamp: number;

	@ApiProperty({ description: 'Processed timestamp', required: false })
	processedOn?: number;

	@ApiProperty({ description: 'Finished timestamp', required: false })
	finishedOn?: number;

	@ApiProperty({ description: 'Return value', required: false })
	returnvalue?: unknown;
}

export const CreateQueueJobSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Queue'),
		ApiOperation({ summary: 'Enqueue job' }),
		ApiResponse({
			status: 200,
			type: QueueJobSwaggerEntity,
			description: 'Enqueue job',
		}),
	);

export const ListQueueJobsSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Queue'),
		ApiOperation({ summary: 'List jobs' }),
		ApiResponse({
			status: 200,
			type: QueueJobSwaggerEntity,
			isArray: true,
			description: 'List jobs',
		}),
	);

export const GetQueueJobSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Queue'),
		ApiOperation({ summary: 'Get job detail' }),
		ApiResponse({
			status: 200,
			type: QueueJobSwaggerEntity,
			description: 'Get job detail',
		}),
	);

export const RetryQueueJobSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Queue'),
		ApiOperation({ summary: 'Retry job' }),
		ApiResponse({
			status: 200,
			type: QueueJobSwaggerEntity,
			description: 'Retry job',
		}),
	);

export const RemoveQueueJobSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Queue'),
		ApiOperation({ summary: 'Remove job' }),
		ApiResponse({
			status: 200,
			type: QueueJobSwaggerEntity,
			description: 'Remove job',
		}),
	);
