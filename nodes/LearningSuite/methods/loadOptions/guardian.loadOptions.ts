import type { IDataObject, ILoadOptionsFunctions, INodePropertyOptions } from 'n8n-workflow';
import { lsRequest } from '../../shared';
import { ensureArray } from './common';

const NOT_CLOSED = ['OPEN', 'AWAITING_CLARIFICATION', 'CLARIFICATION_RECEIVED'];

type CaseRow = IDataObject & {
	id?: string;
	status?: string;
	member?: IDataObject & { fullName?: string; firstName?: string; lastName?: string; email?: string };
};

/** Guardian cases that are not closed (at most 100 per status), newest update first. */
export async function guardian_getCases(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
	const options: INodePropertyOptions[] = [];
	for (const status of NOT_CLOSED) {
		const res = await lsRequest.call(this, 'GET', '/guardian/cases', { qs: { status, limit: 100 } });
		for (const c of ensureArray(res) as CaseRow[]) {
			if (!c?.id) continue;
			const m = c.member ?? {};
			const fullName = m.fullName || [m.firstName, m.lastName].filter(Boolean).join(' ') || m.email || 'Unknown member';
			options.push({ name: `${fullName} - ${c.status ?? status}`, value: String(c.id) });
		}
	}
	return options;
}
