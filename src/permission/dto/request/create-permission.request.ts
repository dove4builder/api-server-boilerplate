import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const CreatePermissionSchema = z.object({
	resource: z.string().min(2).max(100),
	action: z.string().min(2).max(100),
});

export class CreatePermissionDto extends createZodDto(CreatePermissionSchema) {}
