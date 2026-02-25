import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserFromJwt, UserPayload } from '../interfaces/token.interfaces';
import { JWT_REFRESH_TOKEN_SECRET } from '@src/configs/env-vars';

export class RefreshTokenStrategy extends PassportStrategy(
	Strategy,
	'rt-strategy',
) {
	constructor() {
		super({
			// 从 Authorization: Bearer <token> 提取 refresh_token
			jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
			ignoreExpiration: false,
			// 使用 refresh token 密钥校验
			secretOrKey: JWT_REFRESH_TOKEN_SECRET,
		});
	}

	async validate(payload: UserPayload): Promise<UserFromJwt> {
		// 仅返回刷新所需的最小字段
		return {
			id: payload.sub,
			username: payload.username,
		};
	}
}
