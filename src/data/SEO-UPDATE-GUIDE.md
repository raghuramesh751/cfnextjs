# Quick Reference: Common SEO Update Scenarios

This guide provides step-by-step instructions for common SEO update tasks.

## Scenario 1: Update Meta Title for a Single Tool

**Task**: Change the meta title for "PDF to Word" tool

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Find the tool with `"id": "1"` or `"name": "PDF to Word"`
3. Update the `metaTitle` field:
```json
"seo": {
  "metaTitle": "Your New Title Here - Free Online Tool",
  // ... other fields remain unchanged
}
```
4. Save the file
5. Done! No code changes needed

---

## Scenario 2: Bulk Update Keywords for All PDF Tools

**Task**: Add "2024" to keywords for all PDF tools

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Search for all tools with `"category": "pdf"`
3. For each PDF tool, update the keywords:
```json
"keywords": "existing keywords, 2024, updated 2024"
```
4. Save the file

**Tip**: Use Find & Replace in your editor:
- Find: `"category": "pdf"` (to locate PDF tools)
- Then manually update each one's keywords

---

## Scenario 3: Update Social Media Descriptions

**Task**: Improve Open Graph descriptions for better social sharing

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Find the tool you want to update
3. Update `ogTitle` and `ogDescription`:
```json
"seo": {
  "ogTitle": "Catchy Social Media Title",
  "ogDescription": "Compelling description that makes people want to click"
}
```
4. Save the file

**Best Practices**:
- Keep ogTitle under 60 characters
- Keep ogDescription under 155 characters
- Make it action-oriented and benefit-focused

---

## Scenario 4: Add a New Tool with SEO Data

**Task**: Add a new tool called "PDF Merge Advanced"

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Find the last tool in the array (currently id: "54")
3. Add a comma after the last tool's closing brace
4. Add your new tool:
```json
,
{
  "id": "55",
  "name": "PDF Merge Advanced",
  "slug": "pdf-merge-advanced",
  "category": "pdf",
  "seo": {
    "metaTitle": "Advanced PDF Merger - Combine PDFs with Options",
    "metaDescription": "Merge PDF files with advanced options. Control page order, add bookmarks, and optimize output. Free online tool.",
    "keywords": "pdf merge, combine pdf, advanced pdf merger, pdf combiner, merge pdf files",
    "ogTitle": "Advanced PDF Merger Tool",
    "ogDescription": "Combine multiple PDFs with advanced control over output."
  }
}
```
5. Save the file
6. The tool is now available through all utility functions

---

## Scenario 5: Update All Meta Descriptions to Include Brand Name

**Task**: Add "| YourBrand" to all meta descriptions

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Use Find & Replace:
   - Find: `"metaDescription": "([^"]+)"`
   - Replace: `"metaDescription": "$1 | YourBrand"`
   - Enable regex mode in your editor
3. Review changes to ensure they look correct
4. Save the file

**Warning**: This is a bulk operation. Review carefully before saving!

---

## Scenario 6: Optimize for a Specific Keyword

**Task**: Optimize "Image Compressor" for keyword "compress images online"

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Find tool with `"id": "2"` (Image Compressor)
3. Update SEO fields to include the target keyword:
```json
"seo": {
  "metaTitle": "Compress Images Online - Free Image Compressor Tool",
  "metaDescription": "Compress images online without quality loss. Free tool to reduce image size up to 80%. Fast and secure.",
  "keywords": "compress images online, image compressor, reduce image size, optimize images",
  "ogTitle": "Compress Images Online Free",
  "ogDescription": "Compress your images online up to 80% smaller while maintaining quality."
}
```
4. Save the file

**SEO Tip**: Include the target keyword in:
- Meta title (preferably at the beginning)
- Meta description (naturally, not stuffed)
- Keywords field
- OG title or description

---

## Scenario 7: A/B Test Different Titles

**Task**: Test two different meta titles for "PDF to Word"

**Current Process** (Manual):
1. Note the current title
2. Update to Version A in `tools-seo-config.json`
3. Deploy and monitor for 1-2 weeks
4. Update to Version B
5. Deploy and monitor for 1-2 weeks
6. Compare results and keep the winner

**Example**:
```json
// Version A (Feature-focused)
"metaTitle": "PDF to Word Converter - Perfect Formatting Guaranteed"

// Version B (Benefit-focused)
"metaTitle": "PDF to Word - Edit PDFs as Word Docs in Seconds"
```

---

## Scenario 8: Seasonal Updates

**Task**: Add seasonal keywords for tax season

**Steps**:
1. Identify relevant tools (PDF tools, document converters)
2. Open `src/data/tools-seo-config.json`
3. Temporarily update keywords:
```json
"keywords": "existing keywords, tax documents, tax season 2024, tax forms"
```
4. Save and deploy
5. After season ends, revert the changes

**Tip**: Keep a backup of the original keywords for easy reversion

---

## Scenario 9: Fix Duplicate Meta Descriptions

**Task**: Find and fix tools with duplicate meta descriptions

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Search for duplicate descriptions:
   - Use your editor's search to find repeated text
   - Or use a JSON validator tool
3. Rewrite duplicates to be unique:
```json
// Before (duplicate)
"metaDescription": "Convert files online. Free tool."

// After (unique)
"metaDescription": "Convert PDF to Word documents online. Free converter with perfect formatting preservation."
```
4. Save the file

**Why**: Duplicate meta descriptions hurt SEO rankings

---

## Scenario 10: Update for Voice Search Optimization

**Task**: Optimize meta descriptions for voice search queries

**Steps**:
1. Open `src/data/tools-seo-config.json`
2. Rewrite descriptions in natural, conversational language:
```json
// Before (keyword-stuffed)
"metaDescription": "PDF converter tool convert PDF to Word DOCX free online"

// After (conversational)
"metaDescription": "Need to convert a PDF to Word? Our free online tool transforms PDF documents into editable Word files in seconds."
```
3. Include question-based keywords:
```json
"keywords": "how to convert pdf to word, can i convert pdf to word free, pdf to word converter"
```
4. Save the file

---

## Validation Checklist

After making any updates, verify:

- [ ] JSON syntax is valid (no missing commas or brackets)
- [ ] All required fields are present (id, name, slug, category, seo)
- [ ] Meta titles are 50-60 characters
- [ ] Meta descriptions are 150-160 characters
- [ ] Keywords are comma-separated
- [ ] No duplicate IDs or slugs
- [ ] File saved successfully

**Validation Tool**: Use [JSONLint](https://jsonlint.com/) to validate JSON syntax

---

## Common Mistakes to Avoid

1. **Missing comma** between tools in the array
2. **Duplicate IDs** - Each tool must have a unique ID
3. **Duplicate slugs** - Each tool must have a unique slug
4. **Too long titles** - Keep under 60 characters
5. **Keyword stuffing** - Use keywords naturally
6. **Empty fields** - All SEO fields should have content
7. **Invalid JSON** - Always validate after editing

---

## Performance Monitoring

After updating SEO data, monitor:

1. **Search Console** - Check impressions and clicks
2. **Analytics** - Monitor organic traffic changes
3. **Rankings** - Track keyword position changes
4. **CTR** - Compare click-through rates before/after

**Timeline**: Allow 2-4 weeks for SEO changes to take effect

---

## Need Help?

Refer to:
- `README.md` - Complete documentation
- `seo-usage-examples.tsx` - Code examples
- `tools-seo-config.ts` - Utility functions

**Support**: If you encounter issues, check JSON syntax first using a validator.