
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

export const extractTextFromPDF = async (buffer) => {
  try {
    const uint8Array = new Uint8Array(buffer);

    const loadingTask = pdfjs.getDocument({
      data: uint8Array,
    });

    const pdf = await loadingTask.promise;

    let fullText = "";

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();

      const items = content.items
        .filter(item => item.str && item.str.trim())
        .map(item => ({
          text: item.str.trim(),
          x: item.transform[4],
          y: item.transform[5],
          width: item.width || 0,
          hasEOL: item.hasEOL || false,
        }))
        .sort((a, b) => {
          // Sort from top to bottom, then left to right.
          const yDifference = b.y - a.y;

          if (Math.abs(yDifference) > 2.5) {
            return yDifference;
          }

          return a.x - b.x;
        });

      const lines = [];

      for (const item of items) {
        let currentLine = lines[lines.length - 1];

        // Group text items that belong to approximately the same line.
        if (!currentLine || Math.abs(currentLine.y - item.y) > 2.5) {
          currentLine = {
            y: item.y,
            items: [],
          };

          lines.push(currentLine);
        }

        currentLine.items.push(item);
      }

      const pageLines = lines.map(line => {
        const sortedItems = line.items.sort((a, b) => a.x - b.x);

        let lineText = "";
        let previousItem = null;

        for (const item of sortedItems) {
          if (!lineText) {
            lineText = item.text;
          } else {
            const previousEnd =
              previousItem.x + previousItem.width;

            const gap = item.x - previousEnd;

            // Preserve separation between words and columns.
            const needsSpace =
              gap > 1.5 &&
              !/^[,.;:!?)}\]]/.test(item.text) &&
              !/[(\[{/-]$/.test(lineText);

            lineText += (needsSpace ? " " : "") + item.text;
          }

          previousItem = item;
        }

        return lineText.trim();
      });

      fullText += pageLines.join("\n") + "\n\n";
    }

    if (!fullText.trim()) {
      throw new Error("No text found in PDF");
    }

    return fullText.trim();

  } catch (error) {
    console.error("❌ PDF Parsing Error:", error);

    throw new Error(
      error.message === "No text found in PDF"
        ? "No readable text found in PDF."
        : "Failed to extract text from PDF."
    );
  }
};
