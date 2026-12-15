import type { INodeProperties } from 'n8n-workflow';

export const hubProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		default: 'getAll',
		displayOptions: { show: { resource: ['hub'] } },
		options: [
			{
				name: 'Add Access',
				value: 'addAccess',
				description: 'Grant hub access to selected members, team members, groups, or bundles',
				action: 'Add hub access',
			},
			{ name: 'Create', value: 'create', description: 'Create a new hub from a template', action: 'Create hub' },
			// 'Delete' (value 'delete', action 'Delete hub') is hidden: API 1.28.1 removed DELETE /hub/{hubId} (invalid path).
			// Handler and fields stay in place; re-add the option if the endpoint returns.
			{ name: 'Get Many', value: 'getAll', description: 'Retrieve a list of published hubs', action: 'Get many hubs' },
			{
				name: 'Get Template Variables',
				value: 'getTemplateVariables',
				description: 'List variables required by the selected hub template',
				action: 'Get hub template variables',
			},
			{
				name: 'Get Templates',
				value: 'getTemplates',
				description: 'List hub templates',
				action: 'Get hub templates',
			},
			{
				name: 'Remove Access',
				value: 'removeAccess',
				description: 'Remove hub access for selected members, team members, groups, or bundles',
				action: 'Remove hub access',
			},
		],
	},
	{
		displayName: 'Hub Name or ID',
		name: 'hubId',
		type: 'options',
		displayOptions: { show: { resource: ['hub'], operation: ['addAccess', 'removeAccess', 'delete'] } },
		typeOptions: { loadOptionsMethod: 'hub_getHubs' },
		default: '',
		required: true,
		description:
			'ID of the hub. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName:
			'The hub is deleted <b>permanently</b>. Hub templates can be deleted as well - pass the template ID via expression.',
		name: 'deleteNotice',
		type: 'notice',
		displayOptions: { show: { resource: ['hub'], operation: ['delete'] } },
		default: '',
	},
	{
		displayName:
			'You can grant/remove access via <b>Members</b>, <b>Groups</b>, or <b>Bundles</b> – or in combination. At least one selection is required.',
		name: 'notice',
		type: 'notice',
		displayOptions: { show: { resource: ['hub'], operation: ['addAccess', 'removeAccess'] } },
		default: '',
	},

	{
		displayName: 'Hub Name',
		name: 'name',
		type: 'string',
		displayOptions: { show: { resource: ['hub'], operation: ['create'] } },
		default: '',
		required: true,
		description: 'Name of the hub',
	},
	{
		displayName: 'Hub Description',
		name: 'description',
		type: 'string',
		default: '',
		description: 'Description of the hub',
		displayOptions: { show: { resource: ['hub'], operation: ['create'] } },
	},
	{
		displayName: 'Template Name or ID',
		name: 'templateId',
		type: 'options',
		noDataExpression: true,
		typeOptions: {
			loadOptionsMethod: 'hub_getTemplates',
		},
		displayOptions: {
			show: {
				resource: ['hub'],
				operation: ['create', 'getTemplateVariables'],
			},
		},
		default: '',
		required: true,
		description:
			'ID of the hub template. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Template Variables',
		name: 'templateVariables',
		type: 'resourceMapper',
		noDataExpression: true,
		required: true,
		displayOptions: {
			show: {
				resource: ['hub'],
				operation: ['create'],
			},
		},
		default: {
			mappingMode: 'defineBelow',
			value: null,
		},
		typeOptions: {
			loadOptionsDependsOn: ['templateId'],
			resourceMapper: {
				resourceMapperMethod: 'getTemplateVariablesResourceMapperFields',
				mode: 'add',
				fieldWords: {
					singular: 'variable',
					plural: 'variables',
				},
				addAllFields: true,
				multiKeyMatch: false,
				supportAutoMap: false,
			},
		},
	},

	{
		displayName: 'Publish Hub',
		name: 'publish',
		type: 'boolean',
		default: true,
		description: 'Whether to publish the hub immediately',
		displayOptions: { show: { resource: ['hub'], operation: ['create'] } },
	},
	{
		displayName: 'Sort Index',
		name: 'sortIndex',
		type: 'number',
		default: 50,
		description: 'Sort index of the hub',
		displayOptions: { show: { resource: ['hub'], operation: ['create'] } },
	},

	{
		displayName: 'Group Names or IDs',
		name: 'groupIds',
		type: 'multiOptions',
		typeOptions: { loadOptionsMethod: 'group_getGroups' },
		displayOptions: { show: { resource: ['hub'], operation: ['addAccess', 'removeAccess'] } },
		default: [],
		description:
			'Comma-separated list of group IDs. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Bundle Names or IDs',
		name: 'bundleIds',
		type: 'multiOptions',
		typeOptions: { loadOptionsMethod: 'bundle_getBundles' },
		displayOptions: { show: { resource: ['hub'], operation: ['addAccess', 'removeAccess'] } },
		default: [],
		description:
			'Select bundles to grant/remove access. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Member Names or IDs',
		name: 'memberIds',
		type: 'multiOptions',
		typeOptions: { loadOptionsMethod: 'member_getMembers' },
		displayOptions: { show: { resource: ['hub'], operation: ['addAccess', 'removeAccess'] } },
		default: [],
		description:
			'Select members to grant/remove access. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Team Members',
		name: 'teamMembers',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true },
		placeholder: 'Add Team Member',
		displayOptions: { show: { resource: ['hub'], operation: ['addAccess'] } },
		default: {},
		description:
			'Team members who get access with the given role. Unlike members, team members who already have access get the role as well. Each team member at most once.',
		options: [
			{
				displayName: 'Team Member',
				name: 'teamMember',
				values: [
					{
						displayName: 'Team Member Name or ID',
						name: 'id',
						type: 'options',
						typeOptions: { loadOptionsMethod: 'teamMember_getTeamMembersById' },
						default: '',
						description:
							'ID or email of the team member. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
					},
					{
						displayName: 'Role',
						name: 'role',
						type: 'options',
						options: [
							{ name: 'Member', value: 'MEMBER', description: 'The team member can view the hub' },
							{ name: 'Editor', value: 'EDITOR', description: 'The team member can edit the hub' },
						],
						default: 'MEMBER',
						description: 'The role of the team member on the hub',
					},
				],
			},
		],
	},
	{
		displayName: 'Team Member Names or IDs',
		name: 'teamMemberIds',
		type: 'multiOptions',
		typeOptions: { loadOptionsMethod: 'teamMember_getTeamMembersById' },
		displayOptions: { show: { resource: ['hub'], operation: ['removeAccess'] } },
		default: [],
		description:
			'Select team members whose access is removed (IDs or emails). Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
];
