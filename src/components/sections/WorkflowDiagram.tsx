const steps = [
  { by: "auto", text: "A customer sends an enquiry" },
  { by: "auto", text: "Their details are saved and a reply is drafted" },
  { by: "team", text: "You check the reply and send it" },
  { by: "auto", text: "A follow-up is scheduled if they don't answer" },
  { by: "team", text: "You confirm the order" },
];

/** An example, not a client's system. Automatic steps sit on the left and the team's on the right. */
export default function WorkflowDiagram() {
  return (
    <figure className="rounded-lg border border-line bg-white p-5 sm:p-7">
      <div className="grid grid-cols-2 gap-x-4 border-b border-line pb-3 font-semibold text-navy" aria-hidden="true">
        <p>Automatic</p>
        <p>Your team</p>
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        {steps.map(({ by, text }, index) => (
          <li key={text} style={{ gridRow: index + 1 }} className={`flex gap-2.5 rounded-md p-3.5 text-[0.9375rem] leading-snug ${by === "auto" ? "col-start-1 bg-sky" : "col-start-2 bg-navy text-white"}`}>
            <span className="font-semibold">{index + 1}</span>
            <span>
              <span className="sr-only">{by === "auto" ? "Automatic: " : "Your team: "}</span>
              {text}
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm">An example of how we might automate enquiries.</figcaption>
    </figure>
  );
}
