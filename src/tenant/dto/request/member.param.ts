import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const MemberParamSchema = z.object({
	tenantId: z.string().uuid(),
	userId: z.string().uuid(),
});

export class MemberParamDto extends createZodDto(MemberParamSchema) {}
