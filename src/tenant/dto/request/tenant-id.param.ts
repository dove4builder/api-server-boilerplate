import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const TenantIdParamSchema = z.object({
	tenantId: z.string().uuid(),
});

export class TenantIdParamDto extends createZodDto(TenantIdParamSchema) {}
