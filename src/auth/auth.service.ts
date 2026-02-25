import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserService } from '@src/user/user.service';
import { UserRepository } from '@src/user/user.repository';
import { DefaultPayload } from './interfaces/payload.interface';
import {
	JWT_ACCESS_TOKEN_SECRET,
	JWT_FORGOT_PASSWORD_SECRET,
	JWT_REFRESH_TOKEN_SECRET,
} from '@src/configs/env-vars';

@Injectable()
export class AuthService {
	private logger = new Logger(AuthService.name);

	constructor(
		private readonly jwtService: JwtService,
		private readonly userService: UserService,
		private readonly userRepository: UserRepository,
	) {}

	async validateUser(usernameField: string, password: string) {
		// 支持用户名或邮箱登录
		const user = await this.userRepository.findByUsernameOrEmail(usernameField);

		if (user) {
			// 校验密码并返回可序列化字段
			const validatePassword = await bcrypt.compare(password, user.password);
			if (validatePassword) {
				return {
					...user,
					createdAt: user.createdAt.toISOString(),
					updatedAt: user.updatedAt.toISOString(),
				};
			}
		}
		throw new UnauthorizedException({
			message: 'username or password are invalid',
		});
	}

	async giveTokens(payload: DefaultPayload) {
		// 并行签发 access_token 与 refresh_token
		const [access_token, refresh_token] = await Promise.all([
			this.jwtService.sign(payload, {
				expiresIn: '1h',
				secret: JWT_ACCESS_TOKEN_SECRET,
			}),
			this.jwtService.sign(payload, {
				expiresIn: '8h',
				secret: JWT_REFRESH_TOKEN_SECRET,
			}),
		]);
		return {
			access_token,
			refresh_token,
		};
	}

	async forgotPassword(username: string) {
		const user = await this.userRepository.findByUsername(username);
		if (user) {
			// Send an email to user and retrieve a jwt token with the secret for forget password in our .env file
			// in this case I'll send the token right away
			const token = this.jwtService.sign(
				{ ...user, password: undefined },
				{
					expiresIn: '15m',
					secret: JWT_FORGOT_PASSWORD_SECRET,
				},
			);
			return {
				forgot_password_token: token,
			};
		}
		throw new UnauthorizedException({
			message: 'username is invalid',
		});
	}

	async updatePassword(password: string, userId: string) {
		// 哈希新密码后更新用户记录
		const encriptedPassword = await bcrypt.hash(password, 10);
		return await this.userService.updateUserPassword(userId, encriptedPassword);
	}
}
