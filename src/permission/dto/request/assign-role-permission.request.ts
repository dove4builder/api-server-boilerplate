import { Role } from '@prisma/client';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const AssignRolePermissionSchema = z.object({
	role: z.nativeEnum(Role),
	permissionId: z.string().uuid(),
	tenantId: z.string().uuid().optional(),
});

export class AssignRolePermissionDto extends createZodDto(
	AssignRolePermissionSchema,
) {}
