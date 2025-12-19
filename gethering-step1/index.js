import fs from "fs/promises";
import path from "path";

(async function () {
  let listOfRir = await fs.readFile("gethering-step1/rirlists.json", "utf-8");
  listOfRir = await JSON.parse(listOfRir).lists;
  for (const rirList of listOfRir) {
    for (const key in rirList) {
      const response = await fetch(rirList[key], {
        method: "GET",
      });
      const data = await response.text();
      await fs.writeFile("gethering-step1/" + key, data, "utf-8");
    }
  }
})();
