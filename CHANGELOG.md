# @omnidotdev/runa-app

## 0.4.0

### Minor Changes

- [#195](https://github.com/omnidotdev/runa-app/pull/195) [`ff8db36`](https://github.com/omnidotdev/runa-app/commit/ff8db36d50d6ba118f344cdf5ffdc40ec62f26d8) Thanks [@coopbri](https://github.com/coopbri)! - Text and images that don't pass Omni's content check now say so plainly, with a next step and a link to contact support, in a message that stays until you close it.

### Patch Changes

- [#198](https://github.com/omnidotdev/runa-app/pull/198) [`a1825f1`](https://github.com/omnidotdev/runa-app/commit/a1825f103a5929911972c58fd2aa3690767ef1f5) Thanks [@coopbri](https://github.com/coopbri)! - Pages no longer flicker while loading when the account menu shows your email.

- [#194](https://github.com/omnidotdev/runa-app/pull/194) [`c78a409`](https://github.com/omnidotdev/runa-app/commit/c78a409c65bc1d5180805ace18fef8a91a8f55a0) Thanks [@coopbri](https://github.com/coopbri)! - Self-hosted installs no longer trust a client-sent `cf-connecting-ip` header for sign-in rate limits and session IPs. Set `TRUSTED_PROXY_HEADERS=cf-connecting-ip` when the app runs behind Cloudflare.

- [#193](https://github.com/omnidotdev/runa-app/pull/193) [`7e0a1d4`](https://github.com/omnidotdev/runa-app/commit/7e0a1d42e0db5590e00fa7e3deb54dee7cc660a8) Thanks [@coopbri](https://github.com/coopbri)! - Completed task counts on the projects overview now only count tasks in each project's own Done columns.

- [#197](https://github.com/omnidotdev/runa-app/pull/197) [`4312653`](https://github.com/omnidotdev/runa-app/commit/4312653c24f2055cbc88e7a681392c0949c7e98e) Thanks [@coopbri](https://github.com/coopbri)! - A short outage no longer signs you out. Runa asks you to try again instead.

- [#189](https://github.com/omnidotdev/runa-app/pull/189) [`f71828d`](https://github.com/omnidotdev/runa-app/commit/f71828d667f39cbf0f8b9dcc6d75462f9f9ad0d0) Thanks [@coopbri](https://github.com/coopbri)! - The landing page now says Runa is free to start, since Pro and Team are paid plans.

- [#187](https://github.com/omnidotdev/runa-app/pull/187) [`017bbd9`](https://github.com/omnidotdev/runa-app/commit/017bbd968365385a96022e9b06e43d5251a08616) Thanks [@coopbri](https://github.com/coopbri)! - A workspace address typed with capital letters, like /@Acme, now opens the workspace at its lowercase address.

- [#185](https://github.com/omnidotdev/runa-app/pull/185) [`98f99c1`](https://github.com/omnidotdev/runa-app/commit/98f99c1bde59745f088c722d4c0d09cf5ee2f175) Thanks [@coopbri](https://github.com/coopbri)! - When text is not allowed, saving a project, column, task, or comment now says so instead of showing a generic error or nothing.

- [#151](https://github.com/omnidotdev/runa-app/pull/151) [`dd226ae`](https://github.com/omnidotdev/runa-app/commit/dd226ae1267eebf513648213eecde76850bab26b) Thanks [@coopbri](https://github.com/coopbri)! - Scrollbars are thin and muted, with the same look as every other Omni app, in light and dark.

- [#151](https://github.com/omnidotdev/runa-app/pull/151) [`dd226ae`](https://github.com/omnidotdev/runa-app/commit/dd226ae1267eebf513648213eecde76850bab26b) Thanks [@coopbri](https://github.com/coopbri)! - Dialogs, menus, buttons, inputs, switches, tooltips, and the pricing FAQ now use the shared Omni components, so they match the rest of Omni: menu items show a pointer, long menus and tall dialogs scroll instead of running off screen, dialogs keep a gutter on phones, and the sidebar is shared too: on a phone its drawer dims the page behind it.

  Press `?` anywhere, or pick "Keyboard shortcuts" in the command palette, to see every keyboard shortcut.

- [#152](https://github.com/omnidotdev/runa-app/pull/152) [`770cb90`](https://github.com/omnidotdev/runa-app/commit/770cb90f76d664dc548ce92d0490aa4b64ea70da) Thanks [@coopbri](https://github.com/coopbri)! - Board columns, task comments and activity, and the settings, calendar, and profile pages show the same themed scrollbar as the rest of the app, so you can tell when there is more to scroll.

## 0.3.0

### Minor Changes

- [#182](https://github.com/omnidotdev/runa-app/pull/182) [`b328cf5`](https://github.com/omnidotdev/runa-app/commit/b328cf5ec39511681690d52f829adad892518308) Thanks [@coopbri](https://github.com/coopbri)! - Project settings list the Omni products connected to a project, starting with Halcyon (coming soon), and let an admin disconnect one after confirming.

### Patch Changes

- [#181](https://github.com/omnidotdev/runa-app/pull/181) [`270ad08`](https://github.com/omnidotdev/runa-app/commit/270ad08afd69268cca9eb03df776843f09dec62e) Thanks [@coopbri](https://github.com/coopbri)! - The app now serves its own robots.txt and sitemap.xml, so search engines find its public pages at their current address. The structured data in each page's head is now escaped safely.

- [#178](https://github.com/omnidotdev/runa-app/pull/178) [`5a67776`](https://github.com/omnidotdev/runa-app/commit/5a67776924e17518a0f4a6fe45824fef0810424c) Thanks [@coopbri](https://github.com/coopbri)! - Opening a Runa workspace link while signed out (workspace settings or the workspaces list, say) now goes straight to sign-in and returns to that page afterwards, instead of landing on the home page.

- [#183](https://github.com/omnidotdev/runa-app/pull/183) [`2eeec13`](https://github.com/omnidotdev/runa-app/commit/2eeec139dfdc2f3e23b5eb782d632f34211951fe) Thanks [@coopbri](https://github.com/coopbri)! - Signing in now uses your existing Omni session instead of asking for your password again. Use "Switch account" or sign out to sign in as someone else.

- [#184](https://github.com/omnidotdev/runa-app/pull/184) [`ee6556b`](https://github.com/omnidotdev/runa-app/commit/ee6556b30807f135e62c70a0ab9f9185d495b481) Thanks [@coopbri](https://github.com/coopbri)! - Stay signed in when you sign in to another Omni app.

## 0.2.1

### Patch Changes

- [#173](https://github.com/omnidotdev/runa-app/pull/173) [`05cd2a1`](https://github.com/omnidotdev/runa-app/commit/05cd2a142611e98ea1b637e1a4cd69c19818aa55) Thanks [@coopbri](https://github.com/coopbri)! - Restore a sign-in that ended in Omni (signed out and in again elsewhere) instead of showing empty workspace pages. One tab signs in again and the others follow, so signing in again in several tabs no longer fails. If that does not work, the page offers a "Sign in again" button.

## 0.2.0

### Minor Changes

- [#157](https://github.com/omnidotdev/runa-app/pull/157) [`6eb0fd6`](https://github.com/omnidotdev/runa-app/commit/6eb0fd66b3d398e58a25a9658889341b7d06132f) Thanks [@coopbri](https://github.com/coopbri)! - Signing in or out of Omni in another app now carries over here

- [#156](https://github.com/omnidotdev/runa-app/pull/156) [`9d39b4e`](https://github.com/omnidotdev/runa-app/commit/9d39b4ea2b2e482694040d80459a7127f0f58129) Thanks [@coopbri](https://github.com/coopbri)! - The account menu lists the other Omni accounts signed in on your browser, so switching to one takes a single click. When more than one account is signed in, Sign out ends only the account you use in Runa, and a new Sign out of all accounts entry ends every one. Links to your Omni account now open it as the same account you use in Runa

### Patch Changes

- [#162](https://github.com/omnidotdev/runa-app/pull/162) [`9935ca9`](https://github.com/omnidotdev/runa-app/commit/9935ca955ee0c17d13209efd383ae5b4f3ce204e) Thanks [@coopbri](https://github.com/coopbri)! - A tab left open across an update now moves onto the latest version: coming back to an idle tab reloads it, and while something would be lost (typed text, a running request, or an open dialog) a "Runa has been updated" notice offers a Reload button. A page that hits a file removed by an update reloads once instead of showing an error

- [#172](https://github.com/omnidotdev/runa-app/pull/172) [`8e3b9ab`](https://github.com/omnidotdev/runa-app/commit/8e3b9ab7bc286c37ee083555283e9ab24a655cbc) Thanks [@coopbri](https://github.com/coopbri)! - The "has been updated" notice no longer appears when nothing you use changed, and Reload always lands on the new version

- [#164](https://github.com/omnidotdev/runa-app/pull/164) [`6bb79cf`](https://github.com/omnidotdev/runa-app/commit/6bb79cffc1bdefe28af33629ddf73e2ef55b7d97) Thanks [@coopbri](https://github.com/coopbri)! - The favicon, app icons, and Runa logo across the app now come from Runa's current logo in the Omni product catalog.

- [#143](https://github.com/omnidotdev/runa-app/pull/143) [`3c6fc6e`](https://github.com/omnidotdev/runa-app/commit/3c6fc6e70bb4c42da6088fd8c29326d0be586865) Thanks [@coopbri](https://github.com/coopbri)! - Dropping a task on the calendar now glides it straight into the row where it will be listed, instead of settling over the day number and then jumping down. Other tasks in a day no longer shift while you drag over it, and the day number no longer squeezes when hovering a full day.

- [#170](https://github.com/omnidotdev/runa-app/pull/170) [`35eed6d`](https://github.com/omnidotdev/runa-app/commit/35eed6d41f2e8742465574d7cfa9eb993f29c1dd) Thanks [@coopbri](https://github.com/coopbri)! - A project board loads its tasks a page of 100 at a time, so a project with more than 100 tasks still shows them all now that runa-api serves at most 100 rows per request.

- [#154](https://github.com/omnidotdev/runa-app/pull/154) [`c152ce4`](https://github.com/omnidotdev/runa-app/commit/c152ce430595262ee4bd907a8153471e9c56ab9c) Thanks [@coopbri](https://github.com/coopbri)! - Images show a soft blurred preview while they load: project avatars and board background images now blur in from a tiny preview instead of popping in

- [#166](https://github.com/omnidotdev/runa-app/pull/166) [`a5c16b6`](https://github.com/omnidotdev/runa-app/commit/a5c16b6f9b6638c2147d7af7dd697291e4b46cc8) Thanks [@coopbri](https://github.com/coopbri)! - Settings no longer flash an empty or default state before your data loads: workspace settings no longer show "No tokens yet" or "No endpoints yet", notification switches no longer show the defaults before your saved choices, a project's calendar feed no longer shows "No feed URL yet", and a paid workspace's create buttons are no longer briefly locked at the free plan's limits while its plan loads

- [#167](https://github.com/omnidotdev/runa-app/pull/167) [`fbe0d1c`](https://github.com/omnidotdev/runa-app/commit/fbe0d1c1c4cbf83e5444205c9b22546ae795f9de) Thanks [@coopbri](https://github.com/coopbri)! - Share images now get a new URL whenever they change, so link previews on Threads, X, LinkedIn, and chat apps show the current card instead of a cached one. The site card uses a fingerprinted asset URL, and public project and task cards carry a content version that changes with their name, description, status, color, or design

- [#168](https://github.com/omnidotdev/runa-app/pull/168) [`5ce9944`](https://github.com/omnidotdev/runa-app/commit/5ce9944cc541dae9b28888eb1214fe24fc0be75b) Thanks [@coopbri](https://github.com/coopbri)! - Share images render with a font bundled into the app instead of one fetched from an outside service, so they keep rendering, and look the same, if that service changes or is down

- [#158](https://github.com/omnidotdev/runa-app/pull/158) [`68495b0`](https://github.com/omnidotdev/runa-app/commit/68495b0f811375eea94e4e0b27230137e77fcd8b) Thanks [@coopbri](https://github.com/coopbri)! - Pricing now matches the plans: the Pro plan shows unlimited members, the Free plan card lists its 1 GB of file storage, and the cancellation answer describes what actually happens to workspace data (it is kept and the workspace moves to the Free plan)

- [#163](https://github.com/omnidotdev/runa-app/pull/163) [`f0f5100`](https://github.com/omnidotdev/runa-app/commit/f0f5100a6f720759d40fb55fd3aa48780199a27e) Thanks [@coopbri](https://github.com/coopbri)! - Your plan is read correctly whatever form the billing service sends it in.

- [#146](https://github.com/omnidotdev/runa-app/pull/146) [`1c9bad2`](https://github.com/omnidotdev/runa-app/commit/1c9bad27c98fdc81551ab2e9a2fdde78060f1ae6) Thanks [@coopbri](https://github.com/coopbri)! - Stop writing users' email addresses to the logs: a failed sign-in token check logs only the error message, not the user's email and name, by moving to `@omnidotdev/providers` v0.2.0.

- [#145](https://github.com/omnidotdev/runa-app/pull/145) [`77cee80`](https://github.com/omnidotdev/runa-app/commit/77cee808f9a1f2a29a1367bc5ae156a07451a619) Thanks [@coopbri](https://github.com/coopbri)! - Keep you signed in after your session refreshes in the background

- [#153](https://github.com/omnidotdev/runa-app/pull/153) [`e6de5ae`](https://github.com/omnidotdev/runa-app/commit/e6de5aee92693b129a323bfa6f56cbf3190e1d6b) Thanks [@coopbri](https://github.com/coopbri)! - Sign-in session data sent to the browser no longer includes the session token

- [#155](https://github.com/omnidotdev/runa-app/pull/155) [`8adcad3`](https://github.com/omnidotdev/runa-app/commit/8adcad3d420891ee26a7ed13f00371c60422323e) Thanks [@coopbri](https://github.com/coopbri)! - The account menu has a Switch account entry that opens the Omni account picker and brings you back to the same page as the account you choose (cancelling keeps you signed in). Your sign-in token also now stays out of reach of scripts running on the page

- [#150](https://github.com/omnidotdev/runa-app/pull/150) [`6af390c`](https://github.com/omnidotdev/runa-app/commit/6af390c12e89bd36ce4a7efce0ca47e4fc2c24d5) Thanks [@coopbri](https://github.com/coopbri)! - The workspace switcher in the sidebar now matches the one used across Omni apps. Each workspace shows its `@handle` under its name, and when the sidebar is collapsed the switcher shows the current workspace's logo and opens its menu beside the sidebar. With no workspaces yet, the switcher still offers links to view all workspaces and to manage them.

- [#147](https://github.com/omnidotdev/runa-app/pull/147) [`44f7772`](https://github.com/omnidotdev/runa-app/commit/44f777230fa118083a57d236f9e5ac4d5f379650) Thanks [@coopbri](https://github.com/coopbri)! - The account row at the bottom of the sidebar is now the standard Omni account menu: it shows your avatar (or initials), name, and email, and opens one menu with Profile, Manage account, and Sign out, all reachable from the keyboard. In a collapsed sidebar it shrinks to your avatar.

- [#159](https://github.com/omnidotdev/runa-app/pull/159) [`dde7a87`](https://github.com/omnidotdev/runa-app/commit/dde7a87230e85ff2b00c067645e30fef5e2a23ed) Thanks [@coopbri](https://github.com/coopbri)! - The Free plan now lists unlimited members, matching every plan

- [#165](https://github.com/omnidotdev/runa-app/pull/165) [`e5c13e4`](https://github.com/omnidotdev/runa-app/commit/e5c13e469519e9d05870090532cce76388e05e02) Thanks [@coopbri](https://github.com/coopbri)! - Picking a workspace for a plan now shows each workspace's logo, name, Personal badge, and handle, the same as the workspace switcher, which now marks your personal workspace too. Your profile's workspace list shows each workspace's logo, and on a phone the sidebar drawer scrolls itself instead of the page behind it.

- [#171](https://github.com/omnidotdev/runa-app/pull/171) [`30ab8eb`](https://github.com/omnidotdev/runa-app/commit/30ab8eb013391f0ee9d1029b6cf166cd96c590ae) Thanks [@coopbri](https://github.com/coopbri)! - Yearly plans now cost 10 months of the monthly price (2 months free). Existing yearly subscriptions keep their current price

## 0.1.0

### Minor Changes

- [#122](https://github.com/omnidotdev/runa-app/pull/122) [`62026e5`](https://github.com/omnidotdev/runa-app/commit/62026e537c525d94701a56dc1b1b7845134dd94a) Thanks [@coopbri](https://github.com/coopbri)! - Add email settings for task comments, @mentions, and moves to another project. Mentioning someone now emails them.

### Patch Changes

- [#139](https://github.com/omnidotdev/runa-app/pull/139) [`8187251`](https://github.com/omnidotdev/runa-app/commit/8187251dfafc4a83fdbda5a8a371a3ddf89a42ae) Thanks [@coopbri](https://github.com/coopbri)! - Fix several calendar and due date issues:

  - All-day due dates now show on the same day for everyone, whatever their time zone, and no longer show up as a timed "7:00 AM" for teammates in other zones
  - Dragging a timed task to another day on the calendar keeps its time
  - The assignee filter now shows the tasks assigned to the selected people (it previously showed none) on the board, list, and calendar
  - The calendar hides tasks in columns you have hidden, matching the board
  - Overdue highlighting rolls over at midnight on a page left open, and the calendar marks the right day as today
  - Regenerating a calendar feed link now asks for confirmation first, since it stops the current link from working

- [#127](https://github.com/omnidotdev/runa-app/pull/127) [`4de1c08`](https://github.com/omnidotdev/runa-app/commit/4de1c0846bc686c38d8e1117a5f4d2be5eb626df) Thanks [@coopbri](https://github.com/coopbri)! - Update dependencies, including security fixes for sharp (image processing) and zod.

- [#126](https://github.com/omnidotdev/runa-app/pull/126) [`233a469`](https://github.com/omnidotdev/runa-app/commit/233a4690345210b6a6ff176ce91c8d6b4a2e1ee9) Thanks [@coopbri](https://github.com/coopbri)! - Fix changing an existing due date, which cleared the date and showed "Something went wrong".

- [#132](https://github.com/omnidotdev/runa-app/pull/132) [`f333896`](https://github.com/omnidotdev/runa-app/commit/f333896d0bed62866e47ee5edbee8726f7a4b695) Thanks [@coopbri](https://github.com/coopbri)! - Upgrade the rich-text editor to Lexical 0.53 and update auth and validation libraries.

- [#131](https://github.com/omnidotdev/runa-app/pull/131) [`b43b8a3`](https://github.com/omnidotdev/runa-app/commit/b43b8a33642578095e0bff3d36ea08b8e9f1de6c) Thanks [@coopbri](https://github.com/coopbri)! - Update TanStack Start and Router, TypeScript 7, lucide icons, and other dependencies to their latest major versions.

- [#136](https://github.com/omnidotdev/runa-app/pull/136) [`d17ff86`](https://github.com/omnidotdev/runa-app/commit/d17ff8619dd8d9a302684f2798cd2fe389b88d02) Thanks [@coopbri](https://github.com/coopbri)! - Point AI assistants to the hosted MCP server at mcp.runa.omni.dev.

- [#134](https://github.com/omnidotdev/runa-app/pull/134) [`0ab31c5`](https://github.com/omnidotdev/runa-app/commit/0ab31c5e4b537106d22667bcf8c504c0ec6390c3) Thanks [@coopbri](https://github.com/coopbri)! - Show how to connect AI assistants (MCP) with an API token in workspace settings.

- [#135](https://github.com/omnidotdev/runa-app/pull/135) [`d1862c6`](https://github.com/omnidotdev/runa-app/commit/d1862c6c6b268f44604d036d7d9e58b9ffe2513e) Thanks [@coopbri](https://github.com/coopbri)! - Buy and manage plans on the Omni account hub. Upgrade Workspace on a workspace's settings and the pricing page's paid plans now open the hub's confirm step for that plan and workspace, and Manage Subscription opens plan management on the hub (change, cancel, or renew the plan, payment method, invoices); both come back to Runa. A new workspace is created on the hub's workspaces console. The in-app checkout, billing portal, and renew and cancel buttons are removed.

- [#138](https://github.com/omnidotdev/runa-app/pull/138) [`8b040c0`](https://github.com/omnidotdev/runa-app/commit/8b040c0f386302658dd54f0a008451021275d746) Thanks [@coopbri](https://github.com/coopbri)! - Fix pages failing to load (HTTP 431) for accounts that belong to many workspaces

- [#130](https://github.com/omnidotdev/runa-app/pull/130) [`e300830`](https://github.com/omnidotdev/runa-app/commit/e3008306083d2f9079283cea6c994330c1a7f6f7) Thanks [@coopbri](https://github.com/coopbri)! - Update the link-preview image renderer (security fix) without changing how preview cards look.

- [#129](https://github.com/omnidotdev/runa-app/pull/129) [`381efbc`](https://github.com/omnidotdev/runa-app/commit/381efbc89177ef98927609c5f6c72bb968b41ad4) Thanks [@coopbri](https://github.com/coopbri)! - Update TanStack Start and Router for a security fix, and remove the unused maintenance-mode check.

- [#125](https://github.com/omnidotdev/runa-app/pull/125) [`cf1b75e`](https://github.com/omnidotdev/runa-app/commit/cf1b75e78d08fcb4c736324626bab4e1b5ce5e4c) Thanks [@coopbri](https://github.com/coopbri)! - Stop a moved task from showing "renamed this task" in its activity when its title did not change.

- [#133](https://github.com/omnidotdev/runa-app/pull/133) [`8e1a24b`](https://github.com/omnidotdev/runa-app/commit/8e1a24b8f4f487a17c1277d7e2d282ec0c1c2cd3) Thanks [@coopbri](https://github.com/coopbri)! - Upgrading a workspace from its settings now subscribes the workspace itself through the same secure checkout as the pricing page, instead of an unauthenticated checkout that billed the person who clicked
