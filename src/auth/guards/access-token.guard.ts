import { ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';
import { IS_PUBLIC } from '../decorators/is-public';
import { ROLE } from '../decorators/roles';
import { Role } from '@src/enum/role';

@Injectable()
export class AccessTokenGuard extends AuthGuard('token-strategy') {
	constructor(private reflector: Reflector) {
		super();
	}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		// 标记为公开路由则跳过鉴权
		const isPublic = this.reflector.get(IS_PUBLIC, context.getHandler());
		if (isPublic) {
			return true;
		}

		// 先执行 JWT 认证
		const isAuthenticated = await super.canActivate(context);

		if (!isAuthenticated) {
			return false;
		}

		const { user } = context.switchToHttp().getRequest();

		// 读取路由所需角色
		const requiredRoles = this.reflector.get<Role[]>(
			ROLE,
			context.getHandler(),
		);

		if (!requiredRoles || requiredRoles.length === 0) {
			return true;
		}

		// 无角色限制直接放行
		const hasRole = requiredRoles.includes(user.role);

		return hasRole;
	}
}
