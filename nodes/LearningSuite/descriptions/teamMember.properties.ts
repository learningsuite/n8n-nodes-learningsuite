import type { INodeProperties } from 'n8n-workflow';

const COURSE_ROLE_OPS = ['setCourseRoles', 'removeCourseRoles'];

export const teamMemberProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['teamMember'] } },
		options: [
			{
				name: 'Get by Email',
				value: 'getByEmail',
				action: 'Get team member by email',
				description: 'Retrieve a team member by email',
			},
			{
				name: 'Get by ID',
				value: 'getById',
				action: 'Get team member by ID',
				description: 'Retrieve a team member by user ID or email',
			},
			{
				name: 'Get Courses',
				value: 'getCourses',
				action: 'Get courses of team member',
				description: 'Retrieve the courses a team member has access to, with the role they effectively have on each',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many team members',
				description: 'Retrieve a list of team members (admin-zone users)',
			},
			{
				name: 'Get Roles',
				value: 'getRoles',
				action: 'Get team member roles',
				description: 'Retrieve all tenant roles (system and custom roles) that can be assigned to team members',
			},
			{
				name: 'Remove Course Roles',
				value: 'removeCourseRoles',
				action: 'Remove course roles from team member',
				description:
					'Remove the role of a team member on courses; access through a tenant-wide role, a category role, a bundle, or a group stays',
			},
			{
				name: 'Set Course Roles',
				value: 'setCourseRoles',
				action: 'Set course roles of team member',
				description: 'Give a team member a course role on courses, replacing the role they already have there',
			},
		],
		default: 'getAll',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 100 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['teamMember'], operation: ['getAll', 'getCourses'] } },
	},
	{
		displayName: 'Offset',
		name: 'offset',
		type: 'number',
		typeOptions: { minValue: 0 },
		default: 0,
		description: 'Number of records to skip',
		displayOptions: { show: { resource: ['teamMember'], operation: ['getAll', 'getCourses'] } },
	},
	// getByEmail: email
	{
		displayName: 'Team Member Name or ID',
		name: 'email',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'teamMember_getTeamMembersByEmail' },
		required: true,
		default: '',
		description:
			'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		displayOptions: { show: { resource: ['teamMember'], operation: ['getByEmail'] } },
	},
	// userId
	{
		displayName: 'Team Member Name or ID',
		name: 'userId',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'teamMember_getTeamMembersById' },
		required: true,
		default: '',
		description:
			'ID or email of the team member. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: {
			show: { resource: ['teamMember'], operation: ['getById', 'getCourses', ...COURSE_ROLE_OPS] },
		},
	},
	{
		displayName: 'Course Names or IDs',
		name: 'courseIds',
		type: 'multiOptions',
		typeOptions: { loadOptionsMethod: 'course_getCourses' },
		required: true,
		default: [],
		description:
			'Courses to change, at most 1000. The list shows published courses; for a course that is not published yet, use the course ID returned by Get Courses (not the course instance ID). Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: { show: { resource: ['teamMember'], operation: COURSE_ROLE_OPS } },
	},
	{
		displayName: 'Course Role Name or ID',
		name: 'roleId',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'teamMember_getCourseRoles' },
		required: true,
		default: '',
		description:
			'A tenant role of type <code>course</code>, e.g. <code>course-editor</code>. A team member has at most one role per course. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		displayOptions: { show: { resource: ['teamMember'], operation: ['setCourseRoles'] } },
	},
];
