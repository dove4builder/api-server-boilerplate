import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '@src/prisma/prisma.service';

@Injectable()
export class PermissionRepository {
	constructor(private readonly prisma: PrismaService) {}

	findPermission(resource: string, action: string) {
		return this.prisma.permission.findFirst({ where: { resource, action } });
	}

	createPermission(resource: string, action: string) {
		return this.prisma.permission.create({ data: { resource, action } });
	}

	listPermissions() {
		return this.prisma.permission.findMany();
	}

	findPermissionById(permissionId: string) {
		return this.prisma.permission.findFirst({ where: { id: permissionId } });
	}

	findTenantById(tenantId: string) {
		return this.prisma.tenant.findFirst({ where: { id: tenantId } });
	}

	findRolePermission(role: Role, permissionId: string, tenantId?: string) {
		return this.prisma.rolePermission.findFirst({
			where: { role, permissionId, tenantId },
		});
	}

	createRolePermission(role: Role, permissionId: string, tenantId?: string) {
		return this.prisma.rolePermission.create({
			data: { role, permissionId, tenantId },
		});
	}

	listRolePermissions(role: Role, tenantId?: string) {
		return this.prisma.rolePermission.findMany({
			where: { role, tenantId },
			include: { permission: true },
		});
	}
}
