import { Logger, Module } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';
import { UserController } from './user.controller';

@Module({
	// 用户相关控制器
	controllers: [UserController],
	// 用户服务与依赖
	providers: [UserService, UserRepository, Logger],
	exports: [UserService, UserRepository],
})
export class UserModule {}
