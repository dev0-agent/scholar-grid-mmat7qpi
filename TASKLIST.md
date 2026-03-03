# Task List

This file shows the current progress of all tasks in this project.
It is automatically updated by dev0 as tasks are completed.

---

## Phase 1

- [x] ⏳ **Define Data Models and Storage Utility**
  Create TypeScript interfaces for `Subject` (id, name, color) and `StudySession` (id, subjectId, date, duration, topic, isCompleted). Implement a `useLocalStorage` hook or a simple storage service to handle CRUD operations for these entities. Create a central Context or Store to expose this data to the app.

## Phase 2

- [ ] ⏳ **Implement Subject Management UI**
  Create a settings or sidebar component that allows users to add, edit, and delete subjects. Include a simple color picker (or preset color swatches) for each subject. Ensure changes persist to local storage via the store created in Task 1.

- [ ] ⏳ **Build Calendar Grid Component**
  Develop the main calendar view using `date-fns`. It should render a 7-column grid for the current month. Include header controls to navigate between months. The grid cells should represent days and display the date number. Do not render sessions yet, just the grid structure.

- [ ] ⏳ **Create 'Add Session' Dialog**
  Implement a Dialog/Modal triggered by clicking a day on the calendar or a global 'Add' button. The form should allow selecting a Subject (from Task 2), setting a time/duration, and adding a topic note. Saving should update the store.

- [ ] ⏳ **Render Sessions on Calendar**
  Update the Calendar Grid to display `StudySession` items within their respective day cells. Sessions should appear as small cards or pills, colored according to their Subject. Handle overflow (e.g., if there are too many sessions for one day cell).

## Phase 3

- [ ] ⏳ **Implement Session Completion & Details**
  Add interactivity to the session cards. Clicking a session should open a detail view (popover or dialog) allowing the user to mark it as 'Completed' or delete it. Completed sessions should have a distinct visual style (e.g., dimmed, strike-through, or checkmark icon).

- [ ] ⏳ **Add Progress Dashboard**
  Create a simple dashboard or summary view (could be above the calendar). Display metrics like 'Total Study Hours Planned vs. Done' for the current month, and a breakdown of hours per Subject.

## Phase 4

- [ ] ⏳ **UI Polish and Responsive Adjustments**
  Refine the styling. Ensure the calendar grid collapses gracefully on mobile (perhaps switching to a list view or a simplified day view). Add empty states for days with no study sessions. Add transitions for opening dialogs.

---

_Last updated by dev0 automation_
