import { NodeOperationError, type IDataObject, type IExecuteFunctions } from 'n8n-workflow';
import { lsRequest, toIsoDateTime } from '../shared';
import type { ExecuteHandler } from '../exec.types';

function memberPath(ctx: IExecuteFunctions, i: number, suffix = ''): string {
	const userId = String(ctx.getNodeParameter('userId', i)).trim();
	return `/guardian/members/${encodeURIComponent(userId)}${suffix}`;
}

function adminUserId(ctx: IExecuteFunctions, i: number): string {
	return String(ctx.getNodeParameter('adminUserId', i)).trim();
}

function requiredText(ctx: IExecuteFunctions, i: number, name: string, label: string): string {
	const value = String(ctx.getNodeParameter(name, i, '') ?? '').trim();
	if (!value) {
		throw new NodeOperationError(ctx.getNode(), `${label} must not be empty.`, { itemIndex: i });
	}
	return value;
}

const getManyCases: ExecuteHandler = async (ctx, i) => {
	const status = ctx.getNodeParameter('status', i, 'OPEN') as string;
	const limit = Number(ctx.getNodeParameter('limit', i, 15));
	const offset = Number(ctx.getNodeParameter('offset', i, 0));
	return await lsRequest.call(ctx, 'GET', '/guardian/cases', { qs: { status, limit, offset } });
};

const getCase: ExecuteHandler = async (ctx, i) => {
	const caseId = String(ctx.getNodeParameter('caseId', i)).trim();
	return await lsRequest.call(ctx, 'GET', `/guardian/cases/${encodeURIComponent(caseId)}`);
};

const getMemberStatus: ExecuteHandler = async (ctx, i) => {
	return await lsRequest.call(ctx, 'GET', memberPath(ctx, i));
};

const addNote: ExecuteHandler = async (ctx, i) => {
	const body: IDataObject = { adminUserId: adminUserId(ctx, i), note: requiredText(ctx, i, 'note', 'Note') };
	return await lsRequest.call(ctx, 'POST', memberPath(ctx, i, '/notes'), { body });
};

const closeWithNote =
	(suffix: string): ExecuteHandler =>
	async (ctx, i) => {
		const opts = ctx.getNodeParameter('closeOptions', i, {}) as IDataObject;
		const body: IDataObject = { adminUserId: adminUserId(ctx, i) };
		const note = String(opts.note ?? '').trim();
		if (note) body.note = note;
		return await lsRequest.call(ctx, 'POST', memberPath(ctx, i, suffix), { body });
	};

const block: ExecuteHandler = async (ctx, i) => {
	const opts = ctx.getNodeParameter('blockOptions', i, {}) as IDataObject;
	const body: IDataObject = {
		adminUserId: adminUserId(ctx, i),
		message: requiredText(ctx, i, 'message', 'Message'),
	};
	if (opts.blockedUntil !== undefined && opts.blockedUntil !== null && opts.blockedUntil !== '') {
		const iso = toIsoDateTime(opts.blockedUntil);
		if (!iso) {
			throw new NodeOperationError(
				ctx.getNode(),
				`"Blocked Until" is not a valid date/time: ${String(opts.blockedUntil)}`,
				{ itemIndex: i },
			);
		}
		body.blockedUntil = iso;
	}
	return await lsRequest.call(ctx, 'POST', memberPath(ctx, i, '/block'), { body });
};

const unblock: ExecuteHandler = async (ctx, i) => {
	return await lsRequest.call(ctx, 'POST', memberPath(ctx, i, '/unblock'), {
		body: { adminUserId: adminUserId(ctx, i) },
	});
};

const requestClarification: ExecuteHandler = async (ctx, i) => {
	const body: IDataObject = {
		adminUserId: adminUserId(ctx, i),
		message: requiredText(ctx, i, 'message', 'Message'),
		lockUntil: ctx.getNodeParameter('lockUntil', i, 'sent') as string,
	};
	return await lsRequest.call(ctx, 'POST', memberPath(ctx, i, '/clarification-request'), { body });
};

const removeFromWhitelist: ExecuteHandler = async (ctx, i) => {
	return await lsRequest.call(ctx, 'DELETE', memberPath(ctx, i, '/whitelist'), {
		qs: { adminUserId: adminUserId(ctx, i) },
	});
};

export const guardianHandlers = {
	getManyCases,
	getCase,
	getMemberStatus,
	addNote,
	ignore: closeWithNote('/ignore'),
	block,
	unblock,
	requestClarification,
	whitelist: closeWithNote('/whitelist'),
	removeFromWhitelist,
};
