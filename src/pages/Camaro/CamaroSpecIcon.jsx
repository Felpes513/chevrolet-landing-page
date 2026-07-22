function CamaroSpecIcon({ type }) {
  const props = { className: `camaro-spec-icon camaro-spec-icon--${type}`, viewBox: "0 0 96 64", "aria-hidden": "true" };

  if (type === "engine") return <svg {...props}><path pathLength="1" d="M16 25h12l7-9h28l7 9h10v27H67l-5 7H34l-5-7H16V25Z"/><path pathLength="1" d="M40 16V9h17v7M22 25v-8h8M80 32h8v14h-8M38 35h20M48 27v16"/></svg>;
  if (type === "car") return <svg {...props}><path pathLength="1" d="M7 43l7-13 16-4 9-12h21l13 13 12 4 5 12v8H7v-8Z"/><path pathLength="1" d="M30 26h40M37 16l-3 10M58 16l10 11M18 39h13M67 39h16"/><circle pathLength="1" cx="27" cy="50" r="7"/><circle pathLength="1" cx="72" cy="50" r="7"/></svg>;
  if (type === "computer") return <svg {...props}><rect pathLength="1" x="12" y="9" width="72" height="42" rx="3"/><path pathLength="1" d="M39 51v7M57 51v7M31 58h34M24 21h28M24 29h38M24 37h18"/><circle pathLength="1" cx="72" cy="37" r="4"/></svg>;

  return <svg {...props}><path pathLength="1" d="M23 8v12l22 23M73 8v14L55 40"/><path className="camaro-spec-icon__belt-left" pathLength="1" d="M22 18l26 27"/><path className="camaro-spec-icon__belt-right" pathLength="1" d="M74 20L54 42"/><rect className="camaro-spec-icon__buckle" pathLength="1" x="43" y="39" width="15" height="17" rx="2"/><path className="camaro-spec-icon__tongue" pathLength="1" d="M58 47h10"/></svg>;
}

export default CamaroSpecIcon;
