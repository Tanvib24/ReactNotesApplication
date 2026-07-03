import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {Note} from '../types/Note';
import {StorageService} from '../services/StorageService';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';
import {formatRelativeTime, getPreviewText} from '../utils/formatDate';

interface NotesListScreenProps {
  navigation: any;
}

export const NotesListScreen: React.FC<NotesListScreenProps> = ({
  navigation,
}) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotes = async () => {
    try {
      const loadedNotes = await StorageService.getAllNotes();
      setNotes(loadedNotes);
    } catch (error) {
      console.error('Failed to load notes:', error);
    } finally {
      setLoading(false);
    }
  };

  // Reload notes when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, []),
  );

  const handleDeleteNote = (note: Note) => {
    Alert.alert(
      'Delete Note',
      `Are you sure you want to delete "${note.title || 'Untitled'}"?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await StorageService.deleteNote(note.id);
              await loadNotes();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete note');
            }
          },
        },
      ],
    );
  };

  const renderNoteItem = ({item}: {item: Note}) => (
    <View style={styles.noteItemContainer}>
      <TouchableOpacity
        style={styles.noteItem}
        onPress={() => navigation.navigate('EditNote', {noteId: item.id})}
        activeOpacity={0.7}>
        <View style={styles.noteContent}>
          <Text style={styles.noteTitle} numberOfLines={1}>
            {item.title || 'Untitled'}
          </Text>
          <Text style={styles.notePreview} numberOfLines={2}>
            {getPreviewText(item.body)}
          </Text>
          <Text style={styles.noteDate}>
            {formatRelativeTime(item.updatedAt)}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteNote(item)}
        activeOpacity={0.7}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>No notes yet</Text>
      <Text style={styles.emptyStateText}>
        Tap the + button to create your first note
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notes</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('EditNote')}
          activeOpacity={0.7}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        renderItem={renderNoteItem}
        keyExtractor={item => item.id}
        contentContainerStyle={
          notes.length === 0 ? styles.emptyListContainer : styles.listContainer
        }
        ListEmptyComponent={!loading ? renderEmptyState : null}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.h1,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  addButtonText: {
    fontSize: 28,
    color: colors.background,
    fontWeight: '300',
    marginTop: -2,
  },
  listContainer: {
    padding: 16,
  },
  emptyListContainer: {
    flex: 1,
  },
  noteItemContainer: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    overflow: 'hidden',
  },
  noteItem: {
    padding: 16,
  },
  noteContent: {
    gap: 6,
  },
  noteTitle: {
    ...typography.h2,
    marginBottom: 4,
  },
  notePreview: {
    ...typography.bodySecondary,
    marginBottom: 8,
  },
  noteDate: {
    ...typography.caption,
  },
  deleteButton: {
    backgroundColor: colors.error,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    ...typography.button,
    color: colors.background,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    ...typography.h1,
    marginBottom: 8,
    color: colors.textSecondary,
  },
  emptyStateText: {
    ...typography.bodySecondary,
    textAlign: 'center',
  },
});
