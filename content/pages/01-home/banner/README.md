# Home page figure

**The first image in this folder is the still figure beside the opening text on
the home page.** Any name, any size. No other step.

- Only the **first** image (in alphabetical order) is shown. It is held still:
  no slideshow, no zoom. To change the picture, rename files so the one you want
  comes first (`01-…`), or move the others out.
- **None** → the opening text simply takes the full width. The page still works.

Two optional lines in `content/pages/01-home/page.txt` describe the figure:

```text
banner-caption: Masson's trichrome staining of mouse pancreatic tissue.
banner-scale: 1 mm · tissue
```

`banner-caption:` is the legend under the image (and its description for screen
readers). `banner-scale:` is a short scale label shown beside it.

Accepted: `.jpg` `.jpeg` `.png` `.webp` `.tif` `.tiff` `.svg` `.gif`

Big photos straight from a phone, a camera or a microscope are fine — they are
resized automatically when the site is built. Microscopy `.tiff` files can be
dropped in as they come off the instrument: they are converted to JPEG for the
web automatically, because no browser can display TIFF.
