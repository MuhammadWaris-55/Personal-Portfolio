const { chromium } = require("playwright-core"),
  sharp = require("sharp"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(4500);
    const base = process.env.PREVIEW_URL || "http://127.0.0.1:3204";
    const shot = async (name, w) => {
      await p.mouse.move(2, 2);
      await p.waitForTimeout(150);
      await sharp(await p.screenshot())
        .resize(w)
        .png()
        .toFile("qa-" + name + ".png");
    };
    for (const width of [1440, 390, 320]) {
      const mobile = width < 800;
      await p.setViewportSize({
        width,
        height: width === 320 ? 568 : mobile ? 844 : 900,
      });
      await p.goto(base);
      await p.evaluate(() => document.fonts.ready);
      await shot("cover" + width, mobile ? width : 1080);
      await p.click(".flight");
      for (const [i, key] of [
        "clawcode",
        "secretly",
        "greetly",
        "flickzone",
      ].entries()) {
        await p.locator(".directory a").nth(i).click();
        await p.waitForSelector('#work .chosen a[href="/' + key + '/"]');
        await p.waitForTimeout(140);
        const current = await p.evaluate(() => {
          const el = document.querySelector(".chosen .stamp"),
            r = el.getBoundingClientRect();
          return [
            document
              .elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
              ?.closest(".stamp")
              ?.getAttribute("href"),
            document.querySelector(".chosen .actions").getBoundingClientRect()
              .bottom,
            document.querySelector(".directory").getBoundingClientRect().top,
          ];
        });
        console.log(width, key, current);
        assert.equal(current[0], "/" + key + "/");
        if (i === 0 || i === 2) await shot(key + width, mobile ? width : 880);
        await p.click(".chosen .pill");
        await p.waitForURL("**/" + key + "/");
        if (i === 0) {
          await shot("inside" + width, mobile ? width : 760);
          await p.click(".choices button:last-child");
          await p.waitForSelector("text=Approved.");
          await p.click(".modes button:nth-child(2)");
        }
        if (i === 1) {
          await p.click("#paper button");
          await p.waitForSelector(".shown");
        }
        if (i === 2) {
          await p.click("button[lang=ur]");
          await p.waitForSelector("h3[dir=rtl]");
        }
        if (i === 3) {
          await p.evaluate(() => document.querySelector("video").play());
          await p.waitForFunction(
            () => document.querySelector("video").currentTime > 0,
          );
        }
        assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
        await p.click(".folio a");
        await p.waitForSelector('.chosen .stamp[href="/' + key + '/"]');
      }
      for (const id of [
        "about",
        "experience",
        "skills",
        "services",
        "contact",
      ]) {
        await p.click('nav a[href="/#' + id + '"]');
        await p.waitForSelector('nav a[href="/#' + id + '"][aria-current]');
        if (id === "skills") await p.locator("summary").nth(1).click();
        await shot(id + width, mobile ? width : 740);
        assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
      }
      let fail = true;
      await p.route("**/send-email", (r) =>
        r.fulfill({
          status: fail ? 500 : 200,
          json: { message: "Email sent successfully" },
        }),
      );
      await p.fill("[name=name]", "Test");
      await p.fill("[name=email]", "a@example.com");
      await p.fill("textarea", "Test");
      await p.click("form button");
      await p.waitForSelector("text=Couldn’t send");
      fail = false;
      await p.click("form button");
      await p.waitForSelector("text=Message sent.");
      await p.unroute("**/send-email");
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
