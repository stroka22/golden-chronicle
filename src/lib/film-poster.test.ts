import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { filmPosterPath, filmPosterSize, filmPosterTime, filmVideoSrc, isFilmPosterPath, withFilmPosters } from "./film-poster";

const owner = "e642d2a1-0afc-49ad-ada3-f8bd13224cbf";
const chronicle = "9cb7c3e7-f798-42fe-9399-3f3bc0befc2a";
const film = "07742a1e-2b67-4d82-8466-da2397702465";

describe("film poster paths", () => {
  it("puts the poster next to the film, including in a secret-link folder", () => {
    assert.equal(filmPosterPath(owner + "/" + chronicle + "/" + film + ".mov"), owner + "/" + chronicle + "/" + film + "_p.jpg");
    assert.equal(
      filmPosterPath(owner + "/" + chronicle + "/tok3n/" + film + ".mp4"),
      owner + "/" + chronicle + "/tok3n/" + film + "_p.jpg",
    );
    assert.equal(filmPosterPath(owner + "/" + chronicle + "/" + film + ".WEBM"), owner + "/" + chronicle + "/" + film + "_p.jpg");
  });

  it("ignores photographs and unrelated files", () => {
    assert.equal(filmPosterPath(owner + "/" + chronicle + "/" + film + ".jpg"), null);
    assert.equal(filmPosterPath("random.mov"), null);
    assert.equal(isFilmPosterPath(owner + "/" + chronicle + "/" + film + "_p.jpg"), true);
    assert.equal(isFilmPosterPath(owner + "/" + chronicle + "/" + film + "_t.jpg"), false);
  });

  it("adds poster paths when removing or moving films", () => {
    const video = owner + "/" + chronicle + "/" + film + ".mov";
    const photo = owner + "/" + chronicle + "/" + film + ".jpg";
    assert.deepEqual(withFilmPosters([video, photo]), [video, owner + "/" + chronicle + "/" + film + "_p.jpg", photo]);
  });
});

describe("film poster sizing and timing", () => {
  it("shrinks the long edge to 960 and never enlarges", () => {
    assert.deepEqual(filmPosterSize(1080, 1920), { width: 540, height: 960 });
    assert.deepEqual(filmPosterSize(1920, 1080), { width: 960, height: 540 });
    assert.deepEqual(filmPosterSize(640, 480), { width: 640, height: 480 });
  });

  it("picks a frame a little into the film", () => {
    assert.equal(filmPosterTime(20), 0.5);
    assert.equal(filmPosterTime(0.4), 0.2);
    assert.equal(filmPosterTime(Number.NaN), 0.1);
  });
});

describe("film video source", () => {
  it("adds a frame hint only when there is no poster", () => {
    assert.equal(filmVideoSrc("https://x/film.mov", null), "https://x/film.mov#t=0.001");
    assert.equal(filmVideoSrc("https://x/film.mov", "https://x/film_p.jpg"), "https://x/film.mov");
    assert.equal(filmVideoSrc("https://x/film.mov#t=0.1", null), "https://x/film.mov#t=0.1");
    assert.equal(filmVideoSrc("", null), "");
  });
});
