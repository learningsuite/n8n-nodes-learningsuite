# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.8.0] - 2026-12-15

### Added

- Support for LearningSuite API 1.33.1
- **Guardian resource** for the new `/guardian` endpoints
  - **Get Many Cases** for `GET /guardian/cases`, with status filter (`OPEN`, `AWAITING_CLARIFICATION`, `CLARIFICATION_RECEIVED`, `CLOSED`) and limit/offset
  - **Get Case** for `GET /guardian/cases/{caseId}`: the case with its newest 50 detections and its review timeline; dropdown with all cases that are not closed
  - **Get Member Status** for `GET /guardian/members/{userId}`: monitored, blocked, or whitelisted, current restriction, risk score, and open case
  - **Add Note**, **Mark as No Threat**, **Block**, **Unblock**, **Request Clarification**, **Whitelist**, and **Remove From Whitelist** for the `/guardian/members/{userId}/…` actions, each in the name of an acting team member (`adminUserId`); Block with optional `Blocked Until`, Request Clarification with `Lock Member Until` (`sent`, `reviewed`, `none`)
- **Guardian webhook events** in the instant trigger and in Webhook → Create/Update Subscription
  - **Guardian Case Opened** (`guardian.caseOpened`), with optional `minRating` filter
  - **Guardian Member Restriction Changed** (`guardian.memberRestrictionChanged`), with optional `action` filter (`blocked`, `clarificationRequested`, `unblocked`, `released`)
  - **Guardian Clarification Received** (`guardian.clarificationReceived`)
- **Webhook → Get Sample Data**: `Guardian Case Opened Events`, `Guardian Member Restriction Changed Events`, and `Guardian Clarification Received Events`
- **Team Member → Get Roles** for `GET /team-members/roles`: all tenant roles (system and custom roles) with type (`global` or `course`) and permissions
- **Team Member → Get Courses** for `GET /team-members/{userId}/courses`: the courses of a team member with the role they effectively have on each
- **Team Member → Set Course Roles** for `PUT /team-members/{userId}/courses`: binds a course role to up to 1000 courses; role dropdown with the tenant roles of type `course`
- **Team Member → Remove Course Roles** for `DELETE /team-members/{userId}/courses`
- **Course → Get Team Members** for `GET /courses/{courseId}/team-members`, with limit/offset
- **Hub → Add Access**: `Team Members` with role `Member` or `Editor` (`teamMembers`); **Hub → Remove Access**: `Team Member Names or IDs` (`teamMemberIds`)

### Changed

- **Role → Get Many** is marked as deprecated in its description and shows a notice: LearningSuite API 1.33.1 deprecated `GET /user/roles`. The operation keeps working; use Team Member → Get Roles for the new tenant roles
- The role filter of the webhook events New Login (`userRoleId`) and User Activation Status Changed (`roleId`) lists the legacy roles from a fixed list instead of loading them from `GET /user/roles`; the API accepts only these values there
- The team member dropdowns show the tenant roles (`roleIds`) of a team member instead of the deprecated `roleId`
- **Team Member → Get by ID** accepts an email as well
- **Custom Fields**: the descriptions of `Profile ID`, `Profile Index`, and `Profile Name` explain that a profile that does not exist now fails with status 400 (Get Store Values still falls back to the default profile)
- **Member → Add Bundles to Member**: the description of `Pause Until` explains that only the calendar date in UTC is used and that the pause ends at midnight in the time zone of the platform

## [1.7.0] - 2026-11-17

### Added

- Support for LearningSuite API 1.31.1
- **Certificate Issued** webhook event (`certificate.issued`) in the instant trigger and in Webhook → Create/Update Subscription, with an optional course filter (`courseInstanceId`). The payload contains the member, the course and the certificate with trigger, exam score and a signed PDF download URL (valid for 7 days)
- **Webhook → Get Sample Data**: `Certificate Issued Events` for `GET /webhooks/sample-data/certificate-issued-events`, with an optional course filter
- **Custom Fields → Get File** for `GET /custom-fields/store/{userId}/files/{fileId}`: a custom field file of a user with a signed download URL (valid for 7 days)
- **Custom Fields → Get Field Files** for `GET /custom-fields/store/{userId}/fields/{fieldKey}/files`: all files of a file, image, video, or audio field with signed download URLs, one item per file with the `profileIndex` of its profile

### Changed

