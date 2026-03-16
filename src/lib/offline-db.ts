import { openDB } from "idb";

export const dbPromise = openDB("melotonics-db", 1, {
  upgrade(db) {
    db.createObjectStore("orders", {
      keyPath: "id",
    });
  },
});