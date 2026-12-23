# Speedcube Station

A ServiceNow speedcube service application in scope `x_escla_speedcub_1`.
The app runs on ServiceNow; local tooling builds its Fluent source into installable metadata.

## Local setup

Use nvm to select Node 22.23.5 (npm 10.9.9 was used for the initial local build):

```sh
nvm use
npm ci
npm run build
```

The repository pins ServiceNow SDK 4.15.0 and Glide 27.0.5. The lockfile preserves
the resolved dependency tree. Build output goes into the ignored `dist/` folder.
Building does not install the app into an instance.

If `nvm` is unavailable in a shell, load it first:

```sh
source "$HOME/.nvm/nvm.sh"
```

## Source and commands

- `src/fluent/generated/`: converted metadata, the identity registry `keys.ts`, and referenced server scripts.
- `now.config.json`: application scope and packaging configuration.
- `npm run build`: build the app locally.
- `npm run types`: retrieve type definitions from an authenticated instance.
- `npm run transform`: synchronize instance metadata into local Fluent source; review or save local changes first.
- `npm run deploy`: install the latest build into the authenticated instance. Build first and verify the target instance before deploying.

Instance access uses the SDK's supported authentication flow, separately from GitHub:

```sh
npx now-sdk auth --add https://escapementlabs.service-now.com
```

Keep credentials in the SDK credential store, outside source and notes.

For the saved `escapement` alias, deploy from an interactive terminal:

```sh
npm run build
npm run deploy -- --auth escapement
```

This instance requests a fresh six-digit authenticator code during deployment.
Saving Basic credentials does not eliminate that challenge. On December 22,
deployment from the agent's non-interactive command runner stopped at MFA before
installation; enter the code in your own terminal when prompted.

## Verified checkpoint

On December 22, 2026, commit `7d294f1` built successfully locally using Node
22.23.5, npm 10.9.9, and SDK 4.15.0. The build left tracked source, including
`keys.ts`, unchanged. This verifies compilation, not instance behavior or form
stability after installation. The saved `escapement` alias was verified to target
`https://escapementlabs.service-now.com` as `Trevor`. Trevor subsequently supplied
an installation-completed message from his terminal. Automatic publication of
`Notify owner when service completes` failed because its action body is empty
(`At least one Component Instance is required to publish a flow`). Trevor subsequently confirmed the form still looks good and the BR runs correctly.
These are user-reported checks; detailed scenario results and ACL testing are not recorded.


## Mock notification change

Local branch `feat/mock-service-notification`, commit `100b598`, adds one Core
Log action to the previously empty notification flow. The build passed with SDK
4.15.0; the SDK generated the action identity in `keys.ts`. Trevor supplied
`Flow activation complete: 1/1 succeeded` after deployment, confirming publication.
Trevor then closed a new request and confirmed the mock message appeared in its
flow execution. Build, deployment, publication, and this user-reported execution
check have succeeded. The change was merged into `main` through PR #1.

After deploying from your interactive terminal, confirm the flow publishes
without the empty-component warning. Save a fresh, valid service request in Open
or WIP, then update it to Closed Complete. In the flow execution details, check
that the Log action completed with:

```text
[Speedcube Station] Mock owner notification: service request is Closed Complete. Email not sent.
```

The existing `once` trigger strategy remains in place. Editing a closed request
should not trigger again; use a fresh request to test completion. This mock only
logs and does not send email or resolve a recipient.

## Instance-to-source synchronization

The validation message was edited on the instance and retrieved with
`npm run transform -- --auth escapement`. The whole-app transform also captured
published-flow metadata and a dedicated request `Form(...)` definition. The
older standalone section definition overlapped that form and caused a duplicate
section build error; it was removed in favor of `Form(...)`.

Normal and `--frozenKeys` builds passed after consolidation. Built XML preserves
the form, section, and form-section link IDs, and all 13 fields in order. The
Form API normalizes positions and generated new child element IDs. The existing
blank section caption is retained to preserve its identity mapping; its build
warning is non-blocking.

Trevor confirmed successful deployment, a correct-looking form, and the revised
validation message: `Confirm smooth turns before returning the cube.` Element
cleanup has not been independently queried, and repeat-transform stability has
since been checked: a no-change transform flipped six flow-key deletion flags,
and a normal build restored the working tree exactly to the committed version.

## ATF regression tests

`src/fluent/tests/service-completion.now.ts` defines three server-side tests in
**Speedcube Station - Service completion**:

- Incomplete Clean & lube cannot close.
- Complete Competition tune closes (including tension setting `'0'`).
- Magnet adjustment cannot close for a cube without adjustable magnets.

Each test creates and impersonates its own user with the existing speedcuber,
technician, and `itil` roles, creates fresh fixtures, validates their setup,
attempts the update, and validates the persisted state. The ITIL role is an
explicit test-context assumption: the inherited Task state write ACL requires
`itil` or `task_editor`. ACL enforcement remains enabled; application ACLs and
role definitions are unchanged.

The first suite run failed all three tests. The revision adds ITIL and setup
checks, and validates persisted state after every closure attempt. The second
run passed valid completion and correctly reached BR aborts in the two negative
cases. Their interim update-success assertions were wrong and are restored to
`record_not_updated`. Both final WIP checks remain. The corrected deployment/run is
complete: Trevor reported all three tests passed together on the third run.

After deploying with `npm run deploy -- --auth escapement`, open Automated Test
Framework > Test Suites, find the suite by name, and select Run Suite on the
development instance. These server-only tests do not need a client browser
runner. Review all three results; build success does not mean the tests passed.
