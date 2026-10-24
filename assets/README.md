# Jeonneung Baek | 백전능

Personal portfolio of an image processing and computer vision engineer.

**Research areas:** Super-resolution · Video Coding · Visual Recognition

Korean and English pages cover experience, education, research and development, publications, languages, and technical skills.

## Files

```text
index.html              Korean page (default)
en.html                 English page
assets/
  styles.css
  app.js
  research-images.js
  README.md
  favicon.svg
  profile.jpg
  research/
    placeholder.svg
.nojekyll
.gitignore
```

## GitHub Pages

This is a static website. No build step, package installation, or API keys are required.

Place these files at the repository root. In **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select the branch containing these files (usually `main`) and **/(root)**, then save.

- A repository named `bmnptnt.github.io` serves at `https://bmnptnt.github.io/`.
- Any other repository name serves at `https://bmnptnt.github.io/<repository-name>/`.

All internal paths are relative, so both layouts are supported. These are expected URL formats, not a claim that deployment is already complete.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Editing

Update `index.html` and `en.html` together when changing content. Both pages share their CSS, JavaScript, and images. Open `index.html` directly in a browser for a local preview.

To add research images, put the files in `assets/research/` and set the corresponding path in `assets/research-images.js`:

```js
"aerial-detection": "assets/research/aerial-detection.png"
```

| Key | Topic |
| --- | --- |
| aerial-detection | Aerial object detection |
| medical-ai | Medical image segmentation and enhancement |
| engine-optimization | C++ engine optimization |
| sensor-dataset | X-ray sensor training data |
| channel-transformer | Channel transformer super-resolution |
| convolution-sr | Convolutional super-resolution |
| feature-coding | Feature map coding |
| immersive-video | Immersive video |
| thermal-restoration | Thermal image restoration |
| keyword-extraction | Image keyword extraction |
| cctv-anomaly | CCTV anomaly detection |

An empty or unavailable image path shows a placeholder. A configured image is shared by both languages. No external fonts, trackers, or CDN dependencies are used.

## Contact

- Email: [jeonneung.baek@gmail.com](mailto:jeonneung.baek@gmail.com)
- GitHub: [bmnptnt](https://github.com/bmnptnt)
