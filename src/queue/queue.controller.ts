import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Post,
	Query,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
	CreateQueueJobSwaggerConfig,
	GetQueueJobSwaggerConfig,
	ListQueueJobsSwaggerConfig,
	RemoveQueueJobSwaggerConfig,
	RetryQueueJobSwaggerConfig,
} from './swagger/queue.swagger';
import { QueueService } from './queue.service';
import { EnqueueJobDto } from './dto/request/enqueue-job.request';
import { JobIdParamDto } from './dto/request/job-id.param';
import { ListJobsQueryDto } from './dto/request/list-jobs.query';

@ApiBearerAuth()
@Controller('queues')
export class QueueController {
	constructor(private readonly queueService: QueueService) {}

	@Post('/jobs')
	@CreateQueueJobSwaggerConfig()
	createJob(@Body() body: EnqueueJobDto) {
		return this.queueService.enqueue(body);
	}

	@Get('/jobs')
	@ListQueueJobsSwaggerConfig()
	listJobs(@Query() query: ListJobsQueryDto) {
		return this.queueService.listJobs(query.status, query.start, query.end);
	}

	@Get('/jobs/:id')
	@GetQueueJobSwaggerConfig()
	getJob(@Param() params: JobIdParamDto) {
		return this.queueService.getJob(params.id);
	}

	@Post('/jobs/:id/retry')
	@RetryQueueJobSwaggerConfig()
	retryJob(@Param() params: JobIdParamDto) {
		return this.queueService.retryJob(params.id);
	}

	@Delete('/jobs/:id')
	@RemoveQueueJobSwaggerConfig()
	removeJob(@Param() params: JobIdParamDto) {
		return this.queueService.removeJob(params.id);
	}
}
