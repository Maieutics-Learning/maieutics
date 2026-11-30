# dc1 confirm U71-WANTMOUTH v1.0

Verdict: STANDS

The proposal effectively closes the async-poll gap by binding the WANT packet to the MOUTH-PORT memory object, ensuring the poller receives the same bytes the writer committed in the same step. T35b (hook==mem) and T35a (no-English/no-file-read) enforce a low-latency, transparent path that eliminates the "JSON receipt" lag and prevents synthetic gap invention.
