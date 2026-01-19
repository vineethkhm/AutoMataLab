export function validateDFA(dfa) {
  const errors = [];

  const states = dfa.states || [];
  const accept = dfa.accept || [];

  // Start state
  if (!states.includes(dfa.start)) {
    errors.push(`Start state '${dfa.start}' is not defined`);
  }

  // Accept states
  accept.forEach((s) => {
    if (!states.includes(s)) {
      errors.push(`Accept state '${s}' is not defined`);
    }
  });

  // Transition checks
  states.forEach((from) => {
    const transitions = dfa.transitions[from];
    if (!transitions) {
      errors.push(`State '${from}' has no transitions`);
      return;
    }

    Object.entries(transitions).forEach(([symbol, to]) => {
      if (!states.includes(to)) {
        errors.push(
          `Transition error: ${from} --${symbol}--> ${to} (state not defined)`
        );
      }
    });
  });

  return errors;
}