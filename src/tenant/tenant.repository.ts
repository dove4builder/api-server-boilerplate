import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '@src/prisma/prisma.service';

@Injectable()
export class TenantRepository {
	constructor(private readonly prisma: PrismaService) {}

	findTenantByName(name: string) {
		return this.prisma.tenant.findFirst({ where: { name } });
	}

	createTenantWithOwner(name: string, ownerId: string, role: Role) {
		return this.prisma.$transaction(async (tx) => {
			const tenant = await tx.tenant.create({ data: { name } });
			await tx.userTenant.create({
				data: { userId: ownerId, tenantId: tenant.id, role },
			});
			return tenant;
		});
	}

	listTenantsByUser(userId: string) {
		return this.prisma.userTenant.findMany({
			where: { userId },
			include: { tenant: true },
		});
	}

	listMembersByTenant(tenantId: string) {
		return this.prisma.userTenant.findMany({
			where: { tenantId },
			include: { user: true },
		});
	}

	findTenantById(tenantId: string) {
		return this.prisma.tenant.findFirst({ where: { id: tenantId } });
	}

	findUserById(userId: string) {
		return this.prisma.user.findFirst({ where: { id: userId } });
	}

	findUserTenant(userId: string, tenantId: string) {
		return this.prisma.userTenant.findUnique({
			where: { userId_tenantId: { userId, tenantId } },
		});
	}

	addUserToTenant(tenantId: string, userId: string, role: Role) {
		return this.prisma.userTenant.create({
			data: { userId, tenantId, role },
		});
	}

	removeUserFromTenant(tenantId: string, userId: string) {
		return this.prisma.userTenant.delete({
			where: { userId_tenantId: { userId, tenantId } },
		});
	}
}
