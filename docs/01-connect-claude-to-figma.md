# Chapter 01: Connect Claude to Figma

**Goal:** Claude reads the real design (colours, fonts, spacing, components) instead of guessing from a screenshot.

## Steps

1. Open the Figma Community file and press **Duplicate**. The MCP server can only read files your account can access, so always work on your own copy.
   - Kit used in the video: [E-Commerce App UI Kit – Fashion & Clothing Store (FREE)](https://www.figma.com/community/file/1554224973138643829). Check its licence and credit the designer.
2. Add the Figma MCP server to Claude Code:

   ```bash
   # project scope: writes .mcp.json (committed in this repo)
   claude mcp add --scope project --transport http figma https://mcp.figma.com/mcp
   ```

   Or install Figma's plugin for Claude Code, which adds the MCP server **and** Figma's skills.

3. Start Claude, type `/mcp`, choose **figma**, then **Authenticate**. Allow access in the browser. The status changes to _connected_.
4. In Figma, right-click the **Home** frame, choose **Copy link to selection**, and ask Claude:

   ```
   Describe this frame: <paste the frame link>
   ```

## Common mistake

Pasting a screenshot. Claude has to guess the spacing, colours and fonts. Give it the **frame link**, one frame at a time.

## Summary

- The Figma MCP lets Claude read the real design.
- Work on your own copy.
- Use frame links, one at a time.
