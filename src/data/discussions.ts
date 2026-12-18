// The public discussion schedule (Constitution, Art. VIII §3: the reading schedule).
//
// Each Sunday is one discussion: a topic, sometimes a guest, and a few readings to do
// beforehand so the conversation can skip the basics. The Discussions page lists them;
// the home page shows the next one.
//
// To add a discussion, add an entry like this:
//
//   {
//     date: '2027-02-07',            // a Sunday, YYYY-MM-DD; leave out while unscheduled
//     semester: 'Spring 2027',       // groups the archive; leave out while unscheduled
//     topic: 'Faction',
//     question: 'Can a republic survive parties?',   // optional, one opening question
//     guest: { name: 'Jane Doe', role: 'Professor of Politics' },   // optional
//     leader: 'John Doe',            // optional Discussion Leader
//     field: 'Politics',
//     readings: [
//       { title: 'Federalist No. 10', author: 'James Madison', year: '1787',
//         link: 'https://example.com/reading.pdf', note: 'Start here' },
//     ],
//   },
//
// Undated discussions show "Date to come" after the dated ones. The site works out on
// its own which discussions are upcoming and which are past.

export type Field =
  | 'Philosophy'
  | 'Politics'
  | 'Law'
  | 'Economics'
  | 'Technology & AI'
  | 'History'
  | 'Current Events';

export interface Reading {
  title: string;
  author: string;
  year?: string;
  link?: string; // where members can get it
  note?: string; // a few words, e.g. which part to read
}

export interface Discussion {
  date?: string;
  semester?: string; // e.g. "Spring 2027"; used to group the archive
  topic: string;
  question?: string;
  guest?: { name: string; role?: string };
  leader?: string; // Discussion Leader; leave blank if not yet appointed
  field: Field;
  readings: Reading[];
}

export const discussions: Discussion[] = [];
