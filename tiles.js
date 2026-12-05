const r = require("raylib");

const getTile = (width, height, row, color) => {
    const random = r.GetRandomValue(0, 3);
    const x = random * width;
    const y = row * height;

    return {
        rec: { x, y, width, height },
        color,
        col: random,
        isClicked: false
    };
}

const getTiles = ({ width, height }, color) => {
    const tileWidth = width / 4;
    const tileHeight = height / 4;
    const tiles = [];

    for (let row = -2; row < 2; row++) {
        tiles.push(getTile(tileWidth, tileHeight, row, color));
    }

    return tiles;
}

const moveTiles = (tiles) => {
    for (const { rec } of tiles) {
        rec.y += 6;
    }
}

const addNewTile = (firstTile, tiles) => {
    const newTile = getTile(firstTile.rec.width, firstTile.rec.height, -1, r.BLACK);
    newTile.rec.y = firstTile.rec.y - firstTile.rec.height;
    tiles.unshift(newTile);
}

const update = (tiles, screenWidth) => {
    const firstTile = tiles.at(0);
    const lastTile = tiles.at(-1);

    moveTiles(tiles);

    if (firstTile.rec.y >= 0) {
        addNewTile(firstTile, tiles);
    }

    if (lastTile.rec.y >= screenWidth + lastTile.rec.height) {
        tiles.pop();
    }
}

const getTileToClick = (tiles) => {
    for (let i = tiles.length - 1; i >= 0; i--) {
        if (tiles[i].isClicked === false) return tiles[i];
    }
    return tiles.at(0);
}

const changeTileState = (key, lastTileClicked, gameState, melody) => {
    const sound = melody.at(0);
    const color = {
        r: 0,
        g: 0,
        b: 0,
        a: 140,
    }
    if (key === lastTileClicked.col) {
        lastTileClicked.color = color;
        lastTileClicked.isClicked = true;
        gameState.score++;
        r.PlaySound(sound);
        melody.push(sound);
        melody.shift();
    }
}

const isTileMissed = (lastTileClicked, screen) => {
    return lastTileClicked.rec.y + lastTileClicked.rec.height >= screen.height;
}

const draw = (tiles) => {
    for (const { rec, color } of tiles) {
        r.DrawRectangleRec(rec, color);
    }
}


module.exports = {
    update,
    getTileToClick,
    changeTileState,
    getTiles,
    isTileMissed,
    draw
}



