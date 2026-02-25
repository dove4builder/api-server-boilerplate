import { BadRequestException, Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { TenantRepository } from './tenant.repository';

@Injectable()
export class TenantService {
	constructor(private readonly tenantRepository: TenantRepository) {}

	async createTenant(name: string, ownerId: string) {
		const existing = await this.tenantRepository.findTenantByName(name);
		if (existing) {
			throw new BadRequestException('tenant already exists');
		}

		const result = await this.tenantRepository.createTenantWithOwner(
			name,
			ownerId,
			Role.ADMIN,
		);

		return result;
	}

	async listTenants(userId: string) {
		const memberships = await this.tenantRepository.listTenantsByUser(userId);
		return memberships.map((membership) => ({
			...membership.tenant,
			role: membership.role,
		}));
	}

	async listMembers(tenantId: string) {
		const members = await this.tenantRepository.listMembersByTenant(tenantId);
		return members.map((member) => ({
			user: {
				id: member.user.id,
				username: member.user.username,
				email: member.user.email,
				firstname: member.user.firstname,
				lastname: member.user.lastname,
			},
			role: member.role,
		}));
	}

	async addMember(tenantId: string, userId: string, role: Role) {
		const [tenant, user] = await Promise.all([
			this.tenantRepository.findTenantById(tenantId),
			this.tenantRepository.findUserById(userId),
		]);
		if (!tenant) {
			throw new BadRequestException('tenant not found');
		}
		if (!user) {
			throw new BadRequestException('user not found');
		}

		const existing = await this.tenantRepository.findUserTenant(
			userId,
			tenantId,
		);
		if (existing) {
			throw new BadRequestException('member already exists');
		}

		return await this.tenantRepository.addUserToTenant(tenantId, userId, role);
	}

	async removeMember(tenantId: string, userId: string) {
		const existing = await this.tenantRepository.findUserTenant(
			userId,
			tenantId,
		);
		if (!existing) {
			throw new BadRequestException('member not found');
		}
		return await this.tenantRepository.removeUserFromTenant(tenantId, userId);
}
}
