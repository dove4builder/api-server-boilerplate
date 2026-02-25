import {
	BadRequestException,
	CanActivate,
	ExecutionContext,
	Logger,
} from '@nestjs/common';
import { Request } from 'express';
import { Schema, ValidationOptions } from 'joi';
import { Observable } from 'rxjs';

type HttpTypes = 'body' | 'query' | 'params';

export class Validator implements CanActivate {
	private logger = new Logger(Validator.name);
	private config: ValidationOptions = {
		// 收集所有校验错误
		abortEarly: false,
	};

	constructor(
		private schema: Schema,
		private type: HttpTypes,
	) {}

	canActivate(
		context: ExecutionContext,
	): boolean | Promise<boolean> | Observable<boolean> {
		// 按请求位置选择校验方式
		const req = context.switchToHttp().getRequest();
		if (this.type == 'body') {
			return this.validateBody(req);
		}
		if (this.type == 'params') {
			return this.validateParams(req);
		}
		if (this.type == 'query') {
			return this.validateQuery(req);
		}
		return false;
	}

	validateBody(req: Request) {
		// 校验 body 并抛出 400 错误
		const validation = this.schema.validate(req.body, this.config);
		if (validation?.error) {
			throw new BadRequestException(validation.error.message);
		}
		return true;
	}

	validateParams(req: Request) {
		// 校验 params 并抛出 400 错误
		const validation = this.schema.validate(req.params, this.config);
		if (validation?.error) {
			throw new BadRequestException(validation.error.message);
		}
		return true;
	}

	validateQuery(req: Request) {
		// 校验 query 并抛出 400 错误
		const validation = this.schema.validate(req.query, this.config);
		if (validation?.error) {
			throw new BadRequestException(validation.error.message);
		}
		return true;
	}
}
