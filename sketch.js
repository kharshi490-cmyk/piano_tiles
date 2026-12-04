const r = require("raylib");

const running = () => {
    return !r.WindowShouldClose();
}

const setup = () => {
    const screen = { width: 600, height: 800, title: "Piano_tiles", FPS: 50 };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.FPS);

    return { screen };
}

const update = (world) => {
    // change the state
}

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangle(0 * 150, 0 * 200, 150, 200, r.BLACK);
    r.DrawRectangle(1 * 150, 1 * 200, 150, 200, r.BLACK);
    r.DrawRectangle(1 * 150, 2 * 200, 150, 200, r.BLACK);
    r.DrawRectangle(3 * 150, 3 * 200, 150, 200, r.BLACK);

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