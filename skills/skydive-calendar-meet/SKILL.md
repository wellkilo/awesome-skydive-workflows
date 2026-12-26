---
name: skydive-calendar-meet
description: Audit Apple Calendar, Google Calendar, and Zoom/Meet schedules across time zones, separating hard confirmed conflicts from optional holds while keeping all invites in draft.
---

# Calendar & Meeting Conflict Guard

Prevent double-bookings and timezone disasters without automatically emailing external attendees.

## Native Shortcuts (Google / Apple Calendar)

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Jump to Today | `t` / `⌘T` | `t` |
| Create Event | `c` / `⌘N` | `c` / `Ctrl+N` |
| Week / Day view | `w` / `d` | `w` / `d` |
| Search events | `/` / `⌘F` | `/` / `Ctrl+F` |

## Hybrid Fast-Path

- Convert every meeting time explicitly into UTC or the user's home timezone (e.g. `Asia/Shanghai UTC+8`) in a scratch table before proposing slots.
- Distinguish **Confirmed Hard Conflicts** from **Optional Holds** and **Missing Timezone** proposals.

## Procedure

1. Inspect the target date range in Week view (`w`) without modifying existing events.
2. Flag any proposed meeting missing an explicit timezone before suggesting a slot.
3. Propose 2–3 conflict-free options with a 15-minute buffer in a local draft note.
4. **Hard stop** before clicking Send Invite, Update Guests, or Decline on external meetings.

## Safety Guardrails

- Never send calendar invitations or cancellation emails to external attendees automatically.
- Never guess whether a bare time ("3pm") means PST, EST, UTC, or UTC+8 — always ask.
