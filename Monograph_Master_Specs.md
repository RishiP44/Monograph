# Monograph HTML Formatter Specification (CLI Version)

This is a simple terminal-based utility to format monograph sections into HTML.

## 1. Goal
Provide a fast way to wrap raw section text into standardized HTML tags.

## 2. CLI Workflow
1. Select a section from the menu.
2. Paste raw text.
3. Receive formatted HTML.

## 3. Section Mapping
| # | Section | Formatting Applied |
| :--- | :--- | :--- |
| 1 | Description | `<P>` wrapping + `<STRONG>` first line. |
| 2 | Admission Requirements | `<H3>` sub-headers + `<UL><LI>` bullet points. |
| 3-7 | General Sections | Simple `<P>` paragraph wrapping. |
| 8 | Learning Outcomes | `<P>` intro + `<OL><LI>` numbered list. |

