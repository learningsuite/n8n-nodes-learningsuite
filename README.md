# n8n-nodes-learningsuite

![n8n](https://img.shields.io/badge/n8n-2.17.2+-brightgreen)

![Version](https://img.shields.io/badge/version-1.8.0-blue)

![License](https://img.shields.io/badge/license-MIT-green)

### Official n8n Integration for **LearningSuite – The Premium Learning Platform for Businesses & Coaches**

Automate member onboarding, course access, and community activity, react to real-time events, and keep your learners moving — **without manual work**.

## 🧭 Overview

This official community node connects **LearningSuite** seamlessly with your n8n workflows.
From member creation to course access, community interaction, and real-time triggers — automate every key process end-to-end.

The integration was developed for LearningSuite and is maintained by Jörg Sebening together with the LearningSuite team.

## What is n8n?

n8n is an easy-to-use tool that allows you to automate actions between different web apps, such as LearningSuite. Creating so-called "workflows" between apps automates many of the manual tasks. This can save you or your employees a tremendous amount of time.

## 🚀 Features

- **18 resources** fully supported (Member, Course, Group, Bundle, Hub, Module, Community, Calendar Event, Custom Fields, Popup, Webhook, Role, Submission, User, Team Member, Guardian, AI, API Call)
- **123 action endpoints** for maximum flexibility
- **Instant trigger (webhook-based)** with 23 event types for real-time automation
- **Polling trigger** with 11 event types for scheduled polling
- **Flexible API call** resource for custom endpoints

## 📋 Supported Operations

### 👤 **Member** (21 operations)

- Get member by email, get member by ID, get many members, create member, update member, delete member, find or create member
- Activate or deactivate member, add member to courses, remove member from courses, add member to bundles, remove member from bundles
- Get member courses, get member course info, get member bundles, get member AI credits
- Get many members filters by creation date (`Created After` / `Created Before`)
- Add member to bundles also updates existing accesses: end date, remove end date, pause until a date, unlimited pause, resume
- Get course progress, get module progress, get lesson progress, set course progress, reset course progress

### 📚 **Course** (10 operations)

- Get many published courses, publish course, get course modules, get course modules for member
- Get course members, get course team members, get course access requests, get course submissions (optionally only ungraded)
- Create lesson, update lesson

### 👥 **Group** (13 operations)

- Create group, delete group, find groups by name, find or create group, get group by ID, get many groups
- Add members to groups, add members to groups and return summary, remove members from groups
- Add courses to group, remove courses from group, get group courses, add bundles to group

### 📦 **Bundle** (2 operations)

- Get many bundles, get bundle members

### 🏠 **Hub** (6 operations)

- Get many hubs, get hub templates, get hub template variables, create hub, add hub access, remove hub access
- Hub access for members, team members (with role Member or Editor), groups, and bundles

### 📖 **Module** (3 operations)

- Get module lessons, get module sections, change module access

### 💬 **Community** (8 operations)

- Get community areas, get community forums, get community posts, get community badges
- Create community post, add comment to post
- Assign badges to member, remove badges from member

### 🗓️ **Calendar Event** (5 operations)

- Get many calendar events, create calendar event, update calendar event, delete calendar event, get calendar event analytics
- Reminders (push/email), per-phase link stages (before/during/after), access via members/groups/bundles
- Update maps fields from incoming items automatically

### 🔧 **Custom Fields** (16 operations)

- Get custom field cards, get custom field cards with definitions, get custom field categories, get custom field definitions
- Get custom field store, get custom field store values, get custom field values
- Get custom field profiles, get custom field profiles with values, get custom field profile by card
- Set custom field value, set multiple custom field values, update custom field in profile
- Upload file from URL to custom field
- Get custom field file, get custom field files (signed download URLs, valid for 7 days)

### 🎯 **Popup** (4 operations)

- Get many popups, get popup, trigger popup for member, remove popup trigger for member

### 🔗 **Webhook** (6 operations)

- Get webhook subscription, get many webhook subscriptions, create webhook subscription, update webhook subscription, delete webhook subscription
- Get webhook sample data

### 📝 **Submission** (4 operations)

- Get a submission, get many submissions, grade a submission, add comment to submission
- Grading and comments are posted in the name of a team member; get many can return only ungraded submissions

### 👤 **Team Member** (7 operations)

- Get many team members, get team member by email, get team member by ID (ID or email)
- Get team member roles (tenant roles: system and custom roles)
- Get team member courses, set course roles, remove course roles

### 🛡️ **Guardian** (10 operations)

- Get many cases, get case, get member status
- Add note, mark as no threat, block, unblock, request clarification, whitelist, remove from whitelist

### 📢 **User** (2 operations)

- Send push notification, send login email

### 🤖 **AI** (4 operations)

- Send message to AI agent, send message to AI concierge, get AI agents, get agent actions

### 🛡️ **Role** (1 operation)

- Get many roles (legacy roles, deprecated by LearningSuite: use Team Member → Get Roles)

### 🛠️ **API Call** (1 operation)

- Make custom API call (for any endpoint)

## 🎣 Trigger Events

The LearningSuite trigger supports the following events:

### ⚡ Instant Trigger Events (Webhook)

- ✅ Agent Action Executed
- ✅ AI Agent Limit for Inaccessible Course Content Exceeded
- ✅ Certificate Issued
- ✅ Community Post Commented
- ✅ Community Post Created
- ✅ Community Post Moderated
- ✅ Course Member Added
- ✅ Course Progress Changed
- ✅ Course Updated
- ✅ Custom Field Value Changed Events
- ✅ Custom Popup Interaction
- ✅ Exam Completed
- ✅ Exam Graded
- ✅ Group User Access Changed
- ✅ Guardian Case Opened
- ✅ Guardian Clarification Received
- ✅ Guardian Member Restriction Changed
- ✅ Lesson Completed
- ✅ New Access Request
- ✅ New Feedback Created
- ✅ New Login
- ✅ Submission Created
- ✅ User Activation Status Changed

### ⏱️ Polling Trigger Events

- ✅ Bundle Created
- ✅ Community Area Created
- ✅ Community Badge Created
- ✅ Community Forum Created
- ✅ Custom Field Card Created
- ✅ Custom Popup Created
- ✅ Group Created
- ✅ Member Created
- ✅ Member Not Logged In for More Than X Days
- ✅ Team Member Created
- ✅ Team Member Updated

## 💡 Use case examples

### Automated member management

Automatically create new members from a list like in Google Sheets, saving you the step of manually creating users in LearningSuite.

### E-Commerce Integration

Connect other tools like Copecart via webhook using n8n and sell your LearningSuite courses in your own online store.

### Lead Generation

Link forms from your website and give users who complete the form automated access to information products in LearningSuite.

### Progress Monitoring

Automatically monitor your participants' progress and send personalized reminders or congratulations.

## 🛠️ Installation

### Option 1: n8n Community Nodes (Recommended)

1. Open your n8n instance

2. Go to **Settings** → **Community Nodes**

3. Install: `@learningsuite/n8n-nodes-learningsuite`

4. Restart n8n

### Option 2: Manual Installation

#### A)

```bash
# In your n8n project directory
npm i @learningsuite/n8n-nodes-learningsuite

# Restart n8n
npm start

```

#### B) Unscoped (Default)

```bash

# In your n8n project directory
npm install n8n-nodes-learningsuite

# Restart n8n
npm start

```

### Option 3: Docker

```bash

# With Docker Environment Variable

docker run -it --rm \

--name n8n \

-p 5678:5678 \

-e N8N_CUSTOM_EXTENSIONS="/data/custom" \

-v ~/.n8n:/data \

docker.n8n.io/n8nio/n8n

```

## 🔐 Set up authentication

### Generate API key

1. Log in to your **LearningSuite instance**

2. Go to **Settings** → **Integrations**

3. Click **"Generate API key"**

4. Copy the generated API key

### Configure credentials in n8n

1. Open n8n and Go to **Credentials**

2. Click **"New Credential"**

3. Search for **"LearningSuite API"**

4. Fill in the following fields:

- **API Key**: Your generated API key

- **Base URL**: `https://api.learningsuite.io/api/v1` (default)

5. Test the connection and save

## 📖 Usage

### Basic Member Operation

```

1. Add a "LearningSuite" node

2. Select Resource: "Member"

3. Select Operation: "Get by Email"

4. Enter the email address

5. Execute the workflow

```

### Custom Field File Uploads

The Custom Fields resource supports file, image, video, and audio custom fields.

- Use **Set Field Value**, **Set Multiple Field Values**, or **Update Profile Field** when the file is available as n8n binary data.
- Use **Upload File From URL** when LearningSuite should download a public file URL and append the returned file value to the selected custom field.
- File fields support **File Value Mode**:
  - **Add**: append new file values and fail if the custom field limit would be exceeded
  - **Replace**: replace existing file values with the uploaded file values
  - **Replace if Limit Reached**: append while possible, otherwise replace existing file values
- The node respects the LearningSuite file limits defined on the custom field, such as `maxFiles`, `maxImages`, `maxVideos`, and `maxAudios`.
- Use **Get File** (by `fileId` from a file value) or **Get Field Files** (all files of a file, image, video, or audio field) to get signed download URLs. The URLs are valid for 7 days; store the `fileId`, not the URL. **Get Field Files** returns one item per file with the `profileIndex` of the profile it belongs to.
- Videos can only be retrieved after LearningSuite has processed them, which usually takes a few minutes after the upload. Get File answers with 404 until then, and Get Field Files leaves them out. In workflows that run right after an upload, add a Wait node before these operations.
- For custom field cards with multiple profiles, use Profile ID, Profile Index, or Profile Name to target a specific profile. If the card does not allow multiple profiles, profile parameters are ignored and the default profile is used.

### Calendar Events

The Calendar Event resource works on event **series**, never on single dates — a weekly series is one entry, no matter how often it takes place.

- **Get Many** filters by series lifetime: `From Date`/`To Date` select series whose lifetime overlaps the range, widened by one day for timezone tolerance. A series can therefore be returned although none of its dates falls inside the exact range. Calculate the individual dates from `startDate`, `startTime`, `timeZone`, `duration`, `repetitionInterval`, and `endDate`.
- **Dates and times** use `YYYY-MM-DD` and `HH:mm` and are interpreted in the event's IANA time zone (e.g. `Europe/Berlin`).
- **Update** maps its fields from the incoming item automatically, so a Get Many result can be piped straight into it. Only mapped fields are sent, everything else keeps its current value.
- **Clearing a value**: set the field to the expression `{{ null }}`. The API allows this for Description, Duration, and End Date only.
- **Link Stages** replace the single link with before/during/after phases. As soon as any phase is set, the During phase is required.
- **Access** (members, groups, bundles) can only be set when creating an event; the update endpoint does not accept it.
- **Get Analytics** reports per member what they did on one occurrence: `infoOpen`, `beforeLinkClick`, `liveJoin`, `afterLinkClick`. The `Occurrence Date` is the occurrence's original date, even if it was moved. By default the whole target group is returned, members with an empty `actions` list are the no-shows; `Only Members With Actions` returns just the participants. Page through with `Limit`/`Offset` (max. 100) until `members` comes back empty.

### Submissions

The Submission resource covers the submissions of tasks in lessons (text, file upload, audio, video rehearsal).

- **Submission ID** is the global `submissionId`, as delivered by the Submission Created trigger or by Get Many. To pick one from a list, select a course first: the dropdown shows its latest 100 submissions with member, task, date, and grading status.
- **Get** returns the submission with its `grading` and all `comments`, oldest first, internal comments included. File download URLs are valid for 7 days; fetch the submission again for fresh ones.
- **Grade** works exactly like grading in the LearningSuite UI and notifies the member. Without a grade the submission is only marked as seen; grading again replaces the previous grading. For tasks with `submission.isGradable: false`, leave the grade empty; a comment is then only accepted together with `Should Retry`.
- **Add Comment** posts in the name of a team member. `Internal` comments are visible to team members only and do not notify the member.
- **Only Ungraded** (Get Many and Course → Get Submissions) returns the latest ungraded submission per member and task. Grading removes entries from this list, so when grading page by page, always fetch with offset 0.
- **Grader** and **Author** must be team members, not members; besides the ID, their email works as well.

### Guardian

The Guardian detects suspicious activity of members (e.g. content scraping, external video access, too many devices) and opens a case for it.

- **Member** accepts the global member ID or the email, e.g. the member ID from a Guardian trigger.
- **Acting Team Member** is required for every action. It is recorded in the Guardian timeline as the one who took the action and needs the permission to update members.
- **Get Many Cases** returns the cases with one status (default `OPEN`), most recently updated first. **Get Case** adds the newest 50 detections and the review timeline.
- **Block** locks the member out until `Blocked Until` or until a team member unblocks them, and closes the open case as `BLOCKED`. **Mark as No Threat** closes it as `IGNORED` and resets the risk score. **Whitelist** stops all detections for the member and closes it as `WHITELISTED`.
- **Request Clarification** asks the member a question. `Lock Member Until` decides whether they are locked out until they answered, until a team member reviewed the answer, or not at all. Only for monitored members that are not blocked.
- Every action returns the new Guardian status of the member.

### Team member roles

LearningSuite now has tenant roles: a team member can have several roles, and besides the system roles there are custom roles.

- Roles of type `global` apply to the whole platform, roles of type `course` can also be bound to single courses. A team member has at most one role per course.
- **Set Course Roles** binds a course role to up to 1000 courses and replaces the role the team member already had there. **Remove Course Roles** removes it again; access through a tenant-wide role, a category role, a bundle, or a group stays.
- **Get Courses** and **Course → Get Team Members** show the role a team member effectively has on a course (`effectiveCourseRoleId`).
- The course dropdown lists published courses. For a course that is not published yet, use the course ID returned by Get Courses.
- The role filter of the webhook events New Login and User Activation Status Changed still takes the legacy roles (`owner`, `admin`, `course-admin`, `trainer`, `user-admin`, `community-manager`, `member`).

### ⚡ Instant Webhook Trigger Setup

```

1. Add a "LearningSuite Trigger" node

2. Select the desired event (e.g., "Lesson Completed")

3. Configure optional filters

4. Activate the workflow

5. The webhook is automatically registered with LearningSuite

```

### ⏱️ Polling Trigger Setup

```

1. Add a "LearningSuite Polling Trigger" node

2. Select the desired event (e.g., "New Member")

3. Configure optional filters

4. Activate the workflow

5. The polling trigger is automatically registered with LearningSuite

```

## 🔧 API Reference

The node is based on the **LearningSuite API** and supports all publicly available endpoints.

**Base URL**: `https://api.learningsuite.io/api/v1`

**Authentication**: API key via `x-api-key` header

Complete API documentation available at: [LearningSuite API Docs](https://api.learningsuite.io/api/v1/docs/)

## 🤝 Contributing

We welcome contributions! Please note the following guidelines:

### Development Setup

```bash

# Clone Repository

git clone https://github.com/learningsuite/n8n-nodes-learningsuite.git

cd n8n-nodes-learningsuite

# Install Dependencies

npm install

# Compile TypeScript

npm run build

# Run Tests

npm test

```

### Pull Request Guidelines

1. **Fork** the repository

2. Create a **feature branch** (`git checkout -b feature/amazing-feature`)

3. **Commit** your changes (`git commit -m 'Add amazing feature'`)

4. **Push** to the branch (`git push origin feature/amazing-feature`)

5. Open a **Pull Request**

### Code Style

- TypeScript for all new Features

- Follow ESLint configuration

- Add tests for new functionality

- Update documentation

## 📝 Changelog

All notable changes are documented in [CHANGELOG.md](CHANGELOG.md).

## 🛠️ Compatibility

- **n8n Version**: 2.17.2+ (tested with latest)

- **Node Version**: 20+

- **TypeScript**: 5.0+

## ❓ Support

### Report Issues

For bugs or feature requests **in this node**, please create a [GitHub Issue](https://github.com/learningsuite/n8n-nodes-learningsuite/issues).

For questions about the LearningSuite API itself or your LearningSuite account, contact LearningSuite support.

### FAQ

**Q: Can I use multiple LearningSuite instances?**

A: Yes, simply create multiple credentials with different API keys and base URLs.

**Q: Are all API endpoints supported?**

A: The node covers all public API endpoints. For specific endpoints, use the "API Call" resource.

**Q: How do I find my LearningSuite API base URL?**

A: The default URL is `https://api.learningsuite.io/api/v1`. For custom domains, contact your LearningSuite administrator.

---

⭐ **Like this node?** Give us a star on GitHub!

💡 **Feature request?** Open an issue - we're always open to improvements!

## 📬 Maintained for LearningSuite

This integration was built for **LearningSuite** and is maintained by **[Jörg Sebening](https://github.com/rjsebening)** in collaboration with the LearningSuite team.

👉 [LearningSuite](https://learningsuite.io) · [GitHub](https://github.com/learningsuite/n8n-nodes-learningsuite) · [Support](https://learningsuite.io)

## 🙌 Huge Thanks to the Maintainer

A huge thank-you to **[Jörg Sebening](https://github.com/rjsebening)**, who built this integration for LearningSuite, laid the foundation for everything it supports today, and continues to maintain it. His work, care, and ongoing support make this official LearningSuite integration possible.

## ⚖️ Legal

* Official LearningSuite integration, developed and maintained for use with the LearningSuite Public API
* For API-related issues → contact **[LearningSuite Support](https://learningsuite.io)**
* All trademarks & logos belong to their respective owners

## 📄 License

**MIT License**
Contributions and pull requests are welcome!
