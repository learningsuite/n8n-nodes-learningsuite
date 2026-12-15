// methods/loadOptions/teamMember.loadOptions.ts
import type { IDataObject, ILoadOptionsFunctions } from 'n8n-workflow';
import { lsRequest } from '../../shared';
import { ensureArray } from './common';

type TeamMemberRow = IDataObject & {
	fullName?: string;
	firstName?: string;
	lastName?: string;
	roleId?: string | number;
	roleIds?: string[];
	email?: string;
	id?: string | number;
	sid?: string | number;
	slug?: string | number;
};

function buildLabel(m: TeamMemberRow): string {
	const fullName = m?.fullName || [m?.firstName, m?.lastName].filter(Boolean).join(' ') || 'Unknown';
	const role = Array.isArray(m?.roleIds) && m.roleIds.length ? m.roleIds.join(', ') : (m?.roleId ?? '—');
	const email = m?.email ?? '';
	return [fullName, role, email].filter(Boolean).join(' - ');
}

export async function teamMember_getTeamMembersById(this: ILoadOptionsFunctions) {
	const res = await lsRequest.call(this, 'GET', '/team-members?limit=100');
	const rows = ensureArray(res) as TeamMemberRow[];
	return rows.map((m) => ({
		name: buildLabel(m),
		value: String(m?.id ?? m?.sid ?? m?.slug ?? 'Unknown'),
	}));
}

export async function teamMember_getTeamMembersByEmail(this: ILoadOptionsFunctions) {
	const res = await lsRequest.call(this, 'GET', '/team-members?limit=100');
	const rows = ensureArray(res) as TeamMemberRow[];
	return rows.map((m) => ({
		name: buildLabel(m),
		value: String(m?.email ?? 'Unknown'),
	}));
}

type TenantRoleRow = IDataObject & {
	id?: string;
	name?: string | null;
	type?: string;
	isSystemRole?: boolean;
};

/** Tenant roles of type `course`, which can be bound to single courses. */
export async function teamMember_getCourseRoles(this: ILoadOptionsFunctions) {
	const res = await lsRequest.call(this, 'GET', '/team-members/roles');
	const rows = ensureArray(res) as TenantRoleRow[];
	return rows
		.filter((r) => r?.id && r.type === 'course')
		.map((r) => ({
			name: r.name ? `${r.name} (${r.id})` : String(r.id),
			value: String(r.id),
		}));
}
