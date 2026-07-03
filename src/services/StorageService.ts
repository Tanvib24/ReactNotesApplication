import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';
import {Note} from '../types/Note';

const NOTES_STORAGE_KEY = '@notes_app_notes';

export class StorageService {
  /**
   * Retrieve all notes from local storage
   */
  static async getAllNotes(): Promise<Note[]> {
    try {
      const notesJson = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
      if (notesJson) {
        const notes = JSON.parse(notesJson);
        // Sort by most recently updated first
        return notes.sort((a: Note, b: Note) => b.updatedAt - a.updatedAt);
      }
      return [];
    } catch (error) {
      console.error('Error loading notes:', error);
      return [];
    }
  }

  /**
   * Save a new note or update an existing one
   */
  static async saveNote(note: Partial<Note>): Promise<Note> {
    try {
      const notes = await this.getAllNotes();
      const timestamp = Date.now();

      if (note.id) {
        // Update existing note
        const index = notes.findIndex(n => n.id === note.id);
        if (index !== -1) {
          notes[index] = {
            ...notes[index],
            ...note,
            updatedAt: timestamp,
          } as Note;
          await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
          return notes[index];
        }
      }

      // Create new note
      const newNote: Note = {
        id: uuid.v4() as string,
        title: note.title || '',
        body: note.body || '',
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      notes.unshift(newNote);
      await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
      return newNote;
    } catch (error) {
      console.error('Error saving note:', error);
      throw error;
    }
  }

  /**
   * Delete a note by ID
   */
  static async deleteNote(id: string): Promise<void> {
    try {
      const notes = await this.getAllNotes();
      const filteredNotes = notes.filter(note => note.id !== id);
      await AsyncStorage.setItem(
        NOTES_STORAGE_KEY,
        JSON.stringify(filteredNotes),
      );
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  }

  /**
   * Get a single note by ID
   */
  static async getNoteById(id: string): Promise<Note | null> {
    try {
      const notes = await this.getAllNotes();
      return notes.find(note => note.id === id) || null;
    } catch (error) {
      console.error('Error getting note:', error);
      return null;
    }
  }
}
