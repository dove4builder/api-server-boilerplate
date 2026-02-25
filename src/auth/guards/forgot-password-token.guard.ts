import { ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';

export class ForgotPasswordTokenGuard extends AuthGuard('fp-strategy') {
	constructor() {
		super();
	}

	canActivate(
		context: ExecutionContext,
	): boolean | Promise<boolean> | Observable<boolean> {
		// 通过找回密码令牌策略校验
		return super.canActivate(context);
	}
}
