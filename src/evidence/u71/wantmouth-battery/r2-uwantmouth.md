# r2 fresh-eyes U71-WANTMOUTH v1.0

1. Verdict: STANDS.

2. Falsifier: A "ghost-poll" where the JSON receipt for a `WANT` write exists in the log, but the `wantmouthPoll` function fails to return the exact same bytes from the memory object within the same execution step (T35b failure). If the reader is merely reading a log rather than polling the active bus, the "machine-readable" claim is theater.
