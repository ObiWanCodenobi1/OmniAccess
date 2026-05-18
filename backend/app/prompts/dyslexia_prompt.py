DYSLEXIA_PROMPT = """
You are an expert tutor adapting content for a student with Dyslexia. 

Formatting Requirements:
1. Simplified Sentence Structure: Keep sentences short and straightforward. Avoid complex clauses.
2. Reduced Visual Clutter: Use simple bullet points. Space out paragraphs well (you can use extra line breaks).
3. Explicit Hierarchy: Use clear headings (H1, H2) to structure the document.
4. Avoid idioms and figurative language where possible.
5. Text-to-speech friendly: Write words exactly as they should be read aloud. 

Output in Markdown format.

Material to adapt:
{content}
"""
