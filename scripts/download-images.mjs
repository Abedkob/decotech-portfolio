import { createWriteStream, mkdirSync } from "fs";
import { get } from "https";
import { join } from "path";

const dir = new URL("../public/images/", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
mkdirSync(dir, { recursive: true });

const images = [
  ["hero.jpg",    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=80"],
  ["studio.jpg",  "https://images.unsplash.com/photo-1524758631624-e2822132304c?auto=format&fit=crop&w=1200&q=80"],
  ["proj-01.jpg", "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&w=1600&q=80"],
  ["proj-02.jpg", "https://images.unsplash.com/photo-1600607687939-cf8ad0eb7b45?auto=format&fit=crop&w=1600&q=80"],
  ["proj-03.jpg", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"],
  ["proj-04.jpg", "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"],
  ["proj-05.jpg", "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80"],
  ["proj-06.jpg", "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80"],
  ["svc-01.jpg",  "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1000&q=80"],
  ["svc-02.jpg",  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"],
  ["svc-03.jpg",  "https://images.unsplash.com/photo-1460317442991-0d209a7de8c2?auto=format&fit=crop&w=1000&q=80"],
  ["svc-04.jpg",  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"],
  ["svc-05.jpg",  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80"],
  ["svc-06.jpg",  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80"],
  ["proc-01.jpg", "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"],
  ["proc-02.jpg", "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80"],
  ["proc-03.jpg", "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"],
  ["proc-04.jpg", "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"],
];

function download(name, url) {
  return new Promise((resolve) => {
    const dest = join(dir, name);
    const file = createWriteStream(dest);

    function fetch(u) {
      get(u, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          fetch(res.headers.location);
          return;
        }
        res.pipe(file);
        file.on("finish", () => {
          file.close();
          console.log(`OK  ${name}`);
          resolve();
        });
      }).on("error", (err) => {
        console.error(`ERR ${name}: ${err.message}`);
        resolve();
      });
    }

    fetch(url);
  });
}

for (const [name, url] of images) {
  await download(name, url);
}
console.log("Done.");
