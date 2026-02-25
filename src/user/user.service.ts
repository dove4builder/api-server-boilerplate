import { Injectable, Logger } from '@nestjs/common';
import { UserResponseDto } from '@user/dto/response/create-user.response';
import * as bcrypt from 'bcryptjs';
import { UserRepository } from './user.repository';

@Injectable()
export class UserService {
	constructor(
		private readonly userRepository: UserRepository,
		private readonly logger: Logger,
	) {}

	async updateUserPassword(userId: string, desiredPassword: string) {
		await this.userRepository.updatePassword(userId, desiredPassword);
		return 'password has been updated successfully!';
	}
	async register(
		username: string,
		email: string,
		password: string,
		firstname: string,
		lastname: string,
	): Promise<UserResponseDto> {
		try {
			const user = await this.userRepository.createUser({
				username,
				email,
				password: await bcrypt.hash(password, 10),
				firstname,
				lastname,
			});
			return {
				...user,
				createdAt: user.createdAt.toISOString(),
				updatedAt: user.updatedAt.toISOString(),
			};
		} catch (error) {
			// 记录异常并向上抛出
			this.logger.error(error);
			throw new Error(error);
		}
	}
}
