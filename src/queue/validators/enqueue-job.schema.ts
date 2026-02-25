import * as Joi from 'joi';

export const EnqueueJobSchema = Joi.object({
	name: Joi.string().min(1).max(50).optional(),
	data: Joi.object().optional(),
	delay: Joi.number().integer().min(0).optional(),
	attempts: Joi.number().integer().min(1).max(10).optional(),
	backoff: Joi.number().integer().min(0).optional(),
	removeOnComplete: Joi.boolean().optional(),
	removeOnFail: Joi.boolean().optional(),
});
