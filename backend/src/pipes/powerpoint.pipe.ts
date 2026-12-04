import logger from "@/utils/logger.util.js";
import { OfficeParser } from "officeparser";

function chunkText(
  text: string,
  chunkSize: number = 500,
  overlap: number = 50,
): string[] {
  const chunks: string[] = [];

  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);

    const chunk = text.slice(start, end).trim();

    if (chunk.length > 50) {
      chunks.push(chunk);
    }

    start += chunkSize - overlap;
  }

  return chunks;
}

export async function extractedPowerPointText(
  filePath: string,
): Promise<string[]> {
  try {
    const ast = await OfficeParser.parseOffice(filePath);

    const { value } = await ast.to("text");

    return chunkText(value);
  } catch (error) {
    logger.error(
      {
        err: error instanceof Error ? error : new Error(String(error)),
      },
      "Error while parsing PowerPoint.",
    );

    throw new Error("Failed to process PowerPoint.", { cause: error });
  }
}
