import './Results.css';

export function ResultsComponent({ common, scientific, quickFacts, learnMore, referencesData }: any) {

    const renderCitations = (citations: number[] = []) => (
        <>
        {citations.map((citationId, index) => {
            return (
            <span key={`${citationId}-${index}`}>
                [{citationId}]
            </span>
            );
        })}
        </>
    );



    return (
      <main className="container">
        <h1 className="pageTitle libreBaskerville">You're looking at a {common}</h1>
        {scientific && <h2 className="subtitle libreBaskerville italic">({scientific})</h2>}
        <section className="quick-facts">
            <h3 className='subtitle libreBaskerville'>Quick Facts</h3>

            {quickFacts?.length > 0 && (
            <ul>
                {quickFacts.map((fact, index) => (
                <li key={index}>
                    {fact.text} {renderCitations(fact.citations)}
                </li>
                ))}
            </ul>
            )}
            <a
                href={learnMore.url}
                target="_blank"
                rel="noopener noreferrer"
                className='learnMore libreBaskerville'
            >
                Learn more about {scientific} from {learnMore.source}
            </a>
        </section>
         <section className="references">
        <h3 className='subtitle libreBaskerville'>References</h3>

        <ol>
          {referencesData.map((reference) => (
            <li
              key={reference.id}
            >
              {reference.author}.{" "}
              <em>{reference.title}</em>.
              {reference.publisher &&
                ` ${reference.publisher}.`}
              {reference.year &&
                ` ${reference.year}.`}
              {" "}
              {reference.url && (
                <a
                    className='viewSource'
                    href={reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View source ↗
                </a>
              )}
            </li>
          ))}
        </ol>
      </section>
      </main>
  );
}