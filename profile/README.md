<img src="/profile/assets/voltium.svg" width="100%" alt="Voltium">

## A microVM for every task

**Voltium** is a [tame.gg](https://tame.gg) subsidiary building cloud infrastructure for AI agents and CI pipelines. We’re developing a CLI and API so you can give each job its own isolated Linux virtual machine.

## Two agents, one bug

A checkout test is off by a cent. One coding agent tries rounding each line item. Another tries rounding the total. Here’s how we plan to let you compare the two fixes.

<img src="/profile/assets/parallel-runs.svg" width="100%" alt="Two agents start from the same Linux image. Agent A’s tests pass. Agent B’s test fails, and its machine is saved as a snapshot.">

1. **Start from the same image.** Give both agents the same commit, dependencies and test data.
2. **Run both fixes in parallel.** Each agent can start the app on `localhost:3000` and reset its database without affecting the other.
3. **Revisit the failure.** Agent A’s fix passes. Agent B’s fails. Restore a snapshot of B’s machine to inspect the cart, check the rounding and rerun the test.

---

[Meet the team](https://tame.gg/devs) · [More from tame.gg](https://github.com/tame-gg)
