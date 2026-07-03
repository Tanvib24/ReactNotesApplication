# Notes App

An offline-first notes application built with React Native. Create, edit, and delete notes that persist locally on your device.

## Features

- ✅ **Create Notes**: Add new notes with title and body text
- ✅ **Edit Notes**: Modify existing notes anytime
- ✅ **Delete Notes**: Remove notes with confirmation dialog
- ✅ **Offline-First**: All data stored locally using AsyncStorage
- ✅ **Persistent Storage**: Notes survive app restarts and device reboots
- ✅ **Clean UI**: Modern, minimal interface with consistent design
- ✅ **No Internet Required**: Works completely offline

## Screenshots

### Notes List Screen
- Displays all saved notes
- Shows title, preview of body text, and last updated time
- Tap a note to edit it
- Delete button for each note
- Floating action button (+) to create new notes
- Empty state when no notes exist

### Create/Edit Note Screen
- Title input field (max 100 characters)
- Multi-line body text area
- Save button to persist changes
- Cancel button with unsaved changes warning
- Auto-focus on title for new notes

## Technical Stack

- **React Native 0.85.3**: Cross-platform mobile framework
- **TypeScript**: Type-safe development
- **React Navigation**: Screen navigation
- **AsyncStorage**: Local data persistence
- **React Hooks**: State management

## Installation & Build

See [BUILD_INSTRUCTIONS.md](BUILD_INSTRUCTIONS.md) for detailed setup and build instructions.

### Quick Start

```bash
# Install dependencies
npm install

# Run on Android
npx react-native run-android

# Build release APK
cd android && ./gradlew assembleRelease
```

## Project Architecture

### Directory Structure
```
src/
├── navigation/       # Navigation configuration
├── screens/          # Screen components
├── services/         # Business logic (storage)
├── styles/           # Design system (colors, typography)
├── types/            # TypeScript interfaces
└── utils/            # Helper functions
```

### Key Components

**StorageService**: Handles all AsyncStorage operations
- `getAllNotes()`: Retrieve all notes, sorted by update time
- `saveNote()`: Create or update a note
- `deleteNote()`: Remove a note by ID
- `getNoteById()`: Fetch a single note

**NotesListScreen**: Main screen showing all notes
- Loads notes on focus (refreshes when returning from edit screen)
- Displays notes in a scrollable list
- Delete confirmation dialog
- Empty state for first-time users

**EditNoteScreen**: Create/edit note interface
- Handles both new notes and editing existing ones
- Validates that note isn't empty before saving
- Warns about unsaved changes on cancel
- Keyboard-aware scrolling

### Design System

**Colors**: Indigo primary color with neutral grays
- Primary: #6366F1 (Indigo)
- Background: #FFFFFF (White)
- Text: #111827 (Dark gray)
- Borders: #E5E7EB (Light gray)

**Typography**: Clear hierarchy with 6 text styles
- H1: 28px, bold (screen titles)
- H2: 20px, semibold (note titles)
- Body: 16px, regular (note content)
- Body Secondary: 14px (previews)
- Caption: 12px (timestamps)

**Spacing**: Consistent 16px base unit
- Screen padding: 16-20px
- Component margins: 12-16px
- Internal padding: 12-16px

## Data Model

```typescript
interface Note {
  id: string;           // UUID v4
  title: string;        // Note title
  body: string;         // Note content
  createdAt: number;    // Unix timestamp
  updatedAt: number;    // Unix timestamp
}
```

## User Experience Decisions

### Why These Features?

**Offline-First**: No backend complexity, instant performance, works anywhere

**Delete Confirmation**: Prevents accidental data loss

**Unsaved Changes Warning**: Protects user work

**Auto-Sort by Update Time**: Most recent notes appear first

**Preview Text**: See note content without opening

**Relative Timestamps**: "2h ago" is more intuitive than "2:34 PM"

**Empty State**: Guides new users on what to do

### What's Not Included (By Design)

❌ **No Cloud Sync**: Keeps app simple, no auth required
❌ **No Categories/Tags**: Focused feature set
❌ **No Rich Text**: Plain text is universal and fast
❌ **No Search**: Small scope, scroll is sufficient
❌ **No Sharing**: Offline-first means local-only

## Testing the App

### Manual Test Cases

1. **Create a note**
   - Tap + button
   - Enter title and body
   - Tap Save
   - Verify note appears in list

2. **Edit a note**
   - Tap existing note
   - Modify content
   - Tap Save
   - Verify changes persist

3. **Delete a note**
   - Tap Delete on a note
   - Confirm deletion
   - Verify note is removed

4. **Persistence test**
   - Create several notes
   - Close app completely
   - Reopen app
   - Verify all notes are still there

5. **Empty state**
   - Delete all notes
   - Verify empty state message appears

6. **Unsaved changes**
   - Start editing a note
   - Tap Cancel
   - Verify warning dialog appears

## Performance Considerations

- **Lazy Loading**: FlatList only renders visible items
- **Optimized Re-renders**: React.memo and useCallback where needed
- **Efficient Storage**: JSON serialization for AsyncStorage
- **No Network Calls**: Zero latency for all operations

## Future Enhancements (Out of Scope)

- Search functionality
- Categories/folders
- Rich text formatting
- Note sharing
- Cloud backup
- Dark mode
- Note pinning
- Markdown support

## License

This project was created as a technical assessment submission.

## Contact

For questions about this implementation, please refer to the BUILD_INSTRUCTIONS.md file or review the inline code comments.
