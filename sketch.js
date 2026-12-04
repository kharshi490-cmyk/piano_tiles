const r = require("raylib");

const running = () => {
    return !r.WindowShouldClose();
}

const getTile = (width, height, row) => {

    const random = r.GetRandomValue(0, 3);
    const x = random * width;
    const y = row * height;

    return { rec: { x, y, width, height }, color: r.BLACK };
}
const getTiles = ({ width, height }) => {
    const tileWidth = width / 4;
    const tileHeight = height / 4;

    const tiles = [];

    for (let row = -1; row < 3; row++) {
        tiles.push(getTile(tileWidth, tileHeight, row));
    }

    return tiles;

}

const setup = () => {
    const screen = { width: 600, height: 800, title: "Piano_tiles", FPS: 50 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.FPS);

    const tiles = getTiles(screen);

    return { screen, tiles };
}

const updateTiles = (tiles) => {
    for (const { rec } of tiles) {
        rec.y += 2;
    }
}

const update = (world) => {
    const { screen, tiles } = world;
    const firstTile = tiles.at(0);
    const lastTile = tiles.at(-1);

    updateTiles(tiles);

    if (firstTile.rec.y === 0) {
        tiles.unshift(getTile(firstTile.rec.width, firstTile.rec.height, -1))
    }

    if (lastTile.rec.y === screen.width + lastTile.rec.height) {
        tiles.pop();
    }
}

const draw = (world) => {
    const { screen, tiles } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    for (const { rec, color } of tiles) {
        r.DrawRectangleRec(rec, color);
    }


    r.EndDrawing();
}

const teardown = () => {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

