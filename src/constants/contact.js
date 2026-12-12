export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 1000;
export const NAME_MIN_LENGTH = 2;

export const CONTACT_HERO = {
  EYEBROW: 'Contact us',
  TITLE: 'We would love to',
  TITLE_ACCENT: 'hear from you.',
  DESCRIPTION:
    'Questions, feedback or partnership ideas? Send us a message and we will get back to you as soon as we can.',
};

export const CONTACT_SUBJECTS = [
  { value: 'general', label: 'General question' },
  { value: 'bug', label: 'Bug report' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'other', label: 'Other' },
];

export const CONTACT_INFO = {
  EMAIL: 'support@savepoint.com',
  REPLY_TIME: 'We reply within 24 hours.',
};

export const CONTACT_SOCIALS_SECTION = {
  TITLE: 'Find us online',
  SUBTITLE: 'Join the community and follow the latest news.',
};

// icon: ключ иконки, соответствие ключам задаётся в виджете ContactSocials
export const CONTACT_SOCIALS = [
  {
    id: 'instagram',
    icon: 'instagram',
    name: 'Instagram',
    text: 'Screenshots, news and behind the scenes.',
    href: '#',
  },
  {
    id: 'discord',
    icon: 'discord',
    name: 'Discord',
    text: 'Chat with players and the team.',
    href: '#',
  },
  {
    id: 'github',
    icon: 'github',
    name: 'GitHub',
    text: 'Follow the development of the project.',
    href: '#',
  },
];