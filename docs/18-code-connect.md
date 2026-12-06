# Chapter 18 (bonus): Code Connect

When Claude reads a Figma frame, it sees shapes and styles. It doesn't know that the Figma **Button** is `components/Button.tsx` in your code. **Code Connect** maps each Figma component to the real code component, so the Figma MCP hands Claude your component with the right props.

## Example

[`figma/Button.figma.tsx`](../figma/Button.figma.tsx) maps the Figma Button (`Variant` = Primary / Secondary, `Text Content`) to `<Button variant label>`.

```bash
npm i -D @figma/code-connect
# put your Button component's Figma link in figma/Button.figma.tsx
npx figma connect publish
```

The `figma/` folder is excluded from the app's type check until you install `@figma/code-connect`.

## Learn more

- Figma's **Simple Design System**, a full React example backed by Code Connect: https://github.com/figma/sds
- Code Connect docs: https://developers.figma.com/docs/code-connect

> Check that your Figma plan supports Code Connect before you plan around it.