- **Member → Add Bundles to Member**: the descriptions of `Pause Until` and `Unlimited Pause` explain the behaviour documented in API 1.31.1: for a member who has the bundle only through a group, the call creates a paused direct access, so the member is paused although the group still grants access
- Operation names, actions and descriptions follow the n8n UX guidelines. Only the displayed texts change, the operation values stay the same, so existing workflows keep working; nodes already on the canvas keep their names
  - The resource is no longer repeated in the operation name, because the editor shows it above: e.g. Member → **Create** (was Create Member), Group → **Get** (was Get Group by ID), Course → **Get Members** (was Get Course Members), Webhook → **Get Many Subscriptions** (was Get Webhook Subscriptions), Hub → **Add Access** (was Give Hub Access)
  - Actions are sentence case without articles (`Create member` instead of `Create a member`), `getAll` actions start with `Get many`, and the Custom Fields actions are short (`Get custom field profile by card` instead of a full sentence)
  - Descriptions use the standard wording (`Retrieve a …`, `Retrieve a list of …`)
- Placeholders start with `e.g.`; prompt texts like `Enter value` were replaced by examples, and dropdowns and the date picker no longer have a placeholder
- `@n8n/scan-community-package` 0.44.0 and 1.3.0 pass without warnings
- `npm run lint:scan` uses `@n8n/scan-community-package` 0.44.0 and its own local scan (`analyzeLocalPackage`) instead of rebuilding the two lint passes by hand; the TypeScript pin is no longer needed. Warnings are listed as well, and `SCANNER_VERSION=<version>` runs another scanner version, e.g. a release candidate

## [1.6.1] - 2026-10-29

### Added

- Support for LearningSuite API 1.28.1
- **Submission resource** for the new `/submissions` endpoints
  - **Get** for `GET /submissions/{submissionId}`: the submission with its grading and all comments
  - **Get Many** for `GET /courses/{courseId}/submissions`, with limit/offset and the `onlyUngraded` filter
  - **Grade** for `POST /submissions/{submissionId}/grade`, with grader, optional grade (0–100), comment, and `shouldRetry`
  - **Add Comment** for `POST /submissions/{submissionId}/comments`, with author and the `internal` flag
  - Submission dropdown for Get, Grade, and Add Comment: after choosing an optional course, it lists the latest 100 submissions with member, task, date, and grading status
- **Course → Get Course Submissions**: `Only Ungraded` filter (`onlyUngraded`); the response now contains the `grading` of each submission

### Changed

- **Hub → Delete Hub** is hidden from the operation list: LearningSuite API 1.28.1 removed `DELETE /hub/{hubId}`, and the API now answers with an invalid path error. The handler stays in the code in case the endpoint returns; existing workflows that use it fail with that API error until then.

## [1.6.0] - 2026-10-20

### Added

- Support for LearningSuite API 1.28.0
- **Hub → Delete Hub** for `DELETE /hub/{hubId}`; hub templates can be deleted as well
- **Member → Get Member AI Credits** for `GET /members/{memberId}/ai-credits`
- **Calendar Event → Get Analytics** for `GET /calendar-events/{calendarEventSeriesId}/analytics`, with occurrence date, limit/offset and the `onlyWithActions` filter
- **Member → Get Many**: `Created After` / `Created Before` filters (`created_at_gte` / `created_at_lte`)
- **Member → Add Bundles to Member**: `Pause Until`, `Unlimited Pause`, `Resume Pause` and `Remove Access Until Override` (sends `accessUntilOverride: null`); the endpoint now updates existing accesses as well
- **Custom Fields → Get Definitions**: `Field Key Names or IDs` filter (`fieldKeys`, max. 50)
- Login type `app-email-password` in the `login.new` webhook filter, the instant trigger and the login sample data; the sample data also gained the missing `app-email-code`

### Changed

- Date options of Add Bundles to Member are normalized to the API's ISO date-time format with time zone; unparsable dates now fail with a clear error instead of an API validation error
- Create Lesson: the video URL description mentions Google Drive and Dropbox share links
- `@n8n/node-cli` updated to 0.52.6; its lint now agrees with `@n8n/scan-community-package` that trigger nodes must not set `usableAsTool`, so the ESLint override for trigger files is gone and `eslint.config.mjs` is the n8n default again

## [1.5.0] - 2026-08-25

### Added

- **Calendar Event resource** covering the `/calendar-events` endpoints of LearningSuite API 1.25.0 — get many, create, update, and delete event series
- Reminder settings per channel (push/email) with configurable lead minutes
- Per-phase link stages (before/during/after) including button label, icon, color, status badge, and availability windows relative to the event
- Access assignment on create via members, groups, and bundles
- Automatic mapping for the update operation through a resource mapper, so a Get Many result can be piped straight into it
- Clearing of nullable fields (description, duration, end date) with the expression `{{ null }}`

### Changed

- README and German README list the actual action names of all 16 resources and 100 operations, plus a usage section for calendar events
- README states the maintainership correctly: the node is maintained by its original author and has been published by LearningSuite; the outdated "unofficial" disclaimers were removed
- The changelog moved out of the README into this file
- Code comments and the team member fallback label are English throughout, matching the LearningSuite distribution of this integration
- Node descriptions credit `agentur-systeme.de` again, as they did before 1.3.6

