import { SetMetadata } from '@nestjs/common';
import { Role } from '@src/enum/role';

export const ROLE = 'role';
// 标记路由可访问的角色列表
export const AccessTo = (...roles: Role[]) => SetMetadata(ROLE, roles);
