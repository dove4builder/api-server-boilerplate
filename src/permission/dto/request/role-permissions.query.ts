import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const RolePermissionsQuerySchema = z.object({
	tenantId: z.string().uuid().optional(),
});

export class RolePermissionsQueryDto extends createZodDto(
	RolePermissionsQuerySchema,
) {}
