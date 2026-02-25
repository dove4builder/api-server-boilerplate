import { ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';

export class RefreshTokenGuard extends AuthGuard('rt-strategy') {
	constructor() {
		super();
	}

	canActivate(
		context: ExecutionContext,
	): boolean | Promise<boolean> | Observable<boolean> {
		// 通过 refresh-token 策略校验
		return super.canActivate(context);
	}
}
