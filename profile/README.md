<!-- To rebuild the illustrations, run npm ci && npm run build in profile/art. -->
<p>
  <picture>
    <source media="(max-width: 600px)" srcset="/profile/assets/hero-mobile.svg">
    <img src="/profile/assets/hero.svg" width="100%" alt="Voltium. A machine for every task. Linux microVMs for agents and CI.">
  </picture>
</p>

**Voltium** is a [tame.gg](https://tame.gg) subsidiary building cloud infrastructure for developers and AI agents. Our first release will use [Firecracker](https://github.com/firecracker-microvm/firecracker) microVMs to give each job its own Linux kernel, filesystem and network stack.

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="/profile/assets/workloads-mobile.svg">
    <img src="/profile/assets/workloads.svg" width="100%" alt="Parallel runs and snapshots. Three machines each serve an app on port 3000. A stack of saved states rolls back in time.">
  </picture>
</p>

**Run three branches on the same port.** Give three coding agents separate checkouts and test databases. Each gets its own machine, so all three can start the app on `localhost:3000` and run the same browser tests at once.

**Reopen a failed build.** Have CI save a snapshot when an overnight build fails. In the morning, restore the machine, inspect the generated files and rerun the failing command with the same dependencies.

## How a job runs

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="/profile/assets/workflow-mobile.svg">
    <img src="/profile/assets/workflow.svg" width="100%" alt="The CLI or SDK sends a request to the control plane. A host boots a Linux microVM to run the command.">
  </picture>
</p>

1. **Request a machine.** Choose a Linux image, CPU count and memory limit through the CLI, SDK or API.
2. **Find a host.** The control plane schedules the job on a physical server with enough capacity.
3. **Boot Linux.** The host starts a Firecracker microVM with the kernel and root filesystem for that image.
4. **Run the command.** A guest agent inside the VM starts your process and sends back its output and exit code.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/profile/assets/footer-dark.svg">
  <img src="/profile/assets/footer-light.svg" width="100%" alt="">
</picture>

<p>
  <a href="https://tame.gg">
    <picture>
      <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="/profile/assets/tame-mobile-dark.svg">
      <source media="(max-width: 600px)" srcset="/profile/assets/tame-mobile-light.svg">
      <source media="(prefers-color-scheme: dark)" srcset="/profile/assets/tame-dark.svg">
      <img src="/profile/assets/tame-light.svg" width="100%" alt="Visit tame.gg. Small team. Useful tools.">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://tame.gg">tame.gg</a> &nbsp;·&nbsp; <a href="https://tame.gg/devs">Team</a> &nbsp;·&nbsp; <a href="https://github.com/tame-gg">GitHub</a>
</p>
