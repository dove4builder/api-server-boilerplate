import {
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class LocalGuard extends AuthGuard('local-strategy') {
	canActivate(context: ExecutionContext) {
		// 委托给 Passport Local 策略
		return super.canActivate(context);
	}

	handleRequest(err, user, info) {
		// 统一处理认证失败
		if (!user || err) {
			throw new UnauthorizedException();
		}
		return user;
	}
}
