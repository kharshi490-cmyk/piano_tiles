const r = require("raylib");

const running = () => {
    return !r.WindowShouldClose();
}

const setup = () => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(600, 600, "piano_tiles");
    r.SetTargetFPS(50);
}

const update = () => {
    // change the state
}

const draw = () => {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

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