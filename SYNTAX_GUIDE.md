# Monograph HTML Formatting Syntax Guide

This guide outlines the expected input structure and the resulting HTML output for each section of the Monograph. Use this as a reference for manual verification and to ensure raw text is prepared correctly.

## Global Rules
- **URLs**: All web links (http/https) are automatically wrapped in `<A class="mceNoEditor" href="..." target="_blank">...</A>`.
- **Paragraphs**: Most plain text lines are wrapped in `<P>...</P>`.
- **Cleaning**: Extra whitespace is trimmed, and empty lines are used as delimiters between blocks.

---

## 1. Description
- **Input**:
    - Line 1: Catchy opening statement.
    - Subsequent lines: Detailed program description.
- **Formatting**:
    - Line 1 → `<P><STRONG>First Line Text</STRONG></P>`
    - Others → `<P>Paragraph text</P>`

## 2. Admission Requirements
- **Sub-headers**: Any line containing "Eligibility" or short lines (under 50 chars) without ending punctuation are treated as sub-headers.
    - Formatting → `<H3>Sub-header Text</H3>`
- **Bullet Points**: Lines starting with `●`, `•`, `-`, or `*`.
    - Formatting → `<UL><LI>Bullet text</LI></UL>`
- **Paragraphs**: Any other lines.
    - Formatting → `<P>Paragraph text</P>`

## 3. Fee Expenses / 5. Employment Opportunities / 6. Additional Information
- **Formatting**: Simple `<P>...</P>` wrapping for each line/paragraph.

## 4. Application Information
- **Header Block**: 
    - Line 1: Program Name.
    - Line 2: "Program Code XXXXX".
    - Formatting → 
      ```html
      <H3>Program Name
      <BR>
      Program Code XXXXX</H3>
      ```
- **Address Blocks**: Short lines following the header (often containing numbers, ".ca", or city names) are grouped into a single `<P>` with `<BR>` separators.
- **Other Paragraphs**: Standard `<P>` wrapping.

## 7. CO-OP INFORMATION
- **Formatting**: 
    - Always starts with `<P><STRONG>CO-OP INFORMATION </STRONG><BR>`
    - Followed by the text in the same `<P>` tag or subsequent `<P>` tags depending on structure.

## 8. Learning Outcomes
- **Intro**: First line.
    - Formatting → `<P>Intro Text</P>`
- **List Items**: Lines starting with numbers (e.g., "1. ", "2. ").
    - Formatting → `<OL><LI>Outcome text</LI></OL>`

---

## Common Manual Fixes / Syntax Errors to Watch For
1. **Broken Lists**: Ensure bullet points use a consistent symbol.
2. **Missing Sub-headers**: If a sub-header doesn't trigger, it might be too long or have a period at the end.
3. **URL Truncation**: Ensure URLs are fully pasted and not split across lines unless intended.
4. **CO-OP Versioning**: Degree programs require "(Honours) (Co-op)" in the title.
