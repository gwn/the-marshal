# The War Room — Website

Static announcement site for **The War Room**, ready for GitHub Pages with zero build step and no game source code included.

## Deploying on GitHub Pages

1. Create a new public GitHub repository (separate from the private game repository).
2. Push this directory (`main` branch) to that repository:
   ```sh
   git remote add origin <your-public-pages-repo-url>
   git push -u origin main
   ```
3. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and save.
