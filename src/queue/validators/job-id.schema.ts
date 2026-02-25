import * as Joi from 'joi';

export const JobIdSchema = Joi.object({
	id: Joi.string().required(),
});
