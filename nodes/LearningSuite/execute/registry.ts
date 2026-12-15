// execute/registry.ts
import type { HandlersRegistry } from '../exec.types';
import { apiCallHandlers } from './apiCall.handlers';
import { bundleHandlers } from './bundle.handlers';
import { calendarEventHandlers } from './calendarEvent.handlers';
import { communityHandlers } from './community.handlers';
import { courseHandlers } from './course.handlers';
import { groupHandlers } from './group.handlers';
import { guardianHandlers } from './guardian.handlers';
import { hubHandlers } from './hub.handlers';
import { memberHandlers } from './member.handlers';
import { moduleHandlers } from './module.handlers';
import { popupHandlers } from './popup.handlers';
import { roleHandlers } from './role.handlers';
import { submissionHandlers } from './submission.handlers';
import { webhookHandlers } from './webhook.handlers';
import { teamMemberHandlers } from './teamMember.handlers';
import { userHandlers } from './user.handlers';
import { customFieldsHandlers } from './customFields.handlers';
import { aiHandlers } from './ai.handlers';

export const registry: HandlersRegistry = {
	ai: aiHandlers,
	apiCall: apiCallHandlers,
	bundle: bundleHandlers,
	calendarEvent: calendarEventHandlers,
	community: communityHandlers,
	course: courseHandlers,
	customFields: customFieldsHandlers,
	group: groupHandlers,
	guardian: guardianHandlers,
	hub: hubHandlers,
	member: memberHandlers,
	module: moduleHandlers,
	popup: popupHandlers,
	teamMember: teamMemberHandlers,
	user: userHandlers,
	role: roleHandlers,
	submission: submissionHandlers,
	webhook: webhookHandlers,
};
