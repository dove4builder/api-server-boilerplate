import { z } from 'zod';

const envSchema = z.object({
	PORT: z.coerce.number().int().positive().default(3333),
	PORT_DATABASE: z.coerce.number().int().positive().optional(),
	PG_USER: z.string().min(1).optional(),
	PG_PASSWORD: z.string().min(1).optional(),
	PG_DATABASE_NAME: z.string().min(1).optional(),
	JWT_ACCESS_TOKEN_SECRET: z.string().min(1),
	JWT_REFRESH_TOKEN_SECRET: z.string().min(1),
	JWT_FORGOT_PASSWORD_SECRET: z.string().min(1),
	DATABASE_URL: z.string().min(1).optional(),
	REDIS_HOST: z.string().min(1).optional(),
	REDIS_PORT: z.coerce.number().int().positive().optional(),
	REDIS_PASSWORD: z.string().optional(),
	REDIS_DB: z.coerce.number().int().min(0).optional(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
	const message = parsedEnv.error.issues
		.map((issue) => `${issue.path.join('.')}: ${issue.message}`)
		.join('; ');
	throw new Error(`Invalid environment variables: ${message}`);
}

export const env = parsedEnv.data;

export const {
	PORT,
	PORT_DATABASE,
	PG_USER,
	PG_PASSWORD,
	PG_DATABASE_NAME,
	JWT_ACCESS_TOKEN_SECRET,
	JWT_REFRESH_TOKEN_SECRET,
	JWT_FORGOT_PASSWORD_SECRET,
	DATABASE_URL,
	REDIS_HOST,
	REDIS_PORT,
	REDIS_PASSWORD,
	REDIS_DB,
} = env;
