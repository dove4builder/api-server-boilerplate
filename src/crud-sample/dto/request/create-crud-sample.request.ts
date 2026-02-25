import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const CreateCrudSampleSchema = z.object({
	testField1: z.string().min(1),
	testField2: z.number(),
	testField3: z.boolean(),
});

export class CreateCrudSampleDto extends createZodDto(CreateCrudSampleSchema) {}
