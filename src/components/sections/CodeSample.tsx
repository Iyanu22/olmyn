const lines = [
  ["h1", "Cakes"],
  ["p", "Made daily"],
  ["button", "Order"],
];

/** A beginner's first page: the code, and what it makes. The small version shows only the start of the code. */
export default function CodeSample({ small }: { small?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-lg bg-white text-ink ${small ? "flex aspect-[16/10] items-center" : "border border-line"}`}>
      <pre className={`font-mono leading-relaxed ${small ? "px-2.5 text-[0.6875rem] sm:px-5 sm:text-sm" : "p-5 text-sm sm:p-7 sm:text-base"}`}>
        <code>
          {(small ? lines.slice(0, 2) : lines).map(([tag, text]) => (
            <span key={tag} className="block">
              <span className="text-[#1a62ad]">{`<${tag}>`}</span>
              {text}
              <span className="text-[#1a62ad]">{`</${tag}>`}</span>
            </span>
          ))}
        </code>
      </pre>
      {!small && (
        <div className="border-t border-line bg-mist p-5 sm:p-7">
          <p className="text-3xl font-semibold">Cakes</p>
          <p className="mt-2">Made daily</p>
          <span className="mt-4 inline-block rounded-md bg-navy px-5 py-2 text-white">Order</span>
        </div>
      )}
    </div>
  );
}
