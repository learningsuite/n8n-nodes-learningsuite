import type { INodeProperties } from 'n8n-workflow';

const MEMBER_OPS = [
	'getMemberStatus',
	'addNote',
	'ignore',
	'block',
	'unblock',
	'requestClarification',
	'whitelist',
	'removeFromWhitelist',
];
const ADMIN_OPS = MEMBER_OPS.filter((op) => op !== 'getMemberStatus');

export const guardianProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		default: 'getManyCases',
		displayOptions: { show: { resource: ['guardian'] } },
		options: [
			{
				name: 'Add Note',
				value: 'addNote',
				description:
					'Add a note to the Guardian timeline of a member (to the open case, if there is one); nothing changes for the member',
				action: 'Add note to guardian timeline',
			},
			{
				name: 'Block',
				value: 'block',
				description:
					'Lock a member out of the platform until a date or until a team member unblocks them; closes the open case as blocked',
				action: 'Block member',
			},
			{
				name: 'Get Case',
				value: 'getCase',
				description: 'Retrieve a Guardian case with its newest detections and its review timeline',
				action: 'Get guardian case',
			},
			{
				name: 'Get Many Cases',
				value: 'getManyCases',
				description: 'Retrieve a list of Guardian cases with a given status, most recently updated first',
				action: 'Get many guardian cases',
			},
			{
				name: 'Get Member Status',
				value: 'getMemberStatus',
				description:
					'Retrieve whether a member is monitored, blocked, or whitelisted, what keeps them out, their risk score, and their open case',
				action: 'Get guardian status of member',
			},
			{
				name: 'Mark as No Threat',
				value: 'ignore',
				description: 'Close the open case of a member as ignored and lift a clarification lock; resets the risk score',
				action: 'Mark member activity as no threat',
			},
			{
				name: 'Remove From Whitelist',
				value: 'removeFromWhitelist',
				description: 'Remove a member from the whitelist; the Guardian monitors them again',
				action: 'Remove member from whitelist',
			},
			{
				name: 'Request Clarification',
				value: 'requestClarification',
				description:
					'Ask a member to explain their activity, optionally locking them out; only for a monitored member that is not blocked',
				action: 'Request clarification from member',
			},
			{
				name: 'Unblock',
				value: 'unblock',
				description: 'End the block of a blocked member; the Guardian monitors them again',
				action: 'Unblock member',
			},
			{
				name: 'Whitelist',
				value: 'whitelist',
				description:
					'Let the Guardian ignore a member from now on; ends a block or clarification lock and closes the open case as whitelisted',
				action: 'Whitelist member',
			},
		],
	},

	// ----- Get Many Cases -----
	{
		displayName: 'Status',
		name: 'status',
		type: 'options',
		options: [
			{
				name: 'Awaiting Clarification',
				value: 'AWAITING_CLARIFICATION',
				description: 'The member was asked for a clarification',
			},
			{ name: 'Clarification Received', value: 'CLARIFICATION_RECEIVED', description: 'The member answered' },
			{ name: 'Closed', value: 'CLOSED', description: 'Done, see resolution' },
			{ name: 'Open', value: 'OPEN', description: 'New case' },
		],
		default: 'OPEN',
		description: 'The status of the cases to return',
		displayOptions: { show: { resource: ['guardian'], operation: ['getManyCases'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 100 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['guardian'], operation: ['getManyCases'] } },
	},
	{
		displayName: 'Offset',
		name: 'offset',
		type: 'number',
		typeOptions: { minValue: 0 },
		default: 0,
		description: 'Number of cases to skip',
		displayOptions: { show: { resource: ['guardian'], operation: ['getManyCases'] } },
	},

	// ----- Get Case -----
	{
		displayName: 'Case Name or ID',
		name: 'caseId',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'guardian_getCases' },
		required: true,
		default: '',
		description:
			'The global case ID, e.g. the case ID from the Guardian Case Opened trigger or from Get Many Cases. The list shows cases that are not closed. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: { show: { resource: ['guardian'], operation: ['getCase'] } },
	},

	// ----- Member operations -----
	{
		displayName: 'Member Name or ID',
		name: 'userId',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'member_getMembers' },
		required: true,
		default: '',
		description:
			'The global ID or the email of the member, e.g. the member ID from a Guardian trigger. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: { show: { resource: ['guardian'], operation: MEMBER_OPS } },
	},
	{
		displayName: 'Acting Team Member Name or ID',
		name: 'adminUserId',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'teamMember_getTeamMembersById' },
		required: true,
		default: '',
		description:
			'ID or email of the team member recorded in the Guardian timeline as the one who took the action. Needs the permission to update members. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: { show: { resource: ['guardian'], operation: ADMIN_OPS } },
	},

	// Add Note
	{
		displayName: 'Note',
		name: 'note',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		placeholder: 'e.g. Called the member, account is shared with a colleague',
		description: 'The note, plain text',
		displayOptions: { show: { resource: ['guardian'], operation: ['addNote'] } },
	},

	// Block / Request Clarification: message
	{
		displayName: 'Message',
		name: 'message',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		placeholder: 'e.g. Your account was blocked because of unusual activity.',
		description: 'The message the blocked member sees',
		displayOptions: { show: { resource: ['guardian'], operation: ['block'] } },
	},
	{
		displayName: 'Message',
		name: 'message',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		placeholder: 'e.g. We noticed unusual activity on your account. Can you explain?',
		description: 'The question the member sees',
		displayOptions: { show: { resource: ['guardian'], operation: ['requestClarification'] } },
	},
	{
		displayName: 'Lock Member Until',
		name: 'lockUntil',
		type: 'options',
		options: [
			{
				name: 'Answer Sent',
				value: 'sent',
				description: 'The member is locked out until they answered',
			},
			{
				name: 'Answer Reviewed',
				value: 'reviewed',
				description: 'The member is locked out until a team member reviewed the answer',
			},
			{
				name: 'No Lock',
				value: 'none',
				description: 'The member is asked without being locked out',
			},
		],
		required: true,
		default: 'sent',
		description: 'Whether and how long the member is locked out of the platform',
		displayOptions: { show: { resource: ['guardian'], operation: ['requestClarification'] } },
	},

	// Block options
	{
		displayName: 'Options',
		name: 'blockOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: { resource: ['guardian'], operation: ['block'] } },
		options: [
			{
				displayName: 'Blocked Until',
				name: 'blockedUntil',
				type: 'dateTime',
				default: '',
				description:
					'When the block ends on its own, must be in the future. Leave empty to block until a team member unblocks the member.',
			},
		],
	},

	// Ignore / Whitelist options
	{
		displayName: 'Options',
		name: 'closeOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: { resource: ['guardian'], operation: ['ignore', 'whitelist'] } },
		options: [
			{
				displayName: 'Note',
				name: 'note',
				type: 'string',
				typeOptions: { rows: 3 },
				default: '',
				placeholder: 'e.g. Member uses two devices at home',
				description: 'Why the activity is no threat or the member is whitelisted, stored with the closed case',
			},
		],
	},
];
