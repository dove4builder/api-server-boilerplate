import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const CreateTenantSchema = z.object({
	name: z.string().min(2).max(100),
});

export class CreateTenantDto extends createZodDto(CreateTenantSchema) {}
