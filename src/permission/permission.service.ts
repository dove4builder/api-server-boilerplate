import { BadRequestException, Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PermissionRepository } from './permission.repository';

@Injectable()
export class PermissionService {
	constructor(private readonly permissionRepository: PermissionRepository) {}

	async createPermission(resource: string, action: string) {
		const existing = await this.permissionRepository.findPermission(
			resource,
			action,
		);
		if (existing) {
			throw new BadRequestException('permission already exists');
		}
		return await this.permissionRepository.createPermission(resource, action);
	}

	async listPermissions() {
		return await this.permissionRepository.listPermissions();
	}

	async assignRolePermission(
		role: Role,
		permissionId: string,
		tenantId?: string,
	) {
		const permission =
			await this.permissionRepository.findPermissionById(permissionId);
		if (!permission) {
			throw new BadRequestException('permission not found');
		}
		if (tenantId) {
			const tenant = await this.permissionRepository.findTenantById(tenantId);
			if (!tenant) {
				throw new BadRequestException('tenant not found');
			}
		}

		const existing = await this.permissionRepository.findRolePermission(
			role,
			permissionId,
			tenantId,
		);
		if (existing) {
			throw new BadRequestException('role permission already exists');
		}

		return await this.permissionRepository.createRolePermission(
			role,
			permissionId,
			tenantId,
		);
	}

	async listRolePermissions(role: Role, tenantId?: string) {
		const rolePermissions = await this.permissionRepository.listRolePermissions(
			role,
			tenantId,
		);
		return rolePermissions.map((rp) => rp.permission);
	}
}
