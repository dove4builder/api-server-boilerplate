import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const ListJobsQuerySchema = z.object({
	status: z
		.enum(['waiting', 'active', 'delayed', 'completed', 'failed', 'paused'])
		.optional(),
	start: z.coerce.number().int().min(0).optional(),
	end: z.coerce.number().int().min(0).optional(),
});

export class ListJobsQueryDto extends createZodDto(ListJobsQuerySchema) {}
