import {
  NAME_MIN_LENGTH,
  MESSAGE_MIN_LENGTH,
  MESSAGE_MAX_LENGTH,
} from './contact';

export const CONTACT_ERRORS = {
  NAME_REQUIRED: 'Name is required.',
  NAME_LENGTH: `Name must be at least ${NAME_MIN_LENGTH} characters long.`,
  SUBJECT_REQUIRED: 'Please choose a subject.',
  MESSAGE_REQUIRED: 'Message is required.',
  MESSAGE_MIN_LENGTH: `Message must be at least ${MESSAGE_MIN_LENGTH} characters long.`,
  MESSAGE_MAX_LENGTH: `Message must be at most ${MESSAGE_MAX_LENGTH} characters long.`,
};

export const CONTACT_SUCCESS = {
  SENT: 'Message sent!',
};