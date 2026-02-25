import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const EnqueueJobSchema = z.object({
	name: z.string().min(1).max(50).optional(),
	data: z.record(z.string(), z.unknown()).optional(),
	delay: z.number().int().min(0).optional(),
	attempts: z.number().int().min(1).max(10).optional(),
	backoff: z.number().int().min(0).optional(),
	removeOnComplete: z.boolean().optional(),
	removeOnFail: z.boolean().optional(),
});

export class EnqueueJobDto extends createZodDto(EnqueueJobSchema) {}
