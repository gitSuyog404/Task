import { Request, Response } from "express";
import { success, z } from "zod";
import { Name } from "../models/Name";
import { validateName } from "../utils/validation";
import { SearchResult } from "../types";

const searchRequestSchema = z.object({
  names: z.array(z.any()),
});

export const searchNames = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validationResult = searchRequestSchema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Invalid request format. Expected: { names:[] }",
        results: [],
      });
      return;
    }

    const { names } = validationResult.data;

    const results: SearchResult[] = [];
    for (const name of names) {
      const { isValid, isString } = validateName(name);

      let found = false;
      let data = null;

      if (isValid) {
        try {
          const foundName = await Name.find({ name: name.trim() });
          found = foundName.length > 0;
          data = foundName;
        } catch (err) {
          console.error("Database search error", err);
        }
      }

      results.push({
        name: name,
        isValid,
        isString,
        found,
        data: found ? data : undefined,
      });
    }

    res.status(200).json({
      success: true,
      message: "Search completed successfully",
      results,
    });
  } catch (err) {
    console.error("Error while searching names: ", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      results: [],
    });
  }
};
