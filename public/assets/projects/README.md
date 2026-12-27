# Project images

1. Add your image here, for example `my-project.webp` (PNG, JPG, and SVG also work).
2. Open `src/content.ts` and set the project's image:

   image: "./assets/projects/my-project.webp",
   imageAlt: "Dashboard showing the project's main screen",

Images appear at the top of the project details when a card is clicked.
The cards themselves remain text-only. Images keep their original proportions.
An empty image uses the optional built-in `visual`; omit both for text-only details.

To add a project, copy an entry in `projects` in src/content.ts and edit its title,
tag, repo, summary, stack, flow, detail, and lesson. Add image and imageAlt as above.
Cards and category filters update automatically. The repo field is the repository
name on your GitHub profile; leave it empty for a private project.
