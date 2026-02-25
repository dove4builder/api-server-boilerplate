import * as Joi from 'joi';

export const ListJobsSchema = Joi.object({
	status: Joi.string()
		.valid('waiting', 'active', 'delayed', 'completed', 'failed', 'paused')
		.optional(),
	start: Joi.number().integer().min(0).optional(),
	end: Joi.number().integer().min(0).optional(),
});
