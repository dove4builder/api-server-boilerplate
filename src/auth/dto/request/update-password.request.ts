import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const UpdatePasswordSchema = z.object({
	password: z.string().min(1),
});

export class UpdatePasswordDto extends createZodDto(UpdatePasswordSchema) {}
