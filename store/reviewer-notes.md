# Soneca: notes for AMO

The name, summary, description and categories are in `amo.json`, and `publish.yml` sends them with each version. The rest is set by hand in the Developer Hub.

- Icon: `icons/soneca.png`, sent by `store-icon.yml`
- Screenshots: 1) The tab strip with sleeping tabs; 2) The toolbar button’s menu

## Notes to the reviewer

Unloads inactive tabs with `tabs.discard`, checked by a 30-second alarm. No network, no build step.

- `host_permissions: <all_urls>` and `scripting` are used for one thing: before a tab is discarded, `scripting.executeScript` puts "💤 " before the page's `document.title`, so that the tab keeps a visible marker (Firefox keeps the last title of a discarded tab). It fails silently on privileged pages.
- `storage` holds two settings (time and click action), and `menus` builds the toolbar button's context menu.
- Background (`icon.js`): paints the toolbar icon with the theme's icon color (`theme.getCurrent`, `action.setIcon`).
