# TASK-public-legal-policies — zeropotz public website

**Repository** `zeropotz-website`  
**Implementation** Antigravity  
**Branch** `task-public-legal-policies`

Add the four supplied policy drafts to the existing public website routes. Keep the route URLs, canonical metadata, footer navigation and signed-out access. Use the supplied copy as the source of truth for the text and preserve its wording while adapting the markup.

| Existing route | Markdown source in this task folder |
| --- | --- |
| `/privacy` | [Privacy Policy](policies/Zeropotz_Privacy_Policy.md) |
| `/terms` | [Terms of Service](policies/Zeropotz_Terms_of_Service.md) |
| `/data-deletion` | [Data Deletion](policies/Zeropotz_Data_Deletion.md) |
| `/directory-standards` | [Directory Standards](policies/Zeropotz_Directory_Standards.md) |

[Policy setup notes](Zeropotz_Policy_Setup_Notes.md) are an internal reference. Keep them out of the public route content. Start with the current policy page files under `src/app` and reuse the website’s layout and typography. Render real headings, lists, links and readable tables. Test small screens and keyboard navigation.

## Contacts and release checks

Populate placeholders only from confirmed business details and approved legal decisions. This includes the operator, business address, named Grievance Officer, monitored privacy and legal addresses, effective date, court jurisdiction and liability term. Record unresolved fields in `IMPLEMENTATION.md`. Use protected preview or local review for incomplete drafts and keep unapproved placeholders out of production.

Verify where each link goes after rendering. The privacy contact must support signed-out account and provider-data requests. Keep directory correction and withdrawal linked to Listing Help. Check that the public copy matches the actual directory approval and withdrawal behavior and the connected-data deletion process, including the provider deadlines described in the draft. Record gaps that need app work or an operational owner. Limit this branch to the public website and its handoff files. Use a separate task for app changes or provider-console work if needed.

## QA and branch delivery

1. Check Git status and base the task on the latest intended website revision. Preserve existing task branches and unrelated work.
2. Verify all four policy routes signed out on mobile and desktop. Check footer and policy cross-links, canonical URLs, accessibility, contact actions and readable tables. Confirm the setup notes are absent from public pages.
3. Run lint, type check, relevant existing tests and the production build using the repository’s commands. Record commands, outcomes, routes tested, the preview URL if available, and unresolved publication blockers in `IMPLEMENTATION.md` alongside this brief.
4. Commit and push only the website branch `task-public-legal-policies`. Report the commit and push status. Production publication requires separate approval of the final copy and the release.
