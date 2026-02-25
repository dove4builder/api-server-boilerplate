import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const ForgotPasswordSchema = z.object({
	username: z.string().min(1),
});

export class ForgotPasswordDto extends createZodDto(ForgotPasswordSchema) {}
