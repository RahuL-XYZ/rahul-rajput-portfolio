export const contactEmail = 'rahul77478@gmail.com';

export function contactDraftUrl({ name, email, message }, subjectPrefix) {
  const sender = name.trim().replace(/[\r\n]+/g, ' ');
  const subject = encodeURIComponent(`${subjectPrefix} ${sender}`);
  const body = encodeURIComponent(`From: ${sender} (${email.trim()})\n\nMessage:\n${message.trim()}`);
  return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}
