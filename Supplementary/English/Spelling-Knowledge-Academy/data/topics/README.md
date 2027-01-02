# Topics

Each `.txt` file holds several topics, and the app opens only the file it needs. A topic looks like this:

```
== short-id | grade | subject | strand | Title
A paragraph of the passage.

Another paragraph.
* spelling word = what it means
? Question | right answer | wrong answer | wrong answer | why
& Something to talk about | One good answer
```

- Subjects: Language, Mathematics, Science, Social Studies, Health, Arts, French.
- Every spelling word must be in the passage. The app makes example sentences, sentences to write, and
  missing-word questions from the passage.
- The writing lesson is one stretch of 90 to 100 words from the passage, chosen by `pickParagraph` in `logic.mjs`.
  Paragraphs that explain the idea in order, and use its spelling words, give the best lessons.
- Never change an `id` once it is on the site, because children's progress is saved under it.
- French passages are in French. Meanings and questions are in English.
- `plan.txt` is the full list of topics to write. A title that is ready has the same title in a `.txt` file.

A topic stays off the site until its recordings are uploaded and listed in `site/voice/topics.txt`, so new
topics can be merged before they are recorded. Run `node make.mjs` after adding rows there, too.

After any change, run `node make.mjs` here, then `node tests/content.mjs`.
`node make.mjs lines` prints every line the app can say and the topics that use it, for recording. New topics are
recorded into Cloudflare storage: see `python record.py topics` in `site/voice/record.py`.
