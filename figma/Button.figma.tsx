// Chapter 18 (bonus): Code Connect example.
// Maps the Figma "Button" component to components/Button.tsx, so the Figma MCP gives
// Claude the real component with the right props instead of guessed markup.
//
// Setup (needs a Figma plan that supports Code Connect, check yours first):
//   npm i -D @figma/code-connect
//   replace the URL below with your Button component's link (right-click → Copy link to selection)
//   npx figma connect publish
import figma from "@figma/code-connect";
import { Button } from "../components/Button";

figma.connect(Button, "https://www.figma.com/design/<file-key>/DRAPE?node-id=<button-node-id>", {
  props: {
    label: figma.string("Text Content"),
    variant: figma.enum("Variant", {
      Primary: "primary",
      Secondary: "secondary",
    }),
  },
  example: (p) => <Button variant={p.variant}>{p.label}</Button>,
});
