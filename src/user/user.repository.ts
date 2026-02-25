import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';

@Injectable()
export class UserRepository {
	constructor(private readonly prisma: PrismaService) {}

	findById(id: string) {
		return this.prisma.user.findFirst({ where: { id } });
	}

	findByUsernameOrEmail(usernameOrEmail: string) {
		return this.prisma.user.findFirst({
			where: {
				OR: [{ email: usernameOrEmail }, { username: usernameOrEmail }],
			},
		});
	}

	findByUsername(username: string) {
		return this.prisma.user.findFirst({ where: { username } });
	}

	createUser(data: {
		username: string;
		email: string;
		password: string;
		firstname: string;
		lastname: string;
	}) {
		return this.prisma.user.create({ data });
	}

	updatePassword(userId: string, password: string) {
		return this.prisma.user.update({
			where: { id: userId },
			data: { password },
		});
	}
}
