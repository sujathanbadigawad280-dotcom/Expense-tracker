// backend/index.js

const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();

app.use(cors());
app.use(express.json());

const db = new Database("data.db");

// Create the habits table for storing all habits.
db.prepare(`
CREATE TABLE IF NOT EXISTS habits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL
)
`).run();

// Create the checkins table for storing daily habit completions.
db.prepare(`
CREATE TABLE IF NOT EXISTS checkins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    habit_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    checked_at TEXT NOT NULL,
    UNIQUE(habit_id, date)
)
`).run();

function formatDate(date) {
    return date.toISOString().split("T")[0];
}

// Calculate the current streak by checking consecutive daily check-ins,
// beginning with today if present, otherwise yesterday if present.
function calculateStreak(habitId) {
    const rows = db
        .prepare(
            `
        SELECT date
        FROM checkins
        WHERE habit_id = ?
        ORDER BY date DESC
    `
        )
        .all(habitId);

    if (rows.length === 0) return 0;

    const dates = new Set(rows.map((r) => r.date));

    const today = new Date();
    const todayStr = formatDate(today);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = formatDate(yesterday);

    let current;

    if (dates.has(todayStr)) {
        current = new Date(today);
    } else if (dates.has(yesterdayStr)) {
        current = new Date(yesterday);
    } else {
        return 0;
    }

    let streak = 0;

    while (true) {
        const currentStr = formatDate(current);

        if (dates.has(currentStr)) {
            streak++;
            current.setDate(current.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

// Create a brand-new habit.
app.post("/habits", (req, res) => {
    const name = (req.body.name || "").trim();

    if (!name) {
        return res.status(400).json({
            error: "name is required",
        });
    }

    const created_at = new Date().toISOString();

    const result = db
        .prepare(
            `
        INSERT INTO habits (name, created_at)
        VALUES (?, ?)
    `
        )
        .run(name, created_at);

    const habit = db
        .prepare(
            `
        SELECT *
        FROM habits
        WHERE id = ?
    `
        )
        .get(result.lastInsertRowid);

    res.status(201).json({
        ...habit,
        streak: 0,
    });
});

// Return every habit together with its current streak.
app.get("/habits", (req, res) => {
    const habits = db
        .prepare(
            `
        SELECT *
        FROM habits
        ORDER BY created_at ASC
    `
        )
        .all();

    const result = habits.map((habit) => ({
        ...habit,
        streak: calculateStreak(habit.id),
    }));

    res.status(200).json(result);
});

// Record a check-in for a habit.
app.post("/habits/:id/checkin", (req, res) => {
    const id = Number(req.params.id);

    const habit = db
        .prepare(
            `
        SELECT *
        FROM habits
        WHERE id = ?
    `
        )
        .get(id);

    if (!habit) {
        return res.status(404).json({
            error: "Habit not found",
        });
    }

    const date =
        req.body.date ||
        new Date().toISOString().split("T")[0];

    const checked_at = new Date().toISOString();

    try {
        const result = db
            .prepare(
                `
            INSERT INTO checkins (habit_id, date, checked_at)
            VALUES (?, ?, ?)
        `
            )
            .run(id, date, checked_at);

        const checkin = db
            .prepare(
                `
            SELECT *
            FROM checkins
            WHERE id = ?
        `
            )
            .get(result.lastInsertRowid);

        res.status(201).json({
            ...checkin,
            streak: calculateStreak(id),
        });
    } catch (err) {
        if (
            err.message &&
            err.message.includes("UNIQUE")
        ) {
            return res.status(409).json({
                error: "Already checked in for this date",
            });
        }

        console.error(err);

        res.status(500).json({
            error: "Internal server error",
        });
    }
});

// Return all check-in dates for one habit.
app.get("/habits/:id/checkins", (req, res) => {
    const id = Number(req.params.id);

    const habit = db
        .prepare(
            `
        SELECT *
        FROM habits
        WHERE id = ?
    `
        )
        .get(id);

    if (!habit) {
        return res.status(404).json({
            error: "Habit not found",
        });
    }

    const rows = db
        .prepare(
            `
        SELECT date
        FROM checkins
        WHERE habit_id = ?
        ORDER BY date DESC
    `
        )
        .all(id);

    res.status(200).json(rows.map((r) => r.date));
});

// Remove one check-in from a habit.
app.delete("/habits/:id/checkin/:date", (req, res) => {
    const id = Number(req.params.id);
    const { date } = req.params;

    db.prepare(
        `
        DELETE FROM checkins
        WHERE habit_id = ?
        AND date = ?
    `
    ).run(id, date);

    res.status(200).json({
        message: "Checkin removed",
    });
});

// Delete a habit together with every one of its check-ins.
app.delete("/habits/:id", (req, res) => {
    const id = Number(req.params.id);

    db.prepare(
        `
        DELETE FROM checkins
        WHERE habit_id = ?
    `
    ).run(id);

    db.prepare(
        `
        DELETE FROM habits
        WHERE id = ?
    `
    ).run(id);

    res.status(200).json({
        message: `Habit ${id} and its checkins deleted`,
    });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});