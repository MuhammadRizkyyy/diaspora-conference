const eventStart = "2027-01-07T08:00:00+07:00";
const eventDate = new Date(eventStart);
const timeZone = "Asia/Jakarta";

export const EVENT_YEAR = eventStart.slice(0, 4);
export const EVENT_NAME = `The 1st Indonesian Diaspora Business Summit ${EVENT_YEAR}`;
export const EVENT_START_TIME = eventDate.getTime();
export const EVENT_DATE_LABEL = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone }).format(eventDate);
export const EVENT_DATE_WITH_WEEKDAY = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone }).format(eventDate);
