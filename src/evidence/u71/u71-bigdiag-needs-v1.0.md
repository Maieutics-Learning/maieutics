# U71-BIGDIAG NEEDS v1.0 (filed from GPU observer, read-only)

Source: /code/maieuticsai/u71-bigdiag-gpu-v2 COMPLETE (RUN_EXIT=0, 100/100 correct, stepsMean 29.00, rotMean 5.6867 — K2b replicate exactly).

## EXPOSED (per-episode, 38 cols, filed kag/bigdiag-eval.csv)
primary_performance, stepwise_performance, num_steps, rotation_error, result, most_likely_object, primary_target_object, stepwise_target_object, highest_evidence, time, symmetry_evidence, monty_steps, monty_matching_steps, individual_ts_performance, individual_ts_reached_at_step, primary_target_position, primary_target_rotation_euler, most_likely_rotation, num_possible_matches, detected_location, detected_rotation, detected_scale, location_rel_body, detected_path, individual_ts_rotation_error, mean_objects_per_graph, mean_graphs_per_object, TFNP, possible_match_sources, most_likely_location, episode_avg_prediction_error, goal_states_attempted, goal_state_achieved, episode_seed, primary_target_rotation_quat, primary_target_scale, lm_id.

What this gives littles today: episode-level struggle proxies (prediction_error, num_possible_matches, symmetry/highest evidence) + outcome labels. Enough for offline FEEL-style histograms (descriptive), NOT for live control.

## MISSING (blocks live ports, each names next build)
- Per-step evidence vectors (detailCandidates 0, no detailed logs; RUNFILE has no per-step evidence table). Blocks: mouth-live top1/top2 ids, want-live gap/ent, inspector-live displacement stability.
- Per-step graph ids/hashes (no graph_memory dump per step). Blocks: fragWrite/fragPoll mem channel, hash-mismatch lie-catch, carry/sens readback.
- Per-step motor efference + sensor displacement (no displacement log per step). Blocks: swap/noise control on Big's own displacements, attribution (input-ok vs tool-missing).
- Hash-ok / health flags (no in-loop health channel). Blocks: sick-vs-clean silent logic live.

## Next builds (each own prereg+battery+countersign, unlicensed)
1. mouth-live: expose per-step evidence dict from EvidenceGraphLM (ids + margin) + graph id/hash hook, read-only observer first (no writes), then frag channel.
2. want-live: per-step gap/ent on Big evidence + swap control on Big displacements, offline ASK first (no motor), same bars (ASK>=9/12 + silent + false-want<=1/12) re-frozen per Big task.
3. inspector-live: per-step graph/displacement stability trace, report-only (no gates on Big yet).
Order: expose (read-only logging, no control) -> gate (thresholds frozen from Big distributions) -> close the loop (only with explicit motor-write license, NOT in v1.0).

## Firewall
K2b/WANT/MOUTH/INSPECTOR verdicts immutable. U71 freeze bars do not transfer to Habitat/YCB task. K3 stands (lane stays Kaggle). NO motor writes licensed by this NEEDS list.
