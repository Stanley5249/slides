// Flags slide CSS that chooses its own layout values instead of the shared
// ones. The layout classes and the spacing and type scales decide most
// geometry, and theme.css names every color, so a slide that writes its own
// gap, font size, column width, or color is where slides drift apart. The width
// of a border or a stroke and the size of a drawing are the drawing's own
// measures and stay unchecked.
//
// A declaration a slide needs anyway takes a disable comment with a reason:
//
//   /* stylelint-disable-next-line declaration-property-value-disallowed-list -- the marker rides along a track */

/** @type {import("stylelint").Config} */
export default {
  customSyntax: "postcss-html",
  // An exception without a reason, or one that no longer excuses anything,
  // fails like a violation.
  reportDescriptionlessDisables: true,
  reportNeedlessDisables: true,
  rules: {
    "declaration-property-value-disallowed-list": {
      position: ["absolute", "fixed"],
      // The color roles follow the theme. A palette color skips them.
      "/.*/": ["/--catppuccin-/"],
    },
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": ["/^(rgb|hsl)a?$/", "hwb", "/^(ok)?(lab|lch)$/"],
    // em follows the type and var() takes a scale step, so only the units
    // that fix a length are refused.
    "declaration-property-unit-disallowed-list": {
      "/^(gap|row-gap|column-gap|margin|padding)/": ["px", "rem"],
      "font-size": ["px", "rem"],
      "grid-template-columns": ["px", "rem"],
    },
  },
};
