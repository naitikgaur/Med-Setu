'use client';

import { useId, useState } from 'react';
import Link from 'next/link';

import { CardArrow } from './CardArrow';

type Entry = { name: string; href: string; lessons: string[] };
export default function Filter({ subjects }: { subjects: Entry[] }) {
  const id = useId();
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = subjects.filter((subject) => {
    const text = [subject.name, ...subject.lessons].join(' ').toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return <section aria-labelledby="browse-animations" className="animation-catalogue">
    <div className="animation-catalogue-head">
      <h2 id="browse-animations">Browse by subject</h2>
      <div className="animation-search">
        <label htmlFor={id} className="sr-only">Find a subject or animation</label>
        <input id={id} type="search" value={query} placeholder="Search subjects or topics"
          onChange={(event) => setQuery(event.target.value)} />
      </div>
    </div>
    {words.length > 0 && <p role="status" className="animation-filter-result">
      {results.length ? `${results.length} matching ${results.length === 1 ? 'subject' : 'subjects'}` : 'No matches. Try a subject name or a different topic.'}
    </p>}
    <ul className="animation-grid">
      {results.map((subject) => <li key={subject.href}>
        <Link href={subject.href} className="animation-card" prefetch={false}>
          <div><h3>{subject.name}</h3><p>{subject.lessons.join(' · ')}</p></div>
          <CardArrow />
        </Link>
      </li>)}
    </ul>
  </section>;
}
