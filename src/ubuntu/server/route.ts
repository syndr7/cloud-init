import { Router, type Request, type Response } from "express";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Handlebars from "handlebars";

import { validateHostname } from "../../lib/validation.js";

export const userRoute = Router();
export const vendorRoute = Router();
export const metaRoute = Router();

userRoute.get(
  "/ubuntu/server/:hostname/user-data",
  async (req: Request, res: Response) => {
    const hostname = String(req.params["hostname"]);

    if (!validateHostname(hostname)) {
      res.status(400).send("Could not parse hostname");
    }

    const userTemplate = Handlebars.compile(
      await readFile(
        join(import.meta.dirname, "templates/user-data.template"),
        "utf-8",
      ),
    );

    res.set({
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="user-data"',
    });

    res.send(userTemplate({ hostname: hostname }));
  },
);

vendorRoute.get(
  "/ubuntu/server/:hostname/vendor-data",
  async (req: Request, res: Response) => {
    const hostname = String(req.params["hostname"]);

    if (!validateHostname(hostname)) {
      res.status(400).send("Could not parse hostname");
    }

    const vendorTemplate = Handlebars.compile(
      await readFile(
        join(import.meta.dirname, "templates/vendor-data.template"),
        "utf-8",
      ),
    );

    res.set({
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="vendor-data"',
    });

    res.send(vendorTemplate({}));
  },
);

metaRoute.get(
  "/ubuntu/server/:hostname/meta-data",
  async (req: Request, res: Response) => {
    const hostname = String(req.params["hostname"]);

    if (!validateHostname(hostname)) {
      res.status(400).send("Could not parse hostname");
    }

    const metaTemplate = Handlebars.compile(
      await readFile(
        join(import.meta.dirname, "templates/meta-data.template"),
        "utf-8",
      ),
    );

    res.set({
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="meta-data"',
    });

    res.send(metaTemplate({}));
  },
);
