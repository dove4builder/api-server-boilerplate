import { Role } from '@prisma/client';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const AddTenantMemberSchema = z.object({
	userId: z.string().uuid(),
	role: z.nativeEnum(Role),
});

export class AddTenantMemberDto extends createZodDto(AddTenantMemberSchema) {}