### Removed

- The `requestDefaults` block of the main node. It was never consulted — the node is programmatic and every request builds its own base URL from the credentials in `shared/request.ts`.

## [1.4.1] - 2026-08-11

### Fixed

- n8n cloud community verification

## [1.4.0] - 2026-07-23

### Added

- AI concierge endpoint

## [1.3.6] - 2026-06-17

### Added

- New group endpoint

## [1.3.5] - 2026-05-27

### Added

- Support for LearningSuite API 1.21.0 updates

## [1.3.4] - 2026-05-13

### Added

- Create community post operation

## [1.3.3] - 2026-05-05

### Added

- AI agent chat operation for `/ai-agents/{agentId}/chat`

## [1.3.2] - 2026-04-28

### Added

- Agent action webhook filters for tool key and agent ID

## [1.3.1] - 2026-04-27

### Fixed

- Custom field load options now load all available fields

## [1.3.0] - 2026-04-17

### Added

- Custom field file uploads from a public URL

## [1.2.3] - 2026-04-09

### Added

- AI agent endpoints and the `agentAction.executed` webhook event

Versions 1.2.1 and 1.2.2 (both 2026-04-09) were republishes of the same change.

## [1.2.0] - 2026-04-09

### Added

- File upload support for file, image, video, and audio custom fields, including file value modes (add, replace, replace when the field limit is reached) and the LearningSuite file limits (`maxFiles`, `maxImages`, `maxVideos`, `maxAudios`)
- Improved handling for custom field profile cards and default profiles

## [1.1.0] - 2026-04-08

### Fixed

- Empty optional parameters are stripped before the API request
- `moduleResolution` switched to node16

## [1.0.4] - 2026-03-29

### Fixed

- Preparation for the n8n cloud release

## [1.0.3] - 2026-03-19

### Added

- Course progress handlers for members, including course ID to course instance ID mapping
- Custom field operations and their properties
- Webhook filters, trigger filters, and sample data for `user.activationStatusChanged`
- `course_getLessonsInCourse` load options method

## [1.0.2] - 2026-02-08

### Added

- Shared custom fields logic, helper utilities, and a resource mapper

### Changed

- Unified API error handling and centralized shared exports
- Custom fields handlers stabilized and made production-ready against the new API endpoints

### Fixed

- Find-or-create member logic

## [1.0.1] - 2026-02-05

### Added

- More polling trigger events and pagination settings

### Changed

- Polling trigger stability, deduplication, and reset logic

### Fixed

- Default value of the webhook sample data property

## [1.0.0] - 2026-01-28

### Changed

- First stable release

## [0.1.16] - 2026-01-12

### Changed

- Updated webhook, course, and instant trigger properties, handlers, and load options

## [0.1.15] - 2025-12-29

### Fixed

- Missing limit/offset handling and the `includeGroups` boolean check

## [0.1.14] - 2025-12-11

### Changed

- Removed the old credential test and updated the node definitions to meet the new n8n security and linting requirements

## [0.1.13] - 2025-11-27

### Added

- Push notification support

## [0.1.12] - 2025-11-25

### Added

- `course.updated` instant trigger event and its webhook handling

### Changed

- Clearer descriptions for webhook, member, and community parameters

## [0.1.11] - 2025-11-21

### Added

- Hub resource mapper that builds the template variable schema dynamically, with caching
- Query parameters (limit, offset, includeProgress) for course member and submission queries

### Fixed

- Community badge load options now send the proper query parameters

## [0.1.10] - 2025-11-18

### Changed

- `communityPost.commented` load options use team member IDs

## [0.1.9] - 2025-11-05

### Fixed

- Commenting on a post

## [0.1.8] - 2025-11-05

### Added

- Community features

## [0.1.7] - 2025-10-31

### Added

- Team-related features and the `getScopedParam` utility

### Changed

- Request layer, handlers, and load options refactored; icons moved to a dedicated folder

## [0.1.6] - 2025-10-24

### Fixed

- Popup name not showing in the dropdown

## [0.1.5] - 2025-10-16

### Changed

- Updated trigger, community, member, module, and webhook handlers

## [0.1.4] - 2025-09-25

### Fixed

- Webhook handler

## [0.1.3] - 2025-09-23

### Fixed

- Corrected descriptions and packaging details, released as 0.1.1, 0.1.2, and 0.1.3 on the same day

## [0.1.0] - 2025-09-23

### Added

- Initial release with full LearningSuite API integration
- Webhook triggers for real-time automation and polling triggers
- Find-or-create logic for members and groups
- Custom fields resource with full CRUD support
- Course progress management (get/set/reset)
- API call resource for custom endpoints
