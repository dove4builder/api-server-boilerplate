import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const JobIdParamSchema = z.object({
	id: z.string().min(1),
});

export class JobIdParamDto extends createZodDto(JobIdParamSchema) {}
