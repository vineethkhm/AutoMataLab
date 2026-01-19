export function simulateDFA(dfa, input) {
  let current = dfa.start;
  const steps = [];

  for (let i = 0; i < input.length; i++) {
    const symbol = input[i];
    const next = dfa.transitions[current]?.[symbol];

    if (!next) {
      return {
        accepted: false,
        steps,
        error: `No transition from ${current} on '${symbol}'`
      };
    }

    steps.push({
      from: current,
      symbol,
      to: next
    });

    current = next;
  }

  return {
    accepted: dfa.accept.includes(current),
    steps,
    endState: current
  };
}
