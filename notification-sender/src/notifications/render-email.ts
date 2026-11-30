// Shared with the Merchant Center app (see tools/sync-shared.mjs). Keep the only import below.
import Handlebars from 'handlebars';

// Isolated instance: no globally registered helpers. The connector and the Merchant Center preview both
// render with this file, so the preview shows what is sent.
const hbs = Handlebars.create();

/** The data every template receives: the localized texts as `messages`, plus the notification's own values. */
export const templateDataOf = (
  notificationData: Record<string, unknown>,
  messages?: Record<string, unknown>
): Record<string, unknown> => ({ ...(messages ? { messages } : {}), ...notificationData });

/** Subject lines are plain text: no HTML escaping, whitespace collapsed to single spaces. */
export const renderSubject = (source: string, data: Record<string, unknown>): string =>
  hbs
    .compile(source, { noEscape: true, strict: false })(data)
    .replace(/\s+/g, ' ')
    .trim();

/** The email body: values are HTML-escaped, as `{{value}}` does in SendGrid; `{{{value}}}` is inserted as it is. */
export const renderEmailHtml = (html: string, data: Record<string, unknown>): string =>
  hbs.compile(html, { strict: false })(data);

/** Returns the parser message if a subject or body does not compile, otherwise undefined. */
export const validateHandlebars = (source: string): string | undefined => {
  try {
    hbs.precompile(source);
    return undefined;
  } catch (error) {
    return (error as Error).message;
  }
};
