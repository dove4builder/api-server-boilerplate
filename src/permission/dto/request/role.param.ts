import { Role } from '@prisma/client';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const RoleParamSchema = z.object({
	role: z.nativeEnum(Role),
});

export class RoleParamDto extends createZodDto(RoleParamSchema) {}
