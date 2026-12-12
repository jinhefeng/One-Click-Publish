# One-Click Publish plugin

**Language / 语言:** English | [中文](README.zh-CN.md)

After a one-time Cloudflare setup, One-Click Publish publishes the active Obsidian Markdown note as a shareable website page with one click. It can include linked notes, upload referenced local assets, copy the published URL, and preserve the same URL when the note is updated.

## Install manually

Download the `manifest.json` and `main.js` assets from the [latest release](https://github.com/jinhefeng/One-Click-Publish/releases/latest) and place them directly in:

```text
.obsidian/plugins/one-click-publish/
```

Enable **One-Click Publish** under **Settings → Community plugins**.

## Use the plugin

1. Open **Settings → Community plugins → One-Click Publish** to reach **One-Click Publish Setting**.
2. On desktop, optionally enter a **Worker name** such as `notes` for `notes.<account-subdomain>.workers.dev`. Then click **Deploy to my Cloudflare** and complete the one-time authorization.
3. Optionally enter one root domain or subdomain from the same Cloudflare account under **Custom domain** and click **Bind domain**.
4. Open a Markdown note and choose **One-Click Publish** from the command palette or the note's context menu.
5. Adjust **Linked page depth** if linked notes should be included.

The current note is the share root. One-Click Publish supports WikiLinks, relative links, images, callouts, code blocks, tables, task lists, and referenced local assets. External URLs and assets remain unchanged.

**Cloudflare connection** shows your Worker status and available actions. Use **Preferences** to change the language, linked-page depth, or renderer. **Diagnostics** contains **Debug mode** and the logs.

The plugin saves the Worker URL, optional custom domain, and scoped Publish Token after deployment. It does not create or require R2, and the normal settings page does not ask for a service URL or token. Custom domains must be Zones in the connected Cloudflare account; the Worker address remains available as a fallback. The settings page and publish flow compare the online Worker version with the plugin; **Update Cloudflare Worker** appears only when the saved Worker needs a refresh, and historical or unverifiable Workers must be refreshed before publishing.

Leave **Worker name** blank to use `publish-note` when available, or enter 1–63 lowercase letters, digits or hyphens. Start and end with a letter or digit. The name applies to a new deployment. Reconnecting and updating use the existing address.

The primary Cloudflare connection is independent from the custom-domain state. **Unbind** removes the custom-domain attachment and returns publishing to the Worker address; it does not disconnect the Worker or Publish Token. If the remote removal succeeds but the Vault cannot save the local state, Settings keeps a recoverable marker and offers **Recover custom-domain state**. **Disconnect** remains a separate local connection action.

## Published notes

Click **Published notes** in the left ribbon, select the button in the introduction panel of **Settings → One-Click Publish**, or run **One-Click Publish: Published notes** from the command palette. The dialog lists the root notes currently published on your connected Worker. Open a public link from the list, or choose **Unpublish**, review the note and link, and confirm. The share is removed and its Markdown note stays in your vault. The plugin clears the matching note's publishing properties after the Worker confirms removal. Republish to create a new link.

If you connected an earlier personal Worker, use **Update Cloudflare Worker** in desktop settings first and sync the updated plugin settings to your other devices.

For the full user guide, see the [repository README](../README.md). For development and release work, see [CONTRIBUTING.md](../CONTRIBUTING.md).
