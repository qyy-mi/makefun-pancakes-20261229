import { writeFileSync } from "node:fs";

const batter =
  "Whisk 125g flour, 10g sugar, 8g baking powder, 2g soda, 2g salt, 180ml buttermilk, 1 egg, 30g melted butter, 2g lemon zest";
const line = batter + "; rest 10 min, fry 60ml scoops on medium-low till bubbles pop, flip 1 min.";

writeFileSync("/output/entry.txt", line + "\n");
