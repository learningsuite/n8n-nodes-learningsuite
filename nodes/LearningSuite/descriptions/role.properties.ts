import type { INodeProperties } from 'n8n-workflow';

export const roleProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		default: 'getAll',
		displayOptions: { show: { resource: ['role'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				description:
					'Retrieve a list of legacy user roles. Deprecated by LearningSuite, use Team Member → Get Roles instead.',
				action: 'Get many roles',
			},
		],
	},
	{
		displayName:
			'LearningSuite has deprecated this endpoint (<code>GET /user/roles</code>). Use <b>Team Member → Get Roles</b> for the tenant roles (system and custom roles) that can be assigned to team members.',
		name: 'notice_roleDeprecated',
		type: 'notice',
		default: '',
		displayOptions: { show: { resource: ['role'], operation: ['getAll'] } },
	},
];
