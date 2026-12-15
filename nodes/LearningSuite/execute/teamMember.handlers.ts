/*/nodes/LearningSuite/execute/teamMember.handlers.ts*/
import { NodeOperationError, type IExecuteFunctions } from 'n8n-workflow';
import { lsRequest, toIdArray } from '../shared';
import type { ExecuteHandler } from '../exec.types';

const MAX_COURSES = 1000;

const getAll: ExecuteHandler = async function (ctx, i) {
	const limit = Number(ctx.getNodeParameter('limit', i, 15));
	const offset = Number(ctx.getNodeParameter('offset', i, 0));

	const path = `/team-members?limit=${encodeURIComponent(limit)}&offset=${encodeURIComponent(offset)}`;
	return await lsRequest.call(ctx, 'GET', path);
};

const getByEmail: ExecuteHandler = async function (ctx, i) {
	const email = String(ctx.getNodeParameter('email', i)).trim();
	const path = `/team-members/by-email?email=${encodeURIComponent(email)}`;
	return await lsRequest.call(ctx, 'GET', path);
};

const getById: ExecuteHandler = async function (ctx, i) {
	const userId = ctx.getNodeParameter('userId', i) as string;
	return await lsRequest.call(ctx, 'GET', `/team-members/${encodeURIComponent(userId)}`);
};

const getRoles: ExecuteHandler = async function (ctx) {
	return await lsRequest.call(ctx, 'GET', '/team-members/roles');
};

const getCourses: ExecuteHandler = async function (ctx, i) {
	const userId = ctx.getNodeParameter('userId', i) as string;
	const limit = Number(ctx.getNodeParameter('limit', i, 100));
	const offset = Number(ctx.getNodeParameter('offset', i, 0));
	return await lsRequest.call(ctx, 'GET', `/team-members/${encodeURIComponent(userId)}/courses`, {
		qs: { limit, offset },
	});
};

function getCourseIds(ctx: IExecuteFunctions, i: number): string[] {
	const courseIds = [...new Set(toIdArray(ctx.getNodeParameter('courseIds', i)))];
	if (!courseIds.length) {
		throw new NodeOperationError(ctx.getNode(), 'Please select at least one course.', { itemIndex: i });
	}
	if (courseIds.length > MAX_COURSES) {
		throw new NodeOperationError(ctx.getNode(), `At most ${MAX_COURSES} courses per call are allowed.`, {
			itemIndex: i,
		});
	}
	return courseIds;
}

const setCourseRoles: ExecuteHandler = async function (ctx, i) {
	const userId = ctx.getNodeParameter('userId', i) as string;
	const roleId = String(ctx.getNodeParameter('roleId', i)).trim();
	const courseIds = getCourseIds(ctx, i);
	return await lsRequest.call(ctx, 'PUT', `/team-members/${encodeURIComponent(userId)}/courses`, {
		body: { courseIds, roleId },
	});
};

const removeCourseRoles: ExecuteHandler = async function (ctx, i) {
	const userId = ctx.getNodeParameter('userId', i) as string;
	const courseIds = getCourseIds(ctx, i);
	return await lsRequest.call(ctx, 'DELETE', `/team-members/${encodeURIComponent(userId)}/courses`, {
		body: { courseIds },
	});
};

export const teamMemberHandlers = {
	getAll,
	getByEmail,
	getById,
	getRoles,
	getCourses,
	setCourseRoles,
	removeCourseRoles,
};
