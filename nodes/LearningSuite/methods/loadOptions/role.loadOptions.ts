import type { ILoadOptionsFunctions, INodePropertyOptions } from 'n8n-workflow';

/**
 * Legacy user roles, as the webhook filters `login.new` (userRoleId) and
 * `user.activationStatusChanged` (roleId) accept them (enum in the API spec).
 * Fixed list because `GET /user/roles` is deprecated since API 1.33.1; the new
 * tenant roles (`GET /team-members/roles`) are not valid filter values.
 */
const LEGACY_ROLES: INodePropertyOptions[] = [
	{ name: 'Admin', value: 'admin' },
	{ name: 'Community Manager', value: 'community-manager' },
	{ name: 'Course Admin', value: 'course-admin' },
	{ name: 'Member', value: 'member' },
	{ name: 'Owner', value: 'owner' },
	{ name: 'Trainer', value: 'trainer' },
	{ name: 'User Admin', value: 'user-admin' },
];

export async function role_getRoles(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
	return LEGACY_ROLES;
}
