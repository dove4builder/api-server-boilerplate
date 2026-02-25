import { InjectQueue } from '@nestjs/bull';
import {
	BadRequestException,
	Injectable,
	Logger,
	NotFoundException,
	OnModuleInit,
} from '@nestjs/common';
import type { Job, JobOptions, JobStatus, Queue } from 'bull';
import { APP_QUEUE } from './queue.constants';

type EnqueuePayload = {
	name?: string;
	data?: Record<string, unknown>;
	delay?: number;
	attempts?: number;
	backoff?: number;
	removeOnComplete?: boolean;
	removeOnFail?: boolean;
};

@Injectable()
export class QueueService implements OnModuleInit {
	private readonly logger = new Logger(QueueService.name);

	constructor(@InjectQueue(APP_QUEUE) private readonly queue: Queue) {}

	async onModuleInit() {
		this.logger.log('STARTUP | Message queue starting');
		await this.queue.isReady();
		this.logger.log('STARTUP | Message queue started successfully');
	}

	private buildOptions(payload: EnqueuePayload): JobOptions {
		const options: JobOptions = {};
		if (payload.delay !== undefined) {
			options.delay = payload.delay;
		}
		if (payload.attempts !== undefined) {
			options.attempts = payload.attempts;
		}
		if (payload.backoff !== undefined) {
			options.backoff = { type: 'fixed', delay: payload.backoff };
		}
		if (payload.removeOnComplete !== undefined) {
			options.removeOnComplete = payload.removeOnComplete;
		}
		if (payload.removeOnFail !== undefined) {
			options.removeOnFail = payload.removeOnFail;
		}
		return options;
	}

	async enqueue(payload: EnqueuePayload) {
		const name = payload.name ?? 'default';
		const job = await this.queue.add(name, payload.data ?? {}, this.buildOptions(payload));
		return this.mapJob(job);
	}

	async listJobs(status?: JobStatus, start = 0, end = 20) {
		const types: JobStatus[] = status
			? [status]
			: ['waiting', 'active', 'delayed', 'completed', 'failed', 'paused'];
		const jobs = await this.queue.getJobs(types, start, end);
		return jobs.map((job) => this.mapJob(job));
	}

	async getJob(id: string) {
		const job = await this.queue.getJob(id);
		if (!job) {
			throw new NotFoundException('job not found');
		}
		return this.mapJob(job);
	}

	async retryJob(id: string) {
		const job = await this.queue.getJob(id);
		if (!job) {
			throw new NotFoundException('job not found');
		}
		if (job.attemptsMade === 0) {
			throw new BadRequestException('job has not failed');
		}
		await job.retry();
		return this.mapJob(job);
	}

	async removeJob(id: string) {
		const job = await this.queue.getJob(id);
		if (!job) {
			throw new NotFoundException('job not found');
		}
		await job.remove();
		return { id };
	}

	private mapJob(job: Job) {
		return {
			id: job.id,
			name: job.name,
			data: job.data,
			opts: job.opts,
			progress: job.progress(),
			attemptsMade: job.attemptsMade,
			failedReason: job.failedReason,
			stacktrace: job.stacktrace,
			timestamp: job.timestamp,
			processedOn: job.processedOn,
			finishedOn: job.finishedOn,
			returnvalue: job.returnvalue,
		};
	}
}
