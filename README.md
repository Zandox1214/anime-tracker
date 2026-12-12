# Anime tracker

A personal anime tracker that uses AniList data (the free AniList API). It has covers, characters and voice actors, recommendations, and a one-time import of your MyAnimeList list (shows are matched by their MAL ID). Your list is saved on the device you use it on.

## Put it on GitHub Pages

1. On github.com, create a new **public** repository named `anime-tracker`.
2. Click **Add file → Upload files** and drag in everything from this folder. Commit.
3. Open **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, then choose **main** and **/ (root)**, and save.
4. After a minute or two the app is live at `https://<your-username>.github.io/anime-tracker/`.

## Install on Android

Open that link in Chrome, tap **⋮**, then **Install app** (or **Add to Home screen**).

## Import your MyAnimeList list

1. On myanimelist.net, go to your profile menu → **Export lists** → Anime list. You get a `.xml.gz` file.
2. Keep the file as it is. The app opens the `.xml.gz` directly.
3. In the app, open **Stats → Import MAL list or backup** and pick that file. Covers and details then load in the background from AniList, matched by MyAnimeList ID.

## Backups

The list lives in your phone's browser storage. Use **Stats → Export backup** now and then. Clearing Chrome's site data for this page would erase the list, and a backup file lets you restore it, or move it to another device.

## Updating

Replace `index.html` in the repository with a new version. The app picks it up the next time you open it online.
